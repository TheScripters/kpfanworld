# Quick Reference Guide - KPFW TypeScript Modules

## 30-Second Quickstart

```typescript
// 1. Import what you need
import { renderHomePage } from "./pageRenderer";
import { htmlResponse } from "./types";

// 2. Generate HTML
const html = renderHomePage();

// 3. Return response
export default {
  async fetch(request) {
    return htmlResponse(html);
  }
};
```

## Module Quick Lookup

### Need to... | Use this...
- Render a complete page | `pageRenderer.renderPage()`
- Create error pages | `pageRenderer.render404Page()`, `render500Page()`
- Style elements | Import CSS from `styles.baseStyles`
- Reference images | `assets.images.logo`, `images.bodyBackground`
- Get stylesheets | `assets.stylesheets.main`
- Make HTTP response | `types.htmlResponse()`, `jsonResponse()`

## Common Tasks

### Render Home Page
```typescript
import { renderHomePage } from "./pageRenderer";
const html = renderHomePage();
```

### Render Custom Page
```typescript
import { renderPage } from "./pageRenderer";
const html = renderPage({
  title: "About",
  content: "<h2>About Us</h2><p>...</p>"
});
```

### Render Episode
```typescript
import { renderEpisodePage } from "./templates";
const html = renderEpisodePage({
  number: 1,
  title: "Crush",
  season: 1,
  airDate: "June 7, 2002",
  summary: "...",
  characters: ["Kim", "Ron", "Drakken"]
});
```

### Render Character
```typescript
import { renderCharacterPage } from "./templates";
const html = renderCharacterPage({
  name: "Kim Possible",
  role: "Agent",
  description: "...",
  traits: ["Intelligent", "Brave"]
});
```

### Render Gallery
```typescript
import { renderGalleryPage } from "./templates";
const html = renderGalleryPage("Screencaps", [
  { title: "Shot 1", thumbnailUrl: "...", fullUrl: "..." },
  // ...
]);
```

### Return HTML Response
```typescript
import { htmlResponse } from "./types";
return htmlResponse(html, 200, { maxAge: 3600, public: true });
```

### Return JSON Response
```typescript
import { jsonResponse } from "./types";
return jsonResponse({ data: results }, 200);
```

## Color Reference
```
#202020 - Background (dark)
#0f0    - Primary accent (green)
#ff0    - Secondary accent (yellow)
#0084cf - CTA background (blue)
#fff    - Text (white)
```

## Layout Classes
```css
.full   - Full-width container
.inner  - Centered inner content
.main-nav - Primary navigation
.toggle-menu - Mobile menu
.welcome - Welcome section
.color-cta - Colored call-to-action
.btn - Button styling
```

## Responsive Breakpoints
```
320px+   - Mobile (default)
800px+   - Tablet
1000px+  - Desktop
1300px+  - Large desktop
```

## File Size Reference
- `styles.ts` - ~400 lines (CSS)
- `layout.ts` - ~300 lines (Templates)
- `assets.ts` - ~250 lines (References)
- `pageRenderer.ts` - ~400 lines (Rendering)
- `templates.ts` - ~400 lines (Content)
- `types.ts` - ~550 lines (Utils)

## Import Cheat Sheet

```typescript
// Rendering
import { renderPage, renderHomePage, render404Page } from "./pageRenderer";

// Templates
import { 
  renderEpisodePage,
  renderCharacterPage,
  renderGalleryPage,
  renderBlogPostPage
} from "./templates";

// Assets
import { images, stylesheets, scripts, fonts } from "./assets";

// Utilities
import { 
  htmlResponse, 
  jsonResponse,
  slugify,
  formatDate,
  isValidEmail
} from "./types";

// Styles
import { baseStyles, pageStyles } from "./styles";

// Layout
import { 
  renderNavigation,
  renderFooter,
  renderLayout
} from "./layout";
```

## API Response Structure

### Success
```json
{
  "success": true,
  "data": { ... },
  "code": 200
}
```

