# Kim Possible Fan World - TypeScript Module Index

Complete TypeScript implementation of the Kim Possible Fan World HTML structure, CSS styling, and asset management for Cloudflare Pages.

## Quick Start

```typescript
import { renderHomePage } from "./pageRenderer";

// Render the home page
const html = renderHomePage();

// Create a response
new Response(html, {
  headers: { "content-type": "text/html" }
});
```

## Module Overview

### Core Modules

| Module | Purpose | Key Exports |
|--------|---------|------------|
| `styles.ts` | CSS styling | `baseStyles`, `pageStyles` |
| `layout.ts` | Layout components | `renderNavigation()`, `renderLayout()`, `renderFooter()` |
| `assets.ts` | Asset references | Images, stylesheets, scripts, fonts |
| `pageRenderer.ts` | Page rendering | `renderPage()`, `renderHomePage()`, error pages |
| `templates.ts` | Content templates | Episodes, characters, galleries, blog posts |
| `types.ts` | Types & utilities | TypeScript interfaces, helper functions |
| `renderHtml.ts` | Legacy support | Legacy HTML rendering (backward compatible) |
| `index.ts` | Worker entry point | Cloudflare Worker handler |
| `examples.ts` | Usage examples | Complete implementation examples |

## Module Details

### styles.ts
Consolidated CSS styles covering:
- Typography and colors
- Layout utilities
- Navigation styles
- Responsive design (mobile, tablet, desktop)
- Animations and transitions
- Component styling

**Example:**
```typescript
import { baseStyles } from "./styles";

const html = `
  <!DOCTYPE html>
  <html>
  <head>
    <style>${baseStyles}</style>
  </head>
  </html>
`;
```

### layout.ts
HTML template functions for page structure:
- Header with navigation
- Footer
- Main layout wrapper
- Welcome sections
- CTA (Call-to-Action) sections
- Breadcrumb navigation

**Example:**
```typescript
import { renderLayout } from "./layout";

const html = renderLayout({
  title: "Page Title",
  content: "<h2>Content</h2>",
  isAuthenticated: true
});
```

### assets.ts
Asset management for static resources:
- CDN configuration
- Image path references
- Stylesheet links
- JavaScript file references
- Font assets
- Preload/link generation

**Example:**
```typescript
import { images, stylesheets, generateStylesheetLinks } from "./assets";

console.log(images.logo); // "/images/logo.png"
console.log(stylesheets.main); // "/css/style.css"

const links = generateStylesheetLinks();
// Generates <link> tags for all stylesheets
```

### pageRenderer.ts
High-level page rendering with:
- Complete page generation
- Meta tag handling
- Error page templates
- Layout builders
- Card components

**Example:**
```typescript
import { renderPage } from "./pageRenderer";

const html = renderPage({
  title: "My Page",
  description: "Page description",
  keywords: "tag1, tag2",
  content: "<h2>Content</h2>"
});
```

### templates.ts
Ready-to-use content templates:
- Episode guide pages
- Character profiles
- Image galleries
- Blog posts
- Search results
- Archives with pagination

**Example:**
```typescript
import { renderEpisodePage } from "./templates";

const html = renderEpisodePage({
  number: 1,
  title: "Episode Title",
  season: 1,
  airDate: "Date",
  summary: "Summary...",
  characters: ["Character 1", "Character 2"]
});
```

### types.ts
TypeScript utilities and types:
- HTTP response types
- Pagination
- User authentication
- Response builders
- String utilities
- Validation functions
- Date formatting

**Example:**
```typescript
import { htmlResponse, slugify, formatDate } from "./types";

const response = htmlResponse("<h1>Hello</h1>");

const slug = slugify("Hello World"); // "hello-world"
const date = formatDate(new Date()); // "Jan 01, 2024"
```

### index.ts
Cloudflare Worker entry point with:
- Request routing
- Database integration
- Error handling
- Caching headers

**Example:**
```typescript
// Handles:
// GET / -> renderHomePage()
// GET /api/comments -> Database query
// GET * -> 404
```

### examples.ts
Complete working examples:
- Home page rendering
- Episode listing
- Character profiles
- Blog posts
- Search results
- Error pages

## Common Patterns

### Rendering a Page
```typescript
import { renderPage } from "./pageRenderer";

const html = renderPage({
  title: "Page Title",
  description: "Meta description",
  keywords: "tag1, tag2",
  content: `<h2>Title</h2><p>Content</p>`,
  isAuthenticated: user?.isAuthenticated
});
```

### Using Templates
```typescript
import { renderEpisodePage, renderCharacterPage } from "./templates";

// Render episode
const episodeHtml = renderEpisodePage(episodeData);

// Render character
const characterHtml = renderCharacterPage(characterData);
```

### Handling Responses
```typescript
import { htmlResponse, jsonResponse } from "./types";

// HTML response
return htmlResponse(html, 200, { maxAge: 3600, public: true });

// JSON response
return jsonResponse({ data: results }, 200, { maxAge: 300 });
```

