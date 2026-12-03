import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "One star: woke me at three to file the taxes, then slept at four.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY + "\n", "utf8");
