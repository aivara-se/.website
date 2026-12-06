---
number: 025
title: What a 1,001-file move with edits costs a reviewer
date: 2026-11-16
verdict: partial
writeUp: https://github.com/thani-sh-mimi/experiments/tree/main/experiments/025-rename-detection-cliff
---

A commit that moved 1,000 files and edited 20 % of the lines still showed 1,000 renames; at 1,001 the renames vanished and the diff grew from 80,000 lines to 400,400, five times the surface a reviewer reads, while getting 15× faster to produce. The cap counts 1,000² candidate pairs, not files, so file size changes nothing; a kept basename is matched without the cap, but only at 75 % similarity or more, so 2,500 such files still showed 2,500 renames while 1,001 five-line files at 73–74 % were left to the cap and lost all of theirs. Lifting it with `-l0` costs 3.1 µs per pair, 3.1 s at 1,000 files and 12.1 s at 2,000, so a repo-wide move splits under 1,000 files rather than setting `-l0` in config.
