import type { SeriesFaq } from "../types";

// Answers follow the HIFLUX check valve catalogue and hiflux.net. No cracking
// pressures or temperatures: HIFLUX publishes none for these valves.
// Certificates are sent on request, not with every order.
export const CHECK_VALVE_FAQ: SeriesFaq = {
  title: "Check Valves FAQ",
  items: [
    {
      q: "O-ring or ball: which sealing type do I need?",
      icon: "body",
      a: "Both stop reverse flow of gas or liquid. The O-ring type gives a soft, tight seal; the ball type closes metal to metal. Up to 60,000 psi each size comes in both; at 100,000 psi the check valve is ball type only. The seal is easy to replace in either.",
    },
    {
      q: "Which way round does it fit?",
      icon: "mount",
      a: "Flow goes one way only: in the direction of the FLOW arrow on the body. Fit the valve with the arrow pointing downstream.",
    },
    {
      q: "How does the tube connect to the valve?",
      icon: "connection",
      a: "At 15,000 psi the valves use sleeve type connections. From 20,000 psi up they use cone and thread connections, with a gland and collar on the tube. The CVN models have NPT female ports instead. The port for each model is in the Dimensions table.",
    },
    {
      q: "Which materials are available?",
      icon: "material",
      a: "Cold worked 316 stainless steel is standard. HIFLUX can also make them in Hastelloy, Inconel, titanium and nickel on request. Ask us for a quote with the part number and material.",
    },
    {
      q: "Can I get NPT or PT female ports?",
      icon: "connection",
      a: "Yes. The CVN models in the configurator have NPT female ports. HIFLUX also makes PT female versions (CVPOS and CVPBS, 1/8\" to 1\", up to 15,000 psi) and other thread standards to order; ask us for a quote.",
    },
    {
      q: "Is there a filter version?",
      icon: "body",
      a: "Yes. HIFLUX makes a line filter in the same body and sizes, with a cup type filter element from 2 to 90 µm in place of the check valve's seal (FL…CS… part numbers). It is made to order; ask us for a quote.",
    },
    {
      q: "Do you supply material certificates?",
      icon: "certificate",
      a: "Yes, on request. They are not sent with every order, so ask for them when you order.",
    },
    {
      q: "I can't find the valve I need. Can you help?",
      icon: "help",
      a: "Yes. Tell us the pressure, tube size, sealing type and material, and our UK team will find the right model or quote a special one.",
    },
  ],
};
