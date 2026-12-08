# Instant Learning

A curated, searchable gallery of interactive websites for learning — featuring Instagram-style multi-photo carousels directly on every card, per-category filtering, sorting, bookmarks, and an expanded lightbox preview.

![Instant Learning Gallery Cover](docs/cover.png)

## Featured Learning Sites

| Site | Category | Description |
| --- | --- | --- |
| **[Well-Kept Secrets](https://well-kept-secrets.vercel.app/)** | Security & Cryptography | Visual explainer of how the world’s systems are kept secure — from early ciphers to HTTPS, Bitcoin, passkeys, AI, and quantum computers. |
| **[Designed to Scale](https://designed-to-scale.vercel.app/)** | System Design | Interactive system design course with animated step-through diagrams for load balancing, caching, sharding, consensus, queues, and whole-system architectures. |

## Features

- **Instagram-Style Multi-Photo Cards**: Swipe horizontally with touch or trackpad (`scroll-snap`), drag with mouse, click floating `<` / `>` chevrons, jump via pagination dots, or use `ArrowLeft` / `ArrowRight` keys directly on any card.
- **Expanded Lightbox Preview**: Click any preview image or expand button to inspect slides at full size with a 4-thumbnail strip, full description, tags, and direct website link.
- **Search, Filter & Sort per Category**:
  - Instant multi-term search across titles, taglines, descriptions, and tags (`/` keyboard shortcut to focus).
  - Category pills with live counts reflecting active filters.
  - Composable **Pricing**, **Difficulty Level**, and **Saved** filters with removable active chips.
  - **Grid** and **By Category** grouped layout views.
  - 5 sort modes: `Featured`, `Most Popular`, `Highest Rated`, `Newest Added`, and `Alphabetical (A–Z)`.
- **URL Query Sync & Persistent Bookmarks**: Active search, filters, and sort state stay synced with URL query parameters, and saved bookmarks persist in `localStorage`.

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6** + **Tailwind CSS v4**
- **Lucide React** icons
- **Vitest** + **React Testing Library**

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run unit and integration tests
npm test

# Type-check and build for production
npm run build
```

## Adding New Websites

1. Add a new entry to `LEARNING_SITES` (and a new category to `CATEGORIES` if needed) in [`src/data/sites.ts`](src/data/sites.ts).
2. Add 4 preview screenshots (`public/previews/<site-id>-[1-4].png`) or update and run [`scripts/capture-screenshots.mjs`](scripts/capture-screenshots.mjs) to capture 2x headless Chrome screenshots automatically.
3. Run `npm test && npm run build` to verify.

## GitHub Pages Deployment

Deployment is automated via [`.github/workflows/deploy-pages.yml`](.github/workflows/deploy-pages.yml) on every push to `main` (and via manual `workflow_dispatch`).

To enable it once in your repository:
1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `main` to trigger the build, test, and Pages deployment.
