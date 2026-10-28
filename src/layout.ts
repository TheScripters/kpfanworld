/**
 * Site layout, ported from kpfw Views/Master.cshtml.
 *
 * Differences from the legacy master page:
 * - No account nav or login/sign-up modals yet (accounts are deferred).
 * - No reCAPTCHA v3 page-load call; forms will use Turnstile.
 * - No Universal Analytics snippet (Google shut UA down); GTM and Clarity remain.
 */

import { criticalCss } from "./styles";
import { escapeHtml } from "./html";

const CDN = "//cdn.kpfanworld.com";

export interface LayoutOptions {
	title: string;
	/** Raw HTML for <head>, e.g. meta description/keywords. */
	meta?: string;
	/** Raw HTML rendered inside the page wrapper, after the header. */
	body: string;
	/** Raw HTML appended after the site scripts. */
	scripts?: string;
}

export function renderLayout({ title, meta = "", body, scripts = "" }: LayoutOptions): string {
	return `<!DOCTYPE html>
<html>
<head>
	<!-- Google Tag Manager -->
	<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
	new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
	j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
	'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
	})(window,document,'script','dataLayer','GTM-KD24RVZ');</script>
	<!-- End Google Tag Manager -->
	<meta http-equiv="Content-Type" content="text/html; charset=utf-8" />
	<meta http-equiv="X-UA-Compatible" content="IE=edge">
	<title>${escapeHtml(title)} .:::. Kim Possible Fan World</title>
	<style type="text/css">${criticalCss}</style>
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	${meta}
	<script type="text/javascript">
		(function(c,l,a,r,i,t,y){
			c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
			t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
			y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
		})(window, document, "clarity", "script", "3vnsj6zy87");
	</script>
</head>
<body>
	<!-- Google Tag Manager (noscript) -->
	<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-KD24RVZ"
	height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
	<!-- End Google Tag Manager (noscript) -->
	<div id="skip"><a href="#content">Skip to Main Content</a></div>
	<div class="toggle-menu lr">
		<ul>
			<li>
				<a id="menu-trigger" href="#0">
					<span class="menu-text">Menu</span>
					<div class="icon"></div>
				</a>
			</li>
		</ul>
	</div>

	<nav aria-label="main mobile navigation" class="main-nav-copy lr" id="main-nav-copy"></nav>

	<div class="full homepage" data-sticky-wrap>
		<header class="main">
			<div class="top cf">
				<div class="left"></div>
				<nav aria-label="Primary Navigation" class="main-nav lr" id="main-nav">
					<ul>
						<li><a href="/">Home</a></li>
						<li><a href="/Guides">Guides</a></li>
						<li><a href="/Caps">Caps</a></li>
						<li><a href="/Chat">Chat</a></li>
						<li><a href="/About">About</a></li>
						<li><a href="/Contact">Contact Us</a></li>
						<li><a href="/Donate" class="donate-nav-btn">Donate</a></li>
					</ul>
				</nav>
			</div>
			<div class="logo">
				<a href="/">
					<img src="${CDN}/images/logo.jpg" alt="Kim Possible Fan World" />
				</a>
			</div>
		</header>

		${body}
	</div>
	<!--end full-->
	<footer class="main" data-sticky-footer>
		<div class="inner">
			<p>© 2006-${new Date().getUTCFullYear()} <a href="/">Kim Possible Fan World</a>.</p>
			<p>"Kim Possible" © <a href="http://www.disney.com/">Disney</a>.</p>
			<p>KP Fan World is in no way affiliated with the Disney Company.</p>
			<p>Characters and content presumed to be used and provided under "fair use."</p>
			<p><a href="/privacy">Privacy Policy</a> | <a href="/terms">Terms of Service</a></p>
			<p>Hosted by <a href="https://mws.dev/">Manwaring Web</a>.</p>
			<a href="http://portal.thescripters.org/disgracefulridiculo.aspx"><span style="display: none;">jays-sidearm</span></a>
		</div>
	</footer>

	<script src="//ajax.aspnetcdn.com/ajax/jQuery/jquery-1.12.4.min.js" type="text/javascript"></script>
	<script type="text/javascript">
		window.jQuery || document.write('<script src="${CDN}/js/jquery-1.12.4.min.js"><\\/script>')
	</script>
	<script src="//cdnjs.cloudflare.com/ajax/libs/jquery-validate/1.19.1/jquery.validate.min.js" type="text/javascript"></script>
	<script src="//cdnjs.cloudflare.com/ajax/libs/jquery-validation-unobtrusive/3.2.11/jquery.validate.unobtrusive.min.js" type="text/javascript"></script>
	<script src="${CDN}/js/jquery.magnific-popup.min.js"></script>
	<script src="${CDN}/js/noty/noty.min.js"></script>
	<script src="${CDN}/js/webfontloader/webfontloader.js"></script>

	<link href="${CDN}/css/fa/font-awesome.min.css" rel="stylesheet" />
	<link href="${CDN}/css/noty/noty.bundle.min.css" rel="stylesheet" />
	<link href="${CDN}/css/bundle.min.css" rel="stylesheet" />
	<script src="${CDN}/js/bundle.min.js"></script>

	<script>
	document.addEventListener("DOMContentLoaded", function (event) {
		stickyFooter.init();
	});
	</script>
	${scripts}
</body>
</html>
`;
}
