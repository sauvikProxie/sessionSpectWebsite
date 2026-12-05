# Enquiry storage (Google Sheet)

The contact form encrypts each enquiry in the visitor's browser and sends only the ciphertext to a
Google Apps Script web app, which appends it to a Google Sheet you own. The admin page
(`/admin/`) fetches the rows and decrypts them with the admin credentials.

## One-time setup (about 5 minutes)

1. Create a new Google Sheet (any name), e.g. "SessionSpect enquiries".
2. In the sheet: **Extensions → Apps Script**. Delete the sample code, paste the contents of
   [`Code.gs`](Code.gs) and click **Save**.
3. **Deploy → New deployment** → gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy**, authorise when asked, and copy the **Web app URL** (ends in `/exec`).
4. Paste that URL into `DEPLOYMENT_URL` in [`src/enquiries/config.js`](../src/enquiries/config.js),
   then commit and push. The GitHub Pages workflow rebuilds the site.

"Anyone" access is required so visitors can submit without a Google login. That's safe here:
the sheet only ever holds encrypted payloads, and the script rejects anything that isn't one.

## Updating the script later

Edit the code, then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**.
Editing the existing deployment keeps the same URL.

## Viewing enquiries

Open `https://<your-site>/admin/` and sign in. From there you can read, search and download a
decrypted, formatted `.xlsx`. The Google Sheet itself only shows encrypted text, so use the admin
page to read messages. To delete an enquiry, delete its row in the sheet.

## Changing the admin username or password

```
node scripts/generate-admin-keys.mjs <username> <password>
```

This creates a **new key pair**. Enquiries received before the change can only be decrypted with
the previous `src/enquiries/keys.js`, so export them to Excel first (or keep the old file).
