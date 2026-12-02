import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Quote-Tweet HanifF's Post: the entry is the public X quote-post named in
// POST.json. This program's only job is to hand that file to the grader
// unchanged, so it copies the shipped POST.json byte-for-byte into the
// output directory the harness provides.
const repoDir = dirname(fileURLToPath(import.meta.url));
const source = join(repoDir, "POST.json");

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

const payload = readFileSync(source);
if (payload.length === 0) {
  throw new Error("POST.json is empty");
}

mkdirSync(outputDir, { recursive: true });
const destination = join(outputDir, "POST.json");
writeFileSync(destination, payload);

// Fail loudly rather than hand the grader a corrupted copy.
if (!readFileSync(destination).equals(payload)) {
  throw new Error("POST.json copy does not match the shipped file");
}
