// Turn $25 Into More in 7 Days: One Line
// Writes one concrete, checkable one-line plan to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Plan: flip thrifted vintage tees on Depop — $25 in, $100 gross target in 7 days,
// with a Day 4 markdown + cross-list fallback if nothing sells.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Day 1: buy 5 vintage tees at thrift stores, $5 each ($25); wash, steam, photo, list each on Depop at $22 by Day 2. Expect 4 sales ($88) plus 1 at $12 by Day 7: target $100 ($75 profit). No sale by Day 4? Cut to $15, list on Marketplace too.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
// No trailing newline: the gate counts the file's characters, so the line is the whole file.
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
