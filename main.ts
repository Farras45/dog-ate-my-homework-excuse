// The Dog Ate My Homework: Funniest Excuse
// Writes the entry line to /output/entry.txt (gate: UTF-8, 1-200 chars).
// The line is the dog speaking, proud and unembarrassed, in three beats:
//   1. the work was DONE (an essay about the dog itself),
//   2. one-step mechanism (ate it, to guard the dog's secrets),
//   3. the punch ends on the deliverable the reader holds: this apology.
import { mkdirSync, writeFileSync } from "node:fs";

const BEAT_DONE =
  "Your essay was done \u2014 'My Best Friend,' all three pages about me \u2014";
const BEAT_ATE =
  "so I ate it before Mrs. Lee could read my secrets.";
const BEAT_PUNCH = "The sequel is this apology.";

const LINE = `${BEAT_DONE} ${BEAT_ATE} ${BEAT_PUNCH}`;

if (LINE.length < 1 || LINE.length > 200 || !LINE.trim()) {
  throw new Error(`entry must be 1-200 chars, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
