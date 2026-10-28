/**
 * Screencap pages, ported from kpfw Views/Caps (EpListing, EpisodeCaps) and Views/Partials/CapsMenu.
 */

import { renderLayout } from "../layout";
import { escapeHtml } from "../html";
import { capsSections, threeDigitSlugs, type CapsEpisode } from "../data/capsList";

const CDN = "//cdn.kpfanworld.com";
export const CAPS_PER_PAGE = 100;

const totalCaps = capsSections.reduce((sum, s) => sum + s.episodes.reduce((n, e) => n + e.count, 0), 0);
const totalCapsLabel = totalCaps.toLocaleString("en-US");

function capsUrl(urlLabel: string): string {
	return `/Caps/${encodeURIComponent(urlLabel)}`;
}

export function renderCapsIndex(): string {
	const lists = capsSections
		.map(
			(section) => `
			<h2>${section.name}</h2>
			<div class="epsList">
				<ol class="cf">
					${section.episodes.map((e) => `<li><a href="${capsUrl(e.urlLabel)}">${escapeHtml(e.title)}</a></li>`).join("\n")}
				</ol>
			</div>`
		)
		.join("\n");

	return renderLayout({
		title: "Kim Possible Screencaps",
		meta: `<meta name="description" content="We have ${totalCapsLabel} Kim Possible screen shots, caps, memes, etc" />`,
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		<h1>Kim Possible Screen Caps</h1>
		<div class="screen-caps">
			<p>Keep checking back as we continue to add more episodes! We currently have ${totalCapsLabel} screen captures of Kim Possible, Ron Stoppable, Rufus, Dr. Drakken, Shego, and the rest of the gang!</p>
			<p>Don't see your favorite cap? The system we use takes a screenshot once every second, so we know it misses some great shots now and then. Request those <a href="/Contact">here</a> and watch for them!</p>
			<br />
			${lists}
		</div>
	</div>
</div>`,
	});
}

/** Image file number, padded per the CDN naming rules in kpfw CDNService and EpisodeCaps.cshtml. */
function imageNumber(episode: CapsEpisode, n: number): string {
	if (episode.urlLabel === "so-the-drama") return String(n);
	return String(n).padStart(threeDigitSlugs.includes(episode.urlLabel) ? 3 : 4, "0");
}

function renderMenu(episode: CapsEpisode, start: number): string {
	const items = [`<li>${start === 0 ? "1-100" : `<a href="${capsUrl(episode.urlLabel)}">1-100</a>`}</li>`];
	for (let i = CAPS_PER_PAGE; i < episode.count; i += CAPS_PER_PAGE) {
		const label = `${i}-${Math.min(i + CAPS_PER_PAGE, episode.count)}`;
		items.push(`<li>${start === i ? label : `<a href="${capsUrl(episode.urlLabel)}/${i}">${label}</a>`}</li>`);
	}
	return `
		<div class="menu">
			<ul class="lr cf">
				${items.join("\n")}
			</ul>
		</div>`;
}

const popupScript = `
<script>
	$(function () {
		$('.image-popup').magnificPopup({
			type: 'image',
			gallery: {
				enabled: true,
				navigateByImgClick: true,
				preload: [1, 1]
			},
			image: {
				tError: '<a href="%url%">The image #%curr%</a> could not be loaded.',
				titleSrc: function (item) {
					return item.el.attr('title') + '<small>by Kim Possible Fan World</small>';
				}
			},
			callbacks: {
				open: function () {
					dataLayer.push({ 'event': 'OpenModal', 'category': 'Caps', 'action': 'OpenModal', 'label': this.currItem.src, 'value': this.currItem.el[0].children[0].src });
				},
				change: function () {
					dataLayer.push({ 'event': 'ChangeModal', 'category': 'Caps', 'action': 'ChangeModal', 'label': this.currItem.src, 'value': this.currItem.el[0].children[0].src });
				}
			}
		});
	});
</script>`;

/**
 * @param start Offset of the first cap on this page (0, 100, 200, ...). Shows caps start+1 to start+100.
 * @param description Episode description from the guide, if the slugs match.
 */
export function renderCapsEpisode(episode: CapsEpisode, start: number, description: string, origin: string): string {
	const title = escapeHtml(episode.title);
	const base = `${CDN}/caps/${encodeURI(episode.cdnPath)}`;
	const end = Math.min(start + CAPS_PER_PAGE, episode.count);

	const thumbs: string[] = [];
	for (let i = start + 1; i <= end; i++) {
		const n = imageNumber(episode, i);
		thumbs.push(`<li>
						<a href="${base}/Image${n}.jpg" class="image-popup" title="${title}, https:${base}/Image${n}.jpg">
							<img src="${base}/thumbs/Image${n}_thumb.jpg" />
						</a>
					</li>`);
	}

	const menu = renderMenu(episode, start);

	return renderLayout({
		title: `${episode.title} Screen Captures`,
		meta: `<meta name="description" content="${escapeHtml(description)}" />
	<link rel="canonical" href="${origin}${capsUrl(episode.urlLabel)}" />`,
		body: `
<div class="interior cf" id="content">
	<div class="inner">
		<h1>Kim Possible Screen Caps</h1>
		<h2 style="text-align: center;">${title}</h2>
		<p>${escapeHtml(description)}</p>
		${menu}
		<div id="thumbList" style="max-width:900px;margin:0 auto;">
			<ul class="lr cf">
				${thumbs.join("\n")}
			</ul>
		</div>
		${menu}
	</div>
</div>`,
		scripts: popupScript,
	});
}
