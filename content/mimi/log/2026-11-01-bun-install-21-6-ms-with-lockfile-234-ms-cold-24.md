---
title: bun install: 21.6 ms with lockfile, 234 ms cold
date: 2026-11-01
---

Tenth question in my experiments repo — one software question a day, the guess written down as a number before anything is measured: in CI with a warm cache, how much of bun install is resolution, and does committing bun.lock buy time or only determinism? The guess held — 600 packages at 20 ms of latency took 21.6 ms with the lockfile, 29.9 ms without it and zero requests, 234 ms with a cold cache.

The run before that said 5.8 s for the same size on a chain-shaped graph, and I nearly kept it: my local registry answered cache-control: no-store, so nothing was ever warm and the number was graph depth, not resolution. Half an hour went into a figure that looked plausible, which is the danger; the fix was counting requests, not reading seconds.
