/**
 * Common page templates for typical content
 * These are reusable templates for frequently needed page types
 */

import { renderPage, renderCardGrid } from "./pageRenderer";

/**
 * Episode guide page template
 */
export interface EpisodeData {
  number: number;
  title: string;
  season: number;
  airDate: string;
  summary: string;
  characters: string[];
  quotes?: string[];
  imageUrl?: string;
}

export function renderEpisodePage(episode: EpisodeData): string {
  return renderPage({
    title: `Season ${episode.season}, Episode ${episode.number} - ${episode.title}`,
    description: `${episode.title} - Kim Possible Episode Guide`,
    keywords: `kim possible, episode guide, season ${episode.season}`,
    content: `
      <article class="full content">
        <div class="inner">
          <nav aria-label="Breadcrumb">
            <ol>
              <li><a href="/">Home</a></li>
              <li><a href="/guides">Guides</a></li>
              <li><a href="/guides/episodes">Episodes</a></li>
              <li>Season ${episode.season}, Episode ${episode.number}</li>
            </ol>
          </nav>

          ${episode.imageUrl ? `<img src="${episode.imageUrl}" alt="${episode.title}" class="episode-image" />` : ""}

          <h2>${episode.title}</h2>
          
          <div class="episode-meta">
            <p><strong>Season:</strong> ${episode.season}</p>
            <p><strong>Episode:</strong> ${episode.number}</p>
            <p><strong>Air Date:</strong> ${episode.airDate}</p>
          </div>

          <section class="episode-summary">
            <h3>Summary</h3>
            <p>${episode.summary}</p>
          </section>

          ${
            episode.characters && episode.characters.length > 0
              ? `
            <section class="episode-characters">
              <h3>Featured Characters</h3>
              <ul>
                ${episode.characters.map((char) => `<li>${char}</li>`).join("")}
              </ul>
            </section>
          `
              : ""
          }

          ${
            episode.quotes && episode.quotes.length > 0
              ? `
            <section class="episode-quotes">
              <h3>Notable Quotes</h3>
              <blockquote>
                ${episode.quotes.map((quote) => `<p>"${quote}"</p>`).join("")}
              </blockquote>
            </section>
          `
              : ""
          }

          <nav class="episode-nav">
            <a href="/guides/episodes" class="btn">← Back to Episodes</a>
          </nav>
        </div>
      </article>
    `,
  });
}

/**
 * Gallery/Caps listing page
 */
export interface GalleryItem {
  title: string;
  thumbnailUrl: string;
  fullUrl: string;
  episode?: number;
}

export function renderGalleryPage(
  title: string,
  items: GalleryItem[],
  category?: string
): string {
  return renderPage({
    title: title,
    description: `${title} - Kim Possible Image Gallery`,
    content: `
      <article class="full content">
        <div class="inner">
          <h2>${title}</h2>
          ${category ? `<p class="category">Category: ${category}</p>` : ""}
          
          <div class="gallery-grid">
            ${items
              .map(
                (item) => `
              <figure class="gallery-item">
                <a href="${item.fullUrl}" data-lightbox="gallery" data-title="${item.title}">
                  <img src="${item.thumbnailUrl}" alt="${item.title}" loading="lazy" />
                </a>
                <figcaption>${item.title}${item.episode ? ` (Ep. ${item.episode})` : ""}</figcaption>
              </figure>
            `
              )
              .join("")}
          </div>
        </div>
      </article>
    `,
  });
}

/**
 * Character profile page
 */
export interface CharacterProfile {
  name: string;
  fullName?: string;
  description: string;
  role: string;
  imageUrl?: string;
  relationships?: { name: string; description: string }[];
  traits?: string[];
}

export function renderCharacterPage(character: CharacterProfile): string {
  return renderPage({
    title: character.name,
    description: `${character.name} - Kim Possible Character Profile`,
    content: `
      <article class="full content">
        <div class="inner">
          <div class="character-profile">
            ${character.imageUrl ? `<img src="${character.imageUrl}" alt="${character.name}" class="character-image" />` : ""}
            
            <h2>${character.name}</h2>
            ${character.fullName ? `<p class="full-name"><strong>Full Name:</strong> ${character.fullName}</p>` : ""}
            <p class="role"><strong>Role:</strong> ${character.role}</p>

            <section class="character-description">
              <h3>About</h3>
              <p>${character.description}</p>
            </section>

            ${
              character.traits && character.traits.length > 0
                ? `
              <section class="character-traits">
                <h3>Characteristics</h3>
                <ul>
                  ${character.traits.map((trait) => `<li>${trait}</li>`).join("")}
                </ul>
              </section>
            `
                : ""
            }

            ${
              character.relationships && character.relationships.length > 0
                ? `
              <section class="character-relationships">
                <h3>Relationships</h3>
                <dl>
                  ${character.relationships
                    .map(
                      (rel) => `
                    <dt>${rel.name}</dt>
                    <dd>${rel.description}</dd>
                  `
                    )
                    .join("")}
                </dl>
              </section>
            `
                : ""
            }
          </div>

          <nav class="character-nav">
            <a href="/characters" class="btn">← Back to Characters</a>
          </nav>
        </div>
      </article>
    `,
  });
}

