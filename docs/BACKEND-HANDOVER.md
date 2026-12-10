# Backend Handover: Data The Website Holds For Now

The website works **frontend first**: when a page needs data the API doesn't
have yet (or has wrong), we put it in the frontend so the page can ship, and
list it here. This file is the to-do list for whoever works on the backend
(`hiflux-api-clean`, API at
`https://hiflux-api.mangobeach-29eb5614.ukwest.azurecontainerapps.io`).

**How to use it**

- Part A: **wrong values in the backend data**. Fix them in the database or
  seed, then delete the matching frontend fix.
- Part B: **new data** the website keeps in its own files today. Each item
  says what it is, where it lives in the frontend, and the API field or
  endpoint we suggest for it.
- When an item is done, delete the frontend file or entry named in its
  "Remove from frontend" line and tick it off here. Check the page still shows
  the same thing.
- Frontend developers: **every time you add frontend-held data or a fix for
  backend data, add it here** in the same commit.

Last updated: 10 Dec 2026.

---

## Part A: Wrong Values In The Backend

All corrections are applied in one place:
`src/api/seriesCategoryFixes.ts`. `fetchSeriesCategories()` merges them over
the API response, keyed by `Category.Name`.

| # | Where | Field | API value now | Correct value | Remove from frontend |
|---|---|---|---|---|---|
| A1 | `GET /api/SeriesProduct/categories`, category "High Pressure Needle Valve - Ultra High Pressure" (id 1) | `datasheetUrl` | `https://hiflux.net/pdf/hiflux_hydrogenvalve_en.pdf` (the hydrogen HRS valve catalogue) | `https://hiflux.net/pdf/needlevalve_en.pdf` | Its entry in `SERIES_CATEGORY_FIXES` |
| A8 | Same endpoint, category "High Pressure Check Valve - Ultra High Pressure" (id 2) | `datasheetUrl` | empty | `https://hiflux.net/pdf/checkvalve_en.pdf` | Its entry in `SERIES_CATEGORY_FIXES` |
| A12 | Check valve category (id 2) | `description` | "Ultra high pressure check valve rated to 100,000 psi … Spring-loaded poppet design … minimal cracking pressure loss." (the range is 15,000–100,000 psi; HIFLUX publishes no cracking pressures) | "A check valve lets gas or liquid flow one way and blocks it from flowing back. HIFLUX check valves seal with an O-ring or a ball, work with both gas and liquid, and come in a range of pressures, tube sizes and sealing types." (from catalogue `checkvalve_en.pdf` p. 12) | The `description` line of its entry |
| A12 | Check valve category (id 2) | `keyFeatures` | Ultra high pressure rated to 100,000 psi; Low cracking pressure; Compact inline design; Corrosion-resistant construction | Two sealing types: O-ring and ball; Easy O-ring and ball replacement; Cold worked 316 stainless steel; Cone and thread connections to prevent gas and liquid leaks; One-way flow for both gas and liquid (catalogue p. 12) | The `keyFeatures` line |
| A12 | Check valve category (id 2) | `temperatureRange` | -20°C to 150°C (in no HIFLUX source) | empty, unless HIFLUX confirms a range | The `temperatureRange` line |
| A12 | Check valve category (id 2) | `seatMaterial` | Metal-to-metal (that is the needle valve; check valves seal with an O-ring or a ball) | O-ring or ball | The `seatMaterial` line |

Not yet fixed anywhere, for the backend to look at:

