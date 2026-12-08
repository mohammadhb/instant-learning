# Instant Learning

A curated, searchable gallery of interactive websites for learning — featuring Instagram-style multi-photo carousels directly on every card, per-category filtering, sorting, bookmarks, and an expanded lightbox preview.

![Instant Learning Gallery Cover](docs/cover.png)

## Featured Learning Sites (27 Curated Platforms)

- **System Design & Infra**: [Designed to Scale](https://designed-to-scale.vercel.app/), [Protocol Explorer](https://protocol-explorer-alpha.vercel.app/), [Infra X-Ray](https://infraxray.com/), [System Design Atlas](https://sdatlas.vercel.app/), [Systemly](https://system-design-lld-hld.vercel.app/), [BreakStack](https://breakstack.dev/)
- **Simulators**: [ER-6 Terrain Explorer](https://fable-rover.vercel.app/), [System Design Simulator](https://systemdesignsimulator.org/), [TechViz Hub](https://techviz.dev/)
- **Algorithms & CS**: [Byte-Sized Algorithms](https://byte-sized-algorithms.vercel.app/), [VisuAlgo](https://visualgo.net/), [Red Blob Games](https://www.redblobgames.com/)
- **Hardware & 3D Engineering**: [RoverKit](https://roverkit.vercel.app/), [Learn Arduino](https://learn-arduino-red.vercel.app/), [Learn ESP32](https://learn-esp32.vercel.app/), [Electronics 101](https://electronics-101-six.vercel.app/), [How It's Wired](https://how-its-wired.vercel.app/), [Spark to Wheels](https://spark-to-wheels.vercel.app/)
- **Security & Cryptography**: [Well-Kept Secrets](https://well-kept-secrets.vercel.app/)
- **Databases & SQL**: [Well-Structured Queries](https://well-structured-queries.vercel.app/), [SQL Murder Mystery](https://mystery.knightlab.com/)
- **CLI, Regex & Tools**: [Regex Learn](https://regexlearn.com/), [explainshell](https://explainshell.com/)
- **Explorable Explanations**: [Bartosz Ciechanowski](https://ciechanow.ski/), [Explorable Explanations](https://explorabl.es/), [Nicky Case](https://ncase.me/), [Backcountry 101](https://backcountry-101.vercel.app/)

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
