/**
 * Episode guide pages, ported from kpfw Views/Episode (EpisodeIndex, Episode, EpisodeTranscript).
 */

import { renderLayout } from "../layout";
import { escapeHtml } from "../html";
import { nl2br, renderMarkdown } from "../markdown";
import { season1, season2, season3, season4 } from "../data/capsList";
import { seasonOf, splitNames, type Episode, type EpisodeExtras, type EpisodeSummary } from "../data/episodes";

const capsBySeason = [season1, season2, season3, season4];

/** Caps page slug for an episode, if its season's caps list has a matching slug (same rule as the legacy controller). */
export function capsUrlFor(episode: Pick<Episode, "UrlLabel" | "ProductionNumber">): string | undefined {
	const list = capsBySeason[seasonOf(episode.ProductionNumber) - 1];
	return list?.find((c) => c.urlLabel === episode.UrlLabel)?.urlLabel;
}

/** Formats a stored 'YYYY-MM-DD HH:MM:SS' date. */
function formatDate(value: string, day: "numeric" | "2-digit"): string {
	return new Intl.DateTimeFormat("en-US", { month: "long", day, year: "numeric", timeZone: "UTC" }).format(new Date(value.slice(0, 10) + "T00:00:00Z"));
}

function guideUrl(urlLabel: string): string {
	return `/Guides/${encodeURIComponent(urlLabel)}`;
}

export function renderGuideIndex(episodes: EpisodeSummary[]): string {
	const seasons = [...new Set(episodes.map((e) => seasonOf(e.ProductionNumber)))].sort((a, b) => a - b);

	const tables = seasons
		.map(
			(season) => `
		<h2>Season ${season}</h2>
		<p class="hint">
			<img src="//cdn.kpfanworld.com/images/swipe-icon.png" /><span>Swipe/scroll to view table.</span>
		</p>
		<div class="chart">
			<div class="chart-wrap">
				<table>
					<tr class="head">
						<th>Ep.</th>
						<th>Ep. Title</th>
						<th>Air Date</th>
						<th>Prod. #</th>
					</tr>
					${episodes
						.filter((e) => seasonOf(e.ProductionNumber) === season)
						.map(
							(e) => `<tr>
						<td>${e.Number}</td>
						<td><a href="${guideUrl(e.UrlLabel)}">${escapeHtml(e.Title)}</a></td>
						<td>${formatDate(e.AirDate, "2-digit")}</td>
						<td>${escapeHtml(e.ProductionNumber)}</td>
					</tr>`
						)
						.join("\n")}
				</table>
			</div>
		</div>`
		)
		.join("\n");

	return renderLayout({
		title: "Episode List",
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		<h1>Guides</h1>
		${tables}
	</div>
</div>`,
	});
}

/** Comma-joined names, each linked to IMDb when a CrewLink exists. */
function crewHtml(value: string | null, crewLinks: Map<string, string>): string {
	return splitNames(value)
		.map((name) => {
			const id = crewLinks.get(name.toLowerCase());
			const safe = escapeHtml(name);
			return id ? `<a href="//www.imdb.com/name/nm${escapeHtml(id)}/" target="_blank" rel="nofollow">${safe}</a>` : safe;
		})
		.join(", ");
}

function extrasSection(heading: string, items: string[]): string {
	const body =
		items.length === 0
			? `<p style="font-style:italic;">Sorry, nothing has been provided for this episode yet. <a href="/Contact">Contact us</a> for suggestions!</p>`
			: items
					.map(
						(text) => `<div style="border-bottom:1px dashed #444;padding: 5px 0;">
			<p>${renderMarkdown(nl2br(text))}</p>
		</div>`
					)
					.join("\n");
	return `
		<h2>${heading}</h2>
		${body}`;
}

export function renderGuideDetail(episode: Episode, extras: EpisodeExtras, crewLinks: Map<string, string>): string {
	const title = escapeHtml(episode.Title);
	const capsUrl = capsUrlFor(episode);
	const hasTranscript = !!episode.Transcript?.trim();

	const links = [
		hasTranscript ? `<a href="${guideUrl(episode.UrlLabel)}/Transcript">${title} Transcript</a>` : "",
		capsUrl ? `<a href="/Caps/${encodeURIComponent(capsUrl)}">${title} Screencaps</a>` : "",
	]
		.filter(Boolean)
		.join("&nbsp;|&nbsp;");

	return renderLayout({
		title: `${episode.Title} Episode Guide`,
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		<h1>${title}</h1>
		<h2>Basic Information</h2>

		<p><strong>Description:</strong> ${escapeHtml(episode.Description)}</p>
		<p><strong>Director:</strong> ${crewHtml(episode.Director, crewLinks)}</p>
		<p><strong>Writer:</strong> ${crewHtml(episode.Writer, crewLinks)}</p>
		<p><strong>Producer:</strong> ${crewHtml(episode.Producer, crewLinks)}</p>
		<p><strong>Studio:</strong> ${escapeHtml(episode.Studio ?? "")}</p>
		<p><strong>Executive Producer:</strong> ${crewHtml(episode.ExecutiveProducer, crewLinks)}</p>
		<p><strong>Air Date:</strong> ${formatDate(episode.AirDate, "numeric")}</p>
		<p><strong>Season:</strong> Season ${seasonOf(episode.ProductionNumber)}</p>
		<p><strong>Production Number:</strong> ${escapeHtml(episode.ProductionNumber)}</p>

		<p>${links}</p>

		<h2>Cast</h2>
		<p><strong>Regular Cast:</strong> ${crewHtml(episode.Stars, crewLinks)}</p>
		<p><strong>Guest Cast:</strong> ${crewHtml(episode.GuestStars, crewLinks)}</p>
		${extrasSection("Notes", extras.notes)}
		${extrasSection("Quotes", extras.quotes)}
		${extrasSection("Goofs", extras.goofs)}
		${extrasSection("Cultural References", extras.culturals)}
	</div>
</div>`,
	});
}

export function renderTranscript(episode: Episode): string {
	const title = escapeHtml(episode.Title);
	const capsUrl = capsUrlFor(episode);

	return renderLayout({
		title: `${episode.Title} Episode Transcript`,
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		<h1>${title}</h1>
		<a href="${guideUrl(episode.UrlLabel)}">&laquo; Back to ${title} Episode Guide</a>
		${capsUrl ? `&nbsp;|&nbsp;<a href="/Caps/${encodeURIComponent(capsUrl)}">${title} Screencaps </a>` : ""}

		${renderMarkdown(nl2br(episode.Transcript ?? ""))}
	</div>
</div>`,
	});
}
