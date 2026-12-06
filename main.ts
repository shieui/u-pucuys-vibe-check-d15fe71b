import { mkdirSync, writeFileSync } from "node:fs";

// The whole codebase is this one line: it names the vibe of a program
// whose only job is to describe its own vibe to a judge.
const LINE =
  "main.ts is the entire codebase: one line that exists only to tell a judge what vibe a one-line codebase gives off.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
