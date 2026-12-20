// An excuse for forgetting a birthday that claims the opposite.
// One line to /output/entry.txt; gate allows 1 to 200 characters.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Remembering too early and filing it as done is a believable human
// failure dressed as diligence. "Already nailed it" lands the smug
// tone that makes the excuse funnier than an apology. Revised:
// "aggressively" beats "so hard" for the over-eager memory.
const line =
  'I didn\'t forget your birthday; I remembered it so aggressively yesterday that my brain filed it under "already nailed it."';

const limit = 200;
if (line.length < 1 || line.length > limit) {
  throw new Error(`birthday excuse is ${line.length} chars, gate allows 1-${limit}`);
}
if (line.includes("\n")) {
  throw new Error("the excuse must stay on one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: entry.txt is not the excuse we sent");
}
console.log(`birthday excuse verified: ${line.length}/${limit} chars`);
