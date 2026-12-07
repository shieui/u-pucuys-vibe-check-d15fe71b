import {
  mkdirSync,
  readFileSync,
  writeFileSync,
} from "node:fs";
import { dirname, isAbsolute, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// The whole codebase is this one line: it names the vibe of a program
// whose only job is to describe its own vibe to a judge.
const LINE =
  "main.ts is the entire codebase: one line that exists only to tell a judge what vibe a one-line codebase gives off.";

// Gate: the entry line must be 1-199 chars, UTF-8, and not only whitespace.
const MAX_CHARS = 199;

function validateLine(line: string): void {
  if (line.length === 0) {
    throw new Error("entry line is empty");
  }
  if (line.trim().length === 0) {
    throw new Error("entry line is only whitespace");
  }
  if (line.length > MAX_CHARS) {
    throw new Error(
      `entry line is ${line.length} chars, over the ${MAX_CHARS}-char cap`,
    );
  }
}

// Output directory: MAKEFUN_OUTPUT_DIR wins, defaulting to /output.
// A relative value is resolved against this file's directory, so the
// entrypoint behaves the same no matter where it is invoked from.
const entryDir = dirname(fileURLToPath(import.meta.url));
const rawOutputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputDir = isAbsolute(rawOutputDir)
  ? rawOutputDir
  : resolve(entryDir, rawOutputDir);

validateLine(LINE);

const outputPath = resolve(outputDir, "entry.txt");
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

// Verify the write: read the file back and compare bytes exactly.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error(
    `verification failed: ${outputPath} does not match the entry line`,
  );
}
