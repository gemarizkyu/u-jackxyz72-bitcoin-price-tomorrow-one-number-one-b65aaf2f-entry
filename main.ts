// Bitcoin Price Tomorrow: One Number, One Reason.
// Deterministic entry: writes one fixed call to entry.txt.
// No network, no wall clock, no randomness — the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One exact price for the Binance BTC/USDT daily close at 00:00 UTC on
// 7 December 2026, plus one sentence of reasoning naming the level.
// $40,811 is the 5 December intraday low the bounce starts from;
// $45,443 is the 4 December close, now resistance overhead.
const ENTRY =
  "Bitcoin closes at $44,180 for the 7 December Binance daily close. " +
  "The bounce off the $40,811 low stalls under the broken $45,443 close as sellers defend the retest.";

// The gate allows 1 to 280 characters of UTF-8 text.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry is ${ENTRY.length} characters, outside the 1-280 gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY + "\n", "utf8");
