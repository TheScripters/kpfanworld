# Migration status

Port of Kim Possible Fan World from ASP.NET (kpfw Core + trunk WebForms) to a Cloudflare Worker + D1.

## Phases

| # | Phase | Estimate | Status |
|---|---|---|---|
| 1 | Foundation: router, Markdown, layout from the real site | 1–1.5 d | ✅ Done |
| 2 | Data: D1 schema copied from the kpfw `DataContext`, SQL Server import | 2–3 d | ✅ Done locally. Remote import not run yet |
| 3 | Public pages: guides, transcripts, caps, timeline, CMS pages, redirects, sitemap | 3–5 d | ✅ Done |
| 4 | Forms and email: contact (Turnstile + honeypot), donate, error reports | 1.5–2 d | Not started |
| 5 | Admin: page editor behind Cloudflare Access | 1.5–2.5 d | Not started |
| 6 | Cutover: secrets, domain, legacy URL checks | 1–2 d | Not started |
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

## Live routes

- `/`, `/Guides`, `/Guides/{slug}`, `/Guides/{slug}/Transcript`
- `/Caps`, `/Caps/{slug}`, `/Caps/{slug}/{offset}`
- `/Timeline`, `/sitemap.xml`, `/robots.txt`
- `/{page}`: CMS pages (`about`, `chat`, `privacy`, `terms`)
- Not built yet: `/Contact` and `/Donate` (phase 4).
