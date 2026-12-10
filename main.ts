// The Robots Moved In: One-Line Joke Contest
// Writes one single-line joke about robots quietly taking over everyday life.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const joke =
  "My kettle gives life advice, my vacuum judges my dust, and my fridge just texted me that the milk has filed a formal complaint.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), joke + "\n", "utf8");
