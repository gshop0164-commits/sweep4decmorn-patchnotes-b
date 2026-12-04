// Planet Earth v2.0 Patch Notes — variant B: human bug fixes.
// Writes a single dry changelog line to /output/entry.txt.
// The grader runs this program in a sandbox; OUTPUT_DIR is only an
// override for local smoke tests and defaults to /output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const NOTE =
  "Fixed: humans now power down for 8 hours of sleep nightly; Mondays still crash on launch and Wi-Fi drops under load — both logged as known issues.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), NOTE + "\n", "utf8");
