# Kim Possible Fan World

Cloudflare Worker + D1 version of kpfanworld.com. It replaces two legacy .NET sites:

- `C:\Websites\kpfw`: ASP.NET Core 8 + EF Core + SQL Server. This is the main source.
- `C:\Websites\adamh-us\kpfanworld.com\trunk`: ASP.NET WebForms. It is used for the features the Core site lacks.

The port is in progress. See [MIGRATION_SUMMARY.md](MIGRATION_SUMMARY.md) for status.

## Layout

```
src/
├── index.ts          Worker entry point and route table
├── router.ts         Small URLPattern router (case-insensitive paths)
├── layout.ts         Site layout, ported from kpfw Views/Master.cshtml
├── styles.ts         Critical CSS inlined in <head>
├── html.ts           escapeHtml, htmlResponse
├── redirects.ts      Legacy URL redirects
├── markdown.ts       Markdown rendering with the Markdig extensions the content uses (attributes, heading ids, cap embeds)
├── data/             D1 queries and the caps catalogue (from kpfw Models/EpCapsList.cs)
└── pages/            One module per page (home, guides, caps, content, sitemap, errors)
public/               Static files served before the Worker (robots.txt)
migrations/           D1 migrations
scripts/              Legacy SQL Server export and import check (PowerShell)
```

All site assets (CSS, JS, fonts, images, screencaps) are served from `cdn.kpfanworld.com`, which runs on Cloudflare R2. `public/` only holds root files such as `robots.txt`.

## Development

```bash
npm install
```

Copy `.dev.vars.example` to `.dev.vars`. It sets Cloudflare's Turnstile test keys and logs email to the console instead of sending it. To use `/Admin` locally, uncomment `ADMIN_AUTH=dev`; in production, `/Admin` requires Cloudflare Access.

```bash
npm run dev
```

`npm run dev` applies D1 migrations locally, then starts `wrangler dev` on http://localhost:8787.

```bash
npm run check
```

`npm run check` type-checks and does a dry-run deploy.

## Importing legacy data

The content lives in the legacy kpfw SQL Server database. `scripts/export-sqlserver.ps1` turns it into a SQL file for D1. Re-running an import replaces the data.

1. Export the database. The output goes to `.data/import/` as numbered part files of about 250 KB each, because the local D1 runtime fails on multi-megabyte files. Git ignores `.data/` because it contains user emails and password hashes.

   ```bash
   pwsh scripts/export-sqlserver.ps1 -ConnectionString "Server=...;Database=kpfw;..."
   ```

2. Load the part files into the local D1 database. Add `-Remote` to load into production.

   ```bash
   pwsh scripts/import-d1.ps1
   ```

3. Check that the D1 row counts match the source. Add `-Remote` to check production.

   ```bash
   pwsh scripts/verify-import.ps1
   ```

## Deploy

```bash
npm run deploy
```

`predeploy` applies D1 migrations to the remote `kpfw` database first.

## Contributing

All contributions are welcome. Start with creating an issue and go from there. Explain what the issue is. If you want to submit a pull request, reference the issue and explain what's being fixed and how. Be sure to include comments in your code.

Come chat with us: [https://kpfw.me/chat](https://kpfw.me/chat)

Check out announcements in the #announcement channel. We will be announcing changes there.
