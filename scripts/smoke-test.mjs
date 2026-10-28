/**
 * Checks every page type and legacy redirect against a deployed (or local) site.
 *
 *   node scripts/smoke-test.mjs https://kpfanworld.<subdomain>.workers.dev
 *   node scripts/smoke-test.mjs http://127.0.0.1:8787
 *
 * Exits 1 if any check fails. Read-only: it only sends GET and HEAD requests.
 */

const base = (process.argv[2] ?? "").replace(/\/+$/, "");
if (!base) {
	console.error("Usage: node scripts/smoke-test.mjs <base-url>");
	process.exit(2);
}

/** [path, expected status, expected redirect path or text the body must contain] */
const checks = [
	["/", 200, "This Day in KP History"],
	["/Guides", 200, "Season 4"],
	["/guides/CRUSH", 200, "Basic Information"],
	["/Guides/crush/Transcript", 200, "Back to Crush Episode Guide"],
	["/Guides/nope", 302, "/Guides"],
	["/Guides/nope/Transcript", 302, "/Guides"],
	["/Caps", 200, "Season 1"],
	["/Caps/crush", 200, "Image0001_thumb.jpg"],
	["/Caps/crush/100", 200, "Image0101_thumb.jpg"],
	["/Caps/so-the-drama", 200, "Image1_thumb.jpg"],
	["/Caps/its-just-you", 200, "Image001_thumb.jpg"],
	["/Caps/Crush", 301, "/Caps/crush"],
	["/Caps/sink_or_swim.php", 301, "/Caps/sink-or-swim"],
	["/Caps/LL&S_Cross_Over", 301, "/Caps/ls-rufus"],
	["/Caps/graduation.php", 301, "/Caps/graduation-pt-1"],
	["/Caps/nope", 302, "/Caps"],
	["/Timeline", 200, "<h1>Timeline</h1>"],
	["/About", 200, "Staff Information"],
	["/chat", 200, "discord"],
	["/privacy", 200, "Privacy"],
	["/terms", 200, "Terms"],
	["/Contact", 200, "cf-turnstile"],
	["/Donate", 200, "Our goal for"],
	["/eplist", 301, "/Guides"],
	["/transcript", 301, "/Guides"],
	["/transcript/1", 301, "/Guides/crush/Transcript"],
	["/transcript/crush", 301, "/Guides/crush/Transcript"],
	["/chat.php", 301, "/Chat"],
	["/Guides/", 301, "/Guides"],
	["/Guides%E2%80%8B", 301, "/Guides"],
	["/nope", 404, "wasn't found"],
	["/nope.php", 404, "wasn't found"],
	["/Admin", 403, null],
	["/Admin/Pages", 403, null],
	["/sitemap.xml", 200, "<urlset"],
	["/robots.txt", 200, "Sitemap:"],
];

let failures = 0;
for (const [path, status, expect] of checks) {
	const response = await fetch(base + path, { redirect: "manual" });
	const problems = [];
	if (response.status !== status) problems.push(`status ${response.status}, expected ${status}`);

	if (expect && status >= 300 && status < 400) {
		const location = response.headers.get("location") ?? "";
		const target = location.startsWith(base) ? location.slice(base.length) : location;
		if (target !== expect) problems.push(`location "${location}", expected "${expect}"`);
	} else if (expect) {
		const body = await response.text();
		if (!body.includes(expect)) problems.push(`body missing "${expect}"`);
	}
	if (path !== "/robots.txt" && !response.headers.get("strict-transport-security")) problems.push("no HSTS header");

	if (problems.length) failures++;
	console.log(`${problems.length ? "FAIL" : "ok  "}  ${status}  ${path}${problems.length ? "  <- " + problems.join("; ") : ""}`);
}

console.log(`\n${checks.length - failures}/${checks.length} checks passed.`);
process.exit(failures ? 1 : 0);
