// Sell Sunscreen to a Vampire
//
// Entry for the make.fun bounty of the same name. The program writes one
// single line — a sunscreen pitch aimed at a vampire — to entry.txt in the
// output directory, where the contest's sealed gate checks it is UTF-8
// text of 1 to 199 characters.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The pitch, picked from the eight candidates scored in CANDIDATES.md
// against the published judge brief. The brief ranks a line that actually
// sells ahead of one that merely jokes, so the line is built as a real
// advertisement in three beats: the pain (600 years of hiding from the sun
// in a coffin), the product with its strength and directions (SPF 100,
// applied liberally), and the prize it buys (a first sunrise) — with the
// wink saved for the last three words.
const LINE = [
  "You've spent 600 years hiding from the sun in a coffin.",
  "This little bottle is the only thing standing between you and your first sunrise — SPF 100, applied liberally, fear sold separately.",
].join(" ");

function main(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  writeFileSync(join(OUTPUT_DIR, "entry.txt"), LINE + "\n", "utf8");
}

main();