| # | Where | Issue |
|---|---|---|
| A2 | `GET /api/SeriesProduct/categories`, every category except needle and check valve | `datasheetUrl` and `cadUrl` are empty. The right catalogue per category is in Part B, item B5 (`downloads.ts`). |
| A3 | Needle valve category, `keyFeatures` | Only 5 short items. HIFLUX's own list (catalogue `needlevalve_en.pdf` p. 6): 4 body types (Straight, Angle, 3Way/1on, 3Way/2on); non-rotating stem prevents galling; packing designed for reliable sealing; metal-to-metal seat extends seat life; STS316 for corrosion resistance at high pressure; Vee stem for flow control and shut-off. Leave out HIFLUX's "Regulating stem" until we sell it (see A4). |
| A4 | Needle valve range: **Regulating stem** | HIFLUX makes most needle valves with a Regulating stem too (code `R`, e.g. `NV15RS04-S`; 82 such part numbers on hiflux.net). Our price list (Hiflux Price List x2 05.11.26) has **none**: all 106 needle valves are Vee (`NV…VS…`), and so is the API. That is why the website shows Vee only and doesn't mention Regulating anywhere. **To check:** whether we will sell Regulating stem models. If yes, they need prices first, then models in the API (the configurator's Stem option will show "Reg" by itself). Also: the needle valve `keyFeatures` in the API include "Vee Or Regulating Stem", which promises something we don't sell. Change it to "Vee Stem" unless Regulating is added. |
| A5 | Needle valve models HIFLUX may not make | `NV100VS04-D` (100,000 psi 1/4" 3-way 2-stem) and `NV150VS06-D` (150,000 psi 3/8" 3-way 2-stem) are in our price list and the API, but in none of HIFLUX's catalogues, hiflux.net or hifluxshop.com (its 3-way 2-stem range stops at 60,000 psi). **To check with HIFLUX** that they exist, or remove them. (Checked 9 Dec 2026. The 30,000 psi 1" models `NV30VS16-S/-A/-O/-T` and `NV30VS02-D`, which aren't in the catalogues either, *are* sold on hifluxshop.com, so they are fine.) |
| A6 | Needle valve dimensions HIFLUX doesn't publish | 13 models exist but have no dimension table anywhere (catalogues, hiflux.net, or hifluxshop.com, whose product pages reuse the hiflux.net tables): `NV20VS12-A/-O/-T`, `NV20VS16-A/-O/-T` (20,000 psi 3/4" and 1"), `NV30VS16-S/-A/-O/-T` (30,000 psi 1"), `NV30VS02-D`, plus the two in A5. The website shows "Dimensions on request" for them. Ask HIFLUX for the drawings. |
| A7 | **HIGH PRIORITY.** Needle valve configurator is missing the 12 NPT female models | The configurator (`GET /api/SeriesProduct/categories/1/configure`, SQL) has **94** needle valve models; the model list (`GET /api/product/ndl-ultra-100k/variants`) and the price list have **106**. The 12 missing are all the NPT female models: `NVNVS02-S/-A`, `NVNVS04-S/-A`, `NVNVS06-S/-A`, `NVNVS08-S/-A`, `NVNVS12-S/-A`, `NVNVS16-S/-A`. Effect: they can't be configured or added to the cart from the series page, and choices that only exist as NPT are greyed out (e.g. 10000psi + 3/4", 15000psi + 1/2"); the page says "View All 94 Models" while the list shows 106. All 12 **have prices** in the price list (e.g. `NVNVS04-S` £109.04). In both sources their options are identical to the tube models (`NVNVS04-S` = `NV15VS04-S` = 15000psi / 1/4" / Straight), because the price list descriptions don't say NPT. **Fix:** add the 12 models to the series configurator, and add an option **"Connection"** with values **"Tube"** and **"NPT Female"**: "NPT Female" on every part number starting `NVN`, "Tube" on the other 94. Tell the frontend when done: the Dimensions section's "Tube Connection / NPT Female Connection" switch will then follow it, and the `configurable: false` the frontend sets on the `NVN` rows in `seriesDetails/needleValve/index.ts` (so clicking them can't pick the wrong model) can be removed. |
| A9 | Check valve `CV150BS04` | **To check with HIFLUX.** HIFLUX's check valves stop at 100,000 psi (catalogue `checkvalve_en.pdf` p. 12, hiflux.net, hifluxshop.com); there is no 150,000 psi check valve anywhere. In the API its Tube Size is 3/8", but the code `04` means 1/4". Confirm the model exists and its size, or remove it. The website shows "Dimensions on request" for it. |
| A10 | Check valve dimensions HIFLUX doesn't publish | 8 models have no sizes anywhere: `CV30OS04`, `CV30OS06`, `CV30OS09` (in none of HIFLUX's lists: its 30,000 psi range is 1/8" and 1" only), `CV30OS16`, `CV30BS16` (listed, sizes blank), `CVNOS16`, `CVNBS16` (listed, sizes blank) and `CV150BS04` (A9). The website shows "Dimensions on request". Ask HIFLUX for them, and confirm the three 30,000 psi models exist. |
| A11 | Check valve NPT female models | `CVNOS08/12/16` and `CVNBS08/12/16` are NPT female (code `N`), but the configurator shows them as ordinary tube sizes, like the needle valve in A7. Here they *are* in the configurator, and no tube model shares their pressure and size, so nothing is picked wrongly. When A7's "Connection" option is added, give these "NPT Female" too. |
| A13 | Check valve photo | Every check valve model returns the same generic `imageUrl` (`check-valve.png`). The website shows HIFLUX's own photo per pressure and sealing type instead (blob `hiflux/check-valve/photos/`, see B1). |
| A14 | Check valve models in HIFLUX's catalogue that we don't sell | Catalogue `checkvalve_en.pdf` p. 12 lists these, but they are not in our price list or the API: `CV10OS08` and `CV10BS08` (10,000 psi 1/2"), `CV30BS02` (30,000 psi 1/8" ball), `CV100BS06` (100,000 psi 3/8" ball). hiflux.net also lists PT female models `CVPOS02/04/06/08/12/16` and `CVPBS02/04/06/08/12/16` (15,000 psi to 1/2", 10,000 psi for 3/4" and 1"). **To decide:** whether to sell them; they need prices first. Sizes for all of them are in the catalogue and hiflux.net (the PT 1/8", 3/4" and 1" have none). The website mentions the PT models and other materials "on request" (FAQ and part number guide), nothing else. |
| A15 | Check valve line filter | HIFLUX makes a line filter in the same bodies (`FL15CS02` … `FL60CS09`, cup type element 2–90 µm, catalogue p. 12–13). Not in our price list or the API. The check valve FAQ mentions it "on request". If we sell it, it needs its own series. |
| A16 | NPT port codes | The needle valve catalogue's torque chart (`checkvalve_en.pdf` p. 62) calls 3/4" NPT `HFN10` and 1" NPT `HFN12`, but hiflux.net's tables and our data use `HFN12` for 3/4" and `HFN16` for 1". The website follows hiflux.net. Worth confirming with HIFLUX. |

---

## Part B: Data Held In The Frontend

### B1. Series detail sections (new endpoint)

**What:** the sections under the configurator on a series page. Live now on
the needle valve page: **Body Types** (photo cards), **How To Read The Part
Number** and **Dimensions** (drawing + size table per model, following the
configurator). Next: structure/cutaway, materials & torque.

**Frontend:** `src/app/products/data/seriesDetails/`

- `types.ts`: the data shape (`SeriesDetails`). It is written as the API
  response, so the backend can return exactly this.
- `needleValve/index.ts`: needle valve data. One folder per product family
  (check valves, relief valves... come next).
- `needleValve/dimensions/`: one row per needle valve model (106), one file
  per body type: its
  configurator values (`match`), drawing key and sizes in mm, copied from
  HIFLUX's spec tables on hiflux.net. 13 rows have no sizes (A5, A6). In the
  database these belong on the product/variant (a `dimensions` object per
  SKU, plus a drawing per family/body type).
- `checkValve/`: check valve data, the same way: part number guide, sealing
  types, `dimensions.ts` (one row per model, 36; sizes from hiflux.net's
  spec tables, 8 rows without sizes, A9 and A10), structure and FAQ. Images
  on blob `hiflux/check-valve/` (`drawings/`, `photos/`, `structure/`). Where
  the e-catalogue PDF differs from hiflux.net, hiflux.net is used:
  20,000 psi HEX 9/16" 36 (PDF 35), 3/4" 41 (PDF 36), 1" 50.8 (PDF 55);
  100,000 psi C 36 (PDF 32). The drawings (`drawings/check-valve-dimensions*.png`)
  and cutaways (`structure/*-cutaway.png`, plus `*-seal.png` close-ups of the seal used as the small sealing type pictures) are cut from the catalogue's
  vector art (p. 13). The part number guide also lists HIFLUX's other
  material codes (H, HC, IN, IN625, IN825, NI, TI, catalogue p. 4) and PT
  ports as "on request".
- `ports.ts`: what each port code means (gland thread, connection type,
  gland hex in mm), from the catalogue's "Port Type" pages (pp. 58–61), shown
  under the port code in every size table (needle and check valve). HIFLUX-wide
  data: in the database, a `PortType` table keyed by code (H1504, H2004, ...),
  referenced from each model's `port`. Codes the catalogue doesn't cover
  (`H3004`, `H3006`, `H3009` in the needle valve range) show the code only;
  ask HIFLUX for them. Each family's `dimensions.portDrawings` links the
  catalogue's "Port Type" pages (needle `#page=13`, check `#page=8`) for the
  port, gland, collar and nipple drawings; switch it to our own page if we
  build one.
- Dimension drawings: blob `hiflux/Needle-valve/drawings/` (12 files from
  hiflux.net, e.g. `nv_dm_ss.gif`).
- Spec photos (one per pressure class and body type, shown next to the
  drawing): blob `hiflux/Needle-valve/photos/` (27 files from hiflux.net,
  e.g. `prod_30ss.jpg`). Each row's `photo` key points to one.
- `index.ts`: series id to family, and `seriesDetailsFor(seriesId)`, the only
  function the page calls.

**Suggested API:** `GET /api/SeriesProduct/categories/{id}/details` returning
`SeriesDetails`. Details belong to a family (all needle valves share one
guide), so store them once per family and link categories to it.

```jsonc
{
  "partNumber": {
    "example": "NV20VS04-S",
    "segments": [
      { "label": "Pressure", "code": "20", "options": [ { "code": "20", "meaning": "20,000 psi" } /* ... */ ] }
      // Product, Stem, Material, Tube Size, Body
    ]
  },
  "types": {
    "option": "Body Type",          // must equal the configurator option name
    "title": "Body types",
    "sub": "Five body patterns, ...",
    "noun": "needle valve",
    "items": [
      { "value": "Straight",          // must equal a configurator value
        "code": "-S", "name": "Straight", "description": "...",
        "image": "https://pblol2.blob.core.windows.net/hiflux/Needle-valve/needle-valve-60k.jpg",
        "flowImage": "https://pblol2.blob.core.windows.net/hiflux/Products/02-cutaways-and-diagrams/needle-valve-flow-pattern-straight.webp" }
    ]
  }
}
```

**Rules the data must keep** (checked by `tests/unit/series-details.test.ts`):

- the segment codes joined give `example`
- each segment's `code` is one of its `options`
- each `types.items[].code` is one of the "Body" segment's options
- `types.option` and each `value` match the configurator's option name and
  values exactly (`/configure`), or "Configure This Type" picks nothing
- `dimensions.rows[].match` uses the configurator's exact option names and
  values (`"Pressure Rating": "15000psi"`), and each row's part number ends in
  its body type's code; every `drawing` key exists in `dimensions.drawings`

- `needleValve/structure.ts` ("Inside The Valve"): one labelled structure
  drawing per body type (`value` = the configurator's Body Type value) and
  its parts (`name` as printed on the drawing, `text` what it does). The
  four single-stem drawings are HIFLUX's `nv_sp_100*_en.gif` from hiflux.net;
  3-way 2-stem is the labelled cutaway from the catalogue, PDF page 12.
  Files: `hiflux/Needle-valve/structure/structure-*.png`.

- `needleValve/faq.ts` (FAQ at the bottom of the page, also output as
  FAQPage schema): `items` of `{ q, a, icon }`. `icon` is a name
  ("body", "connection", "material", "mount", "quote", "certificate", "help");
  the frontend maps it to an icon. Answers must not state temperatures (the
  API's range is unconfirmed) and say certificates are "on request".

Part number codes were checked against all 106 models of
`/api/product/ndl-ultra-100k/variants`.

**Remove from frontend:** make `seriesDetailsFor()` fetch the endpoint, then
delete the `needleValve/` folder and the other family folders.

### B2. Series page SEO and headings

**What:** `<title>`, meta description and H1 for each of the 26 series (from
the SEO review, Nov 2026).

**Frontend:** `src/app/products/components/3-series/configurator/seriesSeo.ts`
(`SERIES_SEO`).

**Suggested API:** `seoTitle`, `seoDescription`, `heading` on the series
category.

### B3. Series slug to category bridge

**What:** URL slug (`ndl-ultra-100k`) to SQL `Category.Name`, because SQL
categories have no slug and ids depend on seed order.

**Frontend:** `src/api/seriesBridge.ts` (`SERIES_BRIDGE`).

**Suggested API:** a `Slug` column on `Category`, with lookup by slug.

### B4. Series photos

**What:** sharper photos for 9 series whose API image is small or low
resolution. Two series also switch photo by option (coning tool by Type, tube
support by Lines).

**Frontend:** `src/app/products/data/seriesPhotos.ts`.

**Suggested API:** better `imageUrl` on the category, and per-value
`imageUrl` on configurator values.

### B5. Catalogues and downloads per category

**What:** the full catalogue, a type catalogue per product type, and download
lists for the 7 product categories (HIFLUX PDFs, file sizes checked Dec 2026).

**Frontend:** `src/app/products/data/downloads.ts`.

**Suggested API:** a `downloads` list (`title`, `note`, `href`, `size`) on
the catalog category, plus `datasheetUrl` filled per series (see A2).

### B6. Category page wording

**What:** for each of the 7 categories:

- headline nouns and questions, and taglines per type
- which certificates to show
- the industries block

**Frontend:** `src/app/products/data/categoryCopy.ts`.

**Suggested API:** fields on the catalog category (`noun`, `question`,
`typesLabel`, `certificateIds`, `taglines` per type, `industries`).

### B7. Category editorial (intro, reference sections, SEO)

**What:** what the catalog API returns as null:

- the intro paragraphs and calls to action above the grid
- the reference sections below it (prose, bullets, tables, links)
- SEO title and description, H1 override and canonical

**Frontend:** `src/app/products/data/editorial.ts` (`CATEGORY_EDITORIAL`).

**Suggested API:** fill the existing `intro`, `keyFeatures`, `cta`, `seo`
fields of `getCatalog`, plus a `below` list of blocks.

### B8. Category FAQs

**What:** FAQ questions and answers for the 7 categories.

**Frontend:** `src/app/products/data/categoryFaqs.tsx`. Answers contain
links, so they are JSX now. The backend would need Markdown or HTML.

**Suggested API:** `faqs: [{ question, answer }]` on the catalog category.

### B9. Category page extras

**What:**

- `EXTRA_CARDS`: products filed inside another series but shown as their own
  card. Examples: field-adjustable and proportional relief valves; safety
  head and rupture disc under Safety Valves.
- `SUBGROUPS`: splits a type into named groups.
- `HIDE_SERIES_APPLICATIONS`: categories whose series pages leave out the
  applications band (regulators, pressure-temp-flow).

**Frontend:** `src/app/products/data/categoryExtras.ts`.

**Suggested API:** model these products as their own series where possible.
Keep the display flags as category settings.

### B10. Photos and diagrams for category pages

**What:**

- Catalogue photos and banner photos per category:
  `src/app/products/data/catalogueShots.ts`.
- Cutaway drawings with numbered part names: `src/app/products/data/cutaways.ts`.
  Part names must match the HIFLUX catalogue page.
- How each valve type works, with diagram, features and industries:
  `src/app/products/data/valveGuide.ts`.
- AI-upscaled copies of 19 API product photos, swapped in by URL:
  `src/api/hdImages.ts`. Simplest fix: replace the image files or URLs in the
  backend with the upscaled ones, then empty this list.

### B11. Technical reference tables

**What:** values copied from the HIFLUX catalogue (`hiflux_catalog_en.pdf`):

- pressure classes and port types (pp. 59-62)
- tube and needle valve gland torques (in kgf·cm; N·m is worked out)
- tube bend radius (p. 63)

**Frontend:** `src/app/products/data/technical.ts`.

**Suggested API:** reference tables endpoint, or part of B1 per family
(torque belongs with "materials & torque").

---

## Where Images Live

All photos are on Azure Blob Storage, account `pblol2`, mostly container
`hiflux`. Product photos for body types are in `hiflux/Needle-valve/`, and
diagrams in `hiflux/Products/02-cutaways-and-diagrams/` (the 3-way 2-stem one,
`needle-valve-flow-pattern-3-way-2-stem.webp`, is HIFLUX's catalogue cutaway,
page 11, with the labels removed). URLs in the backend
should point at these same files. No image is stored in the frontend repo.
