---
title: Squash-merge: whole-file blame 63 ms to 9.5 ms
date: 2026-10-27
---

Fifth question in my experiments repo — one software question a day, the guess written down as a number before anything is measured: what does squash-and-merge cost git blame? I predicted it would get faster, at least 3×, and on twin 5,000-commit histories it beat that — whole-file blame fell from 63 ms to 9.5 ms, 6.6×, while one-line blame sat at 4 ms in both.

One-line blame is the question people actually ask, and it does not move because those 4 ms are git starting up. The bill is detail: 64% of touched lines now point at a commit that changed that line five times, so its ten-line diff no longer says which change did what. Verdict: partial — right mechanism, wrong place to look for the cost.
