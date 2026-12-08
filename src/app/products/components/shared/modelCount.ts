// Wording for model counts, so one model never reads "1 models".
// (Pages capitalise every word with CSS, so lower case here is fine.)

/** Button text: "View one model", "View all 12 models", or "View all models" when the count is unknown (0). */
export function viewModelsLabel(count: number): string {
  if (count === 1) return "View one model";
  return count > 1 ? `View all ${count.toLocaleString("en-GB")} models` : "View all models";
}

/** "model" for one, "models" for any other number. */
export function modelsWord(count: number): string {
  return count === 1 ? "model" : "models";
}

/** Count text: "1 model", "1,240 models". */
export function modelCountLabel(count: number): string {
  return `${count.toLocaleString("en-GB")} ${modelsWord(count)}`;
}
