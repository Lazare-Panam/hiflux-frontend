# How This Website Is Built: A Beginner's Guide

This guide explains the Hiflux UK website code from the ground up, using real
files from this project as examples. Read it top to bottom once, then use it as
a map when you need to change something.

---

## 1. The big picture

The website is a **Next.js** app (version 16) written in **TypeScript**, with
**React** components styled using **MUI** (Material UI).

```
Browser  ──asks for /about──▶  Next.js (this code)  ──asks for product data──▶  Hiflux API (.NET, Azure)
         ◀──HTML page────────                       ◀──JSON──────────────────
```

* **This repo** = the frontend: what pages look like and how they behave.
* **The API** (`hiflux-api`, a separate project) = the product database: series,
  models, prices. The frontend only *reads* it. We never hard-code product data.

To run it on your machine:

```bash
npm run dev      # start the site on http://localhost:3000 (reloads as you save)
npx tsc --noEmit -p .   # check for type errors (TypeScript)
npm run lint     # check code style problems (ESLint)
```

---

## 2. Folders: where things live

```
src/
├── app/            ← pages and the components that belong to them
│   ├── layout.tsx  ← the frame around EVERY page (navbar, footer, fonts)
│   ├── page.tsx    ← the homepage  (/)
│   ├── about/      ← the About page (/about)
│   ├── products/   ← /products and every category / series / model page
│   ├── contact/    ← /contact
│   ├── Common/     ← things used on many pages: Navbar, Footer, FAQ, design kit (ui.tsx)
│   ├── Landing/    ← the homepage sections
│   └── api/        ← small server endpoints of our own (e.g. /api/menu-pressures)
├── api/            ← functions that fetch data from the Hiflux API
├── store/          ← the shopping cart (remembered in the browser)
└── theme/          ← MUI theme and app-wide "providers"
docs/               ← this guide
public/             ← files served as-is (logos, favicon)
```

**Rule of thumb:** if you want to change *one page*, look in its folder under
`src/app/`. If you want to change something on *every page* (menu, footer),
look in `src/app/Common/`.

---

## 3. Pages: folders become addresses

In Next.js (the "App Router"), **the folder structure is the website address**.
A file named `page.tsx` makes that folder a page:

| File                                         | Address                              |
| -------------------------------------------- | ------------------------------------ |
| `src/app/page.tsx`                           | `/`                                  |
| `src/app/about/page.tsx`                     | `/about`                             |
| `src/app/products/page.tsx`                  | `/products`                          |
| `src/app/products/[category]/page.tsx`             | `/products/union-adapters`, `/products/high-pressure-valves`, ... |
| `src/app/products/[category]/[series]/page.tsx` | `/products/union-adapters/adp-mm-60k`, ... |

A folder name in **square brackets** like `[category]` is a *placeholder*: one file
serves many addresses. The page receives the real value (`"union-adapters"`)
and uses it to fetch the right data from the API.

Other special file names Next.js understands:

* `layout.tsx` – wraps the pages below it. `src/app/layout.tsx` adds the
  navbar and footer to every page.
* `route.ts` – not a page but a small API endpoint (returns JSON), e.g.
  `src/app/api/menu-pressures/route.ts` builds the "By Pressure / By Size"
  data for the Products menu.

**Example: open `src/app/about/page.tsx`.** It is short on purpose. It sets the
page title for Google, then lists the sections in order:

```tsx
export default function AboutPage() {
  return (
    <Box component="main">
      <AboutHero />
      <TwoCompanies />
      <UkProof />
      ...
    </Box>
  );
}
```

To move a section up or down the page, move its line here. That's it.

---

## 4. Components: the building blocks

A **component** is a function that returns what to show (JSX, the HTML-like
code). Its name starts with a capital letter, and you use it like a tag:
`<SectionHeader />`.

Components take **props** (inputs), like a function's arguments. Here is the
real `SectionHeader` (`src/app/products/components/shared/SectionHeader.tsx`),
shortened:

```tsx
export default function SectionHeader({ eyebrow, title, sub }: {
  eyebrow?: string;           // ? means optional
  title: React.ReactNode;     // any text or JSX
  sub?: React.ReactNode;
}) {
  return (
    <Box>
      {eyebrow && <Typography>{eyebrow}</Typography>}   {/* only if given */}
      <Typography component="h2">{title}</Typography>
      {sub && <Typography>{sub}</Typography>}
    </Box>
  );
}
```

