# Product pages

```
products/
├── page.tsx                                   1  /products
├── [category]/page.tsx                        2  /products/high-pressure-valves
├── [category]/[series]/page.tsx               3  /products/high-pressure-valves/ndl-ultra-100k
├── [category]/[series]/variants/page.tsx      4  .../ndl-ultra-100k/variants   (all models)
├── [category]/[series]/variants/[sku]/page.tsx 5 .../variants/<SKU>            (one model)
│
├── components/
│   ├── 1-all-products/   pieces of page 1
│   ├── 2-category/       pieces of page 2 (new-design/, old-design/, series-grid/ ...)
│   ├── 3-series/         pieces of page 3 (configurator/ for option-button series, details/ for the sections under it)
│   ├── 4-all-models/     pieces of page 4
│   ├── 5-one-model/      pieces of page 5
│   └── shared/           used by several pages
│
└── data/                 our own wording and settings (FAQs, downloads, copy ...)
    └── seriesDetails/    data for the series detail sections, one folder per family
                          (needleValve/, its dimensions split by body type), until the
                          backend serves it (docs/BACKEND-HANDOVER.md B1)
```

Folders in `[square brackets]` are addresses: they only hold `page.tsx`.
Everything a page shows is in its numbered folder. Product data itself comes
from the API. More detail: `docs/FRONTEND-GUIDE.md`, "Map of the product pages".
