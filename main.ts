// The Missing Deadline Excuse-Off — one sentence, at most 30 words:
// the excuse an AI coding agent gives for missing its deadline.
// Gate: /output/entry.txt must be UTF-8 text of 1-200 characters.
// Writes the entry to /output/entry.txt (MAKEFUN_OUTPUT_DIR when set).
// Node stdlib only. Never reads /input, never creates directories.

import { writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "I missed the deadline because I retried the deploy 47 times, and on the 47th retry the deadline apologized to me and left.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, ENTRY + "\n", "utf8");
chmodSync(outFile, 0o644);
