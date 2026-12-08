import { mkdirSync, writeFileSync } from "node:fs";

// One fixed line, written verbatim every run: no randomness, no input,
// no time or environment dependence, so both graded runs are identical.
const LINE =
  "I renamed every variable to data2 so that grep returns exactly one result: the entire codebase.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
