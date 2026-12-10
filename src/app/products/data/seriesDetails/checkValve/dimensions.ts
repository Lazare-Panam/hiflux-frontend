import type { DimensionRow } from "../types";

/**
 * Check valve dimensions (mm), one row per model we sell (the 36 in the product
 * API), sorted by part number. Values are HIFLUX's spec tables on hiflux.net
 * (product-ko/html/cv*sub.html, Dec 2026), which HIFLUX marks "for reference
 * only"; O-ring and ball models of one size share them. Models HIFLUX publishes
 * no sizes for have no `size` and show "Dimensions on request". Where the
 * e-catalogue PDF differs from hiflux.net, see docs/BACKEND-HANDOVER.md.
 * Generated from the API models: edit values only to match HIFLUX's tables.
 */
export const CHECK_VALVE_DIMENSIONS: DimensionRow[] = [
  {
    partNumber: "CV15OS02",
    match: { "Pressure Rating": "15,000 psi", "Tube Size": "1/8\"", "Sealing Type": "O-Ring" },
    photo: "prod_11os",
    drawing: "cv_dm_h",
    size: { port: "H1502", orifice: "1.4", dims: { "A": "68", "HEX": "22" } },
  },
  {
    partNumber: "CV15OS04",
    match: { "Pressure Rating": "15,000 psi", "Tube Size": "1/4\"", "Sealing Type": "O-Ring" },
    photo: "prod_11os",
    drawing: "cv_dm_h",
    size: { port: "H1504", orifice: "3.2", dims: { "A": "81", "HEX": "25.4" } },
  },
  {
    partNumber: "CV15OS06",
    match: { "Pressure Rating": "15,000 psi", "Tube Size": "3/8\"", "Sealing Type": "O-Ring" },
    photo: "prod_11os",
    drawing: "cv_dm_h",
    size: { port: "H1506", orifice: "5", dims: { "A": "93", "HEX": "36" } },
  },
  {
    partNumber: "CV20OS04",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "1/4\"", "Sealing Type": "O-Ring" },
    photo: "prod_20os",
    drawing: "cv_dm_h",
    size: { port: "H2004", orifice: "2.8", dims: { "A": "77", "HEX": "25.4" } },
  },
  {
    partNumber: "CV20OS06",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "3/8\"", "Sealing Type": "O-Ring" },
    photo: "prod_20os",
    drawing: "cv_dm_h",
    size: { port: "H2006", orifice: "5.2", dims: { "A": "91", "HEX": "25.4" } },
  },
  {
    partNumber: "CV20OS09",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "9/16\"", "Sealing Type": "O-Ring" },
    photo: "prod_20os",
    drawing: "cv_dm_h",
    size: { port: "H2009", orifice: "5", dims: { "A": "107", "HEX": "36" } },
  },
  {
    partNumber: "CV20OS12",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "3/4\"", "Sealing Type": "O-Ring" },
    photo: "prod_20os",
    drawing: "cv_dm_h",
    size: { port: "H2012", orifice: "11.1", dims: { "A": "131", "HEX": "41" } },
  },
  {
    partNumber: "CV20OS16",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "1\"", "Sealing Type": "O-Ring" },
    photo: "prod_20os",
    drawing: "cv_dm_h",
    size: { port: "H2016", orifice: "7", dims: { "A": "167", "HEX": "50.8" } },
  },
  {
    partNumber: "CV30OS02",
    match: { "Pressure Rating": "30,000 psi", "Tube Size": "1/8\"", "Sealing Type": "O-Ring" },
    photo: "prod_30os",
    drawing: "cv_dm_h",
    size: { port: "H3002", orifice: "1.2", dims: { "A": "69", "HEX": "20.6" } },
  },
  {
    partNumber: "CV30OS04",
    match: { "Pressure Rating": "30,000 psi", "Tube Size": "1/4\"", "Sealing Type": "O-Ring" },
    photo: "prod_30os",
  },
  {
    partNumber: "CV30OS06",
    match: { "Pressure Rating": "30,000 psi", "Tube Size": "3/8\"", "Sealing Type": "O-Ring" },
    photo: "prod_30os",
  },
  {
    partNumber: "CV30OS09",
    match: { "Pressure Rating": "30,000 psi", "Tube Size": "9/16\"", "Sealing Type": "O-Ring" },
    photo: "prod_30os",
  },
  {
    partNumber: "CV30OS16",
    match: { "Pressure Rating": "30,000 psi", "Tube Size": "1\"", "Sealing Type": "O-Ring" },
    photo: "prod_30os",
  },
  {
    partNumber: "CV60OS04",
    match: { "Pressure Rating": "60,000 psi", "Tube Size": "1/4\"", "Sealing Type": "O-Ring" },
    photo: "prod_60os",
    drawing: "cv_dm_h",
    size: { port: "H6004", orifice: "2.4", dims: { "A": "85", "HEX": "32" } },
  },
  {
    partNumber: "CV60OS06",
    match: { "Pressure Rating": "60,000 psi", "Tube Size": "3/8\"", "Sealing Type": "O-Ring" },
    photo: "prod_60os",
    drawing: "cv_dm_h",
    size: { port: "H6006", orifice: "3.2", dims: { "A": "102.6", "HEX": "36" } },
  },
  {
    partNumber: "CV60OS09",
    match: { "Pressure Rating": "60,000 psi", "Tube Size": "9/16\"", "Sealing Type": "O-Ring" },
    photo: "prod_60os",
    drawing: "cv_dm_h",
    size: { port: "H6009", orifice: "4.8", dims: { "A": "118", "HEX": "38" } },
  },
  {
    partNumber: "CVNOS08",
    match: { "Pressure Rating": "15,000 psi", "Tube Size": "1/2\"", "Sealing Type": "O-Ring" },
    photo: "prod_15no",
    drawing: "cv_dm_h_npt",
    size: { port: "HFN08", orifice: "5", dims: { "A": "106.2", "HEX": "36" } },
  },
  {
    partNumber: "CVNOS12",
    match: { "Pressure Rating": "10,000 psi", "Tube Size": "3/4\"", "Sealing Type": "O-Ring" },
    photo: "prod_15no",
    drawing: "cv_dm_h_npt",
    size: { port: "HFN12", orifice: "13", dims: { "A": "151", "HEX": "46" } },
  },
  {
    partNumber: "CVNOS16",
    match: { "Pressure Rating": "10,000 psi", "Tube Size": "1\"", "Sealing Type": "O-Ring" },
    photo: "prod_15no",
  },
  {
    partNumber: "CV100BS04",
    match: { "Pressure Rating": "100,000 psi", "Tube Size": "1/4\"", "Sealing Type": "Ball" },
    photo: "prod_100os",
    drawing: "cv_dm_100",
    size: { port: "H10004", orifice: "2.4", dims: { "A": "103.1", "B": "Ø42", "C": "36", "D": "Ø36", "E": "32" } },
  },
  {
    partNumber: "CV150BS04",
    match: { "Pressure Rating": "150,000 psi", "Tube Size": "3/8\"", "Sealing Type": "Ball" },
  },
  {
    partNumber: "CV15BS02",
    match: { "Pressure Rating": "15,000 psi", "Tube Size": "1/8\"", "Sealing Type": "Ball" },
    photo: "prod_11bs",
    drawing: "cv_dm_h",
    size: { port: "H1502", orifice: "1.4", dims: { "A": "68", "HEX": "22" } },
  },
  {
    partNumber: "CV15BS04",
    match: { "Pressure Rating": "15,000 psi", "Tube Size": "1/4\"", "Sealing Type": "Ball" },
    photo: "prod_11bs",
    drawing: "cv_dm_h",
    size: { port: "H1504", orifice: "3.2", dims: { "A": "81", "HEX": "25.4" } },
  },
  {
    partNumber: "CV15BS06",
    match: { "Pressure Rating": "15,000 psi", "Tube Size": "3/8\"", "Sealing Type": "Ball" },
    photo: "prod_11bs",
    drawing: "cv_dm_h",
    size: { port: "H1506", orifice: "5", dims: { "A": "93", "HEX": "36" } },
  },
  {
    partNumber: "CV20BS04",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "1/4\"", "Sealing Type": "Ball" },
    photo: "prod_20bs",
    drawing: "cv_dm_h",
    size: { port: "H2004", orifice: "2.8", dims: { "A": "77", "HEX": "25.4" } },
  },
  {
    partNumber: "CV20BS06",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "3/8\"", "Sealing Type": "Ball" },
    photo: "prod_20bs",
    drawing: "cv_dm_h",
    size: { port: "H2006", orifice: "5.2", dims: { "A": "91", "HEX": "25.4" } },
  },
  {
    partNumber: "CV20BS09",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "9/16\"", "Sealing Type": "Ball" },
    photo: "prod_20bs",
    drawing: "cv_dm_h",
    size: { port: "H2009", orifice: "5", dims: { "A": "107", "HEX": "36" } },
  },
  {
    partNumber: "CV20BS12",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "3/4\"", "Sealing Type": "Ball" },
    photo: "prod_20bs",
    drawing: "cv_dm_h",
    size: { port: "H2012", orifice: "11.1", dims: { "A": "131", "HEX": "41" } },
  },
  {
    partNumber: "CV20BS16",
    match: { "Pressure Rating": "20,000 psi", "Tube Size": "1\"", "Sealing Type": "Ball" },
    photo: "prod_20bs",
    drawing: "cv_dm_h",
    size: { port: "H2016", orifice: "7", dims: { "A": "167", "HEX": "50.8" } },
  },
  {
    partNumber: "CV30BS16",
    match: { "Pressure Rating": "30,000 psi", "Tube Size": "1\"", "Sealing Type": "Ball" },
    photo: "prod_30bs",
  },
  {
    partNumber: "CV60BS04",
    match: { "Pressure Rating": "60,000 psi", "Tube Size": "1/4\"", "Sealing Type": "Ball" },
    photo: "prod_60bs",
    drawing: "cv_dm_h",
    size: { port: "H6004", orifice: "2.4", dims: { "A": "85", "HEX": "32" } },
  },
  {
    partNumber: "CV60BS06",
    match: { "Pressure Rating": "60,000 psi", "Tube Size": "3/8\"", "Sealing Type": "Ball" },
    photo: "prod_60bs",
    drawing: "cv_dm_h",
    size: { port: "H6006", orifice: "3.2", dims: { "A": "102.6", "HEX": "36" } },
  },
  {
    partNumber: "CV60BS09",
    match: { "Pressure Rating": "60,000 psi", "Tube Size": "9/16\"", "Sealing Type": "Ball" },
    photo: "prod_60bs",
    drawing: "cv_dm_h",
    size: { port: "H6009", orifice: "4.8", dims: { "A": "118", "HEX": "38" } },
  },
  {
    partNumber: "CVNBS08",
    match: { "Pressure Rating": "15,000 psi", "Tube Size": "1/2\"", "Sealing Type": "Ball" },
    photo: "prod_15nb",
    drawing: "cv_dm_h_npt",
    size: { port: "HFN08", orifice: "5", dims: { "A": "109", "HEX": "36" } },
  },
  {
    partNumber: "CVNBS12",
    match: { "Pressure Rating": "10,000 psi", "Tube Size": "3/4\"", "Sealing Type": "Ball" },
    photo: "prod_15nb",
    drawing: "cv_dm_h_npt",
    size: { port: "HFN12", orifice: "13", dims: { "A": "147", "HEX": "46" } },
  },
  {
    partNumber: "CVNBS16",
    match: { "Pressure Rating": "10,000 psi", "Tube Size": "1\"", "Sealing Type": "Ball" },
    photo: "prod_15nb",
  },
];