and it is used all over the site like this:

```tsx
<SectionHeader eyebrow="Our History" title="16 Years Of High Pressure" sub="..." />
```

**Why bother?** Write the heading style once, reuse it everywhere. Change it in
one file and every page updates.

### Reading JSX

| You see                          | It means                                                    |
| -------------------------------- | ----------------------------------------------------------- |
| `<Box>...</Box>`                 | a container (MUI's version of a `<div>`)                    |
| `{title}`                        | insert the value of a JavaScript variable                  |
| `{a && <X />}`                   | show `<X />` only if `a` is true / not empty               |
| `{a ? <X /> : <Y />}`            | show X if `a`, otherwise Y                                  |
| `{list.map((item) => <X key={item.id} ... />)}` | one `<X>` per item in a list (`key` must be unique) |
| `{/* comment */}`                | a comment inside JSX                                        |

### Export styles you'll see

```tsx
export default function AboutFaq() {}   // import AboutFaq from "./AboutFaq";
export function Timeline() {}           // import { Timeline } from "./Timeline";
```

Both are fine; the curly braces in the import must match how it was exported.

---

## 5. Styling with `sx`

Instead of separate CSS files, MUI components take an `sx` prop: CSS written
as a JavaScript object (property names in camelCase).

```tsx
<Box sx={{ bgcolor: "#fff", p: 3, borderRadius: "6px" }}>
```

* `p: 3` = padding of 3 × 8px = 24px (spacing numbers are multiples of 8px).
  Same for `m` (margin), `px`/`py` (left+right / top+bottom), `mt` (margin-top)...
* **Responsive values:** `fontSize: { xs: "1rem", md: "1.4rem" }` means 1rem on
  phones (`xs` and up), 1.4rem from tablets/desktops (`md` and up).
  Breakpoints: `xs` 0px, `sm` 600px, `md` 900px, `lg` 1200px.
* `"&:hover": { ... }` = styles when the mouse is over it.
* `...CARD` = "copy in all the styles from CARD". Shared pieces like this live
  in small files, e.g. `src/app/about/sections/styles.ts`.

The shared design kit is `src/app/Common/ui.tsx` (`LINE`, `GREY_BG`, `SectionTitle`, button styles...). The brand blue itself is defined once in `src/theme/brand.ts` (`BLUE`, `BLUE_DARK`); the MUI theme uses it as `primary.main`, so in `sx` you can simply write `color: "primary.main"`.
Use those names instead of typing hex codes, so colours stay consistent.

**Site rule:** all text is shown Capitalised Like This by CSS. To keep
something exactly as typed (an email address, a part number), give it
`className="no-caps"`.

---

## 6. Data: keep words and numbers out of the layout

Most pages separate **what** is shown from **how** it looks:

* `src/app/about/data.ts` – the About page's facts: history years, patents,
  customer names, photo links.
* `src/app/products/data/` – frontend-only extras for product pages: page
  wording (`categoryCopy.ts`), FAQ, downloads, better photos (`seriesPhotos.ts`).
* `src/app/Common/company.ts` – company name, number, VAT and address, used
  by the footer and About page.

So to add a 2027 milestone you only edit `TIMELINE` in `about/data.ts`; the
timeline section draws whatever is in that list.

**Product data (series, models, prices) always comes from the API** (see 8).

---

## 7. Server components vs client components (`"use client"`)

This is the most important Next.js idea, and the easiest to trip over.

* **Server component (the default):** runs on the server, produces HTML, and
  sends it to the browser. It can `await` data from the API directly. It
  *cannot* react to clicks or remember anything.
* **Client component:** starts with the line `"use client";`. Its code is also
  sent to the browser so it can be interactive: buttons, menus, sliders,
  `useState`.

```tsx
"use client";                              // ← makes this a client component
import { useState } from "react";

export function Timeline() {
  const [active, setActive] = useState(0); // a remembered value + its setter
  return (
    <button onClick={() => setActive(active + 1)}>Later</button>
    // clicking calls setActive → React redraws with the new value
  );
}
```

### `useState` in one sentence
`const [value, setValue] = useState(start)` gives a value that survives
redraws; calling `setValue(newValue)` stores it and redraws the component.
Never change `value` directly.

### `useRef`
`const box = useRef(null)` points at a real element on the page (e.g. to
scroll it). Changing a ref does *not* redraw.

### A real mistake to learn from
When the About page was split into files, the sections without buttons lost
their `"use client"` line. The page crashed with *"Attempted to call ...
createSvgIcon ... from the server, but it's on the client"*: some MUI icon
code only runs as client code. Putting `"use client"` back fixed it. **If you
see an error mentioning "server" and "client", check the `"use client"` line
first.**

### Example: the header, split into small pieces

`src/app/Common/Navbar/` shows how one big component becomes many small ones:

```
Navbar/
├── Navbar.tsx            ← the bar itself: puts the pieces in order, holds
│                           "which menu is open" (useState)
├── navData.ts            ← the menu words and links (edit menus here)
├── DesktopNavLink.tsx    ← one link in the bar ("PRODUCTS ⌄")
├── MembershipBadges.tsx  ← HEA | Hydrogen Scotland logos
├── DesktopActions.tsx    ← Cart, Shop, Request a Quote
├── MobileActions.tsx     ← phone: call + cart icons
├── MobileDrawer.tsx      ← phone menu that slides in
├── MobileProductsMenu.tsx← Products inside the phone menu
├── hooks.ts              ← useCartCount, useScrolled, useNavColors
├── styles.ts             ← shared sx styles for the bar
└── megaMenu/             ← the big desktop dropdown
    ├── MegaMenuPanel.tsx ← picks the tabs + which panel to show
    ├── CategoryTabs.tsx  ← Valves | Fittings | Tubing | ...
    ├── ShopByPanel.tsx   ← the big layout (types | By ... rows | guides)
    ├── ShopByRows.tsx, FeaturedCard.tsx, TypePhoto.tsx,
    │   ConfigureButton.tsx, SideColumn.tsx, ViewAllLink.tsx, HoverRow.tsx
    ├── SimplePanel.tsx, LinkColumn.tsx, TypeGroupsColumn.tsx
    ├── menuData.ts       ← loads /api/menu-pressures (useMenuEntries)
    └── styles.ts         ← BLUE, LINE, headings, fade animations
```

The same idea is used across the site. Bigger pages keep their **logic** in a
plain `.ts` file (rules, sorting, data) and their **layout** in small
components:

| Page | Logic | Layout pieces |
|---|---|---|
| /shop | `shop/components/useShopFilters.ts`, `shopData.ts` | `ShopHeader`, `ShopSidebar`, `ResultsToolbar`, `GridCard`, `ListRow`, `BuyBox`... |
| /cart | `cart/components/quoteEmail.ts` | `EmptyCart`, `CartLine`, `OrderSummary` |
| /contact | `contact/enquiry.ts` | `ContactPanel`, `FormField`, `EnquirySent` |
| /news | `news/listing.ts`, `news/blogTypes.ts` | `NewsHero`, `TopicCards`, `LatestArticle`, `NewsSections`, `ArticleRow` |
| footer | `Common/Footer/footerData.ts` | `FooterBrand`, `FooterLinkColumns`, `FooterBottomBar` |

Notice the pattern: **state lives in the parent** (`Navbar` knows which menu
is open) and is **passed down as props** (`<DesktopNavLink active={...} />`).
The child just draws what it is told and calls a function prop
(`onEnter`, `onNavigate`) when something happens.

---

## 8. Getting data from the API

The functions in `src/api/` call the Hiflux API with **axios**
(`axiosClient.ts` holds the API address).

**In a server component** you simply `await` them:

```tsx
// src/app/products/[category]/page.tsx (simplified)
export default async function ProductCatalogPage({ params }) {
  const { category: id } = await params;              // e.g. "union-adapters"
  const data = await getCatalog(id);        // JSON from the API
  return <CategoryView data={data} id={id} />;
}
```

**In a client component** we use **React Query** (`useQuery`), which fetches
in the browser, caches, and gives you `isLoading` / `data`:

```tsx
const { data, isLoading } = useQuery({
  queryKey: ["menu-shop-by"],
  queryFn: () => fetch("/api/menu-pressures").then((r) => r.json()),
});
```

The cache is why a change to the menu sometimes needs a hard refresh
(Cmd + Shift + R) before you see it.

### Types: telling TypeScript what data looks like

Every file is TypeScript in **strict** mode, and lint rejects `any`. So
every value has a known shape, and a typo like `item.prcie` is an error
before the page even runs.

- Describe data with a `type` (or `interface`):
  `type ShopItem = { part: string; price: number | null; ... }`.
  `number | null` means "a number, or nothing" (no online price).
- Props get a type too: `function CartLine({ item }: { item: CartItem })`.
- API calls name the shape they expect:
  `axiosClient.get<ProductDetail>(...)`. Without the `<...>` the result is
  `any`, which switches type checking off for everything that uses it.
- Types are a promise, not a check: if the API ever sends a different
  shape, TypeScript can't know. That's why the code uses `?.` and `??`
  (e.g. `data?.variants ?? []`) wherever API data might be missing.

### Map of the product pages

The product pages are five levels deep. **Address folders** (in square
brackets) only hold the `page.tsx` that fetches the data and puts sections in
order. **All the pieces** for a page sit in one numbered folder in
`products/components/`, numbered in the order a visitor clicks through.
Wording and settings sit in `products/data/`. The rules (sorting, prices, SEO
text) are plain `.ts` files with tests in `tests/unit/`.

| # | Address | Page file (in `products/`) | Its pieces (in `products/components/`) |
| --- | --- | --- | --- |
| 1 | `/products` | `page.tsx` | `1-all-products/`: `ProductsExplorer` (pressure finder + tiles, pieces in `explorer/`), `cutaway/` ("A closer look inside"), `ProductsFaq`, `MadeByHiflux`, `ResourcesSection` |
| 2 | `/products/high-pressure-valves` (a category) | `[category]/page.tsx` | `2-category/`: `new-design/` (`CategoryView` + its `sections/`), `old-design/` (`CatalogView`), `series-grid/` (the series cards both designs use), `editorial/` (written blocks), `grid-design/` (categories the API marks as a single product) |
| 3 | `/products/<category>/<series>` | `[category]/[series]/page.tsx` | `3-series/`: page sections and `seriesMetadata.ts` (title, description); `configurator/` for series with option buttons |
| 4 | `/products/<category>/<series>/variants` (all models) | `[category]/[series]/variants/page.tsx` | `4-all-models/`: `VariantsBrowser` (filters + search, rules in `browserLogic.ts`), `VariantsTable` + pieces in `table/`, rules in `table/tableLogic.ts` |
| 5 | `/products/<category>/<series>/variants/<SKU>` (one model) | `[category]/[series]/variants/[sku]/page.tsx` | `5-one-model/`: `variantData.ts` (rules), `variantSeo.ts` (title/H1/description), sections |
| – | Used by several pages (and About) | – | `shared/`: `Wide`, `SectionHeader`, `PageHero`, `SwipeRail`, `CertificationsStrip` |

**Which design a category uses:** `NEW_DESIGN` in `[category]/page.tsx`.
Listed categories use `2-category/new-design/`; the rest use `old-design/`.
Categories don't get their own folders: a category's wording lives in
`products/data/` (`categoryCopy.ts`, `editorial.ts`, `downloads.ts`,
`categoryFaqs.tsx`), so adding one is a matter of adding entries there.

**The configurator** (option buttons that build a part number) is
`3-series/configurator/SeriesConfigurator.tsx`. It keeps the state; its rules
are in `configuratorLogic.ts` next to it.

**Series detail tabs** (beside the configurator) are in `3-series/details/`.
The title sits on a studio band in the body type's colour (the photo's colour),
which fades slowly into white with no line under it. Below, the product area is
one white panel with two columns and no cards between them, so it reads as one
piece. Left: the photo with the key figures under it, the configurator and
price. Right: the detail tabs, then the datasheet (`DocLinks.tsx`) and the trust
tiles; the Specification tab also holds "About This Range"
(`OverviewAndFeatures.tsx`). The tab panel (`DetailPanel.tsx`) scrolls with the page (no scroll box of its own)
and its tab row stays pinned under the header. On phones (below `md`) there are no tabs: every section is shown one after another under its own heading, and the pinned row becomes a sideways-scrolling bar of section names that jumps to a section and underlines the one being read (`PanelTabs.tsx`). Choices are made only in the
configurator: the Dimensions and Inside The Valve tabs show the configured model,
with a "Showing: Straight · 20,000 Psi" line (`ShowingFor.tsx`) linking back to it.
The photo opens large on click (no hover zoom). Both columns use `useStickyColumn`: whichever is
shorter (it changes with the open tab) scrolls until its bottom meets the
window's bottom, then holds while the other carries on, so neither column ever
shows an empty gap. `detailTabs.tsx`
sets the tabs and their order (Dimensions, Inside The Valve, Specification,
Part Numbers) and skips tabs without data; hidden tabs stay
in the page for search engines. Each tab is wrapped in `DetailSection.tsx`
(eyebrow, heading, intro line). Below both columns come the brand-blue
`QuoteBand.tsx` and the FAQ (site-wide `FaqSection`; `ConfiguratorSeriesPage.tsx`
outputs the same questions as FAQPage schema). Corners come from `CARD_RADIUS`
(8px, cards) and `CONTROL_RADIUS` (the site's 3px, buttons and chips) in
`configurator/styles.ts`. A family's body types (`types` in its data) are not a
tab: the configurator's Body Type chips show each type's part-number code, the
picked type's description appears under them, and the main photo switches to
that type (`typeNotes` / `typePhoto` in `configuratorLogic.ts`).
The main photo is the model the Dimensions tab is on (`modelPhoto`; a family's
`start` sets the model shown before anything is picked). It stands on a studio
backdrop whose colour follows the body type (`photoPalette`).

**Studio colour rule.** Every studio backdrop (category tiles, home page,
cutaways, series photo) takes its colour from `STUDIO_ORDER` / `paletteAt` in
`Common/studio.tsx`: blue, green, warm, lavender, repeating, so each colour gets
an equal share and neighbours never match. Don't hand-pick colours. The
backdrops are pre-rendered images in `public/studio/<palette>-<58|62|66>.webp`,
drawn from `Landing/studioBackdropSvg.tsx`; a new colour needs its three images.
The whole series page uses the shared `Wide` width. Components there only lay
things out; the Dimensions rules (which tab, pressure and drawing to show for
the configurator's choices) are plain functions in `dimensionsLogic.ts` (the
size table itself is `SizeTable.tsx`), unit tested in
`tests/unit/series-details.test.ts`. Their data is per product family, not per
series, in `products/data/seriesDetails/`: one folder per family
(`needleValve/`, its dimensions split by body type in `needleValve/dimensions/`;
`checkValve/`, `ballValve/`, `airOperatedValve/`, `reliefValve/` with one file per type, `safetyHead/` for the safety head and rupture disc, `specialValve/` with one file per special valve), `index.ts` maps each series to its family, and `seriesDetailsFor(seriesId, choices)` is
the only function the page calls. A series holding several families (special valves: the wellhead gauge, bleed, double block and bleed, high temperature and control valves and the field adjustable and proportional relief valves; fitting accessories: the safety head and rupture disc) is listed in `FAMILY_BY_OPTION`, and the family follows the picked option value (on a model page, the model's own specs); the detail panel goes back to its first tab when the set of tabs changes. The data is shaped like a future API
response (`types.ts`), so moving it to the backend means changing that one
function to fetch it. `ports.ts` is shared by every family: what each HIFLUX
port code means (thread, connection, gland hex), shown under the code in the
size table's "Port / Thread" column; each family's `dimensions.portDrawings`
links the catalogue's Port Type pages until we have our own. Optional table
columns (Block, Cv) only appear when a family's rows have them, and a drawing
marked `wide` in "Inside The Valve" gets the full width. A family with one cutaway for every body type (air operated valves) gives it `value: ""`, and the block under the parts (`handle`) takes its own `title` and `maxWidth` (ball valve handle positions, air operated valve air control); it can be a list of blocks, each with numbered `steps` beside its picture (air operated valve operation, relief valve set pressure). Relief valves add `range` and `outlet` columns, `portLabel` ("Inlet"), `collapseShared` (values every model in the table shares go in one "Same For Every Model" line above it, so the table fits the panel), and match keys that only place rows in the Dimensions section (`Type`, `Service`, `Inlets`): a row click passes only the configurator's own options. Rows with `configurable: false` link their part number to the model page (bleed valves: the API gives them all one Size, so they match on `Inlet Tube`). `orifice` is optional (the column is dropped when no model has one), `outletLabel` renames the outlet column ("Vent Port" on the double block and bleed valve), and tables with more than 15 dimension letters get tighter cells so they fit the panel. Rows with `cad`
get a CAD column (HIFLUX's 2D PDF and 3D STEP files), and `orificeLabel`
renames the orifice column. Values with "mm" use `unitCaps()` so the
site-wide capitalisation doesn't turn them into "Mm"; in prose (part texts, steps, FAQ answers) `withUnits()` wraps just the "6.2 mm" (and "5 kgf/cm²").

**Option labels:** when an API option name means nothing to a buyer (the ball
valve's "Finish: Standard / 180"), or a value is written differently from the same thing elsewhere (the air operated valve's "3Way/1on"), `SERIES_OPTION_LABELS` in
`src/api/seriesCategoryFixes.ts` gives it a display label ("Valve Type:
2-Way / 3-Way Switching"). `withOptionLabels()` adds `label` to the options;
the configurator, Specification tab and quote request show it, while the API
names stay in use for filtering and in the family data. `withSpecLabels()` does the same for a model's specs on
the All Models list and the model page. Values with "mm" use `unitCaps()`
(`components/shared/unitCaps.ts`) wherever they are shown.

**Model pages** (`/variants/<SKU>`): when the family data lists the model,
`modelSizes()` gives the page HIFLUX's photo of that model (e.g. the 3-way
photo for a `-180` ball valve) and a "Dimensions & CAD" section
(`5-one-model/ModelDimensions.tsx`): CAD download buttons, its drawing, its
row of the size table and only the letters it uses (`DimensionsKey`,
shared with the series page).

**Data held for the backend:** everything the website keeps in its own files
until the backend has it (and every fix over wrong API data) is listed in
`docs/BACKEND-HANDOVER.md`. Add to it whenever you add such data.

**`products/data/`** holds our own wording and settings. `categories.ts` has
`categoryLabel()` to turn `"high-pressure-valves"` into its proper name, and
`seriesSummary.ts` works out each series' models, prices and ratings for many
pages.

---

## 9. Remembering things across pages: the cart

`src/store/useCartStore.ts` uses **Zustand**, a small library for state shared
by many components (the cart icon in the navbar, the cart page, "Add to cart"
buttons). `persist` saves it in the browser so the cart survives a reload.

```tsx
const addItem = useCartStore((s) => s.addItem);
addItem({ sku, name, price, ... });
```

---

## 10. How to make common changes

| I want to...                              | Open                                                        |
| ----------------------------------------- | ----------------------------------------------------------- |
| change wording on the About page          | `src/app/about/data.ts` (or the section file in `about/sections/`) |
| reorder About page sections               | `src/app/about/page.tsx`                                    |
| change how every FAQ looks                | `src/app/Common/FaqSection.tsx` (the questions stay in each page's own FAQ file) |
| change the menu items                     | `src/app/Common/Navbar/navData.ts`                          |
| change how the Products dropdown looks    | `src/app/Common/Navbar/megaMenu/` (one file per part)        |
| change footer links or company details    | `src/app/Common/Footer/footerData.ts`, `src/app/Common/company.ts` |
| change the contact form's fields or checks | `src/app/contact/enquiry.ts` (rules), `ContactForm.tsx` (layout) |
| change how the shop filters or sorts      | `src/app/shop/components/useShopFilters.ts`, `shopData.ts`   |
| change the cart's quote email             | `src/app/cart/components/quoteEmail.ts`                     |
| change which news section a post goes in  | `src/app/news/listing.ts`                                   |
| change a category page's text / FAQ       | `src/app/products/data/categoryCopy.ts`, `.../sections/CategoryFaq.tsx` |
| use a sharper photo for a series          | `src/app/products/data/seriesPhotos.ts`                     |
| change a price, model or spec             | **not here**: it comes from the API (backend)               |

After any change: save, check the page in the browser, then run
`npx tsc --noEmit -p .` and `npm run lint`.

---

## 11. Glossary

* **Component** – a function returning JSX; a reusable piece of a page.
* **Props** – the inputs a component receives (`<X title="..." />`).
* **JSX** – the HTML-like syntax inside `.tsx` files.
* **State** – a value a component remembers (`useState`); changing it redraws.
* **Hook** – a function starting with `use` (`useState`, `useRef`, `useQuery`).
  Only callable inside client components, at the top of the function.
* **Server / client component** – where the code runs (see section 7).
* **Route** – an address on the site, defined by folders.
* **API** – the backend service that holds product data.
* **TypeScript type** – a description of a value's shape
  (`{ title: string; sub?: string }`) so mistakes are caught before running.
