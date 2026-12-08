// Page wording per category for the new category design (CategoryView), so
// the same layout reads right for valves, fittings and the categories still to
// move over. Product data (series, models, prices) still comes from the API.
import { APPLICATIONS, type Industry } from "./valveGuide";

export type CategoryCopy = {
  /** "Which {noun} Do You Need?" and "Where HIFLUX {noun}s Are Used". */
  noun: string;
  /** Overrides for categories where those don't read well (tubing). */
  question?: string;
  industriesTitle?: string;
  /** Hero figure under the number of types. */
  typesLabel: string;
  /** Manufacturer certificates shown (ids from certifications/data.ts). */
  certs: string[];
  /** Type name per series id, where the API's tag is too broad (every adapter is tagged "Adapter"). */
  types?: Record<string, string>;
  /** One line per type in the "Shop By Type" index, keyed by series tag. */
  taglines?: Record<string, string>;
  /** Text under the connections table. */
  connectionsSub?: string;
  industries?: { text: string; industries: Industry[] };
};

export const CATEGORY_COPY: Record<string, CategoryCopy> = {
  "high-pressure-valves": {
    noun: "Valve",
    typesLabel: "Valve Types",
    certs: ["ks-kgs-23-0003", "iso-9001", "ped-needle-valve-dn32", "atex-relief-factory-set", "atex-relief-field-adjustable"],
    connectionsSub: "Each pressure class uses its own connection. Match the port to your tubing: the port code is part of every valve's specification.",
    industries: APPLICATIONS,
  },

  // Wording from HIFLUX's English fitting pages (hiflux.net E_product2) and
  // catalogue; type names follow the HIFLUX shop (hifluxshop.com).
  "high-pressure-fittings": {
    noun: "Fitting",
    typesLabel: "Product Types",
    certs: ["iso-9001", "iso-14001", "iso-45001"],
    taglines: {
      Fitting: "Elbow, Tee And Cross Bodies That Join Tube Lines",
      "Fitting Accessory": "Glands, Sleeves, Collars And Plugs That Make The Joint",
      "Manifold Block": "Connects Or Divides Tube Lines, 4, 5 Or 6 Ways",
      "Tube Cap": "Closes A Tube End For Pressure Testing And Finishing",
      "Thread Lubricant": "Oil-Based PTFE Grease That Resists Galling",
    },
    connectionsSub: "Each pressure class uses its own connection. Match the fitting, its accessories and the tube to the same class: the port code is part of every part number.",
    industries: {
      text: "HIFLUX fittings join tube in chemical, petrochemical, waterjet, research and oil & gas plants, in cold-worked 316 stainless steel from −252 °C to 649 °C.",
      industries: [
        { label: "Hydrogen Refuelling", slug: "hydrogen-refuelling", text: "Fittings developed for 700 bar refuelling stations" },
        { label: "Oil & Gas / Wellhead", slug: "wellhead-pressure-control", text: "Tees, crosses and manifolds for pressure control lines" },
        { label: "Chemical & Petrochemical", slug: "chemical-processing", text: "Metal-to-metal cone seats in 316 stainless steel" },
        { label: "Research & Testing", slug: "research-and-testing", text: "Re-makeable cone & thread fittings to 150,000 psi" },
        { label: "Power Generation", slug: "power-generation", text: "Rated to 1200 °F (649 °C), no elastomers in the joint" },
      ],
    },
  },

  // Wording from HIFLUX's English tubing pages (hiflux.net E_product3); type
  // names follow the HIFLUX shop (Tube & Nipple, Tooling Set, Tube Support).
  "high-pressure-tubing": {
    noun: "Part",
    question: "Tube, Nipple Or Tooling?",
    industriesTitle: "Where HIFLUX Tubing Is Used",
    typesLabel: "Product Types",
    certs: ["iso-9001", "iso-14001", "iso-45001"],
    taglines: {
      Tube: "Plain Tube In 3, 4 Or 6 M Lengths, Coned And Threaded On Site",
      Nipple: "Coned And Threaded At Both Ends, Ready To Fit",
      "Tooling Set": "Coning, Threading And Reseating Tools For Tube Ends",
      "Tube Support": "Holds 1, 2 Or 3 Tubes To The Frame To Cut Vibration",
    },
    connectionsSub: "Tube and nipples are made for one pressure class. Use tube, fittings and valves of the same class: the port code is part of every part number.",
    industries: {
      text: "HIFLUX tube and nipples serve chemical, oil refining, research and oil & gas plants, in cold-worked 316 stainless steel up to 100,000 psi.",
      industries: [
        { label: "Hydrogen Refuelling", slug: "hydrogen-refuelling", text: "Tube and nipples for refuelling station piping" },
        { label: "Oil & Gas / Wellhead", slug: "wellhead-pressure-control", text: "Tube and nipples rated to 60,000 psi" },
        { label: "Chemical & Petrochemical", slug: "chemical-processing", text: "Cold-worked 316 stainless steel tube" },
        { label: "Research & Testing", slug: "research-and-testing", text: "Tube to 100,000 psi, cut and coned to the length you need" },
        { label: "Power Generation", slug: "power-generation", text: "Metal-to-metal cone & thread joints, no elastomers" },
      ],
    },
  },
  // Options per series from the product API (sides, ports and sizes);
  // wording from the HIFLUX catalogue's union and adapter pages.
  "union-adapters": {
    noun: "Adapter",
    question: "Union Or Adapter?",
    industriesTitle: "Where HIFLUX Unions & Adapters Are Used",
    typesLabel: "Product Types",
    certs: ["iso-9001", "iso-14001", "iso-45001"],
    types: {
      "unn-ff-60k": "Union",
      "adp-mm-60k": "Male To Male Adapter",
      "adp-mf-60k": "Male To Female Adapter",
      "adp-bulkhead-60k": "Bulkhead Union",
      "adp-lokf-f-20k": "LOK To Female Adapter",
    },
    taglines: {
      Union: "Female Ports Both Ends, Joins Two Tubes Of Any Size Or Class",
      "Male To Male Adapter": "Male Ends Both Sides, Joins Two Female Ports",
      "Male To Female Adapter": "Changes Size, Pressure Class Or Thread At A Port",
      "Bulkhead Union": "Takes A Tube Line Through A Panel Or Wall",
      "LOK To Female Adapter": "Joins LOK Tube Fittings To 20,000 Psi Cone & Thread",
    },
    connectionsSub: "Each side of a union or adapter is one connection from this table, or an NPT pipe thread. Pick each side to match what it screws into: the port codes are part of the part number.",
    industries: {
      text: "HIFLUX unions and adapters join tube, valves and instruments of different sizes and pressure classes, in 316 stainless steel up to 60,000 psi.",
      industries: [
        { label: "Hydrogen Refuelling", slug: "hydrogen-refuelling", text: "Joins station piping to valves and instruments" },
        { label: "Oil & Gas / Wellhead", slug: "wellhead-pressure-control", text: "Adapters to 60,000 psi cone and thread" },
        { label: "Chemical & Petrochemical", slug: "chemical-processing", text: "NPT to cone and thread on process skids" },
        { label: "Research & Testing", slug: "research-and-testing", text: "Connects test rigs across pressure classes" },
        { label: "Power Generation", slug: "power-generation", text: "Bulkhead unions through panels and enclosures" },
      ],
    },
  },
  "high-pressure-regulators": {
    noun: "Regulator",
    typesLabel: "Regulator Types",
    certs: ["iso-9001", "iso-14001", "iso-45001"],
    taglines: {
      "General Pressure Regulator": "Steady Outlet Pressure From Supplies Up To 3,000 Psi, Normal Or Panel Body",
      "High Pressure Regulator": "Steady Outlet Pressure From High-Pressure Supplies, With A NACE Option",
      "Back Pressure Regulator": "Holds The Pressure Upstream At A Set Value, Bubble-Tight Shut-Off",
      "Air Operated Back Pressure Regulator": "Back Pressure Set Remotely With A Small Air Signal",
    },
    // Only the two application pages that list regulators (applications/data.ts).
    industries: {
      text: "HIFLUX pressure and back pressure regulators set and hold pressure on test rigs and process lines, from 500 to 20,000 psi.",
      industries: [
        { label: "Research & Testing", slug: "research-and-testing", text: "Setting and holding rig pressure" },
        { label: "Chemical Processing", slug: "chemical-processing", text: "Setting and holding line pressure" },
      ],
    },
  },
  "lok-fittings-valves": {
    noun: "LOK Product",
    question: "Tube, Fittings Or Valves?",
    industriesTitle: "Where HIFLUX LOK Products Are Used",
    typesLabel: "Product Types",
    certs: ["iso-9001", "iso-14001", "iso-45001"],
    // The API tags (Instrumentation Tubing...) differ from the menu; use the menu's names.
    types: {
      "lok-tube": "LOK Tube",
      "lok-tube-fittings": "LOK Tube Fittings",
      "lok-valves": "LOK Valves",
    },
    taglines: {
      "LOK Tube": "Seamless 316 Stainless, Bright Annealed To ASTM A269, 1/4\" To 1\" OD",
      "LOK Tube Fittings": "Two-Ferrule Fittings: No Threading, Flaring Or Welding, 1/16\" To 1\"",
      "LOK Valves": "Needle, Ball And Check Valves With LOK Tube Ends, Up To 6,000 Psi",
    },
    // From the product API's applications for LOK tube and valves.
    industries: {
      text: "HIFLUX LOK tube, fittings and valves make leak-tight instrumentation lines on process plant and instrument panels, in 316 stainless steel.",
      industries: [
        { label: "Chemical Processing", slug: "chemical-processing", text: "Clean instrument tube and fittings on process lines" },
        { label: "Oil & Gas", slug: "wellhead-pressure-control", text: "Instrument panel valves and tube connections" },
      ],
    },
  },
  "pressure-temp-flow": {
    noun: "Instrument",
    question: "Gauge, Thermocouple Or Pump?",
    industriesTitle: "Where HIFLUX Instruments Are Used",
    typesLabel: "Product Types",
    certs: ["iso-9001", "iso-14001", "iso-45001"],
    taglines: {
      "Pressure Gauge": "Stainless Steel Gauges, ±1.5% Accuracy, Glycerin Filling Available",
      Thermocouple: "K-Type Sensor Rated To 60,000 Psi, Screws Straight Into A Fitting Port",
      Pump: "Compact Air Diaphragm Pump, 6 L/Min, Self-Priming And Can Run Dry",
    },
    // Only the two application pages that list gauges and thermocouples (applications/data.ts).
    industries: {
      text: "HIFLUX pressure gauges and thermocouples read pressure and temperature on high pressure rigs and plant, with thermocouples rated to 60,000 psi.",
      industries: [
        { label: "Research & Testing", slug: "research-and-testing", text: "Rig instrumentation" },
        { label: "Power Generation", slug: "power-generation", text: "Plant instrumentation" },
      ],
    },
  },
};

export const copyFor = (id: string): CategoryCopy => CATEGORY_COPY[id] ?? { noun: "Product", typesLabel: "Product Types", certs: ["iso-9001"] };
