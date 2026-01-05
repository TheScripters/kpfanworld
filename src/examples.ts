/**
 * USAGE EXAMPLES
 * 
 * This file demonstrates how to use all the converted HTML/CSS/asset modules
 * in your Cloudflare Pages worker
 */

import { renderPage, renderHomePage, renderCardGrid, render404Page } from "./pageRenderer";
import {
  renderEpisodePage,
  renderGalleryPage,
  renderCharacterPage,
  renderBlogPostPage,
  renderSearchResultsPage,
  renderArchivePage,
  EpisodeData,
} from "./templates";
import { images, stylesheets, scripts } from "./assets";

// ============================================================================
// EXAMPLE 1: Render the home page
// ============================================================================
export function exampleHomePage(): string {
  return renderHomePage();
}

// ============================================================================
// EXAMPLE 2: Render a custom page with your own content
// ============================================================================
export function exampleCustomPage(): string {
  return renderPage({
    title: "About Us",
    description: "Learn about Kim Possible Fan World",
    keywords: "about, kim possible, fan site",
    content: `
      <section class="full content">
        <div class="inner">
          <h2>About Kim Possible Fan World</h2>
          <p>Welcome to the ultimate resource for Kim Possible fans worldwide!</p>
          
          <div class="color-cta">
            <h3>Our Mission</h3>
            <p>To provide comprehensive information about the Kim Possible animated series.</p>
          </div>
        </div>
      </section>
    `,
  });
}

// ============================================================================
// EXAMPLE 3: Render an episode guide page
// ============================================================================
export function exampleEpisodePage(): string {
  const episode: EpisodeData = {
    number: 1,
    title: "Crush",
    season: 1,
    airDate: "June 7, 2002",
    summary:
      "Kim Possible gets a mysterious admirer sending her flowers and gifts...",
    characters: ["Kim Possible", "Ron Stoppable", "Drakken", "Shego"],
    quotes: [
      "What's the sitch?",
      "You know, the usual.",
      "So not the drama.",
    ],
    imageUrl: images.kimPossible,
  };

  return renderEpisodePage(episode);
}

// ============================================================================
// EXAMPLE 4: Render a character profile
// ============================================================================
export function exampleCharacterProfile(): string {
  return renderCharacterPage({
    name: "Kim Possible",
    fullName: "Kimberly Ann Possible",
    role: "Student & Secret Agent",
    description:
      "Kim Possible is a high school student who balances her normal life with being a covert agent for a secret agency.",
    imageUrl: images.kimPossible,
    traits: [
      "Intelligent and resourceful",
      "Expert martial artist",
      "Quick thinker under pressure",
      "Determined and confident",
      "Loyal friend",
    ],
    relationships: [
      {
        name: "Ron Stoppable",
        description:
          "Best friend and partner in crime-fighting. Always has her back.",
      },
      {
        name: "Wade",
        description: "Tech support and information broker for her missions.",
      },
      {
        name: "Drakken",
        description: "Main villain and Kim's greatest nemesis.",
      },
    ],
  });
}

// ============================================================================
// EXAMPLE 5: Render a gallery page
// ============================================================================
export function exampleGalleryPage(): string {
  const galleryItems = [
    {
      title: "Kim Action Shot",
      thumbnailUrl: "/images/gallery/thumb1.jpg",
      fullUrl: "/images/gallery/full1.jpg",
      episode: 1,
    },
    {
      title: "Drakken's Lab",
      thumbnailUrl: "/images/gallery/thumb2.jpg",
      fullUrl: "/images/gallery/full2.jpg",
      episode: 5,
    },
    {
      title: "Team Photo",
      thumbnailUrl: "/images/gallery/thumb3.jpg",
      fullUrl: "/images/gallery/full3.jpg",
    },
  ];

  return renderGalleryPage("Episode Screencaps", galleryItems, "Season 1");
}

// ============================================================================
// EXAMPLE 6: Render card grid for episode listing
// ============================================================================
export function exampleEpisodeListing(): string {
  return renderPage({
    title: "Episodes",
    description: "Kim Possible episode guide",
    content: renderCardGrid([
      {
        title: "Crush",
        description: "Kim gets a secret admirer while dealing with Drakken's latest scheme.",
        link: "/episodes/1-1",
        imageUrl: "/images/episodes/crush.jpg",
      },
      {
        title: "Sink or Swim",
        description: "Ron's summer job at the beach gets complicated by villains.",
        link: "/episodes/1-2",
        imageUrl: "/images/episodes/sink-or-swim.jpg",
      },
      {
        title: "Tick Tick Tick",
        description: "A time bomb forces Kim and Shego to work together.",
        link: "/episodes/1-3",
        imageUrl: "/images/episodes/tick-tick-tick.jpg",
      },
    ]),
  });
}

