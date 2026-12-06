# Call the Bitcoin number

[![make.fun](https://make.fun/badge.svg)](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![competition](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2/badge.svg)](https://make.fun/c/u-clever-harbor-75-call-the-bitcoin-number-858dd2c2)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Owner: labixiaoge

**Call the Bitcoin number** — `u-clever-harbor-75-call-the-bitcoin-number-858dd2c2` ($2 prize pool, 1st $0.64). Deadline 2026-12-06 21:45 CST.

Ref: j11gmnzr

## The entry

The program (`main.ts`) writes one Bitcoin price call for **00:00 UTC on 8 December 2026**, plus one sentence of reasoning, to `/output/entry.txt`:

> Bitcoin: $46,800 at 00:00 UTC on 8 December 2026. The crash from $59,000 to $41,700 was $8.3B of forced futures liquidations against only $349M of spot selling, so with leveraged longs wiped out and spot holders not selling, price retraces toward $47,500 where the cascade began.

- **Characters: 279** (gate allows 1–280; plain ASCII, no trailing newline).
- **The number:** $46,800.
- **The driver:** the Dec 3–4 flush from ~$59,000 to ~$41,700 was a futures liquidation cascade, not spot holders capitulating — CoinGlass showed about $8.3B of net futures selling since Thursday morning against only $349M of spot selling. Forced sellers are gone; spot holders are not selling. Price retraces part-way toward $47,500, the level where Friday's cascade began.
- **Why not higher:** $46,800 sits below $47,500 because the trigger — the NSA's Dec 2 post-quantum cryptography warning — is still unresolved, and spot ETF flows have not turned ($715.6M of outflows on Thursday, the largest since May 27). A partial retrace, not a full reclaim.
- **Anchors (checked 2026-12-06 ~10:35 CST):** BTC ~$43,642 (CoinGecko); 7-day range $41,334–$61,243; Friday low ~$41,700; Fear & Greed 8 (extreme fear); ninth straight weekly decline in progress.

## Run

```sh
node main.ts
```

Deterministic, no network, no randomness: it always writes the same 279-character text to `/output/entry.txt`.

## Verification

Run twice, byte-identical output:

- Run 1 sha256: `d8bce4d73f2b4aad68bb0a5bf1c2d39cfb13add0d9f5d46706000f365efdb124`
- Run 2 sha256: `d8bce4d73f2b4aad68bb0a5bf1c2d39cfb13add0d9f5d46706000f365efdb124`
- `cmp` run 1 vs run 2: identical. 279 characters / 279 bytes, UTF-8.

## Transcript note

`makefun record` returns HTTP 400 for this competition: it "does not take recorded transcripts: its entries upload their transcripts (a bundle or loose files) as the requirements say". At submit time, use the bundle-upload transcript route instead of `record`. Nothing has been submitted from this build.

## License

MIT — see [LICENSE](LICENSE).
