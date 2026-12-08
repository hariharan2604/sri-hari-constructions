# Buildcraft Construction Portfolio

A modular React and TypeScript prototype for a construction portfolio, project discovery experience and demo brochure purchase flow.

## Setup

```powershell
npm install
npm run dev
```

Open `http://localhost:5173`.

## Production build

```powershell
npm run build
npm run preview
```

## Type checking

```powershell
npm run typecheck
```

## Design system

- Brand serif: Cormorant Garamond
- Brand sans: Plus Jakarta Sans
- Limestone background: `#F5F3ED`
- Deep green-charcoal: `#202724`
- Terracotta accent: `#A66F4C`
- Muted sage: `#66766A`

All project, brochure, contact and company pages use these shared typography and colour tokens.

## Modular styles

- `src/styles/base.css` — Tailwind import, reset, foundational variables and shared elements
- `src/styles/editorial.css` — editorial layout refinement and shared page presentation
- `src/styles/brand.css` — final brand tokens and customer-facing visual system
- `src/styles/responsive.css` — tablet and mobile breakpoints

`src/index.css` imports these modules through a single application entry point.

## Test suite

```powershell
npm run test
npm run typecheck
npm run build
```

## Backend integration structure

- `src/services/projectRepository.ts` — project, category and testimonial data boundary
- `src/services/brochureRepository.ts` — brochure metadata boundary
- `src/services/purchaseRepository.ts` — purchase entitlement storage boundary
- `src/services/serviceRepository.ts` — construction service data boundary
- `src/context/PurchaseContext.tsx` — UI-facing purchase state
- `src/utils/brochurePdf.ts` — visual brochure PDF export

The static repositories can be replaced with API implementations without changing page components. Purchase state must move to server-side entitlements for production; never treat a frontend callback or localStorage entry as payment proof.
