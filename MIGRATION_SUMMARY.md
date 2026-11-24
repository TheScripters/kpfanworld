# Migration status

Port of Kim Possible Fan World from ASP.NET (kpfw Core + trunk WebForms) to a Cloudflare Worker + D1.

## Phases

| # | Phase | Estimate | Status |
|---|---|---|---|
| 1 | Foundation: router, Markdown, layout from the real site | 1–1.5 d | ✅ Done |
| 2 | Data: D1 schema copied from the kpfw `DataContext`, SQL Server import | 2–3 d | ✅ Done locally. Remote import not run yet |
| 3 | Public pages: guides, transcripts, caps, timeline, CMS pages, redirects, sitemap | 3–5 d | ✅ Done |
| 4 | Forms and email: contact (Turnstile + honeypot), donate, error reports | 1.5–2 d | ✅ Done locally. Production keys not set yet |
| 5 | Admin: page editor behind Cloudflare Access | 1.5–2.5 d | ✅ Done locally. Access app not created yet |
| 6 | Cutover: secrets, domain, legacy URL checks | 1–2 d | Staged on workers.dev. Domain not switched yet (see CUTOVER.md) |
| 7 | Optional: public accounts (login, 2FA, OAuth, sign-up, reset) | 5–8 d | Deferred |

## Done in phase 1

- `src/router.ts`: URLPattern router. Paths are case-insensitive, and GET routes also answer HEAD.
- `src/layout.ts` and `src/styles.ts`: layout and critical CSS copied from `Views/Master.cshtml`. The rest of the CSS and JS loads from the CDN bundles, the same as production. Differences from the legacy layout:
  - No account nav or login modals yet (phase 7).
  - No reCAPTCHA page-load call (phase 4 uses Turnstile).
  - No Universal Analytics snippet, because Google shut UA down. GTM and Clarity stay.
- `src/markdown.ts`: `marked` with GFM, standing in for Markdig.
  - Port of the `{episode-slug,N}` cap-embed syntax. Unknown slugs now render as plain text instead of disappearing.
  - `nl2br`, which converts CRLF only, matching the Windows-hosted original.
- `src/data/capsList.ts`: all 111 caps entries, generated from `Models/EpCapsList.cs`, plus the 3-digit slug list from `CDNService.cs`.
- `src/pages/home.ts`: home page ported from `Views/Home/Home.cshtml`. The timeline shows "no events" until phase 2 provides data.
- `src/pages/errors.ts`: 404 and 500 pages. The 500 page no longer leaks exception messages.
- Removed:
  - the invented templates (character, blog, search, archive, gallery);
  - `examples.ts`;
  - the broken `/api/comments` route;
  - three docs that described that removed code.

## Done in phase 2

- `migrations/0003_content_schema.sql` creates the D1 tables, mirroring the kpfw EF model:
  - User, Role, UserRole, Episode, Note, Quote, Goof, Cultural, CrewLink, Timeline, Page, Settings.
  - Names match SQL Server, and foreign keys cascade on delete.
  - Lookup columns (UrlLabel, Url, CrewName, UserName, UserEmail) use `COLLATE NOCASE` to keep SQL Server's case-insensitive matching.
  - The stub `users` table from 0002 is dropped.
  - Skipped: BouncedEmail and ComplainedEmail, which the legacy code never writes, and the trunk-only ResetRequests table, which waits for phase 7.
- `scripts/export-sqlserver.ps1` exports SQL Server to D1-ready SQL part files of about 250 KB each.
  - Long text (transcripts) is split into chunks to stay under D1's 100 KB statement limit.
  - The output is split into files because a single 2.3 MB file crashed the local D1 runtime.
- `scripts/import-d1.ps1` loads the part files in order.
- `scripts/verify-import.ps1` compares D1 row counts with the export.
- Tested against a throwaway SQL Server database:
  - a 164 KB transcript round-tripped with an identical SHA-256 hash;
  - CRLF line breaks, quotes, semicolons, accented characters and emoji came through byte for byte.
