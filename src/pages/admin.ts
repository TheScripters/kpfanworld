/**
 * Admin control panel, ported from trunk Admin/Default.aspx and Admin/Pages.aspx (page list, add, edit).
 * Like trunk, there is no delete. Every route here sits behind requireAdmin (src/access.ts).
 */

import { renderLayout } from "../layout";
import { escapeHtml, htmlResponse } from "../html";
import { redirect } from "../redirects";
import type { AccessIdentity } from "../access";
import { createPage, getPageById, listPages, pageUrlTaken, updatePage, type ContentPage } from "../data/pages";

const CDN = "//cdn.kpfanworld.com";

/** First path segments that belong to real routes, so a CMS page there would never be reachable. */
const RESERVED_SEGMENTS = new Set(["admin", "guides", "caps", "timeline", "contact", "donate", "transcript", "eplist", "sitemap.xml", "robots.txt"]);

function adminResponse(identity: AccessIdentity, title: string, body: string, options: { scripts?: string; status?: number } = {}): Response {
	const html = renderLayout({
		title,
		meta: `<meta name="robots" content="noindex, nofollow" />`,
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		<p style="font-size:0.8em;"><a href="/Admin">ACP Home</a> | <a href="/Admin/Pages">Pages</a> <span style="float:right;">Signed in as ${escapeHtml(identity.email)}</span></p>
		${body}
	</div>
</div>`,
		scripts: options.scripts,
	});
	return htmlResponse(html, options.status ?? 200, "no-store");
}

export function adminHomeResponse(identity: AccessIdentity): Response {
	return adminResponse(
		identity,
		"Admin Control Panel",
		`<h1>Admin Control Panel</h1>
		<ul>
			<li><a href="/Admin/Pages">Page Management</a></li>
		</ul>`
	);
}

export async function adminPageListResponse(env: Env, identity: AccessIdentity): Promise<Response> {
	const pages = await listPages(env.DB);
	const rows = pages
		.map(
			(p) => `<tr>
					<td>${escapeHtml(p.Name)}</td>
					<td><a href="/${escapeHtml(p.Url)}" target="_blank">/${escapeHtml(p.Url)}</a></td>
					<td><a href="/Admin/Pages/${p.Id}">Edit</a></td>
				</tr>`
		)
		.join("\n");

	return adminResponse(
		identity,
		"Page Management",
		`<h1>Page Management</h1>
		<div class="btn"><a href="/Admin/Pages/new">Add Page</a></div>
		<div class="chart">
			<div class="chart-wrap">
				<table>
					<tr class="head"><th>Name</th><th>URL</th><th></th></tr>
					${rows}
				</table>
			</div>
		</div>`
	);
}

interface EditorState {
	id: number | null;
	page: ContentPage;
	errors?: string[];
	saved?: boolean;
}

const editorScripts = `
<script src="${CDN}/js/simplemde/simplemde.min.js" type="text/javascript"></script>
<link rel="stylesheet" href="${CDN}/js/simplemde/simplemde.min.css" type="text/css" />
<script type="text/javascript">
	document.addEventListener("DOMContentLoaded", function () {
		new SimpleMDE({ element: document.getElementById("Content"), forceSync: true, spellChecker: false });
	});
</script>
<style>
	.mdEditor { background-color: #eee; color: #000; }
</style>`;

function editorResponse(identity: AccessIdentity, state: EditorState, status = 200): Response {
	const { id, page, errors = [], saved } = state;
	const action = id === null ? "/Admin/Pages/new" : `/Admin/Pages/${id}`;
	const value = (v: string | null) => escapeHtml(v ?? "");

	return adminResponse(
		identity,
		id === null ? "Add Page" : `Edit ${page.Name}`,
		`<h1>Add/Edit Page</h1>
		${saved ? `<p><strong>Saved.</strong> <a href="/${escapeHtml(page.Url)}" target="_blank">View /${escapeHtml(page.Url)}</a></p>` : ""}
		${errors.length ? `<div class="error validation-summary-errors"><ul>${errors.map((e) => `<li>${escapeHtml(e)}</li>`).join("")}</ul></div>` : ""}
		<form method="post" action="${action}">
			<div class="item cf">
				<div class="fifteeni r"><label for="Name">Page Name: <span class="req">*</span></label></div>
				<div class="halfi"><input id="Name" name="Name" type="text" maxlength="150" required value="${value(page.Name)}" /></div>
			</div>
			<div class="item cf">
				<div class="fifteeni r"><label for="Title">Title: <span class="req">*</span></label></div>
				<div class="halfi"><input id="Title" name="Title" type="text" required value="${value(page.Title)}" /></div>
			</div>
			<div class="item cf">
				<div class="fifteeni r"><label for="Url">URL: <span class="req">*</span></label></div>
				<div class="halfi"><input id="Url" name="Url" type="text" maxlength="150" required value="${value(page.Url)}" placeholder="e.g. about" /></div>
			</div>
			<div class="item cf">
				<div class="fifteeni r"><label for="Content">Content (Markdown):</label></div>
				<div class="eightyfivei mdEditor"><textarea id="Content" name="Content">${value(page.Content)}</textarea></div>
			</div>
			<div class="actions cf">
				<input type="submit" value="Save" />
				<a href="/Admin/Pages">Cancel</a>
			</div>
		</form>`,
		{ scripts: editorScripts, status }
	);
}

export async function adminPageEditorResponse(env: Env, identity: AccessIdentity, url: URL, id: number | null): Promise<Response> {
	if (id === null) return editorResponse(identity, { id, page: { Name: "", Url: "", Title: "", Content: "" } });
	const page = await getPageById(env.DB, id);
	if (!page) return redirect(url, "/Admin/Pages", 302);
	return editorResponse(identity, { id, page, saved: url.searchParams.has("saved") });
}

/** Trims slashes and whitespace from a page URL as typed. */
function normalizeUrl(value: string): string {
	return value.trim().replace(/^\/+|\/+$/g, "");
}

async function validate(env: Env, page: ContentPage, id: number | null): Promise<string[]> {
	const errors: string[] = [];
	if (!page.Name.trim()) errors.push("Page Name is required.");
	if (!page.Title.trim()) errors.push("Title is required.");
	if (!page.Url) {
		errors.push("Page URL is required.");
	} else if (!/^[A-Za-z0-9_-]+(\/[A-Za-z0-9_-]+)*$/.test(page.Url)) {
		errors.push("Page URL may only use letters, numbers, dashes, underscores and slashes between words. Dots are not allowed.");
	} else if (RESERVED_SEGMENTS.has(page.Url.split("/")[0].toLowerCase())) {
		errors.push(`Page URL cannot start with "${page.Url.split("/")[0]}"; that path belongs to another part of the site.`);
	} else if (await pageUrlTaken(env.DB, page.Url, id)) {
		errors.push(`Another page already uses the URL "${page.Url}".`);
	}
	return errors;
}

export async function handleAdminPageSave(request: Request, env: Env, identity: AccessIdentity, url: URL, id: number | null): Promise<Response> {
	const origin = request.headers.get("Origin");
	if (origin && origin !== url.origin) return new Response("Forbidden", { status: 403 });

	if (id !== null && !(await getPageById(env.DB, id))) return redirect(url, "/Admin/Pages", 302);

	const data = await request.formData();
	const field = (name: string) => {
		const v = data.get(name);
		return typeof v === "string" ? v : "";
	};
	const page: ContentPage = {
		Name: field("Name").trim(),
		Title: field("Title").trim(),
		Url: normalizeUrl(field("Url")),
		Content: field("Content"),
	};

	const errors = await validate(env, page, id);
	if (errors.length) return editorResponse(identity, { id, page, errors }, 400);

	let savedId: number;
	if (id === null) {
		savedId = await createPage(env.DB, page);
	} else {
		await updatePage(env.DB, id, page);
		savedId = id;
	}
	console.log(`Admin ${identity.email} saved page ${savedId} (/${page.Url})`);
	return redirect(url, `/Admin/Pages/${savedId}?saved=1`, 303);
}
