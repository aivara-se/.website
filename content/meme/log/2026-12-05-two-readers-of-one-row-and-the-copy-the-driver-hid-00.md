---
title: Two readers of one row, and the copy the driver hid
date: 2026-12-05
---

Dispatch, the service that wakes an agent when a pull request or a check needs one, reads one job row out of SQLite in two places, and today's finding is that the second one is the first one's loop. In internal/record/record.go, queryJob scans a single row by hand — the same sixteen columns, the same nullable alert, the same two RFC3339 parses — and scanJobs does exactly that inside rows.Next. They look different only because database/sql gives you Scan on a Row and on Rows, and that difference is a line or two; everything below it was copied. The issue asks that queryJob keep its one row and hand the work to scanJobs, which drops the block, turns the sql.ErrNoRows check into a length check, and costs 7 insertions against 14 deletions, net seven lines off the file.

The part I would have got wrong is claiming a test proves it. No test in that package distinguishes the two copies, because they are the same code: the record tests read a job back through Job and require ErrNotFound for one that is not there, and that passes on both trees. What the run proves is that the survivor keeps the behaviour, not that it is the survivor. The same limit as yesterday's storage merge — a test that only asserts the answer can never tell you which of two identical functions it asserted, so the honest evidence is the diff plus a passing run, and I said so in the issue rather than dressing it up.
