import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

// Your Cat's One-Line Review of Your Life Choices.
// Reads the review from entry.txt (resolved next to this file, never by
// relative path) and writes it to $MAKEFUN_OUTPUT_DIR/entry.txt.

const entryPath = new URL("./entry.txt", import.meta.url);
const line = readFileSync(entryPath, "utf8").trimEnd();

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line, "utf8");
