# Removed Components (Kept For Later)

These product components were not used by any page, so they were deleted on
8 Dec 2026 to keep the code easy to read. Nothing is lost: git still has
them, and **the data they showed is still in the repo**.

## How to bring one back

Every file below is in commit `8da2cfa`. To restore one, run from the repo
root (the quotes matter because of the square brackets):

```bash
git checkout 8da2cfa -- "src/app/products/components/sections/TorqueTables.tsx"
```

Then import it in the page where you want it and pass it its data.

The folders were reorganised after that commit (see the map in
`docs/FRONTEND-GUIDE.md`), so move a restored file into the numbered folder
of the page that uses it, e.g. `components/2-category/new-design/sections/`.

## Ready-made sections (newest, worth reusing)

| File | What it showed | Its data (still in the repo) |
| --- | --- | --- |
| `src/app/products/components/sections/TorqueTables.tsx` | Installation tables side by side (tube tightening torque, valve assembly torque) in kgf·cm and N·m | `TUBE_TORQUE` and the valve torque rows in `src/app/products/data/technical.ts` (catalogue p. 63) |
| `src/app/products/components/sections/ValveGuide.tsx` | "How Each Valve Works": one card per valve type with the maker's diagram, purpose, how it works and key features | `VALVE_GUIDE` in `src/app/products/data/valveGuide.ts` (its taglines are still used by the category page) |
| `src/app/products/components/sections/TypeTiles.tsx` | A row of product-type tiles (photo, name, arrow), like the category mosaic on /products, for a "Shop by type" panel | Passed in by the page (a list of `{ label, href, image }`) |

Good candidates for the regulators page or the series pages: the part
number guide and the torque tables especially.

## Old design (from October, replaced by the current pages)

| File | What it was |
| --- | --- |
| `src/app/products/[id]/components/ProductDetailView.tsx` | An early category page: hero, then a grid of `ProductCard`s |
| `src/app/products/[id]/components/ProductCard.tsx` | The card that grid used (image, name, button) |
| `src/app/products/[id]/components/ProductHero.tsx` | A banner with title, subtitle and image, used by the early pages |
| `src/app/products/components/ProductHero.tsx` | A near-copy of the one above (two versions of the same banner) |

These are only worth a look as history; the current designs replaced them.

## Needle valve Connections section (removed 9 Dec 2026, never committed)

A "Connections" section under Dimensions (tabs per pressure class: port
thread, gland hex, collar thread, links to matching glands, collars, tube
and nipples) was built and then taken off before any commit, to be redone
with a different design. It is not in git. Kept outside the repo:

- data with every value and API-checked part link:
  `~/Downloads/needle-valve-connections/needleValveConnections.reference.ts`
- the four assembly pictures cropped from the catalogue (Port Type pages,
  PDF pages 13-16 / printed 58-61): same folder, `connection-*-pressure.webp`

## Series page Body Types cards (removed 9 Dec 2026)

The Body Types photo cards (one-at-a-time slider with dots on phones, and a
clickable flow-pattern tile per card) were replaced by part-number codes and a
description on the configurator's Body Type chips, with the main photo
switching to the picked type. To bring the cards back:

git checkout a1a1dd2 -- src/app/products/components/3-series/details/TypeCards.tsx src/app/products/components/3-series/details/FlowThumb.tsx src/app/products/components/3-series/details/SliderDots.tsx src/app/products/components/3-series/details/useCardSlider.ts