// ============================================================================
// EXAMPLE 7: Render a blog post
// ============================================================================
export function exampleBlogPost(): string {
  return renderBlogPostPage({
    title: "The Evolution of Kim Possible's Fighting Style",
    author: "Jane Fan",
    date: "December 15, 2024",
    category: "Analysis",
    imageUrl: "/images/blog/evolution.jpg",
    content: `
      <p>Kim Possible's fighting techniques evolved significantly throughout the series...</p>
      <h3>Early Series</h3>
      <p>In the beginning, Kim relied heavily on her martial arts training...</p>
      <h3>Mid Series</h3>
      <p>As the series progressed, she incorporated more advanced techniques...</p>
      <h3>Final Seasons</h3>
      <p>By the end of the series, Kim had developed a unique combat style...</p>
    `,
    tags: ["analysis", "fight-scenes", "character-development", "martial-arts"],
  });
}

// ============================================================================
// EXAMPLE 8: Render search results
// ============================================================================
export function exampleSearchResults(): string {
  return renderSearchResultsPage("Wade", [
    {
      title: "Wade Load: Kim's Tech Support",
      url: "/characters/wade",
      excerpt: "Wade is Kim Possible's tech support and information broker...",
      type: "character",
    },
    {
      title: "Who Is Wade Load? - Character Analysis",
      url: "/blog/wade-analysis",
      excerpt: "An in-depth look at Wade's role in the series and his significance...",
      type: "article",
    },
    {
      title: "Wade Load Episodes - Complete List",
      url: "/episodes/featured/wade",
      excerpt: "Episodes featuring Wade Load as a major character...",
      type: "episode",
    },
  ]);
}

// ============================================================================
// EXAMPLE 9: Render archive with pagination
// ============================================================================
export function exampleArchivePage(): string {
  return renderArchivePage({
    title: "Episode Archive",
    currentPage: 1,
    totalPages: 3,
    baseUrl: "/episodes",
    items: [
      {
        title: "Crush",
        url: "/episodes/1-1",
        date: "June 7, 2002",
        excerpt: "Kim gets a mysterious admirer...",
      },
      {
        title: "Sink or Swim",
        url: "/episodes/1-2",
        date: "June 14, 2002",
        excerpt: "Ron's summer job gets complicated...",
      },
      {
        title: "Tick Tick Tick",
        url: "/episodes/1-3",
        date: "June 28, 2002",
        excerpt: "A time bomb forces an unlikely alliance...",
      },
    ],
  });
}

// ============================================================================
// EXAMPLE 10: Using assets and stylesheets
// ============================================================================
export function exampleWithAssets(): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Kim Possible</title>
      <link rel="stylesheet" href="${stylesheets.main}" />
      <link rel="stylesheet" href="${stylesheets.fontAwesome}" />
      <script src="${scripts.jquery}"></script>
      <script src="${scripts.main}"></script>
    </head>
    <body>
      <img src="${images.logo}" alt="Logo" />
      <img src="${images.bodyBackground}" alt="Background" />
    </body>
    </html>
  `;
}

// ============================================================================
// EXAMPLE 11: Error pages
// ============================================================================
export function example404Page(): string {
  return render404Page();
}

// ============================================================================
// EXAMPLE 12: Using in a Cloudflare Worker route handler
// ============================================================================
export async function handleRequest(request: Request): Promise<Response> {
  const url = new URL(request.url);
  const pathname = url.pathname;

  let html = "";

  switch (pathname) {
    case "/":
      html = exampleHomePage();
      break;
    case "/about":
      html = exampleCustomPage();
      break;
    case "/episodes":
      html = exampleEpisodeListing();
      break;
    case "/episodes/1-1":
      html = exampleEpisodePage();
      break;
    case "/characters/kim-possible":
      html = exampleCharacterProfile();
      break;
    case "/gallery":
      html = exampleGalleryPage();
      break;
    case "/blog":
      html = exampleBlogPost();
      break;
    case "/search":
      const query = url.searchParams.get("q") || "";
      html = exampleSearchResults();
      break;
    default:
      return new Response(example404Page(), {
        status: 404,
        headers: { "content-type": "text/html" },
      });
  }

  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "cache-control": "public, max-age=3600",
    },
  });
}

/**
 * Export all examples for testing
 */
export const examples = {
  exampleHomePage,
  exampleCustomPage,
  exampleEpisodePage,
  exampleCharacterProfile,
  exampleGalleryPage,
  exampleEpisodeListing,
  exampleBlogPost,
  exampleSearchResults,
  exampleArchivePage,
  exampleWithAssets,
  example404Page,
  handleRequest,
};

export default examples;
