/**
 * Donate page, ported from kpfw Views/Donate/Index.cshtml.
 * The legacy controller read DonationGoal and DonationGoalYear but the view hard-coded "$100" and "2025".
 * This port uses the settings, with these fallbacks when a row is missing:
 * goal 100, year = current year, earned 0 (DonationEarned is a new optional setting).
 */

import { renderLayout } from "../layout";
import { escapeHtml } from "../html";

export interface DonationGoal {
	goal: number;
	year: string;
	earned: number;
}

export function donationGoalFrom(settings: Map<string, string>, today: Date): DonationGoal {
	const number = (name: string, fallback: number) => {
		const value = Number(settings.get(name));
		return Number.isFinite(value) && settings.has(name) ? value : fallback;
	};
	return {
		goal: number("DonationGoal", 100),
		year: settings.get("DonationGoalYear") ?? String(today.getUTCFullYear()),
		earned: number("DonationEarned", 0),
	};
}

function dollars(amount: number): string {
	return "$" + amount.toLocaleString("en-US", { maximumFractionDigits: 2 });
}

export function renderDonatePage({ goal, year, earned }: DonationGoal): string {
	return renderLayout({
		title: "Donate",
		body: `
<div class="interior cf" id="content">
	<div class="inner cf">
		<h1>Donate</h1>
		<p>We need your help. We're fans, too. But we can't keep this running alone. We have to pay for the hosting. We have to pay for the CDN for the screencaps. We had to buy the episodes in order to make screen caps.</p>
		<p>Our costs are low right now. Website and database hosting is being donated for the time being. But we gotta pay the CDN costs and those are going up as we add more content. We love to do that. But we need you to help us.</p>
		<p>Our goal for ${escapeHtml(year)} is ${dollars(goal)}. This will go toward CDN/hosting costs and help support ongoing development.</p>
		<h2>Progress</h2>
		<p>Goal: ${dollars(goal)}</p>
		<p>Earned: ${dollars(earned)}</p>
		<p>Remaining: ${dollars(Math.max(goal - earned, 0))}</p>
		<div class="btn">
			<a href="https://donate.stripe.com/14k5ksaqXgMEczS148" target="_blank" rel="nofollow">DONATE Once</a>
		</div>
		<div class="btn">
			<a href="https://buy.stripe.com/aEU4go2Yv2VOdDW9AB" target="_blank" rel="nofollow">DONATE $5 Monthly</a>
		</div>
		<div class="btn">
			<a href="https://buy.stripe.com/dR6bIQ7eLaog8jC3ce" target="_blank" rel="nofollow">DONATE $10 Monthly</a>
		</div>
		<p style="font-size: 0.8em;">Unfortunately due to increases in fees, we've had to stop accepting PayPal. If you want to support us but one of these options isn't available to you, reach out and we'll see what we can do.</p>
		<div class="item cf mt-10">
			<h2>Other Ways to Support Us</h2>
			<p>Here are also some additional options to donate:</p>
			<ul>
				<li><a href="https://github.com/sponsors/ahwm" target="_blank" rel="nofollow">Become a GitHub Sponsor</a></li>
				<li><a href="https://opencollective.com/kp-fan-world" target="_blank" rel="nofollow">Open Collective</a></li>
				<li><a href="https://venmo.com/u/ahwm23" target="_blank" rel="nofollow">Venmo</a></li>
				<li>Apple Cash: 2087150103 (via iMessage)</li>
				<li>Zelle: 2087150103</li>
				<li>Contribute changes on <a href="https://github.com/TheScripters/kpfw" target="_blank" rel="nofollow">GitHub</a></li>
			</ul>
		</div>
		<p>By donating, you'll get a big "Thank You" from us and your name on the <a href="/About">About page</a>. As we get farther along we'll add other perks, as well.</p>
		<p>Anything we get over our goal will go toward doing fun things like giveaways, special events, and other fun things that cost money.</p>
	</div>
</div>`,
	});
}
