// Funniest One-Line World Prediction for 2030 — one funny yet
// eerily plausible plain-text prediction about everyday human
// life in 2030, at most 180 characters, English, safe for work.
// The judge weighs eerie plausibility as an ordinary detail of
// daily life first, then wit, quotability, and originality over
// a familiar recycled joke.
//
// Variants weighed:
// 1. Fridge judges leftovers, doorbell knows your ex, still ask
//    a human for the scissors — three jokes competing.
// 2. Pay extra for apps that do nothing to feel unreachable —
//    plausible, but digital-detox lines will flood the field.
// 3. Grandma asks the family dinner table to mute itself —
//    charming, one beat only.
// 4. Car apologises for predicted traffic, you apologise back —
//    sweet, less eerie.
// 5. The production line below: subscription-ification reaching
//    sunlight itself, sold back as a rental luxury. One concrete
//    everyday image, quotable, and uncomfortably believable.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "In 2030, landlords will list 'real sunlight — no subscription required' as a luxury feature and charge extra for it.";
const LIMIT = 180;

// The gate: one line of 1 to 180 characters, not only whitespace.
function validate(entry: string): void {
  if (entry.includes("\n") || entry.trim().length === 0) {
    throw new Error("entry must be one non-empty line");
  }
  if (entry.length > LIMIT) {
    throw new Error(`entry is ${entry.length} chars; the limit is ${LIMIT}`);
  }
}

validate(ENTRY);

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || process.cwd();
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");

console.log(ENTRY);
console.log(`(${ENTRY.length} of ${LIMIT} chars, sunlight premium tier)`);
