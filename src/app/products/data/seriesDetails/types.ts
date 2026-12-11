/**
 * Extra detail sections for a series page (below the configurator), written
 * to the shape a future backend endpoint will return, e.g.
 *   GET /api/SeriesProduct/categories/{id}/details  ->  SeriesDetails
 * Keep everything here plain JSON (strings, numbers, arrays) so the backend
 * can send the same object and the page components stay unchanged.
 *
 * Details belong to a product family (all needle valves share one part
 * number guide, all check valves another...), not to a single series.
 */

/** One code that can sit in a position of the part number. */
export type CodeOption = {
  /** The characters, e.g. "20" or "-S". */
  code: string;
  /** What they mean, e.g. "20,000 psi". */
  meaning: string;
};

/** One position of the part number, e.g. "Pressure". */
export type PartNumberSegment = {
  label: string;
  /** The code used in the example part number. */
  code: string;
  /** Every code this family uses in this position (the example's included). */
  options: CodeOption[];
};

/** "How to read the part number" for a family. */
export type PartNumberGuide = {
  /** A real part number from the range, e.g. "NV20VS04-S". */
  example: string;
  segments: PartNumberSegment[];
};

/** One body type (or other variant): its code, what it does, its photo and flow drawing. */
export type TypeCard = {
  /** The configurator value it stands for, e.g. "Straight" (picks it when clicked). */
  value: string;
  /** Part number code, e.g. "-S". */
  code: string;
  description: string;
  image: string;
  /** The pressure stamped on the valve in `image`, as a configurator value (e.g. "60000psi"). */
  imageRating?: string;
  /** The model in `image`, when the maker has one photo for several models, e.g. "BV2003S04, tube ports". */
  imageModel?: string;
  /** Flow-pattern drawing, shown with the picked type's note and in the part-number guide. */
  flowImage?: string;
};

/** The body types, tied to one configurator option. */
export type TypeCards = {
  /** The configurator option the cards pick, e.g. "Body Type". */
  option: string;
  items: TypeCard[];
  /**
   * Set when the photos aren't per pressure (ball valves: one photo per type),
   * so the "Photo shows…" note compares this option with `imageRating`.
   * Otherwise the Dimensions filter is used, and only when no pressure photo is found.
   */
  photoNoteOption?: string;
};

/** Sizes of one model, as printed in the maker's table (mm). */
export type DimensionSize = {
  /** Port type code, e.g. "H1504". */
  port: string;
  cv?: string;
  /** Orifice in mm; left out when the maker gives none (bleed valves), and the column is dropped when no model has one. */
  orifice?: string;
  /** Block thickness (needle valves; check valves have none). */
  block?: string;
  /** Set pressure range in psi, e.g. "3,000 – 11,000" (relief valves). */
  range?: string;
  /** Outlet port, when it differs from the inlet (relief valves), e.g. '1/2" NPT'. */
  outlet?: string;
  /** Letter on the drawing -> size, e.g. { A: "50", H: "118.2" }. */
  dims: Record<string, string>;
};

/** What a port code means (HIFLUX's "Port Type" pages). */
export type PortType = {
  /** Gland thread into the body, e.g. '9/16"-18 UNF'. */
  thread: string;
  /** How the tube is held, e.g. "Cone and thread". */
  connection: string;
  /** Gland hex size in mm, when there is a gland. */
  glandHex?: string;
};

/** One model in the dimensions table. */
export type DimensionRow = {
  partNumber: string;
  /** Its configurator values, e.g. { "Body Type": "Straight", "Tube Size": "1/4\"" }. */
  match: Record<string, string>;
  /** Key into Dimensions.drawings; absent with `size` when the maker publishes none. */
  drawing?: string;
  /** Key into Dimensions.photos: the maker's photo for this model's group. */
  photo?: string;
  size?: DimensionSize;
  /** HIFLUX's CAD files for this model: 2D drawing (PDF) and 3D model (STEP, zipped). */
  cad?: { pdf?: string; step?: string };
  /**
   * false when the configurator can't build this model yet, so its row isn't
   * clickable (needle valve NPT female models: docs/BACKEND-HANDOVER.md A7).
   */
  configurable?: boolean;
};

