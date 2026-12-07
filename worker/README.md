# Enquiry form service

> **Out of step with the website (07-Dec-2026).** Since 05-Dec-2026 the form posts JSON to the CMCHS Hub and expects `{ "success": true }`. This Worker reads multipart form data and replies `{ "ok": true }`, so step 5 below would make every enquiry fail until one side is changed. See `CONTACT.md` at the top of the repository.

A small Cloudflare Worker that receives the website's contact form (including attachments) and emails it to the team from a Microsoft 365 shared mailbox. There is no database: nothing is stored by the Worker.

```
Website form  ->  Cloudflare Worker  ->  Microsoft Graph  ->  shared mailbox  ->  team inbox
```

What it does: checks the origin, ignores spam (hidden trap field), validates the fields, limits attachments (5 files, 10 MB in total, PDF/Word/Excel/text/images), then sends the message with the attachments. The enquirer's address is set as Reply-To, so replying goes straight to them.

The code is tested against a mock of Microsoft Graph (`node worker/test.mjs`). It has **not** been run against your real tenant yet, so do the test in step 7.

## One-off setup (IT, about 30 minutes)

### 1. Shared mailbox
Create a shared mailbox for website enquiries, for example `web-enquiries@…`. This is `MAIL_FROM`. Decide who receives enquiries (`MAIL_TO`, one or more addresses). Both addresses are stored as Cloudflare secrets, not in this public repository.

### 2. Microsoft Entra app registration
1. Entra admin centre, App registrations, New registration. Name: `CHS website enquiry form`. Single tenant.
2. Do **not** add `Mail.Send` here. Mail permission is granted through Exchange in step 3, limited to one mailbox.
3. Certificates & secrets, New client secret. Copy the value now. Put it in LastPass. Note the expiry date and set a reminder to renew it.
4. Note the **Tenant ID** and **Application (client) ID** from the Overview page.

### 3. Limit the app to that one mailbox (important)
An app with the Entra permission `Mail.Send` can send as **any** mailbox in the tenant. Use Exchange Online "RBAC for Applications" to limit it to one mailbox instead, and do **not** grant `Mail.Send` in Entra (Entra consent and Exchange roles add together, so the broader one wins). If you already added `Mail.Send` in Entra, remove it and revoke any admin consent.

The older `New-ApplicationAccessPolicy` command is being retired and may be missing from your tenant. In Exchange Online PowerShell (`Connect-ExchangeOnline`), with an account that can manage roles:

```powershell
$appId   = "<Application (client) ID>"
$spId    = "<Object ID of the ENTERPRISE APPLICATION in Entra, not the app registration>"
$mailbox = "<the sender mailbox address>"

New-ServicePrincipal -AppId $appId -ObjectId $spId -DisplayName "CHS website enquiry form"
New-ManagementScope -Name "CHS Website Enquiry Mailbox" -RecipientRestrictionFilter "PrimarySmtpAddress -eq '$mailbox'"
New-ManagementRoleAssignment -App "CHS website enquiry form" -Role "Application Mail.Send" -CustomResourceScope "CHS Website Enquiry Mailbox"

Test-ServicePrincipalAuthorization -Identity "CHS website enquiry form" -Resource $mailbox                  # InScope: True
Test-ServicePrincipalAuthorization -Identity "CHS website enquiry form" -Resource "<any other mailbox>"     # InScope: False
```

Check Microsoft's current "Role Based Access Control for Applications in Exchange Online" guide if a command has changed.

### 4. Cloudflare
1. Create a free Cloudflare account (no domain is needed to use a `workers.dev` address).
2. On a computer with Node.js: `cd worker`, then `npx wrangler login`.
3. Check `ALLOWED_ORIGINS` in `wrangler.toml` lists the website addresses.
4. Store the secrets (each command asks you to paste the value, so nothing goes in the repository):
   ```
   npx wrangler secret put TENANT_ID
   npx wrangler secret put CLIENT_ID
   npx wrangler secret put CLIENT_SECRET
   npx wrangler secret put MAIL_FROM
   npx wrangler secret put MAIL_TO
   ```
5. `npx wrangler deploy`. It prints the Worker address, like `https://chs-enquiry-form.<name>.workers.dev`.

### 5. Connect the website
In `tools/build.mjs` set `FORM_ENDPOINT` to that address, then:
```
node tools/build.mjs
git add -A && git commit -m "Connect enquiry form" && git push
```

### 6. Add a rate limit (recommended)
Cloudflare dashboard, Security, WAF, Rate limiting rules (the free plan includes one rule): for requests to the Worker address, block an IP that sends more than about 5 requests a minute.

### 7. Test
Send an enquiry from the live site with a small PDF and a PDF over 3 MB attached. Confirm both arrive in the mailbox and that Reply goes to the enquirer. Also check that Cloudflare's Workers logs show no errors.

## Things to know
- **Free plan limits.** Cloudflare's free Workers plan allows only a few milliseconds of processing per request. Plain enquiries are fine, but large attachments may hit that limit. If large attachments fail with error 1102, move to Workers Paid (about US$5 a month), which allows far more.
- **Patient information.** The form tells people not to send it, but it cannot stop them. Treat the mailbox as business email under IT Policy QP33.
- **Data location.** Cloudflare handles the request while it is in transit. The message is then stored only in your Microsoft 365 mailbox.
- **Secret expiry.** When the client secret expires the form stops working. Renew it and run `npx wrangler secret put CLIENT_SECRET` again.
- **Bot check.** If spam gets through, add Cloudflare Turnstile (free). The Worker already checks a `TURNSTILE_SECRET` if you set one, but the widget also needs adding to the form.
