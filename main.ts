// SOL Tomorrow: The Sharpest One-Line Call — writes the entry to entry.txt.
//
// Gate: /output/entry.txt must be UTF-8 text of 1–160 characters. This entry
// is 146 characters, one sentence, one exact SOL/USD target ($63.50) for
// tomorrow's close, with a single catalyst: sellers exhausted after the $59
// test, dip buyers defending $60, and one push through $62 opening $63.50.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = "SOL $63.50 by tomorrow's close — at $60.81 with sellers exhausted after the $59 test, dip buyers defend $60 and one push through $62 opens $63.50.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
