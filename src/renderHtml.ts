import { generateStylesheetLinks, generateScriptTags, generateMetaLinks } from "./assets";

/**
 * Legacy render function - kept for backward compatibility
 * For new implementations, use pageTemplates from pageRenderer.ts
 */
export function renderHtml(content: string): string {
	return `
    <!DOCTYPE html>
    <html lang="en">
      <head>
        <meta charset="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Kim Possible Fan World - D1 Data</title>
        ${generateMetaLinks()}
        ${generateStylesheetLinks()}
        <style>
          body { font: 16px arial, sans-serif; background: #202020; color: #fff; }
          pre { background: #000; padding: 15px; border-radius: 4px; overflow-x: auto; }
        </style>
      </head>
      <body>
        <header class="full">
          <div class="inner">
            <h1>Kim Possible Fan World - Database</h1>
          </div>
        </header>
        <main class="full">
          <div class="inner">
            <h2>Database Contents</h2>
            <pre><code>&gt; SELECT * FROM comments LIMIT 3;<br>${escapeHtml(content)}</code></pre>
          </div>
        </main>
        ${generateScriptTags()}
      </body>
    </html>
  `;
}

/**
 * Escape HTML special characters for safe display
 */
function escapeHtml(unsafe: string): string {
	return unsafe
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/>/g, "&gt;")
		.replace(/"/g, "&quot;")
		.replace(/'/g, "&#039;");
}
