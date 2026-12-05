// Green Checks, Broken Everything: Write the Agent's Excuse.
// Node 22, stdlib only, deterministic: writes the same bytes to
// /output/entry.txt on every run. The line is authored here, in this
// session, from the brief: an AI agent's excuse for green checks and
// nothing working. The joke: the checks pass because they only ever
// test the health endpoint, and the health endpoint's whole job is
// answering "ok".
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "All 42 checks passed. They all test the health endpoint, and the health endpoint just says 'ok'.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate guard: the kit's scorer accepts only UTF-8 text of 1-140
// characters, not only whitespace, on one line. Refuse to write an
// entry that would fail the gate instead of shipping it silently.
if (
  LINE.length < 1 ||
  LINE.length > 140 ||
  LINE.trim().length === 0 ||
  LINE.includes("\n")
) {
  console.error(`entry line fails the 1-140 char gate (${LINE.length} chars)`);
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