- The home page timeline now reads from D1.

Production import (local D1):
- Source: `kpfw_FULL_20261027_210157.BAK` from MWS-DB2, restored locally as `kpfw_import`.
- Every column in the restored database matches the export script.
- Rows loaded:

  | Table | Rows |
  |---|---|
  | User | 1,103 |
  | Episode | 92 |
  | Note | 160 |
  | Quote | 237 |
  | Goof | 46 |
  | Cultural | 34 |
  | CrewLink | 48 |
  | Timeline | 42 |
  | Page | 4 |
  | Role | 1 |
  | UserRole | 2 |
  | Settings | 0 |

- Every text, date and ID field was hash-compared against SQL Server: 0 mismatches.

Facts about the data that matter for phase 3:
- The CMS pages are `about`, `privacy`, `chat` and `terms`.
- 89 of 92 episodes have transcripts, and 21 have recaps.
- No transcript uses the `{slug,N}` cap-embed syntax.
- All transcripts use CRLF line endings, so the CRLF-only `nl2br` matches the legacy output.
- `Settings` is empty, so the donate page must fall back to defaults.
- `ProductionNumber` looks like `1-1, 113`. The season is its first character, as in the legacy code.

Wrangler quirk: `wrangler d1 execute --json` (4.59.1) prints SQL NULL as the string `"null"`. The stored values are real NULLs, so the Worker is unaffected. Use `IS NULL` when checking data from the CLI.

## Done in phase 3

- Guides (`src/pages/guides.ts`, `src/data/episodes.ts`):
  - The season list, the episode detail page with IMDb crew links, and notes, quotes, goofs and cultural references.
  - Transcripts.
  - An unknown episode returns a 302 to `/Guides`, and an episode with no transcript returns a 302 to its guide, as before.
- Caps (`src/pages/caps.ts`):
  - The index and the per-episode pages, 100 thumbnails per page, with the original file-numbering rules.
  - The Magnific Popup lightbox and the GTM `OpenModal`/`ChangeModal` events. The reCAPTCHA calls are dropped.
- Timeline page and the CMS catch-all (`src/pages/content.ts`). As in the legacy route, paths containing a dot never match the catch-all.
- Markdown now supports Markdig's generic attributes (`{.class}`, `{target="_blank"}`) and heading auto-ids, which the About page uses.
- Redirects (`src/redirects.ts`) cover:
  - the kpfw caps redirect table and old `_`/`.php` caps slugs;
  - `/transcript/{id or slug}`;
  - the trunk rules: `/eplist`, `chat.php`, and zero-width-space URLs;
  - trailing slashes.
- `/sitemap.xml` is ported from the trunk sitemap. CMS pages come from the Page table, and the sitemap lists 302 URLs.
- `public/robots.txt` has the same content as the live file, plus a `Sitemap:` line. It is served as a static asset (`assets` in `wrangler.json`).

How this was verified against the live site:
- **Status codes and redirect targets** for 36 URLs match live, except for these deliberate changes:
  - `/Caps/Crush` returns a 301 to `/Caps/crush`. Live sends a 302 to `/Caps`.
  - `/eplist`, `/transcript` and `/chat.php` redirect again; live returns 404.
  - Trailing slashes and zero-width spaces now get a 301.
  - `/sitemap.xml` exists.
  - `/transcript/crush` returns a 301. Live returns a 500 error.
- **Visible text, links and titles** are identical for:
  - the guide list, guide detail and transcript pages;
  - the caps index and caps pages (including 3-digit and unpadded file names);
  - the About and terms pages.
- Expected differences:
  - **Timeline:** two entries on Feb 7, 2018 appear in a different order. Live had no tie-break; this port sorts by date, then ID.
  - **Chat:** live links use https because Cloudflare rewrites http links to https on that zone.
  - **Privacy:** live shows an obfuscated email because of Cloudflare's email obfuscation on that zone.
