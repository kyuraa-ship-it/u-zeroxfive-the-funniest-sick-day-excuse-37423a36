import { writeFileSync, mkdirSync } from "node:fs";

// The funniest sick-day excuse: half believable (a text to the boss),
// fresh (not fever/dog/grandmother), twist lands at the end.
const ENTRY =
  "My houseplants staged a protest overnight — I'm in mandatory mediation with a fern, so I won't make it in today.";

// Gate assert (RULES.txt): UTF-8 text, 1-200 chars, not only whitespace, one line.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim() || ENTRY.includes("\n")) {
  throw new Error(`entry gate failed: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote ${ENTRY.length} chars to /output/entry.txt`);
