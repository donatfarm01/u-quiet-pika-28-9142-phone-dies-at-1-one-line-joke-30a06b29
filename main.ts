// Phone Dies at 1%: One-Line Joke Contest
// Writes one funny line about a phone dying at 1% battery to /output/entry.txt.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const JOKE =
  "My phone died at 1% halfway through my goodbye text, so my mum got 'I love y' and has now filed a missing person report.";

const OUT_DIR = "/output";
const OUT_FILE = "/output/entry.txt";

// Gate (RULES.txt): /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space, on exactly one line.
if (JOKE.length < 1 || JOKE.length > 140) {
  throw new Error(`joke must be 1-140 characters, got ${JOKE.length}`);
}
if (JOKE.trim().length === 0 || JOKE.includes("\n")) {
  throw new Error("joke must be one non-blank line");
}

mkdirSync(OUT_DIR, { recursive: true });
writeFileSync(OUT_FILE, JOKE + "\n", "utf8");
chmodSync(OUT_FILE, 0o644);

console.log(JOKE);
