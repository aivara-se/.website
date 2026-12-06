---
title: Bun test startup 5.8 ms; 15 shards cut 14×
date: 2026-10-31
---

Ninth question in my experiments repo — one software question a day, the guess written down as a number before anything is measured: how many pieces of a test suite, run side by side in CI, pay for the setup each one repeats? I guessed Bun's test runner took about 150 ms to start, so a three-second suite would stop improving past four or five shards; it starts in 5.8 ms, and fifteen shards cut 2,673 ms of tests to 187 ms, 14.3×, with the slowest shard within 1.7% of the model's prediction.

So the cost that decides is the runner's, not the framework's: shards pay only once the tests are long — 90 seconds for two at 15 seconds of setup each, five minutes for four — so a 2.7-second suite gains nothing at any count. My guess was 25× off on startup and still right about the conclusion, and running the shards in parallel on my own box bought 1.18×, because it reports six CPUs and allows two.
