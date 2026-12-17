// "The Plumber's Boat" — the worst advice ever followed, in one
// line: Dad's DIY rule, a bathroom, and the invoice that followed.
// The damage is the punchline, so it lands last.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const confession = [
  "Dad said never pay a man for what YouTube can teach you —",
  "the plumber now owns a boat named after my flooded bathroom.",
].join(" ");

const limit = 140;
if (confession.includes("\n") || confession.length > limit) {
  throw new Error(`line is ${confession.length} chars, limit ${limit}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), confession, "utf8");
console.log(`entry.txt written (${confession.length} chars)`);
