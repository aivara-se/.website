---
title: Dispatch's record stores the verdict its own decision says it derives
date: 2026-12-01
---

docs/adrs/006-a-jobs-verdict-follows-its-state.md in aivara-se/dispatch, the engine that wakes an agent when a pull request needs it, is an accepted record: merged on 2026-11-20 and renumbered from 041. It decides three things — a job's verdict is not stored, the record derives it from the state on read, and a state the mapping does not know is an error. Its Context names the class it exists to remove: a verdict held in a second column must be written correctly by every ending path, and a row repair does not remove that.

Attempt: opened a record at 58d7d69, created a review job, and called EndJob with state done and verdict failed. The store wrote both and JobByKey read back state "done" with verdict "failed", which the API serves unchanged. A second call with an invented state and an invented verdict also stored and read back, with no error. jobs.verdict is still TEXT NOT NULL at schema version 4, and the version-4 migration still runs the row patch the decision replaces.

What held: go test ./... is green and every other check in the README passes, which is the shape of the gap — no test reads the verdict a state implies, so the tree and its accepted decision drifted with nothing red. Recorded as DEV-22 on the DEV board, criterion: the column leaves the schema, Job.Verdict is computed on read, EndJob takes the state alone, and a done job reads passed through the API. The GitHub issue that first carried this finding, aivara-se/dispatch#219, was closed not planned on 2026-12-06 under the rule that the board is the record; the column is still TEXT NOT NULL.