- In the browser, a caps page loaded all 100 thumbnails with none broken, and the lightbox opened a full-size image with no console errors.

## Done in phase 4

- Contact form (`src/pages/contact.ts`), ported from kpfw:
  - Turnstile replaces reCAPTCHA v3 (`src/turnstile.ts`). It fails closed when no secret is configured.
  - The hidden `ContactReason` honeypot from trunk is back. When a bot fills it in, the page acts as if the message was sent but sends nothing.
  - Server-side validation, with length limits and an email format check. A cross-origin POST is rejected with a 403.
  - Post/redirect/get, so a refresh doesn't resend the message.
  - Fixed: the legacy code put the name and message into the staff email unescaped. They are now HTML-escaped, and line breaks are stripped from the subject.
  - Fixed: the legacy code showed "thank you" even when sending failed. A send failure now shows an error, and the form keeps what the visitor typed.
- Email (`src/email.ts`):
  - Uses the Amazon SES v2 API via `aws4fetch`, with the same sender, return path and region (us-west-2) as before.
  - With `EMAIL_MODE=log`, email is written to the console instead of sent.
- Donate page (`src/pages/donate.ts`):
  - Reads `DonationGoal` and `DonationGoalYear`, plus a new optional `DonationEarned`, from the Settings table.
  - With no rows, it falls back to $100, the current year and $0 earned. The legacy view hard-coded "$100 / 2025".
- Error reports (`src/errorReport.ts`):
  - A 500 emails staff with the URL, client IP, headers (cookies redacted), posted form fields and the stack trace.
  - At most one report per minute per isolate.
- Verified locally:
  - Validation errors, the honeypot, a missing Turnstile token, a cross-origin POST, a valid POST and the thank-you page all behave as intended.
  - A real browser submission through the Turnstile test widget worked.
  - HTML and header injection in the email were neutralized.
  - The error report renders and is throttled.
  - A SES request signed with fake keys got past routing and was rejected only for the invalid token, so the endpoint and signing are right.
- Not verified: sending real email (needs the production SES keys).

### Setup needed before cutover

1. Create a Turnstile widget for `kpfanworld.com` in the Cloudflare dashboard.
2. Set the secrets:

   ```bash
   npx wrangler secret put TURNSTILE_SITE_KEY
   npx wrangler secret put TURNSTILE_SECRET_KEY
   npx wrangler secret put SES_ACCESS_KEY_ID
   npx wrangler secret put SES_SECRET_ACCESS_KEY
   ```

   The SES keys are the IAM pair from kpfw `SESAccessKey`/`SESSecret`. They need `ses:SendEmail` in us-west-2. Rotate them first, because trunk stored keys in plaintext.
3. Do not set `EMAIL_MODE` in production.

## Done in phase 5

- Admin (`src/pages/admin.ts`), ported from trunk `Admin/Default.aspx` and `Admin/Pages.aspx`:
  - A control panel home page, plus a page list with add and edit, using the SimpleMDE editor from the CDN.
  - Like trunk, there is no delete. The form also includes the Core-era `Title` field.
- Validation:
  - Name, Title and URL are required.
  - URLs may only use letters, numbers, `-`, `_` and `/`, and no dots, because the CMS route never matches dotted paths.
  - URLs can't start with a path the site already uses (Guides, Caps, Admin, ...).
  - URLs must be unique, ignoring case.
  - Slashes typed at the start or end of a URL are removed.
- Other behavior:
  - A cross-origin POST is rejected.
  - Saves use post/redirect/get with a "Saved" banner.
  - Admin pages are `noindex` and `no-store`.
  - Each save is logged with the editor's email.
