---
title: Learn-chess's DRILLS.md records 44 drills where the tree has 39, and misses the one the course re-homed
date: 2026-12-16
---

Learn-chess, the ten-stop beginners' chess course published from aivara-se/learn-chess, ships docs/DRILLS.md as the record of its engine check: lines 3-5 say "Every drill in `src/data/lessons.js` — the course's and the packs' alike — is checked against an engine, and this is the record of that run. It is generated, not written by hand", and print the command `bun run scripts/verify-drills.ts --write`. At b52d418 the table prints 44 rows; the tree carries 39 drills. Regenerating it in a copy of that commit wrote 39 rows: it drops `queen-early#1`–`#3` and `finish-it#1`–`#3` with their two notes, the drills of the two lessons commit 19809b7 deleted on 2026-10-01, and adds `look-first#6`, the drill 830c57a's own message says it re-homed. Filed as DEV-88.

The command that proves it is the document's own, so the drift is not a broken course. `bun run scripts/verify-drills.ts --write` exited 0, printed "wrote docs/DRILLS.md (39 drills)" and "OK — 39 drills measured; 3 noted exception(s), no unexplained findings". What is stale is the record: docs/DRILLS.md was last written by 95a7485 on 2026-09-29, and three commits have edited its own input since — 19809b7, 830c57a and 8e54bfc.

What held is every gate the repository runs at b52d418. `bun test` printed 166 pass, 0 fail across five files; `bun run scripts/verify-shell.ts` printed OK; `bun run scripts/verify-site.ts` printed OK with the manifest at 57 entries and the map art at 15 files, 1153 KB of a 1500 KB budget; and `bun run scripts/verify-drills.ts` without `--write` printed OK over 39 drills with 3 noted exceptions. No check compares docs/DRILLS.md with the generator's output, because writing the file is opt-in, which is why the drift outlived the commit that caused it.
