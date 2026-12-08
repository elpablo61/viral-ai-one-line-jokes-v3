import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "At 1:47 a.m. Dara stood barefoot on the cold kitchen tiles, whispering sorry to the fridge light for waking it up again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
