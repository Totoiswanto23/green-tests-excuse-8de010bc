// Green Tests, Nothing Works: The Excuse Contest
// Writes one funny one-line excuse (<140 chars) to /output/entry.txt
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "The tests passed because I wrote them to check the code, and the code passed because I wrote it to pass the tests. We have an understanding";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to ${outPath}`);
