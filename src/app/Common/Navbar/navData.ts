import { TYPE_CATALOGUES } from "@/app/products/data/downloads";

export type NavSubItem = {
  label: string;
  href: string;
};

export type NavLink = NavSubItem & { external?: boolean };

export type MegaMenuItem = {
  label: string;
  href: string;
  subItems?: NavSubItem[];
  // This type's own guides and catalogue, shown above the category-wide ones
  // in the menu's "Guides & Downloads" while the type is hovered.
  resources?: NavLink[];
};

export type NavLinkGroup = { heading: string; links: NavLink[] };

export type MegaMenuColumn = {
  heading: string;
  href: string;
  items: MegaMenuItem[];
  // Optional extra columns in the desktop panel (MARS-style layout).
  applications?: NavSubItem[];
  // "By Pressure" column: links to the category page narrowed to one rating.
  pressures?: NavSubItem[];
  // Desktop: the pressure column follows the hovered type and links straight to
  // that type's configurator (ratings come from /api/menu-pressures).
  pressureByType?: boolean;
  resources?: NavLinkGroup[];
};

/** A type's own HIFLUX catalogue (from TYPE_CATALOGUES) as a menu link. */
const typeCatalogue = (type: string, label = type): NavLink => ({
  label: `${label} Catalogue (PDF)`,
  href: TYPE_CATALOGUES[type].href,
  external: true,
});

const CATALOGUE: NavLinkGroup = {
  heading: "Catalogue",
  links: [
    {
      label: "Full E-Catalogue (PDF)",
      href: "https://pblol2.blob.core.windows.net/hiflux/catalogs/hiflux_catalog_en.pdf",
      external: true,
    },
  ],
};

// Applications per category follow the product links on each application page
// (src/app/applications/data.ts).
const APP = {
  hydrogen: { label: "Hydrogen Refuelling", href: "/applications#hydrogen-refuelling" },
  wellhead: { label: "Wellhead & Pressure Control", href: "/applications#wellhead-pressure-control" },
  research: { label: "Research & Testing", href: "/applications#research-and-testing" },
  chemical: { label: "Chemical Processing", href: "/applications#chemical-processing" },
  power: { label: "Power Generation", href: "/applications#power-generation" },
};

const CONE_THREAD_GUIDE = {
  label: "Cone & Thread Fittings Guide",
  href: "/news/high-pressure-cone-and-thread-fittings-guide",
};

export type NavItem = {
  label: string;
  href: string;
  megaMenu?: MegaMenuColumn[];
};

