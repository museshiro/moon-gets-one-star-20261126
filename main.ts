// The Moon Gets One Star — entry program.
// Writes the one-star review to /output/entry.txt and nothing else.
// Any relative write is guarded: the grading sandbox is read-only,
// so an unguarded relative write would throw and fail the run.

import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "One star. It blocks the sun for two minutes once a year and acts like it did the work. The sun did the work.";

// The gate only accepts 1–120 characters. Fail loudly here instead
// of shipping an entry the scorer would refuse.
if (LINE.length < 1 || LINE.length > 120) {
  console.error(`entry is ${LINE.length} characters, must be 1-120`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Best-effort local convenience copy; must never fail the run.
try {
  writeFileSync("entry.txt", LINE, "utf8");
} catch {
  // Ignore: the working directory is read-only in the grader.
}