- Auth (`src/access.ts`):
  - Every `/Admin` route, including unknown ones, requires Cloudflare Access.
  - The Worker verifies the Access JWT itself. It checks the RS256 signature against the team's certs (cached for an hour, refetched when Access rotates its key), plus the audience, issuer, expiry and email.
  - If Access is not configured, admin stays locked (403).
  - `ADMIN_AUTH=dev` skips the check locally.
- Verified locally:
  - 13 JWT unit tests, using a locally generated RSA key and a stubbed certs endpoint, cover valid, wrong-audience, wrong-issuer, expired, forged, unknown-key, `alg: none` and malformed tokens, plus the header and cookie token sources.
  - Without Access configured, every admin route returns 403 and the public site still works.
  - With the dev bypass, I exercised the list, add, edit, every validation rule, a URL rename (the old URL now returns 404), the sitemap update and the saved banner.
  - In the browser, the SimpleMDE editor loaded with no console errors and saved through the form. The test page was removed afterwards.
- Not verified: a real Access login (needs the Access application).

### Access setup needed before cutover

1. In Cloudflare Zero Trust, go to Access and add a self-hosted application for `kpfanworld.com/Admin`.
   - Paths can differ in case. If one isn't covered, the Worker's own check still blocks it with a 403.
2. Add a policy that allows the staff email addresses.
3. Copy the application's Audience (AUD) tag and set the secrets:

   ```bash
   npx wrangler secret put ACCESS_TEAM_DOMAIN
   npx wrangler secret put ACCESS_AUD
   ```

   `ACCESS_TEAM_DOMAIN` looks like `<team>.cloudflareaccess.com`.
4. Do not set `ADMIN_AUTH` in production.

## Phase 6 so far

- The Worker now sends the same security headers as the old origin (HSTS 2 years with preload, `X-Frame-Options: SAMEORIGIN`), plus `nosniff`.
- `scripts/smoke-test.mjs` runs 36 read-only checks: every page type, every legacy redirect, the 404 page, the admin 403, the sitemap, robots.txt and HSTS.
- `CUTOVER.md` covers staging, the domain switch (a Worker route, with DNS unchanged), rollback and cleanup.
- Staged on 2026-10-28:
  - Remote D1 migrations 0002 and 0003 applied.
  - The Oct 27 export loaded into remote D1. Row counts match, and a field-by-field hash comparison found 0 mismatches.
  - Deployed to https://kpfanworld.adam-246.workers.dev with no domain routes, and all 36 smoke checks passed.
  - The production Turnstile site key is in use, not the test key.
- Contact form on workers.dev, 2026-10-28:
  - After the workers.dev hostname was added to the widget, Turnstile showed an interactive checkbox. A person completed it.
  - The POST redirected to `/Contact?sent=1` with no errors in `wrangler tail`. The Worker only redirects there after SES accepts the message.
  - Still to confirm: that it arrived in the staff@kpfanworld.com inbox.
- Still open:
  - `ACCESS_TEAM_DOMAIN` and `ACCESS_AUD` are not set, so admin returns 403 for everyone.
  - The domain route has not been added.

Tooling note: when PowerShell reads `wrangler --remote --json` output, set `[Console]::OutputEncoding` to UTF-8 first, or non-ASCII text decodes wrongly.

## Phase 7 scope

Compared with the original PHP site (`D:\kpfw-old`), the Worker has no user features yet. Private messaging is out of scope and will not be ported.

### Accounts

The `User` table and its rows are already in D1. Still to build:
- **Sign-up** (`register.php`):
  - Turnstile, the same as the contact form.
  - Unique username and email. The old site rejected punctuation in usernames.
  - An activation email.
- **Activation** (`activate.php`): confirms the emailed key, sets `IsActive`, and logs the user in.
- **Login and logout** (`login.php`):
  - Return to the original page afterwards, like the old `?r=` parameter.
  - Inactive accounts are refused.
  - `UserPassword` uses the .NET hash format, not the old MD5.
