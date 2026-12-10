import type { SeriesFaq } from "../types";

// Answers follow the HIFLUX ball valve catalogue (ballvalve_en.pdf) and
// hiflux.net. No temperatures or torques: HIFLUX publishes none for these valves.
// Certificates are sent on request, not with every order.
export const BALL_VALVE_FAQ: SeriesFaq = {
  title: "Ball Valves FAQ",
  items: [
    {
      q: "2-way or 3-way: which do I need?",
      icon: "body",
      a: "The 2-way valve has two ports in line and opens or closes the flow with a quarter turn (90°). The 3-way switching valve has a third port underneath: half a turn (180°) switches the flow from one side port to the other, with a closed position in between. HIFLUX also makes a 3-way diverter (90°, part numbers ending -3-90) on request.",
    },
    {
      q: "What is the difference between the 4.8 mm and 8 mm orifice?",
      icon: "body",
      a: "The orifice is the bore of the ball. The 8 mm valve passes more flow and has a larger body; the 4.8 mm valve is more compact. The smallest bore through each model, set by its port, is in the Min. Orifice column of the Dimensions table.",
    },
    {
      q: "How does the tube connect?",
      icon: "connection",
      a: "The BV20 models use 20,000 psi cone and thread connections (H2004, H2006, H2009), with a gland and collar on the tube. The BVN models have NPT female ports. The port and thread for each model are in the Dimensions table.",
    },
    {
      q: "Can it be panel mounted?",
      icon: "mount",
      a: "Yes. The valve mounts through a panel with the panel lock nut. The panel hole diameter and the thickest panel it fits are in the Dimensions table (Panel Ø and Panel Max).",
    },
    {
      q: "Is there an actuated version?",
      icon: "body",
      a: "Yes. HIFLUX fits a pneumatic actuator to the 4.8 mm orifice 2-way and 3-way diverter valves. It is made to order; ask us for a quote.",
    },
    {
      q: "Where can I get CAD files?",
      icon: "connection",
      a: "Each model's 3D STEP model is in the CAD column of the Dimensions table, with HIFLUX's 2D drawing (PDF) where HIFLUX publishes one.",
    },
    {
      q: "Which materials are used?",
      icon: "material",
      a: "The body is 316 stainless steel, the ball seats are PEEK for wear, friction and chemical resistance, and the O-rings are Viton.",
    },
    {
      q: "Do you supply material certificates?",
      icon: "certificate",
      a: "Yes, on request. Ask when you order or request a quote, and we will send the certificates for your valves.",
    },
    {
      q: "Can you help me choose?",
      icon: "help",
      a: "Yes. Send us your pressure, tube size and whether you need to shut off or switch the flow, and our UK team will come back with the right HIFLUX part number and a price.",
    },
  ],
};
