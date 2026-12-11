import type { SeriesFaq } from "../types";

// Answers follow the HIFLUX air operated valve catalogue (aov_en.pdf) and
// hiflux.net's normally closed pages (features, operation, application).
// HIFLUX publishes no temperatures for these valves, so none are given.
// Certificates are sent on request.
export const AIR_OPERATED_VALVE_FAQ: SeriesFaq = {
  title: "Air Operated Valves FAQ",
  items: [
    {
      q: "What does normally closed mean?",
      icon: "body",
      a: "The spring holds the valve shut. Supplying air under the round plate lifts the stem and opens it; when the air is cut off and vented, the spring closes it again. So if the air supply fails, the valve closes.",
    },
    {
      q: "What air pressure does it need?",
      icon: "help",
      a: "At least 4.9 bar (71 psi) to operate (HIFLUX gives 5 kgf per square centimetre), so it works wherever compressed air is available. The air goes in through a 1/8\" PT port for a 6 mm hose. The spring's tension can be adjusted with the bolt on top of the actuator.",
    },
    {
      q: "Is there a normally open version?",
      icon: "body",
      a: "Yes. HIFLUX also makes normally open valves (an O instead of the C in the part number, e.g. AOV60OS04-S): open with no air, closed when air is supplied. They are available on request.",
    },
    {
      q: "Which body type do I need?",
      icon: "body",
      a: "The four bodies are the same as HIFLUX's needle valves. Straight: inlet and outlet in line. Angle: the flow turns 90°. 3-way, 1 on pressure: one port feeds both outlets when the valve opens. 3-way, 2 on pressure: two ports stay connected and the valve opens or shuts the third.",
    },
    {
      q: "How does the tube connect?",
      icon: "connection",
      a: "The 10,000 and 15,000 psi models use sleeve type connections, and the 20,000 and 60,000 psi models cone and thread, each with a gland on the tube. The port code and thread for each model are in the Dimensions table. HIFLUX recommends its own fittings and tubing for the best seal.",
    },
    {
      q: "Is the pressure rating fixed?",
      icon: "help",
      a: "HIFLUX notes that the maximum allowed working pressure of its air operated valves depends on the actuator and the air pressure supplied, and that the actuator may look different from the photos. Tell us your line pressure and air supply when you ask for a quote, and we will confirm the model.",
    },
    {
      q: "How does it seal?",
      icon: "material",
      a: "The stem seals metal to metal on its seat. It does not rotate as it moves, which prevents galling, and packing around the stem stops leaks past it.",
    },
    {
      q: "Can it be made in other materials?",
      icon: "material",
      a: "The standard valves are 316 stainless steel. HIFLUX can make them in other materials for other fluids and gases, such as Hastelloy C276, Inconel, titanium or nickel, on request.",
    },
    {
      q: "Can it control the flow rate?",
      icon: "help",
      a: "It is an on/off valve: open with air, closed without. To set a flow rate, use a needle valve.",
    },
    {
      q: "Are CAD files available?",
      icon: "quote",
      a: "HIFLUX's 2D drawings and 3D STEP models are in the Dimensions table for the models that have them. For other models, ask us.",
    },
    {
      q: "Do they come with certificates?",
      icon: "certificate",
      a: "Yes, on request. Ask when you order or request a quote, and we will send the certificates for your valves.",
    },
  ],
};
