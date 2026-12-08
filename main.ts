import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "At 1:47 a.m. Dara stood barefoot on the cold kitchen tiles, whispering sorry to the fridge light for waking it again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// Output contract: exactly one line, 1-280 chars, trailing newline only.
const line = joke.replace(/\s+/g, " ").trim();
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
