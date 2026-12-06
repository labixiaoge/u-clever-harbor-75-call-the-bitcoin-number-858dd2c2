// Call the Bitcoin number — program/v1 entry
// Writes one Bitcoin price call for 00:00 UTC on 8 December 2026,
// plus one sentence of reasoning, to /output/entry.txt.
// Deterministic, no network, no input, no randomness: the same
// 279-character text on every run, no trailing newline.
//
// The call (written 2026-12-06 ~10:35 CST, BTC ~$43,642 after the
// Dec 3–4 flush from ~$59,000 to ~$41,700):
//   Number: $46,800 at 00:00 UTC on 8 December 2026.
//   Driver: the flush was a futures liquidation cascade, not spot
//   holders selling — $8.3B of forced futures selling vs only $349M
//   of spot selling (CoinGlass, Dec 4–5). Forced sellers are gone,
//   spot holders are not selling, so price retraces part-way toward
//   $47,500, the level where Friday's cascade began. The number sits
//   below that level because the NSA post-quantum warning that
//   triggered the scare is still unresolved and spot ETF flows
//   ($715.6M out on Thursday) have not yet turned.

import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin: $46,800 at 00:00 UTC on 8 December 2026. The crash from $59,000 to $41,700 was $8.3B of forced futures liquidations against only $349M of spot selling, so with leveraged longs wiped out and spot holders not selling, price retraces toward $47,500 where the cascade began.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CALL, "utf8");
