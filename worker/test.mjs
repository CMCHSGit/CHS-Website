// Local test for the Worker with Microsoft Graph and Turnstile mocked. Run: node worker/test.mjs
import worker from './src/index.js';

const env = {
  TENANT_ID: 't', CLIENT_ID: 'c', CLIENT_SECRET: 's',
  MAIL_FROM: 'sender@example.test', MAIL_TO: 'a@example.test, b@example.test',
  ALLOWED_ORIGINS: 'https://chsnz.co.nz,https://cmchsgit.github.io'
};
const ORIGIN = 'https://chsnz.co.nz';

let calls = [];
let failGraph = false;
globalThis.fetch = async (url, init = {}) => {
  url = String(url);
  calls.push({ url, method: init.method || 'GET', body: init.body });
  const ok = (b, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { 'Content-Type': 'application/json' } });
  if (url.includes('login.microsoftonline.com')) return ok({ access_token: 'tok' });
  if (failGraph && url.includes('/messages')) return ok({}, 500);
  if (/\/messages$/.test(url)) return ok({ id: 'draft1' }, 201);
  if (url.endsWith('/attachments')) return ok({}, 201);
  if (url.endsWith('/createUploadSession')) return ok({ uploadUrl: 'https://upload.example.test/u1' });
  if (url.startsWith('https://upload.example.test')) return ok({}, 200);
  if (url.endsWith('/send')) return new Response(null, { status: 202 });
  return ok({}, 404);
};

const file = (name, bytes) => new File([new Uint8Array(bytes)], name, { type: 'application/pdf' });
const post = (build, origin = ORIGIN) => {
  const fd = new FormData();
  build(fd);
  return worker.fetch(new Request('https://worker.test/', { method: 'POST', body: fd, headers: { Origin: origin } }), env);
};

let failed = 0;
const check = (label, cond) => { console.log((cond ? 'PASS ' : 'FAIL ') + label); if (!cond) failed++; };
const base = (fd) => { fd.set('name', 'Alex Example'); fd.set('email', 'alex@example.test'); fd.set('message', 'Hello <b>there</b>'); };

// 1 preflight
let r = await worker.fetch(new Request('https://worker.test/', { method: 'OPTIONS', headers: { Origin: ORIGIN } }), env);
check('preflight from allowed origin is 204 with CORS header', r.status === 204 && r.headers.get('Access-Control-Allow-Origin') === ORIGIN);
r = await worker.fetch(new Request('https://worker.test/', { method: 'OPTIONS', headers: { Origin: 'https://evil.test' } }), env);
check('preflight from other origin is refused', r.status === 403 && !r.headers.get('Access-Control-Allow-Origin'));

// 2 origin
calls = []; r = await post(base, 'https://evil.test');
check('post from other origin is 403 and sends nothing', r.status === 403 && calls.length === 0);

// 3 honeypot
calls = []; r = await post((fd) => { base(fd); fd.set('website', 'spam'); });
check('spam trap returns ok but sends nothing', r.status === 200 && calls.length === 0);

// 4 validation
calls = []; r = await post((fd) => { fd.set('name', 'A'); fd.set('email', 'not-an-email'); });
check('invalid email is 400', r.status === 400 && calls.length === 0);
r = await post((fd) => { base(fd); for (let i = 0; i < 6; i++) fd.append('attachments', file(`f${i}.pdf`, 10)); });
check('more than 5 files is 400', r.status === 400);
r = await post((fd) => { base(fd); fd.append('attachments', file('run.exe', 10)); });
check('unsupported file type is 400', r.status === 400);
r = await post((fd) => { base(fd); fd.append('attachments', file('a.pdf', 6 * 1048576)); fd.append('attachments', file('b.pdf', 5 * 1048576)); });
check('over 10 MB in total is 400', r.status === 400);

// 5 happy path with a small and a large attachment
calls = [];
r = await post((fd) => { base(fd); fd.set('organisation', 'Test Hospital'); fd.append('attachments', file('small.pdf', 1000)); fd.append('attachments', file('large.pdf', 4 * 1048576)); });
const seq = calls.map((c) => `${c.method} ${c.url.replace(/https:\/\/[^/]+/, '').split('?')[0]}`);
check('valid enquiry returns ok', r.status === 200);
check('token requested first', seq[0].includes('/oauth2/v2.0/token'));
check('draft created from the shared mailbox', seq.includes('POST /v1.0/users/sender@example.test/messages'));
check('small attachment added directly', seq.includes('POST /v1.0/users/sender@example.test/messages/draft1/attachments'));
check('large attachment uses an upload session', seq.some((s) => s.endsWith('/createUploadSession')));
check('large attachment sent in 2 chunks', calls.filter((c) => c.url.startsWith('https://upload.example.test')).length === 2);
check('message sent last', seq[seq.length - 1].endsWith('/messages/draft1/send'));
const draft = JSON.parse(calls.find((c) => /\/messages$/.test(c.url)).body);
check('both recipients present', draft.toRecipients.length === 2);
check('reply-to is the enquirer', draft.replyTo[0].emailAddress.address === 'alex@example.test');
check('message text is HTML-escaped', draft.body.content.includes('&lt;b&gt;there&lt;/b&gt;') && !draft.body.content.includes('<b>there'));

// 6 Graph failure
failGraph = true; calls = [];
r = await post(base);
check('Graph failure returns 502', r.status === 502);

console.log(failed ? `\n${failed} test(s) failed` : '\nAll tests passed');
process.exitCode = failed ? 1 : 0;
