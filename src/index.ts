import { Router } from "./router";
import { htmlResponse } from "./html";
import { legacyRedirect, redirect, resolveCapsSlug } from "./redirects";
import { renderHomePage } from "./pages/home";
import { errorResponse, notFoundResponse } from "./pages/errors";
import { renderGuideDetail, renderGuideIndex, renderTranscript } from "./pages/guides";
import { renderCapsEpisode, renderCapsIndex } from "./pages/caps";
import { renderContentPage, renderTimelinePage } from "./pages/content";
import { renderSitemap } from "./pages/sitemap";
import { getTimelineForDay, listTimeline } from "./data/timeline";
import { getCrewLinks, getEpisodeByUrlLabel, getEpisodeDescription, getEpisodeExtras, getEpisodeUrlLabelById, listEpisodes } from "./data/episodes";
import { findCapsEpisode } from "./data/capsList";
import { getPage, listPageUrls } from "./data/pages";

/** Decodes a URL path segment; returns the raw value if it is not valid percent-encoding. */
function decodeSegment(value: string | undefined): string {
	if (!value) return "";
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}

const router = new Router()
	.get("/", async ({ env }) => {
		const today = new Date();
		return htmlResponse(renderHomePage(today, await getTimelineForDay(env.DB, today)));
	})

	.get("/Guides", async ({ env }) => htmlResponse(renderGuideIndex(await listEpisodes(env.DB))))
	.get("/Guides/:episode", async ({ env, url, params }) => {
		const episode = await getEpisodeByUrlLabel(env.DB, decodeSegment(params.episode));
		if (!episode) return redirect(url, "/Guides", 302);
		const [extras, crewLinks] = await Promise.all([getEpisodeExtras(env.DB, episode.Id), getCrewLinks(env.DB)]);
		return htmlResponse(renderGuideDetail(episode, extras, crewLinks));
	})
	.get("/Guides/:episode/Transcript", async ({ env, url, params }) => {
		const episode = await getEpisodeByUrlLabel(env.DB, decodeSegment(params.episode));
		if (!episode) return redirect(url, "/Guides", 302);
		if (!episode.Transcript?.trim()) return redirect(url, `/Guides/${encodeURIComponent(episode.UrlLabel)}`, 302);
		return htmlResponse(renderTranscript(episode));
	})

	.get("/Caps", () => htmlResponse(renderCapsIndex()))
	.get("/Caps/:episode/:start(\\d+)?", async ({ env, url, params }) => {
		const resolved = resolveCapsSlug(decodeSegment(params.episode), (slug) => !!findCapsEpisode(slug));
		if ("redirect" in resolved) return redirect(url, resolved.redirect);

		const episode = findCapsEpisode(resolved.slug);
		if (!episode) {
			console.log("Unknown caps URL:", url.pathname);
			return redirect(url, "/Caps", 302);
		}
		const description = (await getEpisodeDescription(env.DB, episode.urlLabel)) ?? "";
		return htmlResponse(renderCapsEpisode(episode, Number(params.start ?? 0), description, url.origin));
	})

	.get("/Timeline", async ({ env }) => htmlResponse(renderTimelinePage(await listTimeline(env.DB))))

	.get("/sitemap.xml", async ({ env, url }) => {
		const [episodes, pageUrls] = await Promise.all([listEpisodes(env.DB), listPageUrls(env.DB)]);
		return new Response(renderSitemap(url.origin, episodes, pageUrls), {
			headers: { "content-type": "application/xml; charset=utf-8", "cache-control": "public, max-age=3600" },
		});
	})

	// Old transcript links: /transcript/{episode id} (kpfw) or /transcript/{slug} (trunk).
	.get("/transcript", ({ url }) => redirect(url, "/Guides"))
	.get("/transcript/:episode", async ({ env, url, params }) => {
		const value = decodeSegment(params.episode);
		const urlLabel = /^\d+$/.test(value) ? await getEpisodeUrlLabelById(env.DB, Number(value)) : value;
		return redirect(url, urlLabel ? `/Guides/${encodeURIComponent(urlLabel)}/Transcript` : "/Guides");
	})

	// CMS catch-all (About, Chat, privacy, terms, ...). Like the legacy route, paths containing a dot never match.
	.get("/:path+", async ({ env, url }) => {
		const path = decodeSegment(url.pathname.slice(1));
		if (path.includes(".")) return notFoundResponse(url.pathname);
		const page = await getPage(env.DB, path);
		return page ? htmlResponse(renderContentPage(page)) : notFoundResponse(url.pathname);
	});

export default {
	async fetch(request, env, ctx): Promise<Response> {
		const url = new URL(request.url);
		try {
			const redirect = legacyRedirect(url);
			if (redirect) return redirect;

			const response = await router.handle(request, env, ctx);
			return response ?? notFoundResponse(url.pathname);
		} catch (error) {
			console.error("Request error:", error);
			return errorResponse(500);
		}
	},
} satisfies ExportedHandler<Env>;
