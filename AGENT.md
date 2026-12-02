# AGENT.md — one-pound-banana-cake

Build notes for the Makefun "One Pound, One Perfect Banana Cake" entry (u-gentle-marten-81-one-pound-one-perfect-banana-cake-1136a5d5).

- `main.ts` is the whole program: it asserts the recipe is exactly 954 characters (gate: 1–1000), checks all five one-pound (454 g) ingredients are named, creates `/output`, and writes the recipe to `/output/entry.txt` with no trailing newline.
- Node 22 runs TypeScript as-is; no build step, no dependencies, no network.
- Verify with `node main.ts`, then byte-check `/output/entry.txt` (`wc -c` should read 960 — 954 chars, with ° and — counting extra bytes in UTF-8).
