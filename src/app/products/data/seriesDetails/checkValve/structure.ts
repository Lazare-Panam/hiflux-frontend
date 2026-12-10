import type { Structure } from "../types";

// HIFLUX's cutaways from the check valve catalogue (checkvalve_en.pdf p. 13,
// rendered from its vector art). HIFLUX publishes them without part labels,
// so the parts are listed in flow order, left to right. How it works follows
// HIFLUX's structure page on hiflux.net.
const IMG = "https://pblol2.blob.core.windows.net/hiflux/check-valve/structure";

const ends = {
  inlet: { name: "Inlet Connection", text: "Left-hand end. The tube is held by a gland and collar on a cone and thread connection (sleeve type at 15,000 psi, NPT female on CVN models)." },
  spring: { name: "Spring", text: "Holds the seal shut. Flow in the arrow's direction pushes it back and opens the passage; when flow stops or reverses, it springs back and closes it." },
  body: { name: "Body", text: "316 stainless steel, cold worked, in two parts screwed together, so the seal can be reached and replaced." },
  outlet: { name: "Outlet Connection", text: "Right-hand end, the same connection as the inlet. Fit the valve with the FLOW arrow on the body pointing downstream." },
};

export const CHECK_VALVE_STRUCTURE: Structure = {
  title: "Inside The Valve",
  sub: "How it stops reverse flow, for the sealing type you configure.",
  tabOption: "Sealing Type",
  drawings: [
    {
      value: "O-Ring",
      label: "O-Ring",
      src: `${IMG}/o-ring-cutaway.png`,
      wide: true,
      alt: "O-ring check valve cutaway: inlet connection, poppet with O-ring, spring, body and outlet connection",
      parts: [ends.inlet, { name: "Poppet With O-Ring", text: "A poppet carrying an O-ring closes on the seat. The O-ring gives a soft, tight seal and is easy to replace." }, ends.spring, ends.body, ends.outlet],
    },
    {
      value: "Ball",
      label: "Ball",
      src: `${IMG}/ball-cutaway.png`,
      wide: true,
      alt: "Ball check valve cutaway: inlet connection, ball, spring, body and outlet connection",
      parts: [ends.inlet, { name: "Ball", text: "A hard ball closes on the seat, metal to metal. The only type at 100,000 psi; the ball is easy to replace." }, ends.spring, ends.body, ends.outlet],
    },
  ],
};
