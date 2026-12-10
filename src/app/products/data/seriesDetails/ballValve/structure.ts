import type { Structure, StructurePart } from "../types";

// HIFLUX's sectioned drawings, numbered 1-17 as in its parts list (catalogue
// ballvalve_en.pdf p. 19 for the 2-way, rendered from its vector art;
// hiflux.net product-ko/images/bv/ball_in_3way.jpg for the 3-way). Parts are
// listed in HIFLUX's number order so readers can match them to the drawing.
// What each does follows HIFLUX's catalogue and hiflux.net feature list.
const IMG = "https://pblol2.blob.core.windows.net/hiflux/ball-valve/structure";

// In HIFLUX's number order (1-17): the list's numbered bubbles then match the drawing.
const part = (name: string, text: string): StructurePart => ({ name, text });

const parts = (bottom: string): StructurePart[] => [
  part("Body", "The 316 stainless steel block that holds everything; the mounting holes are through it."),
  part("Connector", "Screwed into each side of the body; the tube connects here."),
  part("Ball", "Trunnion style: held top and bottom, so it turns on its axis while the seats press on it. The hole through it lines up with the ports to open the valve."),
  part("Stem", "Turns the ball when the handle is turned."),
  part("Ball Seat", "PEEK, pressed against the ball to seal; PEEK resists wear, friction and chemicals."),
  part("Seat Carrier", "Holds the ball seat in place on each side."),
  part("Bearing 1", "Supports the ball's top, at the stem."),
  part("Bearing 2", "Supports the ball's bottom."),
  part("Washer", "Sits on the stem under the handle holder."),
  part("Panel Lock Nut", "Clamps the valve to a panel when it is panel mounted."),
  part("Lock Nut", "Locks each connector in the body."),
  part("Handle Holder", "Fixes the handle to the stem; the handle's position shows which way the flow goes."),
  part("Handle", "Turned a quarter (90°) or half (180°) turn to open, close or switch the flow."),
  part("Bottom Connector", bottom),
  part("Seat Carrier Guide", "Keeps the seat carrier lined up with the ball."),
  part("Panel", "The panel the valve is mounted through (see Panel Ø and Panel Max in the Dimensions table)."),
  part("Belleville Washers", "Spring washers that keep the seat pressed on the ball, for a longer life and less wear."),
];

export const BALL_VALVE_STRUCTURE: Structure = {
  title: "Inside The Valve",
  sub: "HIFLUX's numbered parts, for the valve type you configure. O-rings are Viton.",
  tabOption: "Finish",
  drawings: [
    {
      value: "Standard",
      label: "2-Way",
      src: `${IMG}/cutaway-2way.png`,
      wide: true,
      alt: "2-way ball valve section with numbered parts 1 to 17: body, connectors, trunnion ball, PEEK seats, stem and handle",
      parts: parts("Closes the body under the ball. On the 2-way valve it has no port."),
      handle: {
        src: `${IMG}/handle-2way.png`,
        alt: "2-way ball valve handle positions from the side and from above: open with the handle along the tube, closed with it across",
        text: "Handle along the tube: open. A quarter turn (90°) so it lies across the tube: closed.",
      },
    },
    {
      value: "180",
      label: "3-Way Switching",
      src: `${IMG}/cutaway-3way.png`,
      wide: true,
      alt: "3-way ball valve section with numbered parts 1 to 17, with the third port in the bottom connector",
      parts: parts("The third port, under the ball. Half a turn of the handle switches the flow between it and one side port or the other."),
      handle: {
        src: `${IMG}/handle-3way.png`,
        alt: "3-way switching ball valve handle positions: open to the left port, closed in the middle, open to the right port",
        text: "The bottom port connects to the left port at one end of the turn and to the right port at the other (180° apart). Halfway, a quarter turn, it is closed.",
      },
    },
  ],
};