### Error
```json
{
  "success": false,
  "error": "Message",
  "code": 400
}
```

## HTTP Status Codes
```
200 - OK
201 - Created
400 - Bad Request
401 - Unauthorized
403 - Forbidden
404 - Not Found
500 - Internal Error
503 - Service Unavailable
```

## Cache Control Patterns

```typescript
// No caching
{ /* default */ }

// Public cache for 1 hour
{ maxAge: 3600, public: true }

// Private cache for 5 minutes
{ maxAge: 300, private: true }

// No cache, always revalidate
{ noCache: true }
```

## String Utilities

```typescript
slugify("Hello World")              // "hello-world"
truncateText("Long text...", 20)    // "Long text..."
formatDate(new Date())              // "Jan 05, 2026"
isValidEmail("test@example.com")    // true
isValidUrl("https://example.com")   // true
calculateReadingTime(text)          // 5 (minutes)
```

## Navigation Structure

```html
<nav class="main-nav">
  <ul>
    <li><a href="/">Home</a></li>
    <li><a href="/guides">Guides</a></li>
    <li><a href="/caps">Caps</a></li>
    <li><a href="/chat">Chat</a></li>
    <li><a href="/about">About</a></li>
    <li><a href="/contact">Contact</a></li>
    <li><a href="/donate" class="donate-nav-btn">Donate</a></li>
  </ul>
</nav>
```

## Environment Setup

```bash
# Install dependencies
npm install

# Development
wrangler dev

# Deploy
wrangler publish
```

## Database Integration

```typescript
// In your worker
async fetch(request, env) {
  const stmt = env.DB.prepare("SELECT * FROM comments");
  const { results } = await stmt.all();
  return jsonResponse(results);
}
```

## Example Route Handler

```typescript
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    
    if (url.pathname === "/") {
      return htmlResponse(renderHomePage());
    } else if (url.pathname === "/about") {
      return htmlResponse(renderPage({
        title: "About",
        content: "<h2>About</h2>"
      }));
    } else {
      return htmlResponse(render404Page(), 404);
    }
  }
};
```

## Asset CDN

```typescript
// Images
images.logo                 // "/images/logo.png"
images.bodyBackground       // "//cdn.kpfanworld.com/images/body-bg.png"
images.bodyBackground2      // "//cdn.kpfanworld.com/images/body-bg2.png"
images.kimPossible          // "/images/kim-possible.png"

// Stylesheets
stylesheets.main            // "/css/style.css"
stylesheets.fontAwesome     // "/css/fa/font-awesome.min.css"

// Scripts
scripts.jquery              // "/js/jquery-1.12.4.min.js"
scripts.main                // "/js/main.js"

// Fonts
fonts.vipnagorgialla.woff2  // "/fonts/vipnagorgialla.woff2"
fonts.fontAwesome.woff2     // "/fonts/fa/fontawesome-webfont.woff2"
```

## Debugging Tips

1. Check TypeScript errors: `tsc --noEmit`
2. Test locally: `wrangler dev`
3. Check console: Browser DevTools
4. Log requests: `console.log(request)`
5. View worker logs: `wrangler tail`

## Performance Tips

1. Use caching headers: `htmlResponse(html, 200, { maxAge: 3600 })`
2. Preload critical fonts
3. Lazy load images: `<img loading="lazy" />`
4. Minify CSS in production
5. Use CDN for static assets

## File Organization

```
src/
├── Core rendering
│   ├── styles.ts
│   ├── layout.ts
│   └── assets.ts
│
├── Page generation
│   ├── pageRenderer.ts
│   ├── templates.ts
│   └── examples.ts
│
├── Worker & utils
│   ├── index.ts
│   ├── types.ts
│   └── renderHtml.ts
```

## Resources

- `CONVERSION_GUIDE.md` - Full documentation
- `MODULE_INDEX.md` - API reference
- `examples.ts` - Working examples
- `wrangler.json` - Worker config

---

**Last Updated:** January 5, 2026
**Version:** 1.0
**Status:** Production Ready ✅
