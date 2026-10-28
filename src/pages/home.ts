/**
 * Home page, ported from kpfw Views/Home/Home.cshtml.
 */

import { renderLayout } from "../layout";
import { escapeHtml } from "../html";
import { themeSongHtml } from "./themeSong";

export interface TimelineItem {
	year: number;
	message: string;
}

const meta = `
	<meta name="keywords" content="Kim Possible, KP, Ron Stoppable, Rufus, Drakken,Shego, Fan World, Fanvideo, userbars, Dementor, spoilers, season 4, character info, chronology, music videos, avatars, trivia, screen caps, episode guides, screen captures, kim possible images" />
	<meta name="description" content="KP Fan World is the ultimate Kim Possible fan site with the largest collection of screen captures, userbars, episode recaps, and much more" />
	<meta property="fb:app_id" content="259248461148058" />`;

const news = [
	{
		date: "2/7/2018",
		html: `Disney announced a live-action <i>Kim Possible</i> movie on social media outlets <a href="https://www.facebook.com/KimPossible/photos/a.508999215777363.124999.456957587648193/1851072248236713/?type=3" target="_blank">Facebook</a> and <a href="https://twitter.com/DisneyChannel/status/961238130174160896" target="_blank">Twitter</a>`,
	},
	{
		date: "10/5/2017",
		html: `The second half of season 4 is now online! That completes our general library. Contact us to request a screen cap we may have missed! We'll be adding a few of our own.`,
	},
	{
		date: "9/10/2017",
		html: `The first half of season 4 is now online, bringing our total screencap count to over 100,000! Check it all out <a href="/caps">here</a>.`,
	},
	{
		date: "9/4/2017",
		html: `Season 4 opening titles are now online! Check them <a href="/caps/season-4-opening">here</a>.`,
	},
	{
		date: "9/2/2017",
		html: `Season 3 has been completed! Check out our library of over 89,000 screencaps <a href="/caps">here</a>.`,
	},
];

function renderTimeline(timeline: TimelineItem[]): string {
	if (timeline.length === 0) {
		return `
					<div class="no-details">
						<p>There are no KP events today.</p>
					</div>`;
	}
	return `
					<ul>
						${timeline.map((item) => `<li>${item.year} -- ${escapeHtml(item.message)}</li>`).join("\n")}
					</ul>`;
}

/**
 * @param today Date shown under "This Day in KP History".
 * @param timeline Timeline rows matching today's month and day.
 */
export function renderHomePage(today: Date, timeline: TimelineItem[]): string {
	const todayLabel = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", timeZone: "UTC" }).format(today);

	return renderLayout({
		title: "Home",
		meta,
		body: `
<section class="welcome" id="content">
	<div class="inner cf">
		<div class="kp">
			<img src="//cdn.kpfanworld.com/images/kp1.png" alt="" />
		</div>
		<div class="intro">
			<h2>Welcome to Kim Possible Fan World!</h2>
			<p>Kim Possible Fan World is the biggest site for information on the show. We have the biggest collection of resources available. Sign up to help contribute more information.</p>
			<p>Follow us on Facebook for updates as we work on making it great again!</p>
			<div class="btn">
				<a href="https://www.facebook.com/kpfanworld" target="_blank">Follow Us!</a>
			</div>
		</div>
	</div>
</section>
<!--end welcome-->

<section class="color-cta">
	<div class="inner cf">
		<h2>We Need Your Help</h2>
		<p>Donating will guarantee that we can keep the site online for years to come. We don't ask for much but every little bit helps.</p>
		<div class="btn">
			<a href="/donate" style="font-style: italic; text-decoration: none; color: #0f0; font-family: 'Vipnagorgialla'">DONATE</a>
		</div>
	</div>
</section>
<!-- end color cta-->

<section class="bottom">
	<div class="inner cf">
		<div class="half">
			<div class="today lr cf">
				<hgroup>
					<h2>This Day in KP History</h2>
					<h4>${todayLabel}</h4>
				</hgroup>
				${renderTimeline(timeline)}
			</div>
			<div class="news lr cf">
				<h2>News &amp; Media</h2>
				<ul>
					${news
						.map(
							(item) => `<li>
						<hgroup>
							<h6>${item.date}</h6>
						</hgroup>
						<p>${item.html}</p>
					</li>`
						)
						.join("\n")}
				</ul>
			</div>
		</div>
		<div class="half song">${themeSongHtml}		</div>
	</div>
</section>`,
	});
}