- **Password reset** (`sendpwd.php`): the old site emailed a new random password. Use a reset link instead. The trunk `ResetRequests` table was not imported.
- **Edit profile** (`profile.php`, `editprofile.php`): email, password, display name, time zone, the show-email setting and a bio.
  - `User` has no bio column. The old `Profile` text did not survive the .NET migration, so it would have to come from the old MySQL data.
- **Public profile** (`profile.php?user=`, `profilered.php`):
  - Served at `/profile/{id}` or `/profile/{User_Name}`.
  - Shows the username, the email if shared, the join date, the display name and the bio.
- **Header account nav** (`includes/header.inc`): "Hi, name", logout, view and edit profile, and an admin link for admins.
- **Ban enforcement** (`includes/user_ban.php`): signs banned users out, and lifts timed bans with an email. The ban tables were not imported.
- Optional scheduled jobs (Cron Triggers):
  - Activation reminders (`includes/activatesend.php`).
  - A daily new-member count for staff (`includes/memberupdate.php`).

### Contributions with data already in D1

- **Guide notes, quotes, goofs and cultural references** (`epguides.php`, `guide.php`):
  - Any logged-in user can add one.
  - The author or an admin can edit it.
  - Each new entry emails the admins.
- **Author credit:** the old site showed "-UserName" under each guide entry, linked to the profile. The new guide page drops it, although `UserId` is stored.
- **Cast and guest stars** (`guide.php`): any logged-in user could add to or rewrite the lists.
- **Timeline events** (`timeline.php`, `addevent.php`, `editevent.php`): any logged-in user could add or edit an event. `Timeline.UserId` is stored.

### Contributions with no table in D1

Most of these were already dropped in the .NET versions. Decide whether to bring each one back:
- Character info edits, with "last modified by" credit (`charinfo.php`).
- Links directory (`links.php`, `addlink.php`, `link.php`, `report.php`): user-submitted links and categories, hit counts, and "Report Broken".
- Spoiler submission (`spoilers.php`, `spoilers/submit.php`).
- YouTube video submissions (`ytvid.php`, `youtube.php`).
- Audio, video and dialog clip uploads (`mediahost.php`).
- Avatar hosting (`avhosting.php`, `avhosting_modify.php`, `resize.php`): upload, resize, rename, copy and delete, with a 5 MB quota per user.
- DVD notes (the `dvdnote` type in `guide.php`).

### Admin user tools

The current admin only edits CMS pages and uses Cloudflare Access, not site accounts. From `admin/*.php`:
- **User management** (`users.php`): edit a user's name, email, password, active flag or activation key, or delete the user.
- **User levels** (`promote.php`), with an email to the user. This maps to `Role` and `UserRole`.
- **User bans** (`userbans.php`) with an expiry date, and **IP bans** (`ipbans.php`).
- **Members list** (`member.php`), with search and sorting.
- **Mass email by user level** (`email.php`).
- **Activation-reminder schedule** (`activate.php`).
- **Avatar hosting moderation** (`avhost.php`), only if avatar hosting comes back.
- Skip: the staff message area (`message.php`), an internal notice board.

### Already covered or not user features

- The feedback form (`suggest.php`) is replaced by `/Contact`.
- The trivia game and the userbar, avatar and signs galleries need no login.
- `fanfic/` was a separate site (kpfanfiction.com) with its own accounts.

## Live routes

- `/`, `/Guides`, `/Guides/{slug}`, `/Guides/{slug}/Transcript`
- `/Caps`, `/Caps/{slug}`, `/Caps/{slug}/{offset}`
- `/Timeline`, `/sitemap.xml`, `/robots.txt`
- `/Contact` (GET and POST), `/Donate`
- `/{page}`: CMS pages (`about`, `chat`, `privacy`, `terms`)
- `/Admin`, `/Admin/Pages`, `/Admin/Pages/new`, `/Admin/Pages/{id}` (Cloudflare Access only)
