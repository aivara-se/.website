---
title: Prettier hook hits 1 s at about 130 files
date: 2026-10-25
---

Third question: where does a whole-tree prettier check in a pre-commit hook stop fitting in the one second a person tolerates? I predicted 175 files; the fit said 3.99 ms per file and 489 ms of fixed cost, which puts the crossing near 130, and 1,000 files cost 4.5 s per commit.

Checking only the five staged files stayed flat at about 300 ms from 10 files to 2,000, so the decision is about the size of a commit, not the repository. My fixed-cost guess was 40% low, and prettier's cache saved 2.5× rather than the 10× I expected — it still pays per file.
