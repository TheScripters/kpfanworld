# Cutover runbook

Moves kpfanworld.com from the IIS/ASP.NET Core origin to this Worker.

The switch is a Worker **route** on the existing zone. DNS doesn't change, so the IIS origin stays reachable behind it, and rollback means removing the route.

## Before cutover: staging on workers.dev

1. **Secrets.** Run `npx wrangler secret list`. It should show:
   - `TURNSTILE_SITE_KEY` and `TURNSTILE_SECRET_KEY`
   - `SES_ACCESS_KEY_ID` and `SES_SECRET_ACCESS_KEY`
   - `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD`

   `EMAIL_MODE` and `ADMIN_AUTH` must **not** be set.
2. **Turnstile hostnames.** Add the workers.dev hostname to the Turnstile widget while testing. Without it, the contact form widget fails there.
3. **Remote schema.** Run `npx wrangler d1 migrations apply DB --remote`. `npm run deploy` also does this through `predeploy`.
4. **Data.** Restore the latest production backup locally, then export and load it:

   ```bash
   pwsh scripts/export-sqlserver.ps1 -ConnectionString "Server=.;Database=kpfw_import;Integrated Security=True;TrustServerCertificate=True"
   ```

   ```bash
   pwsh scripts/import-d1.ps1 -Remote
   ```

   ```bash
   pwsh scripts/verify-import.ps1 -Remote
   ```

5. **Deploy without routes.** Run `npm run deploy`. With no `routes` in `wrangler.json`, the Worker is only served on workers.dev.
6. **Smoke test.** Run `node scripts/smoke-test.mjs https://<worker>.<subdomain>.workers.dev`.
7. **Manual checks on workers.dev:**
   - Send the contact form and confirm the email reaches staff@kpfanworld.com.
   - Confirm `/Admin` returns 403. Access only covers kpfanworld.com, so the Worker's own check blocks workers.dev.

## Cutover

1. Stop edits on the old site and take a final backup.
2. Repeat step 4 above (export, load and verify) with the final backup.
3. Add the route to `wrangler.json`:

   ```json
   "routes": [{ "pattern": "kpfanworld.com/*", "zone_name": "kpfanworld.com" }]
   ```

4. Run `npm run deploy`.
5. Run `node scripts/smoke-test.mjs https://kpfanworld.com`.
6. Check by hand:
   - `/Admin` signs in through Access, and the page editor saves.
   - The contact form delivers.
   - `www.` and `http://` still redirect to `https://kpfanworld.com`. Cloudflare handles those at the edge, not the Worker.
7. Watch the logs for a while with `npx wrangler tail`.

## Rollback

Remove the route, and traffic goes straight back to the IIS origin:
- **From the dashboard:** Workers & Pages → kpfanworld → Settings → Domains & Routes → delete `kpfanworld.com/*`.
- **From the repo:** remove `routes` from `wrangler.json` and run `npm run deploy`.

## After cutover

- Keep IIS running, unchanged, until the new site has been stable for a while. Then retire it.
- Rotate the legacy credentials:
  - the SES keys;
  - the S3 keys in trunk `Caps.aspx.cs`;
  - the MailChimp key;
  - the SQL logins;
  - the reCAPTCHA keys, which are no longer used.
- Drop the local `kpfw_import` database and delete `.data/`.
- Optionally turn off the workers.dev URL by setting `"workers_dev": false`.
