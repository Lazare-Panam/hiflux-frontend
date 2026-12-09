import type { SeriesFaq } from "../types";

// Answers follow the HIFLUX needle valve catalogue and the data on this page.
// No temperatures: the API's range is not confirmed (see seriesSeo.ts).
// Certificates are sent on request, not with every order.
export const NEEDLE_VALVE_FAQ: SeriesFaq = {
  title: "Needle Valves FAQ",
  items: [
    {
      q: "Which body type do I need?",
      icon: "body",
      a: "Straight puts the inlet and outlet in line. Angle turns the flow 90°, saving an elbow. On 3-way 1 on pressure, one port is on pressure and opening the stem feeds both outlets. On 3-way 2 on pressure, two ports stay connected and the stem opens or shuts the third. 3-way 2 stem has one inlet and two outlets, each with its own stem, so one line can run while the other is a by-pass.",
    },
    {
      q: "How does the tube connect to the valve?",
      icon: "connection",
      a: "At 10,000 and 15,000 psi the valves use sleeve type connections. From 20,000 psi up they use cone and thread connections, with a gland and collar on the tube. The NVN models have NPT female ports instead. The port for each model is in the Dimensions table.",
    },
    {
      q: "Which materials are available?",
      icon: "material",
      a: "316 stainless steel is standard. HIFLUX can also make them in Hastelloy, Inconel, titanium and nickel on request. Ask us for a quote with the part number and material.",
    },
    {
      q: "Can the valve be panel mounted?",
      icon: "mount",
      a: "Yes. The body has mounting holes, and the Dimensions table gives the hole size for mounting through the stem gland (G) or the body (G1).",
    },
    {
      q: "Why can't I add the NPT female (NVN) models to my cart?",
      icon: "quote",
      a: "They are not in the online configurator yet. They are still available: send us the part number from the Dimensions table and we will quote it.",
    },
    {
      q: "Do you supply material certificates?",
      icon: "certificate",
      a: "Yes, on request. They are not sent with every order, so ask for them when you order.",
    },
    {
      q: "I can't find the valve I need. Can you help?",
      icon: "help",
      a: "Yes. Tell us the pressure, tube size, body type and material, and our UK team will find the right model or quote a special one.",
    },
  ],
};
