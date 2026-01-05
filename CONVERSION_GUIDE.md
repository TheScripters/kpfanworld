# Kim Possible Fan World - Cloudflare Pages TypeScript Module

This project contains a comprehensive TypeScript implementation of the Kim Possible Fan World HTML structure, CSS styling, and static assets converted from the original ASP.NET Core Razor application.

## File Structure

```
src/
├── index.ts              # Main Cloudflare Workers entry point with routing
├── renderHtml.ts         # Legacy HTML render function (backward compatible)
├── pageRenderer.ts       # Page template system and rendering functions
├── layout.ts             # HTML layout components and templates
├── styles.ts             # Consolidated CSS styles
├── assets.ts             # Asset references and CDN configuration
├── index.ts              # Main entry point
```

## Modules

### `styles.ts`
Contains all CSS styling consolidated from the original KPFW project:
- Base typography and colors
- Layout utilities (.full, .inner)
- Header and navigation styles
- Mobile-responsive design
- Color CTA sections
- Donate button styling

**Exports:**
- `baseStyles` - Complete stylesheet as a template string
- `pageStyles` - Organized style objects

### `layout.ts`
HTML template components for building pages:
- `renderNavigation()` - Main header and navigation
- `renderFooter()` - Footer section
- `renderLayout()` - Complete page wrapper
- `renderWelcomeSection()` - Home page welcome area
- `renderCTASection()` - Call-to-action sections
- `renderBreadcrumbs()` - Breadcrumb navigation

**Type:**
```typescript
interface PageData {
  title: string;
  meta?: string;
  content: string;
  isAuthenticated?: boolean;
  userName?: string;
}
```

### `assets.ts`
Asset references and CDN configuration:
- Image paths and URLs
- Stylesheet links
- JavaScript file references
- Font assets (Vipnagorgialla, Font Awesome)
- Utility functions for generating asset links

**Key Functions:**
- `generatePreloadLinks()` - Critical resource preloading
- `generateStylesheetLinks()` - CSS link tags
- `generateScriptTags()` - JavaScript script tags
- `getCDNUrl()` - Build CDN URLs

### `pageRenderer.ts`
High-level page rendering system:
- `renderPage()` - Render a complete page with options
- `renderSimplePage()` - Simple text-only page
- `renderHomePage()` - Home page template
- `render404Page()` - 404 error page
- `render500Page()` - Server error page
- `renderTwoColumnLayout()` - Two-column content layout
- `renderCard()` - Card component
- `renderCardGrid()` - Grid of cards

**Type:**
```typescript
interface PageOptions {
  title: string;
  description?: string;
  keywords?: string;
  content: string;
  isAuthenticated?: boolean;
  userName?: string;
  includeInlineStyles?: boolean;
}
```

### `index.ts`
Main Cloudflare Worker entry point with routing:
- Home page route (`/`)
- Comments API route (`/api/comments`)
- 404 handling
- Error handling with 500 responses
- Database integration with Cloudflare D1

### `renderHtml.ts`
Legacy render function maintained for backward compatibility with existing database queries.

## Usage Examples

### Render a Home Page
```typescript
import { renderHomePage } from "./pageRenderer";

const html = renderHomePage();
// Returns complete HTML document
```

### Render a Custom Page
```typescript
import { renderPage } from "./pageRenderer";

const html = renderPage({
  title: "About",
  description: "Learn about Kim Possible Fan World",
  content: `
    <article>
      <h2>About Us</h2>
      <p>Welcome to our site...</p>
    </article>
  `,
});
```

### Build a Two-Column Layout
```typescript
import { renderTwoColumnLayout } from "./pageRenderer";

const html = renderTwoColumnLayout(
  mainContent,
  sidebarContent,
  "Page Title"
);
```

### Create Card Grid
```typescript
import { renderCardGrid } from "./pageRenderer";

const cards = [
  {
    title: "Episode 1",
    description: "The beginning...",
    link: "/episode/1",
    imageUrl: "/images/ep1.jpg",
  },
  // ... more cards
];

const html = renderCardGrid(cards);
```

## CSS Classes Reference

### Layout
- `.full` - Full-width container with max-width constraints
- `.inner` - Inner padding container (max 1230px)
- `.cf` - Clearfix utility

### Navigation
- `.main-nav` - Primary navigation menu
- `.toggle-menu` - Mobile menu toggle button
- `[id$="nav-copy"]` - Off-screen navigation panel
- `.donate-nav-btn` - Special styling for donate button

### Typography
- `h2` - Custom Vipnagorgialla font styling
- `a` - Yellow color (#ff0) by default
- `a:visited` - Green color (#6c6)

### Sections
- `.welcome` - Welcome section with padding
- `.color-cta` - Colored call-to-action section
- `.intro` - Introduction box with semi-transparent background
- `.kp` - Kim Possible character image container

### Responsive Breakpoints
- Mobile first (base styles)
- `@media (min-width: 800px)` - Tablet
- `@media (min-width: 1000px)` - Desktop
- `@media (min-width: 1300px)` - Large desktop

## Color Scheme

- **Background:** #202020 (dark gray)
- **Primary accent:** #0f0 (bright green)
- **Secondary accent:** #ff0 (bright yellow)
- **Text:** #fff (white)
- **Links:** #ff0 (yellow)
- **CTA background:** #0084cf (blue)
- **Borders:** Often use green (#0f0)

## Font Stack

- **Headings:** "Vipnagorgialla", Arial, sans-serif
- **Body:** Arial, sans-serif
- **Icon font:** Font Awesome

## External Resources

### CDN
- Base URL: `//cdn.kpfanworld.com`
- Images served from: `/images/`
- Backgrund images (repeat-y, fixed attachment):
  - `//cdn.kpfanworld.com/images/body-bg.png`
  - `//cdn.kpfanworld.com/images/body-bg2.png`

### Analytics & Monitoring
- Google Analytics: UA-96443023-1
- Microsoft Clarity: 3vnsj6zy87

## Browser Support

- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Responsive design from 320px width and up

## Conversion Notes

This module system has been extracted from the original KPFW ASP.NET Core Razor Views project:
- **Original location:** `C:\Websites\kpfw\src\kpfw\kpfw`
- **Views extracted from:** `/Views/Master.cshtml` and related templates
- **Styles consolidated from:** `/wwwroot/css/`
- **Assets referenced from:** `/wwwroot/` structure

The conversion maintains:
- All original CSS styling and responsive breakpoints
- Original layout structure and semantic HTML
- Navigation menu items and structure
- Font choices and typography hierarchy
- Color scheme and visual branding
- CDN references and external resources

## Future Enhancements

Potential additions:
- Form components (contact, login)
- Page listing and archive views
- Search functionality
- Dynamic content loading
- User authentication UI
- Admin panel templates

## License

This module is part of Kim Possible Fan World and follows the same license as the original project.
