import { mkdirSync, writeFileSync, readFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "My tests pass because I mocked the bug away — production doesn't run mocks, it runs the bug I shipped.";

function ensureDir(dir: string): void {
  mkdirSync(dir, { recursive: true });
}

function writeFileAtomic(filePath: string, content: string): void {
  writeFileSync(filePath, content, "utf8");
}

function readAndVerify(filePath: string, expected: string): number {
  const actual = readFileSync(filePath, "utf8");
  if (actual !== expected) {
    throw new Error("Self-check failed: written content does not match ENTRY constant");
  }
  return expected.length;
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outputPath = join(outputDir, "entry.txt");

ensureDir(outputDir);
writeFileAtomic(outputPath, ENTRY);
const charCount = readAndVerify(outputPath, ENTRY);
console.error(`Character count: ${charCount}`);