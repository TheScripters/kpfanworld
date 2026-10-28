/**
 * Legacy URL redirects that need no database lookup.
 * Ported from trunk Global.asax (Application_BeginRequest) and kpfw CapsController / Services/RedirectTable.cs.
 */

/** Redirects to a path on this site. Response.redirect needs an absolute URL, so `target` is resolved against `url`. */
export function redirect(url: URL, target: string, status: 301 | 302 | 303 = 301): Response {
	return Response.redirect(new URL(target, url).toString(), status);
}

/** Returns a redirect for old or malformed URLs, or null when none applies. */
export function legacyRedirect(url: URL): Response | null {
	const path = url.pathname;

	// Links pasted with zero-width spaces (trunk Global.asax).
	if (/%E2%80%8B/i.test(path)) {
		return redirect(url, path.replace(/%E2%80%8B/gi, "") + url.search);
	}

	// Canonical URLs have no trailing slash.
	if (path.length > 1 && path.endsWith("/")) {
		return redirect(url, path.replace(/\/+$/, "") + url.search);
	}

	const lower = path.toLowerCase();
	if (lower === "/eplist") return redirect(url, "/Guides");
	if (lower.includes("chat.php")) return redirect(url, "/Chat");

	return null;
}

/** Old caps slugs (kpfw Services/RedirectTable.cs). Targets starting with "/" are site paths; others are caps slugs. */
const capsRedirects: Record<string, string> = {
	"LL&S_Cross_Over": "ls-rufus",
	"graduation.php": "graduation-pt-1",
	"robots.txt": "/robots.txt",
};

export type CapsSlugResolution = { redirect: string } | { slug: string };

/**
 * Resolves a /Caps/{slug} segment the way kpfw CapsController did:
 * redirect table first, then old "some_episode.php" style slugs become "some-episode" (301).
 * `isKnown` checks a candidate slug against the caps catalogue.
 * Unlike the legacy code, a slug that only differs by case also gets a 301 to the canonical slug.
 */
export function resolveCapsSlug(raw: string, isKnown: (slug: string) => boolean): CapsSlugResolution {
	const mapped = capsRedirects[raw];
	if (mapped) return { redirect: mapped.startsWith("/") ? mapped : `/Caps/${mapped}` };

	let slug = raw;
	const lower = raw.toLowerCase();
	if (lower.includes("_") && !lower.includes("veiwpic")) {
		slug = lower.replace(/\.php/g, "").replace(/_/g, "-");
	} else if (!isKnown(raw) && isKnown(lower)) {
		slug = lower;
	}

	if (slug !== raw && isKnown(slug)) return { redirect: `/Caps/${slug}` };
	return { slug };
}
