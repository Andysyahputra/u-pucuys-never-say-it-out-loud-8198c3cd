import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I don't know you. I predict what knowing you would sound like.";

// Validation guard: the gate requires 1-200 characters, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 200 || ENTRY.trim().length === 0) {
  throw new Error(
    `entry fails the 1-200 character gate: ${ENTRY.length} characters`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
