/**
 * Comprehensive page rendering system for Cloudflare Pages
 * Integrates layout, styles, and assets
 */

import { renderLayout, PageData, renderWelcomeSection, renderCTASection } from "./layout";
import { generateStylesheetLinks, generateScriptTags, generateMetaLinks } from "./assets";
import { baseStyles } from "./styles";

export interface PageOptions {
  title: string;
  description?: string;
  keywords?: string;
  content: string;
  isAuthenticated?: boolean;
  userName?: string;
  includeInlineStyles?: boolean;
}

/**
 * Render a complete HTML page
 */
export function renderPage(options: PageOptions): string {
  const pageData: PageData = {
    title: options.title,
    isAuthenticated: options.isAuthenticated,
    userName: options.userName,
    content: options.content,
    meta: generatePageMeta(options),
  };

  return renderLayout(pageData);
}

/**
 * Generate meta tags for a page
 */
export function generatePageMeta(options: PageOptions): string {
  const description = options.description || "Kim Possible Fan World - Your ultimate resource for Kim Possible";
  const keywords = options.keywords || "kim possible, disney, animated series, episode guide";

  return `
    <meta name="description" content="${escapeHtml(description)}" />
    <meta name="keywords" content="${escapeHtml(keywords)}" />
    <meta name="theme-color" content="#202020" />
    ${generateMetaLinks()}
  `;
}

/**
 * Render a simple text page
 */
export function renderSimplePage(title: string, content: string): string {
  return renderPage({
    title,
    content: `
      <article class="full content">
        <div class="inner">
          ${content}
        </div>
      </article>
    `,
  });
}

/**
 * Render the home page
 */
export function renderHomePage(): string {
  return renderPage({
    title: "Home",
    description: "Welcome to Kim Possible Fan World",
    content: `
      ${renderWelcomeSection()}
      ${renderCTASection(
        "Explore Episode Guides",
        "Discover detailed guides for all Kim Possible episodes including plot summaries, characters, and memorable quotes.",
        "View Guides",
        "/guides"
      )}
      ${renderCTASection(
        "Browse Image Galleries",
        "Check out our collection of screencaps, promotional images, and fan artwork from the Kim Possible series.",
        "View Galleries",
        "/caps"
      )}
    `,
  });
}

/**
 * Render a 404 page
 */
export function render404Page(): string {
  return renderPage({
    title: "Page Not Found",
    content: `
      <article class="full content">
        <div class="inner">
          <h2>404 - Page Not Found</h2>
          <p>Sorry, the page you're looking for doesn't exist.</p>
          <div class="btn">
            <a href="/">Return to Home</a>
          </div>
        </div>
      </article>
    `,
  });
}

/**
 * Render a 500 error page
 */
export function render500Page(error?: Error): string {
  return renderPage({
    title: "Server Error",
    content: `
      <article class="full content">
        <div class="inner">
          <h2>500 - Server Error</h2>
          <p>An unexpected error occurred. Please try again later.</p>
          ${error ? `<pre>${escapeHtml(error.message)}</pre>` : ""}
          <div class="btn">
            <a href="/">Return to Home</a>
          </div>
        </div>
      </article>
    `,
  });
}

/**
 * Render an error page with custom message
 */
export function renderErrorPage(statusCode: number, message: string): string {
  return renderPage({
    title: `Error ${statusCode}`,
    content: `
      <article class="full content">
        <div class="inner">
          <h2>${statusCode} - ${message}</h2>
          <p>An error occurred while processing your request.</p>
          <div class="btn">
            <a href="/">Return to Home</a>
          </div>
        </div>
      </article>
    `,
  });
}

/**
 * Create an inline styles block
 */
export function renderInlineStyles(): string {
  return `<style>${baseStyles}</style>`;
}

/**
 * Escape HTML special characters
 */
export function escapeHtml(unsafe: string): string {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Template for a content section with aside
 */
export function renderTwoColumnLayout(
  mainContent: string,
  asideContent?: string,
  title?: string
): string {
  return `
    <div class="full content">
      <div class="inner">
        ${title ? `<h2>${escapeHtml(title)}</h2>` : ""}
        <div class="content-wrapper">
          <main class="main-content">
            ${mainContent}
          </main>
          ${asideContent ? `<aside class="sidebar">${asideContent}</aside>` : ""}
        </div>
      </div>
    </div>
  `;
}

/**
 * Render a card component
 */
export function renderCard(
  title: string,
  description: string,
  link: string,
  imageUrl?: string
): string {
  return `
    <article class="card">
      ${imageUrl ? `<img src="${imageUrl}" alt="${escapeHtml(title)}" class="card-image" />` : ""}
      <div class="card-content">
        <h3>${escapeHtml(title)}</h3>
        <p>${description}</p>
        <a href="${link}" class="card-link">Learn More →</a>
      </div>
    </article>
  `;
}

/**
 * Render a grid of cards
 */
export function renderCardGrid(
  cards: Array<{
    title: string;
    description: string;
    link: string;
    imageUrl?: string;
  }>
): string {
  return `
    <div class="card-grid">
      ${cards.map((card) => renderCard(card.title, card.description, card.link, card.imageUrl)).join("")}
    </div>
  `;
}

/**
 * Page template exports for use in worker
 */
export const pageTemplates = {
  renderPage,
  renderSimplePage,
  renderHomePage,
  render404Page,
  render500Page,
  renderErrorPage,
  renderInlineStyles,
  renderTwoColumnLayout,
  renderCard,
  renderCardGrid,
};

export default pageTemplates;
