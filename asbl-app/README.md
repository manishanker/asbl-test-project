# ASBL Projects Showcase

A modern, Apple-inspired web application that showcases ASBL's (Ashoka Builders India Pvt Ltd) apartment projects across Hyderabad. Built with React, Vite, and Tailwind CSS.

**Live URL:** [https://asbl-projects-showcase.netlify.app](https://asbl-projects-showcase.netlify.app)

**Data Source:** [https://asbl.in/our-projects](https://asbl.in/our-projects)

---

## Features

- **Apple-inspired design** — Clean typography, dark theme, smooth scroll-triggered animations, generous whitespace
- **Hero section** — Gradient text with animated background orbs and a clear call-to-action
- **Animated statistics** — Counter animations for key metrics (7 projects, 4,162+ homes, 38+ acres)
- **Project showcase** — Alternating left/right layout with real building renders from ASBL's media server
- **Comparison table** — "At a Glance" section with desktop table and mobile card views
- **Detail modal** — Click any project to see full specs, pricing, amenities, and RERA details
- **Fully responsive** — Optimized for mobile, tablet, and desktop viewports
- **Lazy loading** — Images load on scroll using `loading="lazy"` for performance
- **Scroll animations** — IntersectionObserver-based reveal animations with no heavy animation libraries

## Projects Covered

| Project | Location | Units | Status |
|---------|----------|-------|--------|
| ASBL Broadway | Financial District | 885 | Newly Launched |
| ASBL Spectra | Financial District | 1,182 | Handover in Progress |
| ASBL Landmark | Kukatpally | 676 | Under Construction |
| ASBL Loft | Financial District | 180 | Under Construction |
| ASBL Spire | Kokapet | 394 | Completed |
| ASBL Lakeside | Khajaguda | 367 | Completed |
| ASBL Springs | Pocharam | 478 | Delivered |

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| [React 18](https://react.dev) | UI library |
| [Vite 5](https://vite.dev) | Build tool and dev server |
| [Tailwind CSS 4](https://tailwindcss.com) | Utility-first styling |
| [Vitest](https://vitest.dev) | Unit testing framework |
| [Testing Library](https://testing-library.com) | Component testing utilities |
| [Netlify](https://netlify.com) | Hosting and deployment |

## Project Structure

```
asbl-app/
├── index.html                  # Entry HTML with Google Fonts
├── vite.config.js              # Vite + Tailwind + Vitest config
├── package.json
├── src/
│   ├── main.jsx                # React entry point
│   ├── App.jsx                 # Root component
│   ├── index.css               # Tailwind imports + custom theme
│   ├── data/
│   │   └── projects.js         # All 7 ASBL projects data
│   ├── components/
│   │   ├── Navbar.jsx          # Fixed nav with scroll-aware styling
│   │   ├── Hero.jsx            # Full-screen hero with animations
│   │   ├── Stats.jsx           # Animated counter statistics
│   │   ├── ProjectShowcase.jsx # Alternating project cards with images
│   │   ├── ProjectGrid.jsx     # Comparison table / mobile cards
│   │   ├── ProjectModal.jsx    # Full detail modal with specs
│   │   ├── Footer.jsx          # Footer with disclaimer
│   │   └── useInView.js        # IntersectionObserver hook
│   └── test/
│       ├── setup.js            # Test setup (jest-dom, IO mock)
│       ├── projects.test.js    # Data integrity tests (12 tests)
│       ├── components.test.jsx # Component rendering tests (31 tests)
│       └── useInView.test.js   # Hook unit tests (2 tests)
└── dist/                       # Production build output
```

---

## Getting Started

### Prerequisites

- Node.js >= 18
- npm >= 9

### Installation

```bash
git clone <repo-url>
cd asbl-app
npm install
```

### Development

```bash
npm run dev
```

Opens at `http://localhost:5173`

### Build

```bash
npm run build
```

Outputs to `dist/`. Preview locally with:

```bash
npm run preview
```

### Lint

```bash
npm run lint
```

---

## Testing

### Run all tests

```bash
npm test
```

### Watch mode

```bash
npm run test:watch
```

### Test coverage

```bash
npm run test:coverage
```

### Test Suite Overview

**45 tests across 3 test files:**

#### Data Integrity Tests (`projects.test.js`) — 12 tests
- Verifies all 7 projects are present
- Validates required fields exist on every project
- Ensures unique IDs and RERA numbers
- Checks configuration and amenity minimums
- Validates total unit count (4,162)
- Verifies image URLs point to `media.asbl.in`
- Verifies project URLs point to `asbl.in`
- Validates status color mappings
- Confirms all expected project names

#### Component Tests (`components.test.jsx`) — 31 tests
- **App (1):** Renders without crashing
- **Navbar (4):** Brand name, navigation links, correct href targets, external link attributes
- **Hero (5):** Main heading, company name, explore button, section link, key stats
- **Stats (1):** All stat labels render
- **ProjectShowcase (5):** Section heading, project names, taglines, images with alt text, click handler
- **ProjectGrid (2):** Section heading, project names in grid
- **ProjectModal (10):** Project details, image, RERA number, amenities, price range, official link, close button, Escape key, backdrop click, key specs
- **Footer (3):** Brand text, disclaimer, external links

#### Hook Tests (`useInView.test.js`) — 2 tests
- Returns ref and boolean state
- Handles IntersectionObserver behavior

---

## Deployment

### Current Setup: Netlify

The app is deployed on Netlify with manual CLI deploys.

```bash
# Build and deploy
npm run build
netlify deploy --dir=dist --prod --site=<SITE_ID>
```

**Live URL:** https://asbl-projects-showcase.netlify.app

### Netlify Configuration (if using Git-based deploys)

Create `netlify.toml` in the project root:

```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### Alternative Deployment Options

| Platform | Command | Notes |
|----------|---------|-------|
| **Vercel** | `npx vercel --prod` | Zero-config for Vite projects |
| **GitHub Pages** | `gh-pages -d dist` | Free, needs `base` in vite.config |
| **Surge** | `npx surge dist/` | Simple static hosting |
| **AWS S3 + CloudFront** | `aws s3 sync dist/ s3://bucket` | Enterprise-grade, custom domain |
| **Firebase Hosting** | `firebase deploy` | Google infrastructure |

### CI/CD Pipeline (GitHub Actions)

Example workflow for automated deployments:

```yaml
# .github/workflows/deploy.yml
name: Deploy
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm
      - run: npm ci
      - run: npm test
      - run: npm run build
      - uses: netlify/actions/cli@master
        with:
          args: deploy --dir=dist --prod
        env:
          NETLIFY_AUTH_TOKEN: ${{ secrets.NETLIFY_AUTH_TOKEN }}
          NETLIFY_SITE_ID: ${{ secrets.NETLIFY_SITE_ID }}
```

---

## Future Enhancements

### Short Term
- [ ] **Search and filter** — Filter projects by status (Completed, Under Construction, Newly Launched), configuration (2/3/4 BHK), or price range
- [ ] **Image gallery** — Carousel/lightbox with multiple images per project (floor plans, amenity photos, construction progress)
- [ ] **Map integration** — Interactive map showing all project locations across Hyderabad with clickable markers
- [ ] **Dark/Light mode toggle** — Currently dark-only; add system-preference-aware theme switching

### Medium Term
- [ ] **EMI calculator** — Built-in mortgage calculator with customizable interest rates and tenure
- [ ] **Comparison tool** — Side-by-side comparison of 2-3 selected projects
- [ ] **Floor plan viewer** — Interactive floor plans with room dimensions and orientation
- [ ] **Construction progress tracker** — Timeline/progress bars showing current construction status for ongoing projects
- [ ] **Neighborhood insights** — Nearby schools, hospitals, metro stations, IT parks for each project location

### Long Term
- [ ] **Backend API** — Move from static data to a CMS or API for real-time updates (pricing, availability)
- [ ] **User accounts** — Save favorite projects, schedule site visits, request callbacks
- [ ] **Virtual tour integration** — 360-degree walkthroughs embedded per project
- [ ] **Multilingual support** — Hindi and Telugu translations for wider accessibility
- [ ] **SEO optimization** — Server-side rendering (Next.js migration) for better search engine visibility
- [ ] **Analytics dashboard** — Track which projects get the most engagement
- [ ] **PWA support** — Offline access, home screen install, push notifications for price updates

### Performance
- [ ] **Image optimization** — Self-host images with responsive `srcset` and WebP/AVIF formats
- [ ] **Code splitting** — Lazy-load the modal and grid components
- [ ] **Service worker** — Cache static assets for instant repeat loads
- [ ] **Lighthouse CI** — Automated performance budgets in CI pipeline

---

## Disclaimer

This is a showcase/portfolio project. All project information and images are sourced from [asbl.in](https://asbl.in) and publicly available sources. This is **not** an official ASBL website.

---

## License

MIT
