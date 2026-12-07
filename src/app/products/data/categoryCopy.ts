// Page wording per category for the new category design (CategoryView), so
// the same layout reads right for valves, fittings and the categories still to
// move over. Product data (series, models, prices) still comes from the API.
import { APPLICATIONS, type Industry } from "./valveGuide";

export type CategoryCopy = {
  /** "Which {noun} Do You Need?" */
  noun: string;
  /** Hero figure under the number of types. */
  typesLabel: string;
  /** Manufacturer certificates shown (ids from certifications/data.ts). */
  certs: string[];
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
};

export const copyFor = (id: string): CategoryCopy => CATEGORY_COPY[id] ?? { noun: "Product", typesLabel: "Product Types", certs: ["iso-9001"] };
