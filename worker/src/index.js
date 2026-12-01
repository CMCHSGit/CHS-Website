/**
 * CHS website enquiry form: receives the form, checks it, and emails it to the team
 * from a Microsoft 365 mailbox using Microsoft Graph. Runs as a Cloudflare Worker.
 *
 * Secrets (set with `wrangler secret put`, never committed):
 *   TENANT_ID, CLIENT_ID, CLIENT_SECRET   Entra app registration with Mail.Send (application)
 *   MAIL_FROM                             shared mailbox the message is sent from
 *   MAIL_TO                               comma-separated recipients
 *   TURNSTILE_SECRET                      optional, Cloudflare Turnstile secret key
 * Variable (wrangler.toml):
 *   ALLOWED_ORIGINS  comma-separated origins allowed to post, e.g. https://chsnz.co.nz
 */

const MAX_FILES = 5;
const MAX_TOTAL_BYTES = 10 * 1024 * 1024;
const SMALL_ATTACHMENT = 3 * 1024 * 1024;       // Graph: larger files need an upload session
const CHUNK = 327680 * 9;                        // upload chunks must be multiples of 320 KiB
const ALLOWED_EXT = /\.(pdf|docx?|xlsx?|txt|png|jpe?g)$/i;
const LIMITS = { name: 120, organisation: 160, email: 200, phone: 40, message: 5000, page: 200 };

const json = (body, status, headers) =>
  new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json', ...headers } });

