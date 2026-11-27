# InsuraCore — Next.js Clone

A faithful, component-driven **Next.js (App Router)** clone of the [InsuraCore](https://insuracore.vamtam.com/) insurance agency website built with **React 19**, **TypeScript**, and **Tailwind CSS v4**.

## Key Features

- **Design-Accurate Visual System**: Exact `Manrope` typography scale, `#36CE5D` primary green accent, `#F7F6F4` warm off-white surfaces, `#E9F1F4` ice-blue pills, frosted-glass overlays, and organic `.vamtam-clip-mask-top` / `.vamtam-clip-mask-bottom` section cutouts.
- **Modular Component Architecture**: Each homepage section lives in an isolated, cleanly typed component under `src/components/sections/`, backed by centralized content data in `src/data/insuracore.ts`.
- **Interactive UI Flows**:
  - Header mega-dropdown menus, responsive mobile drawer, and live site search modal.
  - Multi-tab quote form (`Auto`, `Home`, `Biz`) with category-specific fields and submission confirmation.
  - Interactive **Know Your Risks** asset switcher (`Home`, `Auto`, `Life`, `Business`) with clickable pulsing hotspot markers and detail popovers.
  - Step-by-step **Getting Covered** accordion, **Trusted by Locals** testimonial carousel, and **FAQ** accordion.

## Project Structure

```text
├── .dev/                        # Local reference files & inspection scripts (gitignored)
├── public/
│   └── images/                  # Local SVG logos, icons, and photography assets
├── src/
│   ├── app/
│   │   ├── globals.css          # Design tokens, clip-mask shapes, button & card styles
│   │   ├── layout.tsx           # Root layout with Manrope Google Font, Header, Footer
│   │   └── page.tsx             # Homepage section composition
│   ├── components/
│   │   ├── forms/
│   │   │   ├── CareerApplicationForm.tsx # Application form (name, email, phone, resume, cover letter)
│   │   │   └── TabbedQuoteForm.tsx       # Reusable Auto / Home / Biz tabbed quote form
│   │   ├── icons/
│   │   │   └── Icons.tsx        # Inline SVG icon components
│   │   ├── layout/
│   │   │   ├── Header.tsx       # Sticky navbar, dropdowns, mobile menu, search modal
│   │   │   ├── Footer.tsx       # Multi-band green/charcoal/white footer
│   │   │   └── ScrollToTop.tsx  # Floating scroll-to-top button
│   │   └── sections/
│   │       ├── HeroSection.tsx
│   │       ├── CarrierTrustSection.tsx
│   │       ├── CoverageOptionsSection.tsx
│   │       ├── StatsSection.tsx
│   │       ├── AdvisorSection.tsx
│   │       ├── ProcessSection.tsx
│   │       ├── QuoteSection.tsx
│   │       ├── TestimonialsSection.tsx
│   │       ├── RiskHotspotsSection.tsx
│   │       ├── NewsSection.tsx
│   │       ├── ServiceCenterSection.tsx
│   │       ├── FaqSection.tsx
│   │       └── PreFooterFormsSection.tsx
│   └── data/
│       └── insuracore.ts        # Typed content, navigation, hotspots, and form options
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Getting Started

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Lint & build static `out/` folder for Netlify**

   ```bash
   npm run lint && npm run build
   ```

   This generates the static export in `out/` (configured via `output: "export"` in `next.config.ts` and `netlify.toml`) ready for Netlify drag-and-drop (`app.netlify.com/drop`) or Git-connected deployment.
