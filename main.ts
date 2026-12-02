import { mkdirSync, writeFileSync } from "node:fs";

// One-line game pitch for make.fun's "Pitch a Game in One Line" bounty.
// The gate requires /output/entry.txt to hold UTF-8 text of 1 to 140
// characters, not only white space. This line is 135 characters.
const PITCH =
  "Tidewrack: a lighthouse keeper fishes shipwrecked memories from the sea \u2014 each catch rebuilds a drowned town, and one of them is lying.";

const MAX_CHARS = 140;

if (PITCH.length === 0 || PITCH.trim().length === 0) {
  throw new Error("pitch must not be empty or only white space");
}
if (PITCH.length > MAX_CHARS) {
  throw new Error(
    `pitch is ${PITCH.length} characters, over the ${MAX_CHARS} limit`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", PITCH, "utf8");
console.log(`Wrote ${PITCH.length}-character pitch to /output/entry.txt`);
