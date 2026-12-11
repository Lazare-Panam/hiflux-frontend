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
| A17 | Ball valve category "High Pressure Ball Valve - Medium Pressure" (id 3) | `datasheetUrl` | empty | `https://hiflux.net/pdf/ballvalve_en.pdf` | The `datasheetUrl` line of its entry |
| A17 | Ball valve category (id 3) | `description` | "…Full-bore trunnion design delivers reliable quarter-turn operation with minimal torque…" (not full bore: the bore is the 4.8 or 8 mm orifice; HIFLUX notes a valve left unused needs more force at first; it also turns 180°) | "A ball valve opens, closes or switches the flow with a quarter (90°) or half (180°) turn of the handle. HIFLUX ball valves use a trunnion style ball with PEEK seats pressed on it, so they seal without leaking at low and high pressures." (catalogue `ballvalve_en.pdf` p. 19) | The `description` line |
| A17 | Ball valve category (id 3) | `keyFeatures` | Medium pressure rated to 20,000 psi; Low operating torque; Full bore flow path; Blowout-proof stem (the last three are in no HIFLUX source) | Trunnion style ball; Quarter (90°) or half (180°) turn; Up to 20,000 psi; PEEK seats for wear, friction and chemical resistance; Viton O-rings, 316 stainless steel body; Handle position shows the flow direction; Panel mountable; Belleville spring washers for longer life and less wear (catalogue p. 19, hiflux.net) | The `keyFeatures` line |
| A17 | Ball valve category (id 3) | `seatMaterial` / `temperatureRange` | "PTFE / PEEK" / "-20°C to 180°C" | "PEEK" / empty (HIFLUX publishes no temperature) | Those two lines |
| A17 | Ball valve series `ball-med-20k` | `thumbnailImage` / configure `imageUrl` | `valvenok-images/products/hiflux/trunion-ball-valve.png`: a pneumatic **actuated** ball valve, which we don't sell (it showed as the menu's "Featured Model" `BV2003S04-S`) | `https://pblol2.blob.core.windows.net/hiflux/ball-valve/photos/2-way.jpg` (HIFLUX's shot of `BV2003S04-2-90`) | `"ball-med-20k"` in `src/app/products/data/seriesPhotos.ts`, and the URL swap in `src/api/hdImages.ts` (covers the All Models list, model pages, cart and product schema) |
| A18 | `GET /api/SeriesProduct/categories/3/configure`, option **"Finish"** | option name and values | "Finish": "Standard", "180" (it is not a finish) | Option **"Valve Type"**: "2-Way" (our `-S`, HIFLUX `-2-90`) and "3-Way Switching" (our `-180`, HIFLUX `-3-180`) | Its entry in `SERIES_OPTION_LABELS` (same file), and `Finish`/`Standard`/`180` in `seriesDetails/ballValve/` (`types.option`, `dimensions.tabOption`, `start`, tabs, `structure.tabOption`) |
| A34 | `GET /api/SeriesProduct/categories`, category "High Pressure Relief Valve - Factory Set" | `datasheetUrl`, `description`, `temperatureRange`, `keyFeatures` | `datasheetUrl` empty; description "Factory-set relief valve for liquid service, 3,000-60,000 psi. Pre-calibrated…"; "-20°C to 150°C"; features include "Fast-acting relief response" (HIFLUX doesn't say it) | `datasheetUrl` `https://hiflux.net/pdf/reliefvalve_en.pdf`; HIFLUX's description, "Up to 160°C" and its 7 features (exact text in the frontend entry) | Its entry in `SERIES_CATEGORY_FIXES` (`src/api/seriesCategoryFixes.ts`) |
| A35 | `GET /api/SeriesProduct/categories/{id}/configure` for the factory set, option "Pressure Rating" | option label and values | "Pressure Rating": "11,000 psi" … "60,000 psi" (the top of each set range) | Label "Set Pressure Range", values "3,000 – 11,000 psi" … "45,000 – 60,000 psi" (A29) | Its entry in `SERIES_OPTION_LABELS` (`seriesCategoryFixes.ts`) |
| A36 | `GET /api/SeriesProduct/categories`, category "High Pressure Fitting Accessory - Ultra High Pressure" | `datasheetUrl` | empty | `https://hiflux.net/pdf/safetyvalve_en.pdf` for the safety head and rupture disc. It can't be set on the whole accessory series, so their page has no Datasheet card yet; the catalogue is linked from the menu (`downloads.ts`) and the Port Type link under the safety head table. Set it on their own series once A32 is done | Nothing yet |
| A37 | `GET /api/SeriesProduct/categories`, category "High Pressure Special Valves" (id 5) | `datasheetUrl` / `temperatureRange` | empty / "-20°C to 150°C" (for all 7 valve types; in no HIFLUX source) | `https://hiflux.net/pdf/specialvalve_en.pdf` / empty until each type has its own series (A37 below) | Its entry in `SERIES_CATEGORY_FIXES` (`src/api/seriesCategoryFixes.ts`) |

Not yet fixed anywhere, for the backend to look at:

| # | Where | Issue |
|---|---|---|
| A2 | `GET /api/SeriesProduct/categories`, every category except needle, check and ball valve | `datasheetUrl` and `cadUrl` are empty. The right catalogue per category is in Part B, item B5 (`downloads.ts`). |
| A3 | Needle valve category, `keyFeatures` | Only 5 short items. HIFLUX's own list (catalogue `needlevalve_en.pdf` p. 6): 4 body types (Straight, Angle, 3Way/1on, 3Way/2on); non-rotating stem prevents galling; packing designed for reliable sealing; metal-to-metal seat extends seat life; STS316 for corrosion resistance at high pressure; Vee stem for flow control and shut-off. Leave out HIFLUX's "Regulating stem" until we sell it (see A4). |
| A4 | Needle valve range: **Regulating stem** | HIFLUX makes most needle valves with a Regulating stem too (code `R`, e.g. `NV15RS04-S`; 82 such part numbers on hiflux.net). Our price list (Hiflux Price List x2 05.11.26) has **none**: all 106 needle valves are Vee (`NV…VS…`), and so is the API. That is why the website shows Vee only and doesn't mention Regulating anywhere. **To check:** whether we will sell Regulating stem models. If yes, they need prices first, then models in the API (the configurator's Stem option will show "Reg" by itself). Also: the needle valve `keyFeatures` in the API include "Vee Or Regulating Stem", which promises something we don't sell. Change it to "Vee Stem" unless Regulating is added. |
| A5 | Needle valve models HIFLUX may not make | `NV100VS04-D` (100,000 psi 1/4" 3-way 2-stem) and `NV150VS06-D` (150,000 psi 3/8" 3-way 2-stem) are in our price list and the API, but in none of HIFLUX's catalogues, hiflux.net or hifluxshop.com (its 3-way 2-stem range stops at 60,000 psi). **To check with HIFLUX** that they exist, or remove them. (Checked 9 Dec 2026. The 30,000 psi 1" models `NV30VS16-S/-A/-O/-T` and `NV30VS02-D`, which aren't in the catalogues either, *are* sold on hifluxshop.com, so they are fine.) |
| A6 | Needle valve dimensions HIFLUX doesn't publish | 13 models exist but have no dimension table anywhere (catalogues, hiflux.net, or hifluxshop.com, whose product pages reuse the hiflux.net tables): `NV20VS12-A/-O/-T`, `NV20VS16-A/-O/-T` (20,000 psi 3/4" and 1"), `NV30VS16-S/-A/-O/-T` (30,000 psi 1"), `NV30VS02-D`, plus the two in A5. The website shows "Dimensions on request" for them. Ask HIFLUX for the drawings. |
| A7 | **HIGH PRIORITY.** Needle valve configurator is missing the 12 NPT female models | The configurator (`GET /api/SeriesProduct/categories/1/configure`, SQL) has **94** needle valve models; the model list (`GET /api/product/ndl-ultra-100k/variants`) and the price list have **106**. The 12 missing are all the NPT female models: `NVNVS02-S/-A`, `NVNVS04-S/-A`, `NVNVS06-S/-A`, `NVNVS08-S/-A`, `NVNVS12-S/-A`, `NVNVS16-S/-A`. Effect: they can't be configured or added to the cart from the series page, and choices that only exist as NPT are greyed out (e.g. 10000psi + 3/4", 15000psi + 1/2"); the page says "View All 94 Models" while the list shows 106. All 12 **have prices** in the price list (e.g. `NVNVS04-S` £109.04). In both sources their options are identical to the tube models (`NVNVS04-S` = `NV15VS04-S` = 15000psi / 1/4" / Straight), because the price list descriptions don't say NPT. **Fix:** add the 12 models to the series configurator, and add an option **"Connection"** with values **"Tube"** and **"NPT Female"**: "NPT Female" on every part number starting `NVN`, "Tube" on the other 94. Tell the frontend when done: the Dimensions section's "Tube Connection / NPT Female Connection" switch will then follow it, and the `configurable: false` the frontend sets on the `NVN` rows in `seriesDetails/needleValve/index.ts` (so clicking them can't pick the wrong model) can be removed. |
| A9 | Check valve `CV150BS04` | **To check with HIFLUX.** HIFLUX's check valves stop at 100,000 psi (catalogue `checkvalve_en.pdf` p. 12, hiflux.net, hifluxshop.com); there is no 150,000 psi check valve anywhere. In the API its Tube Size is 3/8", but the code `04` means 1/4". Confirm the model exists and its size, or remove it. The website shows "Dimensions on request" for it. |
| A10 | Check valve dimensions HIFLUX doesn't publish | 8 models have no sizes anywhere: `CV30OS04`, `CV30OS06`, `CV30OS09` (in none of HIFLUX's lists: its 30,000 psi range is 1/8" and 1" only), `CV30OS16`, `CV30BS16` (listed, sizes blank), `CVNOS16`, `CVNBS16` (listed, sizes blank) and `CV150BS04` (A9). The website shows "Dimensions on request". Ask HIFLUX for them, and confirm the three 30,000 psi models exist. |
| A11 | Check valve NPT female models | `CVNOS08/12/16` and `CVNBS08/12/16` are NPT female (code `N`), but the configurator shows them as ordinary tube sizes, like the needle valve in A7. Here they *are* in the configurator, and no tube model shares their pressure and size, so nothing is picked wrongly. When A7's "Connection" option is added, give these "NPT Female" too. |
| A19 | **HIGH PRIORITY.** Ball valve 8 mm models rated wrong | `BV2005S04/06/09` (both `-S` and `-180`) have Pressure Rating **15,000 psi** in the API and in the price list descriptions, but HIFLUX rates `BV2005…` at **20,000 psi** (catalogue `ballvalve_en.pdf` pp. 20–21, hiflux.net, hifluxshop.com; the code's `20` means 20,000 psi). Effect: picking 20,000 psi in the configurator hides the 8 mm tube models, and the page says 15,000 psi for valves stamped 20,000. **Fix:** Pressure Rating "20,000 psi" for those 6 models (and the price list descriptions). The website's part number guide already says `20` = 20,000 psi. **Side effect:** `BVN05S04`/`BVN05S06` (NPT, 8 mm, both types) have exactly the same option values as `BV2005S04`/`BV2005S06` (15,000 psi, same tube size, orifice and type), so the configurator merges them: it counts 18 models instead of 22, and those 4 NPT models can never be picked (picking their options resolves to the `BV2005` tube model). Fixing the pressure (or adding A21's "Connection" option) makes all 22 selectable. |
| A20 | Ball valve part number suffixes | Our `-S` and `-180` aren't HIFLUX codes. HIFLUX's are `-2-90` (2-way), `-3-180` (3-way switching) and `-3-90` (3-way diverter); hifluxshop.com sells exactly `-2-90` and `-3-180` per size, which is how ours were matched. When ordering from HIFLUX, use HIFLUX's code. **To decide:** rename our SKUs to HIFLUX's, or keep a `hifluxPartNumber` per variant. The website shows HIFLUX's code in the CAD file names only. |
| A21 | Ball valve NPT female models | `BVN03S04/06` and `BVN05S04/06/08` are NPT female ports (code `N`) but the configurator shows them as tube sizes, as in A7/A11. When A7's "Connection" option is added, give them "NPT Female". |
| A22 | Ball valves HIFLUX makes that we don't sell | Catalogue pp. 20–21 and hiflux.net also list: 3-way diverter (`-3-90`, every size); 15,000 psi sleeve type `BV1503S02/04/06`, `BV1505S02/04/06`, 10,000 psi `BV1005S08`; `BV6003…`/`BV6005…` (20,000 psi with 60,000 psi ports); `BV2005S12` (3/4"); `BVN03S02/08`, `BVN05S02`; PT female `BVP…`; and pneumatic actuated versions (`ABV`, 4.8 mm 2-way and 3-way diverter). **To decide** which to sell; they need prices first. The site mentions the diverter, PT and actuator "on request". |
| A23 | Air operated valve body type values | The API's Body Type values `3Way/1on` and `3Way/2on` are HIFLUX's table headings; the needle valves (same bodies) use `3-Way 1 on Pressure` / `3-Way 2 on Pressure`. The website relabels them (`SERIES_OPTION_LABELS` in `seriesCategoryFixes.ts`). **Fix:** rename the values in the database, then delete that entry. |
| A24 | Air operated valve temperature | The category's `temperatureRange` is "-20°C to 150°C", but HIFLUX publishes no temperature for its air operated valves (catalogue `aov_en.pdf`, hiflux.net). **To check with HIFLUX**, or clear it. The website shows the API value in Technical Attributes and puts no temperature in its own copy. |
| A25 | Air operated valve data the API lacks | HIFLUX's tables give a Cv per model and the full sizes (A–H, block); the API has Dimension A only. The website holds them (B1). The API photo (`air-operated-valve.png`) is a small 15,000 psi shot; the website uses HIFLUX's photo per pressure and body type. |
| A26 | Air operated valves HIFLUX makes that we don't sell | The normally open type (`AOV..OS..`, e.g. `AOV60OS04-S`: open with no air, closed by air), in the same 40 sizes and bodies (catalogue p. 30). The site mentions it "on request". **To decide** whether to sell it; it needs prices first. |
| A27 | Field adjustable and proportional relief valves have no series of their own | They are only "Valve Type" values inside the special valves series (`spc-ctrl-75k`), while the factory set relief valve has its own series (`saf-rel-factory-60k`). The Safety Valve cards open the special valves page with the type picked, and the website shows their detail sections when that type is picked (`FAMILY_BY_OPTION` in `seriesDetails/index.ts`); their page title stays "Special Valves". **To decide:** give each its own series (e.g. `saf-rel-adjust-20k`, `saf-rel-prop-20k`), as HIFLUX's shop does. The special valves variants list also repeats the 5 factory set models, all as "60,000 psi" (wrong: the codes are the top of each set range, see A29). |
| A28 | Field adjustable relief valves can't be configured | `RV10FAS04-1` and `-2` have no Pressure Rating, and `-1` / `-2` (HIFLUX: 1 inlet / 2 inlets) share every option, so the configurator never gets down to one model: picking Field Adjustable shows "20,000 psi (the only one…)" and 4 matches. `RV15PPS08N` also has no Pressure Rating (should be 15,000 psi; it still resolves by Size). **Fix:** set Pressure Rating 10,000 psi on `RV10FAS04-1/-2` and 15,000 psi on `RV15PPS08N`, and add an option "Inlets" (`1 Inlet` on `-1`, `2 Inlets` on `-2`). Then remove `configurable: false` from `reliefValve/fieldAdjustable.ts` (until then its part numbers link to the model pages). |
| A29 | Relief valve pressures are the top of each set range | HIFLUX sells each model by its set range: `RV11FSS09` 3,000–11,000 psi, `RV21FSS09` 11,000–21,000, `RV30FSS09` 21,000–30,000, `RV45FSS09` 30,000–45,000, `RV60FSS09` 45,000–60,000 (catalogue `reliefvalve_en.pdf` p. 22); field adjustable `RV10FAS04` 1,000–10,000, `RV20FAS04` 10,000–20,000; proportional 1,000–15,000 and 1,000–20,000. The API's Pressure Rating holds only the top, so the category card and menu say "11,000 – 60,000 psi" for the factory set (HIFLUX: 3,000 – 60,000). The website relabels the configurator values as ranges (`SERIES_OPTION_LABELS`) and fixed the SEO title. **Fix:** add a "Set Range" spec (or option) to every relief valve, and use its lowest value for the card and menu range. |
| A30 | Factory set relief valve text and temperature | The API says -20°C to 150°C and "fast-acting relief response"; HIFLUX gives a maximum of 160°C (no minimum) and doesn't say fast-acting. The website uses HIFLUX's description, features and "Up to 160°C" (`SERIES_CATEGORY_FIXES`). HIFLUX's sources differ on two small points, where the website follows the catalogue: the field adjustable set pressure table (catalogue p. 24: 4,000 psi at 1.92 mm … 20,000 psi at 9.06 mm; the shop's older table: 2,500 psi at 2.58 mm … 20,000 psi at 11.13 mm), and the factory set orifice (catalogue features say Ø6.4, its table and hiflux.net 6.2 for RV11). The special valves category also says -20°C to 150°C; HIFLUX gives -20 to 160°C for the field adjustable and proportional valves (65°C for the field adjustable's nylon version). |
| A31 | Relief valves HIFLUX makes that we don't sell | The proportional gas relief valve, KC certified: `KCG-RV18PPS09` / `KCH-RV18PPS09` (1,000–18,000 psi) and `KCG-RV29PPS09` / `KCH-RV29PPS09` (1,000–29,000 psi), H6009 inlet, ±3%, STR660 stem for hydrogen (catalogue pp. 27–28, hiflux.net `wr_id` 69–70). Also the field adjustable's hex knob and handle tops (the cap is standard). The website mentions both "ask us". **To decide** whether to sell them; they need prices first. |
| A32 | Safety head and rupture disc | Both are only "Type" values of the fitting accessories series (`acc-ultra-150k`), so their page title, Technical Attributes, About This Range, pressure box (10,000 – 150,000 psi) and -20°C to 150°C are the whole accessory series' (HIFLUX publishes no temperature for them). The Safety Valve card opens that page with the type picked; the website shows their own detail sections then (`FAMILY_BY_OPTION`) and their own photo (`seriesPhotos.ts`). The rupture disc is one part, `RD`, rated "60,000 psi", with no way to give the burst pressure: HIFLUX makes each disc for one burst pressure (hiflux.net `rd11sub` / `rd20sub` / `rd60sub`: 1,000 – 11,500 psi in 500 psi steps for the 15,000 psi heads; 12,500 – 20,000 for the 20,000 psi heads; 22,500 – 60,000 for the 60,000 psi heads), and the website asks for it with the order. **To decide:** give them their own series (e.g. `saf-head-60k`, `saf-disc-60k`, as HIFLUX's shop does), and add a "Burst Pressure" option to the disc (or one part per pressure). HIFLUX's sources differ: catalogue p. 18 lists the burst pressures with "35,000" three times and adds 65,000 (hiflux.net is used); the shop gives the disc tolerance as +6% / −3%, the catalogue and hiflux.net ±10% (used). |
| A33 | Safety heads HIFLUX makes that we don't sell | `SH15S02` (1/8"), `SH10S08` (1/2", 10,000 psi), and the 20,000 psi heads `SH20S04/06/09/12/16` (1/4" to 1"; sizes for 1/4" to 9/16" in the catalogue). The website mentions them "on request". HIFLUX publishes CAD only for `SH15S02` (its links for the others give 404), so our safety heads have no CAD column. |
| A37 | Special valves series (`spc-ctrl-75k`) | It holds 5 different valves (wellhead gauge, bleed, double block and bleed, high temperature, control) plus the relief valves (A27), told apart only by "Valve Type". The website shows each type's own detail sections when that type is picked (`specialValve/`, `FAMILY_BY_OPTION`), but the series name, image, pressure box and Technical Attributes are the whole series'. `GET /api/product/spc-ctrl-75k/detail` describes a different valve: name "High Pressure Control Valve - Low Pressure", "precise flow regulation at 7,500 psi", Control Type "Micrometer handle / needle stem", Seat "PEEK / PTFE", "Compact panel-mount design" (HIFLUX's control valve is air-worked with a positioner and seats metal to metal; catalogue p. 36). The category (id 5) has `datasheetUrl` null, no `keyFeatures` and "-20°C to 150°C" for all of them (HIFLUX: the high temperature valve is rated to 500°C; no temperature for the others). Model pages also show one photo (a gauge valve) on every special valve's card, and titles such as "BLV20VS04 High Pressure Special Valves, 1/8\" NPT" (A38). **To decide:** give each type its own series (HIFLUX's shop does), with its own description and features from `specialvalve_en.pdf` pp. 32–36. **Now:** the category's `datasheetUrl` (`https://hiflux.net/pdf/specialvalve_en.pdf`) and `temperatureRange` (null) are set in `SERIES_CATEGORY_FIXES` (`seriesCategoryFixes.ts`); fix the detail text in the database. |
| A38 | Bleed valves can't be configured | All six (`BLV20VS04` … `BLV30VS09`) have Size `1/8" NPT` (the outlet), so the three of each pressure share every option and the configurator never gets down to one model. Their inlets differ: H2004 / H2006 / H2009 (20,000 psi) and H6004 / H6006 / H6009 (30,000 psi), i.e. 1/4", 3/8", 9/16" tube (catalogue p. 33). Every one is priced 139.20. **Fix:** set Size to the inlet tube size (`1/4"`, `3/8"`, `9/16"`), keeping the 1/8" NPT outlet in the description. Then in `specialValve/bleedValve.ts` change `"Inlet Tube"` to `Size` in `match` and `sizeOption`, and remove `configurable: false`. Check the price with HIFLUX's list too (one price for all six). |
| A39 | Special valves with no price | `DBBV20VS09`, `CON03CS15-S`, `CON03CS25-S`, `CON07CS15-S`, `GV20VS04`, `GV20VS06`, `GV30VS09`, `HV20S04-S`, `HV20S06-S`, `HV20S09-S` have no Price, so they can only be quoted. Add prices from the price list if we sell them at a list price. |
| A40 | Special valve options HIFLUX makes that we don't sell | High temperature valve: angle (`-A`), 3-way 1 on (`-O`) and 3-way 2 on (`-T`) bodies, and 3/4" and 1" sizes (hiflux.net `hv20sub` lists them with no sizes yet); NPT or PT ports. Control valve: normally open (`O`). hiflux.net's other Special Valve pages are the 3-way 2-stem needle valve (`wr_id` 43–46) and the pipe needle valve (47–48), which are not in our range. The website mentions the high temperature bodies "on request". |
| A41 | Special valve CAD | HIFLUX publishes CAD only for `BLV20VS04` (PDF + STEP), `BLV20VS06` (STEP) and `BLV20VS09` (PDF + STEP); its links for the other 15 give 404. The three are copied to blob `hiflux/special-valve/cad/`. Add `cadUrl` per model when the API has it. |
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
- `ballValve/`: ball valve data, the same way (22 models, sizes from
  catalogue `ballvalve_en.pdf` pp. 20–21 = hiflux.net, all present). Images on
  blob `hiflux/ball-valve/`: `photos/` (2-way: catalogue shot of
  `BV2003S04-2-90`; 3-way: one frame of HIFLUX's 360° view),
  `drawings/` (hiflux.net `ball_out_*`), `structure/` (2-way: catalogue p. 19
  vector art; 3-way: hiflux.net `ball_in_3way`, numbered parts 1–17),
  `flow/` (open flow icons from the catalogue), `structure/handle-2way.png` and `handle-3way.png` (open/closed handle positions, catalogue pp. 20–21), and `cad/`: HIFLUX's CAD files
  per model under HIFLUX's part number (`BV2003S04-2-90.zip` = 3D STEP for
  every model; `.pdf` = 2D drawing, which HIFLUX publishes for the five 4.8 mm
  2-way tube/NPT models only). Each row's `cad` links them; the size table
  shows a CAD column. In the database: `cadStepUrl` / `cadPdfUrl` per variant.
- `airOperatedValve/`: air operated valve (normally closed) data, the same way
  (40 models, sizes and Cv from catalogue `aov_en.pdf` p. 31 = hiflux.net
  `aov_nc11/20/60sub.html`, all present). `dimensions.ts` builds the rows from
  HIFLUX's tables. Images on blob `hiflux/air-operated-valve/`: `photos/`
  (hiflux.net `prod_nc{11,20,60}{ss,as,os,ts}.jpg`, per pressure page and body;
  "11" is the 10,000/15,000 psi page; 60,000 psi straight uses the large
  catalogue shot in `Products/01-hiflux-products/`), `drawings/` (one per body,
  cut from the catalogue's vector art, p. 31), `structure/` (`cutaway.png`,
  numbered parts 1–6, `air-control.png`, the solenoid valve diagram, p. 29, and `operation-nc.jpg`, hiflux.net's labelled operation photo shown with its 5 operating steps)
  and `cad/`: the 17 models HIFLUX publishes CAD for (24 files, checked one by
  one on `hiflux.net/pdf/cad/`); the rest have none. The structure has one
  drawing for every body type (`value: ""`). Features (air inlet 1/8" PT for a 6 mm hose, non-rotating stem, metal-to-metal seat, packing, working pressure depending on the actuator and air supply) come from hiflux.net's normally closed pages (`E_product1` `wr_id` 29–31); in the database they belong in the category's key features.
- `reliefValve/`: the three relief valves, one file each (`factorySet.ts`,
  `fieldAdjustable.ts`, `proportional.ts`, shared parts in `shared.ts`). All
  11 models with sizes, orifice, Cv, inlet and outlet, set range, block, from
  catalogue `reliefvalve_en.pdf` pp. 22–26 (= hiflux.net `rvsub`, `rv10asub`,
  `rv20asub`, `rv15psub`, `rv20psub`). The field adjustable and proportional
  are picked by Valve Type on the special valves series (A27). Images on blob
  `hiflux/relief-valve/`: `drawings/` and `structure/` cut from the catalogue's
  art (cutaways with numbered parts, the field adjustable's close/open views,
  the proportional set pressure picture), `drawings/sizes-factory-set.png` and `sizes-field-adjustable.png` (hiflux.net `reliefv_size.jpg`, `RV20FAS04_fieldadjustable_size.jpg`: the dimensions drawings, the field adjustable one marking G, the cap width, which the catalogue's leaves out), `structure/set-pressure-field-adjustable.jpg`
  and `handle-options.jpg` (hiflux.net), `photos/proportional-rv20pps09.png`
  (catalogue p. 25), and `cad/`: 2D PDF and 3D STEP for all 11 (22 files).
  Parts and materials, the set pressure steps and spring table, the
  where / where-not lists and the top options are HIFLUX's (catalogue and
  hiflux.net `wr_id` 17, 33–36); in the database they belong with each type.
- `safetyHead/`: the safety head (`safetyHead.ts`: the 5 models, inlet port, orifice, A and HEX from catalogue `safetyvalve_en.pdf` p. 18 = hiflux.net `sh11sub` / `sh60sub`) and the rupture disc (`ruptureDisc.ts`: HIFLUX's standard burst pressures per safety head class), sharing HIFLUX's numbered cutaway (parts 1–6) in `shared.ts`. Picked by Type on the fitting accessories series (A32). Images on blob `hiflux/safety-head/`: `drawings/dimensions.png` and `structure/cutaway-numbered.png` (catalogue p. 18 vector art), `structure/rupture-discs.png` (hiflux.net `prod_rd60.gif`) and `photos/rupture-disc.jpg` (hiflux.net's disc photo); the safety head photo is the existing `Products/01-hiflux-products/safety-head-rupture-disc.webp` (the catalogue shot). Features, how to choose and when to replace are HIFLUX's (hiflux.net `wr_id` 37–42, the shop).
- `specialValve/`: the five special valves we sell, one file each (`gaugeValve.ts`, `bleedValve.ts`, `dbbValve.ts`, `highTempValve.ts`, `controlValve.ts`; 18 models), with HIFLUX's sizes from catalogue `specialvalve_en.pdf` pp. 32–36 (= hiflux.net `wv20sub`, `vv20sub`, `dbnv20sub`, `hv20sub`, `conv03sub`, `conv07sub`), parts, part number guides and FAQs; `shared.ts` has the material, stem and tube codes (catalogue p. 4) and shared FAQs. Picked by Valve Type on the special valves series (A37). The size table gained an optional orifice (none for bleed valves) and `outletLabel` ("Vent Port" on the double block and bleed valve). Images on blob `hiflux/special-valve/`: `drawings/dimensions-*.png` (catalogue vector art), `structure/cutaway-{bleed-valve,high-temperature,control-valve}.png` (catalogue numbered cutaways), `structure/cutaway-double-block-and-bleed.jpg`, `structure/flow-double-block-and-bleed.jpg` and `structure/flow-gauge-valve.jpg` (hiflux.net's labelled views), `cad/` (A41). Main photos are the existing `Products/01-hiflux-products/` shots (`special-valve-sampling-block.webp` = `GV30VS09`, `bleed-valve.webp`, `double-block-and-bleed-valve.webp`, `needle-valves-extended-bonnet-high-temperature.webp`, `control-valve-with-positioner.webp`) through each family's `dimensions.photos`.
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

Factory set relief valve (`saf-rel-factory-60k`): its description and H1 say "3,000 to 60,000 psi", HIFLUX's full set range, where the API's Pressure Rating would give 11,000 to 60,000 (A29). The fitting accessories series (`acc-ultra-150k`) keeps one title and H1 for every type, including the safety head and rupture disc, until they get their own series (A32).

### B3. Series slug to category bridge

**What:** URL slug (`ndl-ultra-100k`) to SQL `Category.Name`, because SQL
categories have no slug and ids depend on seed order.

**Frontend:** `src/api/seriesBridge.ts` (`SERIES_BRIDGE`).

**Suggested API:** a `Slug` column on `Category`, with lookup by slug.

### B4. Series photos

**What:** sharper photos for 9 series whose API image is small or low
resolution. Two series also switch photo by option (coning tool by Type, tube
support by Lines).

**Frontend:** `src/app/products/data/seriesPhotos.ts`. Air operated valves (`aov-nc-60k`): HIFLUX's large shot of `AOV60CS04-S` for the category card and menu (A25); the API image is not swapped site-wide, because the same shot is already a category photo on /products.
Fitting accessories (`acc-ultra-150k`): a photo per Type, only for the safety head and rupture disc (`byOption`, no series-wide `photo`, so the card keeps the API's). Relief valves: the series page uses HIFLUX's large shots in `Products/01-hiflux-products/` (`relief-valve.webp` = `RV60FSS09`, `relief-valve-adjustable.webp`) and the catalogue photo of `RV20PPS09`, through the families' `dimensions.photos`.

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
