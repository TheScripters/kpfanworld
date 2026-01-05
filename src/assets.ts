/**
 * Asset references and CDN configuration
 * References from kpfw wwwroot structure
 */

export interface AssetConfig {
  cdn: string;
  paths: {
    images: string;
    css: string;
    js: string;
    fonts: string;
  };
}

/**
 * CDN Configuration
 */
export const assetConfig: AssetConfig = {
  cdn: "//cdn.kpfanworld.com",
  paths: {
    images: "/images",
    css: "/css",
    js: "/js",
    fonts: "/fonts",
  },
};

/**
 * Image assets mapping
 */
export const images = {
  bodyBackground: `${assetConfig.cdn}/images/body-bg.png`,
  bodyBackground2: `${assetConfig.cdn}/images/body-bg2.png`,
  logo: "/images/logo.png",
  kimPossible: "/images/kim-possible.png",
};

/**
 * CSS assets
 */
export const stylesheets = {
  main: "/css/style.css",
  bundle: "/css/bundle.css",
  forms: "/css/forms.css",
  reset: "/css/reset.css",
  fontAwesome: "/css/fa/font-awesome.min.css",
  magnific: "/css/magnific-popup.css",
};

/**
 * JavaScript assets
 */
export const scripts = {
  main: "/js/main.js",
  jquery: "/js/jquery-1.12.4.min.js",
  bundle: "/js/bundle.min.js",
  modernizr: "/js/modernizr.js",
  mobileMenu: "/js/mobile-menu.js",
  customLock: "/js/CustomLock.js",
  doubleTap: "/js/double-tap.js",
  loadUniversal: "/js/load-universal.js",
  magnificPopup: "/js/jquery.magnific-popup.min.js",
};

/**
 * Font assets
 */
export const fonts = {
  vipnagorgialla: {
    woff2: "/fonts/vipnagorgialla.woff2",
    woff: "/fonts/vipnagorgialla.woff",
    eot: "/fonts/vipnagorgialla-webfont.eot",
  },
  fontAwesome: {
    eot: "/fonts/fa/fontawesome-webfont.eot",
    svg: "/fonts/fa/fontawesome-webfont.svg",
    ttf: "/fonts/fa/fontawesome-webfont.ttf",
    woff: "/fonts/fa/fontawesome-webfont.woff",
    woff2: "/fonts/fa/fontawesome-webfont.woff2",
    otf: "/fonts/fa/FontAwesome.otf",
  },
};

/**
 * Generate a preload link for critical resources
 */
export function generatePreloadLinks(): string {
  return `
    <link rel="preload" as="font" href="${fonts.vipnagorgialla.woff2}" type="font/woff2" crossorigin />
    <link rel="preload" as="style" href="${stylesheets.main}" />
    <link rel="preload" as="script" href="${scripts.main}" />
  `;
}

/**
 * Generate stylesheet links
 */
export function generateStylesheetLinks(): string {
  return `
    <link rel="stylesheet" href="${stylesheets.main}" />
    <link rel="stylesheet" href="${stylesheets.fontAwesome}" />
  `;
}

/**
 * Generate script tags
 */
export function generateScriptTags(defer = true): string {
  const deferAttr = defer ? 'defer' : '';
  return `
    <script ${deferAttr} src="${scripts.jquery}"></script>
    <script ${deferAttr} src="${scripts.bundle}"></script>
    <script ${deferAttr} src="${scripts.main}"></script>
  `;
}

/**
 * Generate favicon and manifest links
 */
export function generateMetaLinks(): string {
  return `
    <link rel="icon" type="image/png" href="/favicon.png" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />
  `;
}

/**
 * Build a CDN URL
 */
export function getCDNUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://") || path.startsWith("//")) {
    return path;
  }
  return `${assetConfig.cdn}${path}`;
}

/**
 * Get all referenced static assets
 */
export const staticAssets = {
  images,
  stylesheets,
  scripts,
  fonts,
};

export default {
  assetConfig,
  images,
  stylesheets,
  scripts,
  fonts,
  generatePreloadLinks,
  generateStylesheetLinks,
  generateScriptTags,
  generateMetaLinks,
  getCDNUrl,
  staticAssets,
};
