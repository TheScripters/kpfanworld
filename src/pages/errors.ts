/**
 * Error pages, ported from kpfw Views/Error/PageNotFound.cshtml and Views/Home/Error.cshtml.
 */

import { renderLayout } from "../layout";
import { escapeHtml, htmlResponse } from "../html";

export function notFoundResponse(path: string): Response {
	const html = renderLayout({
		title: "Page Not Found",
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		<h1>Oops!</h1>
		<p>That page (${escapeHtml(path)}) wasn't found. It might be a really old link that has been moved or died.</p>
		<p>If you think this is in error, let us know by emailing us at <a href="mailto:contact@kpfanworld.com">contact@kpfanworld.com</a> or filling out our <a href="/Contact">contact form</a>.</p>
		<p>We apologize for the inconvenience!</p>
	</div>
</div>`,
	});
	return htmlResponse(html, 404, "no-store");
}

/** Generic error page. Never includes exception details. */
export function errorResponse(status = 500): Response {
	const html = renderLayout({
		title: "Error",
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		<h1>Error ${status}</h1>
		<p>That's an error</p>
	</div>
</div>`,
	});
	return htmlResponse(html, status, "no-store");
}
