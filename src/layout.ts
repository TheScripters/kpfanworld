/**
 * HTML Layout components for Cloudflare Pages
 * Converted from kpfw ASP.NET Razor templates
 */

export interface PageData {
  title: string;
  meta?: string;
  content: string;
  isAuthenticated?: boolean;
  userName?: string;
}

/**
 * Renders the header navigation
 */
export function renderNavigation(isAuthenticated: boolean = false): string {
  return `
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

    <header class="main">
      <div class="top cf">
        <div class="left"></div>
        <nav aria-label="Primary Navigation" class="main-nav lr" id="main-nav">
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/guides">Guides</a></li>
            <li><a href="/caps">Caps</a></li>
            <li><a href="/chat">Chat</a></li>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact Us</a></li>
            <li><a href="/donate" class="donate-nav-btn">Donate</a></li>
          </ul>
        </nav>
        ${
          !isAuthenticated
            ? `
          <nav aria-label="Account Navigation" class="account-nav lr" id="account-nav">
            <ul>
              <li><a href="/account/login">Login</a></li>
            </ul>
          </nav>
        `
            : `
          <nav aria-label="Account Navigation" class="account-nav lr" id="account-nav">
            <ul>
              <li><a href="/account/profile">Account</a></li>
              <li><a href="/account/logout">Logout</a></li>
            </ul>
          </nav>
        `
        }
      </div>
      <div class="logo">
        <img src="/images/logo.png" alt="Kim Possible Fan World" />
      </div>
    </header>
  `;
}

/**
 * Renders the footer section
 */
export function renderFooter(): string {
  return `
    <footer class="full footer">
      <div class="inner">
        <div class="footer-content">
          <p>&copy; ${new Date().getFullYear()} Kim Possible Fan World. All rights reserved.</p>
          <ul>
            <li><a href="/about">About</a></li>
            <li><a href="/contact">Contact</a></li>
            <li><a href="/privacy">Privacy Policy</a></li>
            <li><a href="/terms">Terms of Service</a></li>
          </ul>
        </div>
      </div>
    </footer>
  `;
}

/**
 * Renders the main page layout
 */
export function renderLayout(pageData: PageData): string {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${pageData.title} .:::. Kim Possible Fan World</title>
  
  <!-- Meta Tags -->
  ${pageData.meta || ""}

  <!-- Analytics -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=UA-96443023-1"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'UA-96443023-1');
  </script>

  <!-- Clarity -->
  <script type="text/javascript">
    (function(c,l,a,r,i,t,y){
      c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
      t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
      y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "3vnsj6zy87");
  </script>

  <!-- Inline critical styles -->
  <style>
    html{line-height:1.15;-ms-text-size-adjust:100%;-webkit-text-size-adjust:100%}
    body{margin:0;background:#202020;color:#fff;font:16px/1.2 arial,sans-serif}
    a{color:#ff0}
    h2{font:normal 28px/1 "Vipnagorgialla",Arial,sans-serif;color:#0f0}
    *{box-sizing:border-box}
    .full{margin:0 auto;width:100%;z-index:2}
    .inner{margin:auto;padding:0 15px;max-width:1230px}
    header.main{padding:40px 0 0;text-align:center}
    .main-nav{display:none}
    .toggle-menu{background:#202020;color:#fafafa;position:fixed;top:0;width:100%;z-index:10}
    [id$="nav-copy"]{background:#000;position:fixed;left:0;top:0;transform:translateX(-280px);width:230px;height:100%;z-index:9}
    @media(min-width:1000px){
      .main-nav{display:inline-block}
      .toggle-menu,[id$="nav-copy"]{display:none}
    }
  </style>

  <!-- External styles -->
  <link rel="stylesheet" href="/css/style.css" />
</head>
<body>
  <div id="skip"><a href="#content">Skip to Main Content</a></div>
  
  ${renderNavigation(pageData.isAuthenticated)}

  <div class="full homepage" data-sticky-wrap>
    <main id="content" role="main">
      ${pageData.content}
    </main>
  </div>

  ${renderFooter()}

  <!-- Scripts -->
  <script src="/js/main.js"></script>
</body>
</html>
`;
}

/**
 * Renders a home page welcome section
 */
export function renderWelcomeSection(): string {
  return `
    <section class="welcome">
      <div class="inner">
        <div class="intro">
          <h2>Welcome to Kim Possible Fan World</h2>
          <p>
            Kim Possible Fan World is a comprehensive resource for fans of the Disney animated series.
            Explore episode guides, image galleries, quotes, and more!
          </p>
          <div class="btn">
            <a href="/guides">Explore Guides</a>
          </div>
        </div>
        <div class="kp">
          <img src="/images/kim-possible.png" alt="Kim Possible" />
        </div>
      </div>
    </section>
  `;
}

/**
 * Renders a CTA section
 */
export function renderCTASection(
  title: string,
  description: string,
  ctaText: string,
  ctaLink: string
): string {
  return `
    <section class="color-cta">
      <div class="inner">
        <h2>${title}</h2>
        <p>${description}</p>
        <div class="btn">
          <a href="${ctaLink}">${ctaText}</a>
        </div>
      </div>
    </section>
  `;
}

/**
 * Renders a breadcrumb navigation
 */
export function renderBreadcrumbs(items: Array<{ label: string; link?: string }>): string {
  return `
    <nav class="breadcrumbs" aria-label="Breadcrumb">
      <ol>
        ${items
          .map((item, index) => {
            if (item.link) {
              return `<li><a href="${item.link}">${item.label}</a></li>`;
            } else {
              return `<li>${item.label}</li>`;
            }
          })
          .join("")}
      </ol>
    </nav>
  `;
}