function corsHeaders(request, env) {
  const origin = request.headers.get('Origin') || '';
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const ok = allowed.includes(origin);
  return {
    ok,
    headers: ok
      ? { 'Access-Control-Allow-Origin': origin, 'Access-Control-Allow-Methods': 'POST, OPTIONS', 'Access-Control-Allow-Headers': 'Accept', 'Vary': 'Origin' }
      : { 'Vary': 'Origin' }
  };
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const clean = (v, max) => String(v ?? '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim().slice(0, max);
const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= LIMITS.email;

async function verifyTurnstile(token, ip, env) {
  if (!env.TURNSTILE_SECRET) return true; // not enabled
  if (!token) return false;
  const body = new FormData();
  body.append('secret', env.TURNSTILE_SECRET);
  body.append('response', token);
  if (ip) body.append('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
  const out = await res.json().catch(() => ({}));
  return out.success === true;
}

async function graphToken(env) {
  const body = new URLSearchParams({
    client_id: env.CLIENT_ID,
    client_secret: env.CLIENT_SECRET,
    scope: 'https://graph.microsoft.com/.default',
    grant_type: 'client_credentials'
  });
  const res = await fetch(`https://login.microsoftonline.com/${env.TENANT_ID}/oauth2/v2.0/token`, { method: 'POST', body });
  if (!res.ok) throw new Error(`token ${res.status}`);
  return (await res.json()).access_token;
}

const toBase64 = (buf) => {
  let bin = '';
  const bytes = new Uint8Array(buf);
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};

async function graph(token, path, method, body) {
  const res = await fetch(`https://graph.microsoft.com/v1.0${path}`, {
    method,
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined
  });
  if (!res.ok) throw new Error(`graph ${method} ${path.split('?')[0]} ${res.status}`);
  return res.status === 202 || res.status === 204 ? null : res.json();
}

async function uploadLarge(token, from, messageId, file) {
  const session = await graph(token, `/users/${from}/messages/${messageId}/attachments/createUploadSession`, 'POST', {
    AttachmentItem: { attachmentType: 'file', name: file.name, size: file.size }
  });
  const data = new Uint8Array(await file.arrayBuffer());
  for (let start = 0; start < data.length; start += CHUNK) {
    const end = Math.min(start + CHUNK, data.length);
    const res = await fetch(session.uploadUrl, {
      method: 'PUT',
      headers: { 'Content-Length': String(end - start), 'Content-Range': `bytes ${start}-${end - 1}/${data.length}` },
      body: data.subarray(start, end)
    });
    if (!res.ok && res.status !== 201 && res.status !== 200) throw new Error(`upload ${res.status}`);
  }
}

async function sendEmail(env, fields, files) {
  const token = await graphToken(env);
  const from = env.MAIL_FROM;
  const subjectTopic = fields.organisation ? `${fields.name}, ${fields.organisation}` : fields.name;
  const rows = [['Name', fields.name], ['Organisation', fields.organisation], ['Email', fields.email], ['Phone', fields.phone], ['Page', fields.page]]
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:2px 12px 2px 0;color:#575756">${k}</td><td>${esc(v)}</td></tr>`).join('');
  const html = `<table>${rows}</table><p style="white-space:pre-wrap;margin-top:16px">${esc(fields.message || '(no message)')}</p>`
    + (files.length ? `<p style="color:#575756">Attachments: ${files.map((f) => esc(f.name)).join(', ')}</p>` : '');

  const draft = await graph(token, `/users/${from}/messages`, 'POST', {
    subject: `Website enquiry: ${subjectTopic}`,
    body: { contentType: 'HTML', content: html },
    toRecipients: env.MAIL_TO.split(',').map((a) => ({ emailAddress: { address: a.trim() } })),
    replyTo: [{ emailAddress: { address: fields.email, name: fields.name } }]
  });

  for (const file of files) {
    if (file.size <= SMALL_ATTACHMENT) {
      await graph(token, `/users/${from}/messages/${draft.id}/attachments`, 'POST', {
        '@odata.type': '#microsoft.graph.fileAttachment',
        name: file.name,
        contentType: file.type || 'application/octet-stream',
        contentBytes: toBase64(await file.arrayBuffer())
      });
    } else {
      await uploadLarge(token, from, draft.id, file);
    }
  }
  await graph(token, `/users/${from}/messages/${draft.id}/send`, 'POST');
}

export default {
  async fetch(request, env) {
    const cors = corsHeaders(request, env);
    if (request.method === 'OPTIONS') return new Response(null, { status: cors.ok ? 204 : 403, headers: cors.headers });
    if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405, cors.headers);
    if (!cors.ok) return json({ error: 'Origin not allowed' }, 403, cors.headers);

    let form;
    try { form = await request.formData(); } catch { return json({ error: 'Invalid form' }, 400, cors.headers); }

    // Spam trap: bots fill the hidden field. Reply as if it worked.
    if (form.get('website')) return json({ ok: true }, 200, cors.headers);

    const ip = request.headers.get('CF-Connecting-IP');
    if (!(await verifyTurnstile(form.get('cf-turnstile-response'), ip, env))) return json({ error: 'Bot check failed' }, 400, cors.headers);

    const fields = {
      name: clean(form.get('name'), LIMITS.name),
      organisation: clean(form.get('organisation'), LIMITS.organisation),
      email: clean(form.get('email'), LIMITS.email),
      phone: clean(form.get('phone'), LIMITS.phone),
      message: clean(form.get('message'), LIMITS.message),
      page: clean(form.get('page'), LIMITS.page)
    };
    if (!fields.name || !validEmail(fields.email)) return json({ error: 'Name and a valid email are required' }, 400, cors.headers);

    const files = form.getAll('attachments').filter((f) => typeof f === 'object' && f && f.size > 0);
    if (files.length > MAX_FILES) return json({ error: 'Too many attachments' }, 400, cors.headers);
    let total = 0;
    for (const f of files) {
      total += f.size;
      if (!ALLOWED_EXT.test(f.name)) return json({ error: 'Unsupported attachment type' }, 400, cors.headers);
    }
    if (total > MAX_TOTAL_BYTES) return json({ error: 'Attachments too large' }, 400, cors.headers);

    try {
      await sendEmail(env, fields, files);
    } catch (err) {
      console.error('send failed', err && err.message);
      return json({ error: 'Could not send' }, 502, cors.headers);
    }
    return json({ ok: true }, 200, cors.headers);
  }
};
