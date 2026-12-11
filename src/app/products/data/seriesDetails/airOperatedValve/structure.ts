import type { Structure, StructurePart } from "../types";

// HIFLUX's numbered cutaway of the normally closed valve and its air control
// diagram (catalogue aov_en.pdf p. 29, rendered from its vector art), and its
// labelled operation photo (hiflux.net prod_aov_nc_en.jpg). Parts are in
// HIFLUX's number order (1-6) so readers can match them to the drawing. What
// each does and the operation steps follow hiflux.net's normally closed pages
// (E_product1 wr_id 29-31: features and "Operation") and the catalogue (p. 31).
const IMG = "https://pblol2.blob.core.windows.net/hiflux/air-operated-valve/structure";

const part = (name: string, text: string): StructurePart => ({ name, text });

export const AIR_OPERATED_VALVE_STRUCTURE: Structure = {
  title: "Inside The Valve",
  sub: "HIFLUX's numbered parts. The actuator is the same on every body type; the drawing shows an angle body.",
  tabOption: "Body Type",
  drawings: [
    {
      // One drawing for every body type (value "" matches none, so it is always the one shown).
      value: "",
      label: "Normally Closed",
      src: `${IMG}/cutaway.png`,
      alt: "Normally closed air operated valve section with numbered parts 1 to 6: spring, round plate, lower air chamber, stem, connections and valve body",
      parts: [
        part("Spring", "Pushes the round plate and stem down, so the valve stays shut whenever there is no air: it closes if the air supply fails. The bolt on top adjusts the spring's tension."),
        part("Round Plate", "The piston. Air pressure underneath lifts it against the spring."),
        part("Lower Air Pressurised Part", "The chamber under the round plate where the control air goes in, through a 1/8\" PT port for a 6 mm hose. It needs at least 4.9 bar (71 psi) of air to open the valve."),
        part("Stem Connected To Round Plate", "Moves with the plate: up off the seat to open the orifice, down onto it to close. It does not rotate, which prevents galling, and it seals metal to metal on the seat; packing around it stops leaks."),
        part("Connections", "Where the tube connects with a gland: sleeve type at 10,000 and 15,000 psi, cone and thread at 20,000 and 60,000 psi."),
        part("Valve Body", "One 316 stainless steel block, the same four bodies as HIFLUX's needle valves: straight, angle, 3-way 1 on or 3-way 2 on pressure."),
      ],
      handle: [
        {
          title: "How It Opens And Closes",
          src: `${IMG}/operation-nc.jpg`,
          alt: "Normally closed air operated valve photo labelled: spring, round plate, incoming air pressure, the stem connected to the round plate, inlet and outlet pressure",
          text: "HIFLUX's operating steps for the normally closed valve.",
          maxWidth: 470,
          steps: [
            "With no air, the spring holds the round plate and stem down, so the valve is closed.",
            "Air is supplied under the round plate, which the air pressure lifts.",
            "The stem rises off the seat and the fluid or gas flows.",
            "To close it again, cut off the air and vent the air inside the valve.",
            "The spring in the top pushes the round plate and stem back down, and the valve closes.",
          ],
        },
        {
          title: "How It Is Switched",
          maxWidth: 460,
          src: `${IMG}/air-control.png`,
          alt: "Air control diagram: air pressure in, through a solenoid valve worked by an on/off switch, to the air operated valve",
          text: "In HIFLUX's set-up a solenoid valve in the air line is switched on and off from a distance. Air in: the valve opens and the fluid flows. Air off and vented: the spring closes it again. There are no electrics at the valve itself, which HIFLUX notes makes it safer than an electric valve where there is a risk of explosion.",
        },
      ],
    },
  ],
};
