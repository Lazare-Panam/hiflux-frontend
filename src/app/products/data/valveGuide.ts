// How each valve type works, from HIFLUX's English product pages
// (hiflux.net/bbs/board.php?bo_table=E_product1) and catalogue. Wording is
// tidied (the source has typos) but not extended. Diagrams are HIFLUX's own;
// copies are in ~/Downloads/hiflux-valve-diagrams for the blob. Change
// DIAGRAM_BASE once they are uploaded.

export const DIAGRAM_BASE = "https://hiflux.net/product-ko";

export type ValveGuideEntry = {
  /** Matches the series tag / type name on the page. */
  type: string;
  tagline: string;
  text: string;
  features: string[];
  diagram: { src: string; alt: string; caption?: string };
  source: string;
};

const P = "https://hiflux.net/bbs/board.php?bo_table=E_product1&wr_id=";

export const VALVE_GUIDE: Record<string, ValveGuideEntry[]> = {
  "high-pressure-valves": [
    {
      type: "Needle Valve",
      tagline: "Controls Or Opens And Closes The Flow By Hand",
      text: "A hand-operated valve that controls flow by how far the stem blocks the passage, or opens and closes it fully. The non-rotating stem prevents galling, which lengthens the valve's life.",
      features: [
        "Vee stem for shut-off, regulating stem for flow control",
        "Metal-to-metal seal, with packing designed for reliable sealing",
        "Cone and thread connection to prevent gas or liquid leaking",
        "Four body types: straight, angle, 3-way/1-on, 3-way/2-on",
      ],
      diagram: { src: `${DIAGRAM_BASE}/images/nv/nv_sp_30ss_en.gif`, alt: "Needle valve cutaway: handle, stem, packing, body and connections" },
      source: `${P}4`,
    },
    {
      type: "Check Valve",
      tagline: "Stops Gas Or Liquid Flowing Backward",
      text: "Forward flow pushes the spring back and opens the passage. If the fluid tries to flow the other way, the spring returns and closes it. Works with both gas and liquid.",
      features: ["Two sealing types: O-ring or ball", "O-ring or ball is easy to replace", "316 stainless steel body", "Cone and thread connection"],
      diagram: { src: `${DIAGRAM_BASE}/images/cv/cv_sp_os11.gif`, alt: "Check valve cutaway with the flow direction" },
      source: `${P}8`,
    },
    {
      type: "Ball Valve",
      tagline: "Quarter-Turn On/Off And Line Switching",
      text: "Opens or closes with a 90° turn of the handle, or 180° on 3-way switching valves. A trunnion-mounted ball on a seat seals without leakage at low and high pressure.",
      features: ["Trunnion-style ball with PEEK seat and Viton O-rings", "Handle position shows the flow direction", "2-way, 3-way switching and 3-way diverting", "Panel mounting available"],
      diagram: { src: `${DIAGRAM_BASE}/images/bv/ball_in_2way.jpg`, alt: "Ball valve section with numbered parts" },
      source: `${P}21`,
    },
    {
      type: "Air Operated Valve",
      tagline: "Opens And Closes Automatically With Air",
      text: "Air pressure moves a round plate and the stem joined to it to open or close the valve, so there is almost no explosion risk compared with electrically operated valves. Runs from about 5 bar of air.",
      features: ["Normally closed or normally open", "Spring tension adjustable with the top bolt", "1/8\" PT air inlet for 6 mm hose", "Working pressure depends on the actuator and air supply"],
      diagram: { src: `${DIAGRAM_BASE}/images/aov/prod_aov_nc_en.jpg`, alt: "Air operated valve: spring, round plate, air inlet and stem" },
      source: `${P}30`,
    },
    {
      type: "Safety Valve",
      tagline: "Protects Equipment From Overpressure",
      text: "Relief valves vent pressure above their set point to protect the system; the proportional type opens progressively as pressure rises. A safety head holds a rupture disc that bursts at its rated pressure.",
      features: ["Relief valves: factory set, field adjustable or proportional", "Factory-set valves supplied with a sealed set-pressure tag", "Rupture discs in 316 stainless steel, ±10% tolerance", "Safety head housing sold separately"],
      diagram: { src: `${DIAGRAM_BASE}/images/safety/sh_sp.gif`, alt: "Safety head section with rupture disc between inlet and outlet", caption: "Safety Head & Rupture Disc" },
      source: `${P}42`,
    },
    {
      type: "Special Valve",
      tagline: "Control, High Temperature And Bleed Valves",
      text: "Air-operated control valves with a positioner that turns an electrical signal into stem position, high temperature valves usable up to 500 °C, and wellhead gauge, bleed and double block & bleed valves.",
      features: ["High temperature: packing kept out of the hot zone by a radiating pipe", "Control valves: regulating stem moved by a positioner", "Double block & bleed: isolation, leak checks, sampling, chemical injection", "Non-rotating stem and metal-to-metal sealing"],
      diagram: { src: `${DIAGRAM_BASE}/images/hv/hv_sp_ss.gif`, alt: "High temperature valve with radiating pipe", caption: "High Temperature Valve" },
      source: `${P}52`,
    },
  ],
};

/** Industries HIFLUX names for its high pressure components (every product page). */
export type Industry = { label: string; /** Application page slug: photo (applications/visuals.ts) and link. */ slug: string; text: string };

export const APPLICATIONS = {
  text: "HIFLUX makes high pressure fluid handling components for the chemical, petrochemical, waterjet, research and oil & gas industries, in 316 stainless steel as standard and other alloys on demand.",
  source: `${P}4`,
  // Facts per industry from the application pages (src/app/applications/visuals.ts).
  industries: [
    { label: "Hydrogen Refuelling", slug: "hydrogen-refuelling", text: "700 bar dispensing, KS certified H70 manual valves" },
    { label: "Oil & Gas / Wellhead", slug: "wellhead-pressure-control", text: "Valves to 60,000 psi, double block & bleed" },
    { label: "Chemical & Petrochemical", slug: "chemical-processing", text: "Metal-to-metal sealing in 316, Hastelloy, Inconel, Ni 200 and Ti" },
    { label: "Research & Testing", slug: "research-and-testing", text: "Re-makeable cone & thread fittings to 150,000 psi" },
    { label: "Power Generation", slug: "power-generation", text: "Rated to 1200 °F (649 °C), metal-to-metal, no elastomers" },
  ] as Industry[],
};
