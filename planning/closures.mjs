import { windows } from "./input.mjs";
import { union } from "./combine.mjs";

export function closedMinutes(carriers) {
  return union(windows(carriers)).reduce((sum, window) => sum + window.end - window.start, 0);
}