export const LEFT_NAV: NavItem[] = [
  { label: "About Us", href: "/about" },
  {
    label: "Products",
    href: "/products",
    megaMenu: [
      {
        heading: "High Pressure Valves",
        href: "/products/high-pressure-valves",
        applications: [APP.hydrogen, APP.wellhead, APP.chemical],
        pressureByType: true,
        resources: [
          { heading: "View All", links: [{ label: "View All High Pressure Valves", href: "/products/high-pressure-valves" }] },
          CATALOGUE,
        ],
        items: [
          {
            label: "Needle Valve",
            href: "/products/high-pressure-valves/ndl-ultra-100k",
            resources: [typeCatalogue("Needle Valve")],
          },
          {
            label: "Check Valve",
            href: "/products/high-pressure-valves/chk-ultra-100k",
            resources: [
              { label: "Check Valves Guide", href: "/news/high-pressure-check-valves-reverse-flow-prevention" },
              typeCatalogue("Check Valve"),
            ],
          },
          {
            label: "Ball Valve",
            href: "/products/high-pressure-valves/ball-med-20k",
            resources: [typeCatalogue("Ball Valve")],
          },
          {
            label: "Air Operated Valve",
            href: "/products/high-pressure-valves/aov-nc-60k",
            resources: [typeCatalogue("Air Operated Valve")],
          },
          {
            // Relief valves, safety heads and rupture discs sit in three series;
            // the menu lists each one's configurator; the link itself opens the
            // valves page at the safety valve cards.
            label: "Safety Valve",
            href: "/products/high-pressure-valves#safety-valve",
            resources: [typeCatalogue("Relief Valve"), typeCatalogue("Safety Head & Rupture Disc", "Safety Head")],
          },
          {
            label: "Special Valve",
            href: "/products/high-pressure-valves/spc-ctrl-75k",
            resources: [typeCatalogue("Special Valve")],
          },
        ],
      },
      {
        heading: "High Pressure Fittings",
        href: "/products/high-pressure-fittings",
        applications: [APP.hydrogen, APP.wellhead, APP.research, APP.chemical],
        pressureByType: true,
        resources: [
          { heading: "View All", links: [{ label: "View All High Pressure Fittings", href: "/products/high-pressure-fittings" }] },
          { heading: "Guides", links: [CONE_THREAD_GUIDE] },
          CATALOGUE,
        ],
        items: [
          {
            label: "Fitting",
            href: "/products/high-pressure-fittings/fit-ultra-150k",
          },
          {
            label: "Fitting Accessory",
            href: "/products/high-pressure-fittings/acc-ultra-150k",
          },
          {
            label: "Manifold Block",
            href: "/products/high-pressure-fittings/mfb-high-60k",
          },
          {
            label: "Tube Cap",
            href: "/products/high-pressure-fittings/cap-high-60k",
          },
          {
            label: "Thread Lubricant",
            href: "/products/high-pressure-fittings/lube-blue",
          },
        ],
      },
      {
        heading: "High Pressure Tubing",
        href: "/products/high-pressure-tubing",
        applications: [APP.hydrogen, APP.research],
        pressureByType: true,
        resources: [
          { heading: "View All", links: [{ label: "View All High Pressure Tubing", href: "/products/high-pressure-tubing" }] },
          { heading: "Guides", links: [CONE_THREAD_GUIDE] },
          CATALOGUE,
        ],
        items: [
          {
            label: "Tube",
            href: "/products/high-pressure-tubing/tube-ultra-100k",
          },
          {
            label: "Nipple",
            href: "/products/high-pressure-tubing/nip-ultra-100k",
          },
          {
            label: "Tooling Set",
            href: "/products/high-pressure-tubing/tool-coning",
          },
          {
            label: "Tube Support",
            href: "/products/high-pressure-tubing/sup-3line",
          },
        ],
      },
      {
        heading: "Union & Adapters",
        href: "/products/union-adapters",
        applications: [APP.hydrogen, APP.wellhead, APP.research],
        pressureByType: true,
        resources: [
          { heading: "View All", links: [{ label: "View All Unions & Adapters", href: "/products/union-adapters" }] },
          CATALOGUE,
        ],
        items: [
          {
            label: "Adapter (Male → Male)",
            href: "/products/union-adapters/adp-mm-60k",
          },
          {
            label: "Adapter (Male → Female)",
            href: "/products/union-adapters/adp-mf-60k",
          },
          {
            label: "Union (Female → Female)",
            href: "/products/union-adapters/unn-ff-60k",
          },
          {
            label: "Bulkhead Union",
            href: "/products/union-adapters/adp-bulkhead-60k",
          },
          {
            label: "Adapter (LOK → Female)",
            href: "/products/union-adapters/adp-lokf-f-20k",
          },
        ],
      },
      {
        heading: "High Pressure Regulators",
        href: "/products/high-pressure-regulators",
        applications: [APP.chemical, APP.research],
        pressureByType: true,
        resources: [
          { heading: "View All", links: [{ label: "View All High Pressure Regulators", href: "/products/high-pressure-regulators" }] },
          { heading: "Guides", links: [{ label: "Regulator Selection Guide", href: "/news/high-pressure-regulators-gpr-hpr-bpr-selection-guide" }] },
          CATALOGUE,
        ],
        items: [
          {
            label: "General Pressure Regulator",
            href: "/products/high-pressure-regulators/gpr-normal-3000",
          },
          {
            label: "High Pressure Regulator",
            href: "/products/high-pressure-regulators/hpr-10000",
          },
          {
            label: "Back Pressure Regulator",
            href: "/products/high-pressure-regulators/bpr-15000",
          },
          {
            label: "Air Operated Back Pressure Regulator",
            href: "/products/high-pressure-regulators/abpr-10000",
          },
        ],
      },
      {
        heading: "LOK Fittings & Valves",
        href: "/products/lok-fittings-valves",
        applications: [APP.chemical, APP.research],
        pressureByType: true,
        resources: [
          { heading: "View All", links: [{ label: "View All LOK Fittings & Valves", href: "/products/lok-fittings-valves" }] },
          CATALOGUE,
        ],
        items: [
          { label: "LOK Tube", href: "/products/lok-fittings-valves/lok-tube" },
          { label: "LOK Tube Fittings", href: "/products/lok-fittings-valves/lok-tube-fittings" },
          { label: "LOK Valves", href: "/products/lok-fittings-valves/lok-valves" },
        ],
      },
      {
        heading: "Pressure, Temperature & Flow",
        href: "/products/pressure-temp-flow",
        // The two application pages that list gauges and thermocouples, as on the category page.
        applications: [APP.research, APP.power],
        pressureByType: true,
        resources: [
          { heading: "View All", links: [{ label: "View All Pressure, Temperature & Flow", href: "/products/pressure-temp-flow" }] },
          CATALOGUE,
        ],
        // Same three tabs, in the same order, as hiflux.net > Pressure/Tempe/Flow.
        items: [
          { label: "Pressure Gauge", href: "/products/pressure-temp-flow/pressure-gauge" },
          { label: "Thermocouple", href: "/products/pressure-temp-flow/thermocouple" },
          { label: "Pump", href: "/products/pressure-temp-flow/pump" },
        ],
      },
    ],
  },
  {
    label: "Applications",
    href: "/applications",
    megaMenu: [
      {
        heading: "Applications",
        href: "/applications",
        resources: [//
          { heading: "View All", links: [{ label: "View All Applications", href: "/applications" }] },
          CATALOGUE,
        ],
        items: [
          {
            label: "Hydrogen Refuelling",
            href: "/applications#hydrogen-refuelling",
          },
          {
            label: "Wellhead & Pressure Control",
            href: "/applications#wellhead-pressure-control",
          },
          {
            label: "Research & Testing",
            href: "/applications#research-and-testing",
          },
          {
            label: "Chemical Processing",
            href: "/applications#chemical-processing",
          },
          {
            label: "Power Generation",
            href: "/applications#power-generation",
          },
        ],
      },
    ],
  },
  { label: "Certifications", href: "/certifications" },
  { label: "News & Blogs", href: "/news" },
  { label: "Contact Us", href: "/contact" },
];

export const RIGHT_NAV: NavItem[] = [];
