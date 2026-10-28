/**
 * XML sitemap, ported from trunk App_Code/Sitemap.cs.
 * CMS pages come from the Page table instead of a hard-coded list.
 */

import { escapeHtml } from "../html";
import { capsSections } from "../data/capsList";
import type { EpisodeSummary } from "../data/episodes";

export function renderSitemap(origin: string, episodes: EpisodeSummary[], pageUrls: string[]): string {
	const paths = ["", "/Guides", "/Caps", "/Timeline", "/Contact", "/Donate", ...pageUrls.map((u) => `/${u}`)];

	for (const ep of episodes) {
		const guide = `/Guides/${encodeURIComponent(ep.UrlLabel)}`;
		paths.push(guide);
		if (ep.HasTranscript) paths.push(`${guide}/Transcript`);
	}
	for (const section of capsSections) {
		for (const ep of section.episodes) paths.push(`/Caps/${encodeURIComponent(ep.urlLabel)}`);
	}

	return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `<url><loc>${escapeHtml(origin + p)}</loc></url>`).join("\n")}
</urlset>
`;
}
