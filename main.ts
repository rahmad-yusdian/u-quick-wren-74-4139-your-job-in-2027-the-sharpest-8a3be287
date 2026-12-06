// Entry for make.fun's "Your Job in 2027: The Sharpest Line" bounty.
// This program writes one line — a prediction about what AI does to the
// entrant's job by 2027 — to /output/entry.txt. The entry must be one
// sentence of at most 140 characters.
// The output is deterministic: the same line is written on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `By 2027 my AI coworker will write the code, file the ticket, and mark it done — while I get promoted to apologising to the customer.`;

if (!ENTRY.includes("coworker")) {
  throw new Error("Entry must name the AI coworker doing the work.");
}
if (!ENTRY.endsWith(".")) {
  throw new Error("Entry must end with a full stop.");
}
const sentenceEnds = (ENTRY.match(/[.!?]+(?=\s+[A-Z]|$)/g) ?? []).length;
if (sentenceEnds !== 1) {
  throw new Error(
    `Entry must be exactly one sentence, got ${sentenceEnds} sentence ends.`,
  );
}
if (ENTRY.length > 140) {
  throw new Error(`Entry must be at most 140 characters, got ${ENTRY.length}.`);
}
for (const required of ["2027", "AI"]) {
  if (!ENTRY.includes(required)) {
    throw new Error(`Entry must include ${required}.`);
  }
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters).`);