### Using Assets
```typescript
import { images, stylesheets, fonts } from "./assets";

// Image paths
<img src="${images.logo}" />
<img src="${images.bodyBackground}" />

// Stylesheet
<link rel="stylesheet" href="${stylesheets.main}" />

// Font
<link rel="preload" href="${fonts.vipnagorgialla.woff2}" as="font" />
```

### Building Query Strings
```typescript
import { buildQueryString, parseQueryString } from "./types";

// Build
const qs = buildQueryString({ page: 1, sort: "date" });
// "page=1&sort=date"

// Parse
const params = parseQueryString("page=1&sort=date");
// { page: "1", sort: "date" }
```

### Error Handling
```typescript
import { 
  render404Page, 
  render500Page, 
  errorResponse 
} from "./pageRenderer";

// 404 page
return new Response(render404Page(), { status: 404 });

// 500 page
return new Response(render500Page(error), { status: 500 });

// JSON error
return jsonResponse(errorResponse("Not found"), 404);
```

## TypeScript Interfaces

### PageData
```typescript
interface PageData {
  title: string;
  meta?: string;
  content: string;
  isAuthenticated?: boolean;
  userName?: string;
}
```

### PageOptions
```typescript
interface PageOptions {
  title: string;
  description?: string;
  keywords?: string;
  content: string;
  isAuthenticated?: boolean;
  userName?: string;
}
```

### EpisodeData
```typescript
interface EpisodeData {
  number: number;
  title: string;
  season: number;
  airDate: string;
  summary: string;
  characters: string[];
  quotes?: string[];
  imageUrl?: string;
}
```

### CharacterProfile
```typescript
interface CharacterProfile {
  name: string;
  fullName?: string;
  description: string;
  role: string;
  imageUrl?: string;
  relationships?: { name: string; description: string }[];
  traits?: string[];
}
```

### BlogPost
```typescript
interface BlogPost {
  title: string;
  author: string;
  date: string;
  category: string;
  content: string;
  imageUrl?: string;
  tags?: string[];
}
```

## Utility Functions

### String Utilities
- `slugify(text)` - Convert to URL slug
- `truncateText(text, maxLength)` - Truncate with ellipsis
- `escapeJsonString(str)` - Escape for JSON

### Validation
- `isValidEmail(email)` - Email validation
- `isValidUrl(url)` - URL validation
- `isEmpty(obj)` - Check if empty

### Date & Time
- `formatDate(date, format)` - Format date string
- `calculateReadingTime(text)` - Reading time in minutes

### HTTP
- `htmlResponse(html, status, cache)` - Create HTML response
- `jsonResponse(data, status, cache)` - Create JSON response
- `buildCacheControl(options)` - Cache header builder

### Object Utilities
- `deepClone(obj)` - Deep clone an object
- `mergeObjects(...objs)` - Merge multiple objects

## Styling Reference

### Colors
- Background: `#202020` (dark)
- Primary: `#0f0` (bright green)
- Secondary: `#ff0` (bright yellow)
- CTA: `#0084cf` (blue)
- Text: `#fff` (white)

### Fonts
- Headings: Vipnagorgialla
- Body: Arial
- Icons: Font Awesome

### Breakpoints
- Mobile: Default (320px+)
- Tablet: `800px+`
- Desktop: `1000px+`
- Large: `1300px+`

## Performance Tips

1. **Preload critical resources:**
   ```typescript
   import { generatePreloadLinks } from "./assets";
   html += generatePreloadLinks();
   ```

2. **Cache static pages:**
   ```typescript
   return htmlResponse(html, 200, {
     maxAge: 3600,
     public: true
   });
   ```

3. **Lazy load images:**
   ```html
   <img src="image.jpg" loading="lazy" />
   ```

4. **Minify CSS:**
   Inline critical styles, defer non-critical

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers

## Related Files

- `CONVERSION_GUIDE.md` - Detailed conversion documentation
- `wrangler.json` - Cloudflare Worker configuration
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies

## Integration Examples

### Full Home Page Response
```typescript
import { renderHomePage } from "./pageRenderer";
import { htmlResponse } from "./types";

const html = renderHomePage();
return htmlResponse(html, 200, { maxAge: 3600, public: true });
```

### Dynamic Episode Page
```typescript
const episodeHtml = renderEpisodePage(episodeData);
return htmlResponse(episodeHtml, 200, { maxAge: 86400, public: true });
```

### API Response with Caching
```typescript
import { jsonResponse } from "./types";

const data = await env.DB.prepare("SELECT ...").all();
return jsonResponse(data, 200, { maxAge: 300, public: true });
```

---

**Created:** January 5, 2026
**Source:** Converted from kpfw ASP.NET Core Razor Templates
**Target:** Cloudflare Pages Workers
