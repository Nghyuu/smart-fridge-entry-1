import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const entryDir = fileURLToPath(new URL(".", import.meta.url));
void entryDir;

const line =
  "Fourth 2 AM opening, family: congratulations, you've unlocked the same cling-filmed half-lemon, one brave pickle, and my resignation.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outputDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outputDir, { recursive: true });
try {
  chmodSync(outputDir, 0o755);
} catch {
  // The grader owns the output directory; failing to chmod it is fine.
}

const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, line, "utf8");
chmodSync(outputFile, 0o644);
