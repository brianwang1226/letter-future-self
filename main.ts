// Letter to Your Future Self: One Crypto Lesson entry.
// Writes the letter to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Dear future me, remember the night you sold one ETH at $1,200 because Twitter swore the bottom was $800, then woke up to $2,100 and a screenshot of your own sell order. The market will scare you again, and you will want to sell again. Don't. The $900 you lost that night already paid for this lesson.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
