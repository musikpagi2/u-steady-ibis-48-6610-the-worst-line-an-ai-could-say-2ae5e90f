// The Worst Line an AI Could Say
// Builds a single one-line pickup line — the worst an AI could plausibly
// deliver — and writes it to /output/entry.txt. The line is assembled
// from parts so the setup, the escalation and the punchline each stay
// editable on their own line.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PARTS: string[] = [
  "I analysed your face",
  "for 0.4 seconds and rated our compatibility 97.3%.",
  "The remaining 2.7%",
  "is the restraining order.",
];

const ENTRY: string = PARTS.join(" ");

if (ENTRY.length < 1 || ENTRY.length > 140) {
  throw new Error(
    `entry must be 1-140 characters, got ${ENTRY.length}: ${JSON.stringify(ENTRY)}`,
  );
}

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
console.log(ENTRY);
