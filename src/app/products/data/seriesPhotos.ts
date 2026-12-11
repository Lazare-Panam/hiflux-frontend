// Better photos for series whose API image is a small, low-resolution shot.
// Presentation only, kept here until the backend carries them (frontend
// first): series, models and prices still come from the product API. All are
// HIFLUX's own photos on our blob (e-catalogue shots and hiflux.net).
//
// A series can also show a photo per value of one option (the tooling set's
// Type, the tube support's Lines), used once that value is chosen.

const IMG = "https://pblol2.blob.core.windows.net/hiflux";
const HP = `${IMG}/Products/01-hiflux-products`;
const NET = `${IMG}/hiflux-net/products/high-pressure-tube`;

/** `photo` is left out when only some option values have one (the API's photo stays for the rest). */
type SeriesPhotos = { photo?: string; byOption?: { option: string; photos: Record<string, string> } };

export const SERIES_PHOTOS: Record<string, SeriesPhotos> = {
  "tube-ultra-100k": { photo: `${HP}/high-pressure-tube.webp` },
  "nip-ultra-100k": { photo: `${HP}/high-pressure-nipples.webp` },
  "tool-coning": {
    photo: `${HP}/coning-tool-crank-handle.webp`,
    byOption: {
      option: "Type",
      photos: {
        "Coning Tools Set": `${HP}/coning-tool-crank-handle.webp`,
        "Coning Cutter": `${HP}/coning-tool-cutter.webp`,
        "Coning Collet": `${HP}/coning-tool-spare-collet.webp`,
        "Threading Tool Set": `${HP}/threading-tool-die-handle.webp`,
        "Threading Guide Busing": `${NET}/300-pro_thread_gr_img.jpg`,
        "Reseating Tools": `${NET}/304-pro_tooling_res.jpg`,
      },
    },
  },
  // The API's ball valve photo (trunion-ball-valve.png) is the air-actuated
  // version, which we don't sell; this is HIFLUX's shot of BV2003S04 (2-way).
  // Fitting accessories: the safety head (HIFLUX's catalogue shot, p. 18) and
  // rupture disc (hiflux.net) get their own photo; the other types keep the API's.
  "acc-ultra-150k": {
    byOption: {
      option: "Type",
      photos: {
        "Safety Head": `${HP}/safety-head-rupture-disc.webp`,
        "Rupture Disc": `${IMG}/safety-head/photos/rupture-disc.jpg`,
      },
    },
  },
  "ball-med-20k": { photo: `${IMG}/ball-valve/photos/2-way.jpg` },
  // The API's AOV photo is a small 15,000 psi shot; HIFLUX's large one of AOV60CS04-S.
  "aov-nc-60k": { photo: `${HP}/air-operated-valve-normally-closed.webp` },
  // Unions & adapters: HIFLUX e-catalogue shots (matched by eye to each series).
  "unn-ff-60k": { photo: `${HP}/adapter-4.webp` },
  "adp-mm-60k": { photo: `${HP}/adapter-2.webp` },
  "adp-mf-60k": { photo: `${HP}/adapter-1.webp` },
  "adp-bulkhead-60k": { photo: `${HP}/adapter-bulkhead-union.webp` },
  "adp-lokf-f-20k": { photo: `${HP}/adapter-3.webp` },
  "sup-3line": {
    photo: `${HP}/tube-support-3-line.webp`,
    byOption: {
      option: "Lines",
      photos: {
        "1 Line": `${HP}/tube-support-1-line-1-4-3-8-inch.webp`,
        "2 Line": `${HP}/tube-support-2-line.webp`,
        "3 Line": `${HP}/tube-support-3-line.webp`,
      },
    },
  },
};

/** The photo to show for a series and the options chosen so far, if we have a better one. */
export function seriesPhoto(seriesId: string, selection: Record<string, string> = {}): string | undefined {
  const s = SERIES_PHOTOS[seriesId];
  if (!s) return undefined;
  const picked = s.byOption && selection[s.byOption.option];
  return (picked && s.byOption!.photos[picked]) || s.photo;
}
