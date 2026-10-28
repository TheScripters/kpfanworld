/**
 * Timeline and CMS pages, ported from kpfw Views/Timeline/Index.cshtml and Views/Page/Index.cshtml.
 */

import { renderLayout } from "../layout";
import { escapeHtml } from "../html";
import { renderMarkdown } from "../markdown";
import type { TimelineEntry } from "../data/timeline";
import type { ContentPage } from "../data/pages";

export function renderTimelinePage(entries: TimelineEntry[]): string {
	const format = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", year: "numeric", timeZone: "UTC" });
	const items = entries
		.map((e) => `<li>${format.format(new Date(e.Date.slice(0, 10) + "T00:00:00Z"))}: ${escapeHtml(e.Message)}</li>`)
		.join("\n");

	return renderLayout({
		title: "Timeline",
		body: `
<div class="interior cf" id="content">
	<div class="inner cf">
		<h1>Timeline</h1>
		<ul style="list-style:none;">
			${items}
		</ul>
	</div>
</div>`,
	});
}

/** Page content is Markdown written by admins; raw HTML in it is passed through, as in the legacy site. */
export function renderContentPage(page: ContentPage): string {
	return renderLayout({
		title: page.Name,
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		${renderMarkdown(page.Content ?? "")}
	</div>
</div>`,
	});
}
