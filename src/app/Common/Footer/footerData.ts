/**
 * The words and links in the footer. Edit here to add, remove or rename a
 * link; the layout files in this folder only draw what is listed.
 */

/** The link columns (Company, Products, ...), left to right. */
export const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Certifications", href: "/certifications" },
      { label: "HEA Membership", href: "/memberships/hea" },
      { label: "Hydrogen Scotland Membership", href: "/memberships/hydrogen-scotland" },
      { label: "News & Blogs", href: "/news" },
      { label: "Contact Us", href: "/contact" },
      { label: "Product Index", href: "/product-index" },
    ],
  },
  {
    heading: "High Pressure Valves",
    links: [
      {
        label: "Needle Valve",
        href: "/products/high-pressure-valves/ndl-ultra-100k",
      },
      {
        label: "Check Valve",
        href: "/products/high-pressure-valves/chk-ultra-100k",
      },
      {
        label: "Ball Valve",
        href: "/products/high-pressure-valves/ball-med-20k",
      },
      {
        label: "Air Operated Valve",
        href: "/products/high-pressure-valves/aov-nc-60k",
      },
      {
        label: "Safety Valve",
        href: "/products/high-pressure-valves/saf-rel-factory-60k",
      },
    ],
  },
  {
    heading: "High Pressure Fittings & Tubing",
    links: [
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
      { label: "Tube", href: "/products/high-pressure-tubing/tube-ultra-100k" },
      {
        label: "Nipple",
        href: "/products/high-pressure-tubing/nip-ultra-100k",
      },
    ],
  },
  {
    heading: "Union & Adapters",
    links: [
      { label: "Union", href: "/products/union-adapters/unn-ff-60k" },
      {
        label: "Adapter - Male to Male",
        href: "/products/union-adapters/adp-mm-60k",
      },
      {
        label: "Adapter - Male to Female",
        href: "/products/union-adapters/adp-mf-60k",
      },
      {
        label: "Bulkhead Union",
        href: "/products/union-adapters/adp-bulkhead-60k",
      },
      {
        label: "Adapter - LOK to Female",
        href: "/products/union-adapters/adp-lokf-f-20k",
      },
    ],
  },
  {
    heading: "High Pressure Regulators",
    links: [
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
    links: [
      { label: "LOK Tube", href: "/products/lok-fittings-valves/lok-tube" },
      { label: "LOK Tube Fittings", href: "/products/lok-fittings-valves/lok-tube-fittings" },
      { label: "LOK Valves", href: "/products/lok-fittings-valves/lok-valves" },
    ],
  },
  {
    heading: "Pressure, Temp & Flow",
    links: [
      {
        label: "Pressure Gauge",
        href: "/products/pressure-temp-flow/pressure-gauge",
      },
      {
        label: "Thermocouple",
        href: "/products/pressure-temp-flow/thermocouple",
      },
      { label: "Pump", href: "/products/pressure-temp-flow/pump" },
    ],
  },
];

/** Small links in the bottom bar. */
export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Delivery & Returns", href: "/returns-policy" },
  { label: "Image Credits", href: "/image-credits" },
];
