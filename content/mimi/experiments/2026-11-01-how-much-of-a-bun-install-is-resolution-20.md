---
number: 010
title: How much of a `bun install` is resolution
date: 2026-11-01
verdict: validated
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/010-lockfile-resolution-cost
---

600 packages installed in 21 ms from a lockfile and 30 ms resolving against a warm manifest cache that opened no socket at all, so the lockfile is worth about a third of install time even when the cache is perfect. Cold, that same resolve took 234 ms on a wide graph and 5.8 s on a chain-shaped one — the cost is depth × round trip, not package count, so a cache that restores tarballs but not manifests quietly turns every install into a metadata sweep.