export type DimensionDrawing = {
  src: string;
  alt: string;
  /** Group heading, shown when one choice has several drawings (e.g. "NPT Female Connection"). */
  label?: string;
  notes?: string[];
};

/** "Dimensions": drawings and size tables that follow the configurator. */
export type Dimensions = {
  title: string;
  sub?: string;
  /** Tabs pick this configurator option, e.g. "Body Type". */
  tabOption: string;
  tabs: { value: string; label: string }[];
  /** Second filter (chips), e.g. "Pressure Rating". */
  filterOption: string;
  /** The configurator option shown as its own column, e.g. "Tube Size". */
  sizeOption: string;
  /**
   * The model shown before the visitor picks anything, in the Dimensions tab
   * and as the page photo, e.g. { "Body Type": "Straight", "Pressure Rating": "20000psi" }.
   * Without it, the first tab and lowest pressure.
   */
  start?: Record<string, string>;
  /** What the letters mean, e.g. "H: Height when fully closed". */
  legend: string[];
  notes: string[];
  drawings: Record<string, DimensionDrawing>;
  /** Heading of the orifice column, when "Orifice" alone would be unclear (default "Orifice"). */
  orificeLabel?: string;
  /** Heading of the port column, e.g. "Inlet" when the models also list an outlet (default "Port"). */
  portLabel?: string;
  /** Heading of the outlet column (default "Outlet"), e.g. "Vent Port" on the double block and bleed valve. */
  outletLabel?: string;
  /** Show values every model in a table shares once, above it, instead of in every row (relief valves). */
  collapseShared?: boolean;
  /** Port code -> its thread and connection, shown under the code in the size table. */
  ports?: Record<string, PortType>;
  /**
   * Where to see the port, gland, collar and nipple drawings for each port code.
   * HIFLUX's catalogue "Port Type" pages for now; point it at our own page once
   * we have one.
   */
  portDrawings?: string;
  /** Photo key -> image URL: the page's main photo for the model the Dimensions tab is on. */
  photos?: Record<string, string>;
  rows: DimensionRow[];
};

/** A labelled part on a structure drawing and what it does. */
export type StructurePart = {
  /** As printed on the drawing, so readers can match them. */
  name: string;
  text: string;
};

/** One structure (cutaway) drawing, per value of the tab option. */
export type StructureDrawing = {
  /** Configurator value, e.g. "Straight". */
  value: string;
  label: string;
  src: string;
  alt: string;
  parts: StructurePart[];
  /** A wide, short drawing: shown full width above the parts instead of beside them. */
  wide?: boolean;
  /**
   * How to work it, shown under the parts: the maker's handle positions (ball
   * valves), or operation and air control (air operated valves: several blocks).
   */
  handle?: StructureHowTo | StructureHowTo[];
};

/** One "how to work it" block under the parts: a picture, a line of text and optional numbered steps. */
export type StructureHowTo = {
  /** Default "Handle Positions". */
  title?: string;
  src: string;
  alt: string;
  text: string;
  /** Numbered steps, shown beside the picture. */
  steps?: string[];
  /** Widest the picture is shown, in px (default 680). */
  maxWidth?: number;
};

/** "Inside The Valve": labelled cutaway per body type. */
export type Structure = {
  title: string;
  sub?: string;
  /** Tabs pick this configurator option, e.g. "Body Type". */
  tabOption: string;
  drawings: StructureDrawing[];
};

/** Icon names the FAQ can use (mapped to icons in SeriesFaq.tsx). */
export type FaqIcon = "body" | "connection" | "material" | "mount" | "quote" | "certificate" | "help";

/** One question and its plain-text answer. */
export type FaqEntry = { q: string; a: string; icon: FaqIcon };

/** Questions about the family, shown last on the page and as FAQPage schema. */
export type SeriesFaq = { title: string; items: FaqEntry[] };

export type SeriesDetails = {
  partNumber?: PartNumberGuide;
  types?: TypeCards;
  dimensions?: Dimensions;
  structure?: Structure;
  faq?: SeriesFaq;
};