/**
 * Blog post / article page
 */
export interface BlogPost {
  title: string;
  author: string;
  date: string;
  category: string;
  content: string;
  imageUrl?: string;
  tags?: string[];
}

export function renderBlogPostPage(post: BlogPost): string {
  return renderPage({
    title: post.title,
    description: post.content.substring(0, 160),
    keywords: post.tags?.join(", ") || post.category,
    content: `
      <article class="full blog-post">
        <div class="inner">
          <header class="post-header">
            <h2>${post.title}</h2>
            <div class="post-meta">
              <span class="author">By ${post.author}</span>
              <span class="date">${post.date}</span>
              <span class="category"><a href="/blog?category=${post.category}">${post.category}</a></span>
            </div>
          </header>

          ${post.imageUrl ? `<img src="${post.imageUrl}" alt="${post.title}" class="post-image" />` : ""}

          <div class="post-content">
            ${post.content}
          </div>

          ${
            post.tags && post.tags.length > 0
              ? `
            <footer class="post-footer">
              <div class="post-tags">
                ${post.tags.map((tag) => `<a href="/blog?tag=${tag}" class="tag">#${tag}</a>`).join("")}
              </div>
            </footer>
          `
              : ""
          }
        </div>
      </article>
    `,
  });
}

/**
 * Search results page
 */
export interface SearchResult {
  title: string;
  url: string;
  excerpt: string;
  type: "episode" | "character" | "gallery" | "article";
}

export function renderSearchResultsPage(query: string, results: SearchResult[]): string {
  return renderPage({
    title: `Search Results: ${query}`,
    content: `
      <article class="full content">
        <div class="inner">
          <h2>Search Results</h2>
          <p>Found ${results.length} results for "<strong>${query}</strong>"</p>

          ${
            results.length > 0
              ? `
            <div class="search-results">
              ${results
                .map(
                  (result) => `
                <div class="search-result" data-type="${result.type}">
                  <h3><a href="${result.url}">${result.title}</a></h3>
                  <p class="result-type">${result.type}</p>
                  <p class="result-excerpt">${result.excerpt}</p>
                </div>
              `
                )
                .join("")}
            </div>
          `
              : `
            <p>No results found. Try a different search term.</p>
          `
          }

          <div class="btn">
            <a href="/">Return to Home</a>
          </div>
        </div>
      </article>
    `,
  });
}

/**
 * Archive/Listing page with pagination
 */
export interface ArchiveItem {
  title: string;
  url: string;
  date: string;
  excerpt?: string;
}

export interface ArchivePageOptions {
  title: string;
  items: ArchiveItem[];
  currentPage: number;
  totalPages: number;
  baseUrl: string;
}

export function renderArchivePage(options: ArchivePageOptions): string {
  return renderPage({
    title: options.title,
    content: `
      <article class="full content">
        <div class="inner">
          <h2>${options.title}</h2>

          <div class="archive-list">
            ${options.items
              .map(
                (item) => `
              <div class="archive-item">
                <h3><a href="${item.url}">${item.title}</a></h3>
                <time>${item.date}</time>
                ${item.excerpt ? `<p>${item.excerpt}</p>` : ""}
              </div>
            `
              )
              .join("")}
          </div>

          ${
            options.totalPages > 1
              ? `
            <nav class="pagination" aria-label="Pagination">
              <ol>
                ${
                  options.currentPage > 1
                    ? `<li><a href="${options.baseUrl}?page=${options.currentPage - 1}">← Previous</a></li>`
                    : ""
                }
                ${Array.from({ length: options.totalPages }, (_, i) => i + 1)
                  .map((page) => {
                    if (page === options.currentPage) {
                      return `<li><span aria-current="page">${page}</span></li>`;
                    }
                    return `<li><a href="${options.baseUrl}?page=${page}">${page}</a></li>`;
                  })
                  .join("")}
                ${
                  options.currentPage < options.totalPages
                    ? `<li><a href="${options.baseUrl}?page=${options.currentPage + 1}">Next →</a></li>`
                    : ""
                }
              </ol>
            </nav>
          `
              : ""
          }
        </div>
      </article>
    `,
  });
}

/**
 * Export all template functions
 */
export const pageTemplates = {
  renderEpisodePage,
  renderGalleryPage,
  renderCharacterPage,
  renderBlogPostPage,
  renderSearchResultsPage,
  renderArchivePage,
};

export default pageTemplates;
