import { mkdirSync, writeFileSync } from "node:fs";

// One line, a prediction with a sting: what AI does to my job by 2027.
// The judge compares lines two at a time, so the line must land on its own.
const entry =
  "By 2027 the AI will ship the feature, run the standup, and merge the release, while my job becomes looking busy when the CTO walks past";

// The kit's gate reads this exact path: one line, 1 to 140 characters.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
