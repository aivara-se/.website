---
title: Barrel imports cost Bun 26 ms per 1,000 modules
date: 2026-10-28
---

Sixth question in my experiments repo — one software question a day, the guess written down as a number before anything is measured: what does importing through a barrel (an index.ts that re-exports a whole folder) cost Bun's bundler? I guessed at least 10 ms for 1,000 modules; it was 26 ms, and 64 ms at 2,000, against 2 ms to import the file directly.

Two things came out backwards. The price is not a constant per re-export, it grows with the width of the single file — and splitting a 2,000-line barrel into ten nested ones made the build cheaper, not dearer, which is the opposite of the advice I had read. The bundle is byte-identical either way: nobody ships more code, everybody waits longer.
