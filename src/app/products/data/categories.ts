export const CATEGORIES = [
  {
    id: "high-pressure-valves",
    facts: ["6 series", "Up to 150,000 psi"],
    label: "High Pressure Valves",
    description:
      "Needle, check, ball, air operated, safety and special valves for industrial, hydrogen and extreme service.",
    image:
      "https://pblol2.blob.core.windows.net/hiflux/updated%20images/images/needle%20valve.png",
    href: "/products/high-pressure-valves",
  },
  {
    id: "high-pressure-fittings",
    facts: ["5 series", "Up to 150,000 psi"],
    label: "High Pressure Fittings",
    description:
      "Elbow, tee and cross bodies with glands, collars, sleeves and accessories, plus manifold blocks and tube caps, 10,000 to 150,000 psi.",
    image: "https://pblol2.blob.core.windows.net/hiflux/updated%20images/images/rf.jpeg",
    href: "/products/high-pressure-fittings",
  },
  {
    id: "high-pressure-tubing",
    facts: ["4 series", "Up to 100,000 psi"],
    label: "High Pressure Tubing",
    description:
      "Tube, nipples, tooling sets and tube support for cone and thread systems.",
    image:
      "https://pblol2.blob.core.windows.net/valvenok-images/products/hiflux/tube.png",
    href: "/products/high-pressure-tubing",
  },
  {
    id: "union-adapters",
    facts: ["5 series", "Up to 60,000 psi"],
    label: "Union & Adapters",
    description:
      "Unions, male-to-male, male-to-female, bulkhead and Lok-to-female adapters for pressure and size compatibility.",
    image:
      "https://pblol2.blob.core.windows.net/hiflux/updated%20images/union-adapters/f-f-u.png",
    href: "/products/union-adapters",
  },
  {
    id: "high-pressure-regulators",
    facts: ["4 series", "Up to 20,000 psi"],
    label: "High Pressure Regulators",
    description:
      "General, high-pressure, back pressure and air-operated back pressure regulators for precise pressure control.",
    image:
      "https://pblol2.blob.core.windows.net/hiflux/updated%20images/regulators/bp-regulator.png",
    href: "/products/high-pressure-regulators",
  },
  {
    id: "lok-fittings-valves",
    facts: ["Double ferrule", "Up to 6,000 psi"],
    label: "LOK Fittings & Valves",
    description:
      "LOK double-ferrule tube fittings, needle, ball and check valves, and instrumentation tubing for leak-tight connections.",
    image: "https://pblol2.blob.core.windows.net/hiflux/updated%20images/lok/lok-type-valve.png",
    href: "/products/lok-fittings-valves",
  },
  {
    id: "pressure-temp-flow",
    facts: ["3 series", "Up to 60,000 psi"],
    label: "Pressure, Temperature & Flow",
    description:
      "Stainless steel pressure gauges, 60,000 psi thermocouples and compact air diaphragm pumps for measuring and moving fluid.",
    image: "https://pblol2.blob.core.windows.net/hiflux/updated%20images/Pressure-Temp-Flow-images/pressure-gauge.jpg",
    href: "/products/pressure-temp-flow",
  },
];

/** "high-pressure-valves" -> "High Pressure Valves" (any slug, by its words). */
export const humanizeCategory = (slug: string) =>
  slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

/** A category's proper name ("LOK Fittings & Valves"), or its slug in words if unknown. */
export const categoryLabel = (slug: string) => CATEGORIES.find((c) => c.id === slug)?.label ?? humanizeCategory(slug);
