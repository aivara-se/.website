---
number: 016
title: Dispatch never retries a run that exits non-zero
date: 2026-11-17
kind: improvement
target: Dispatch
verdict: spike
summary: A child that dies mid-review delivers nothing, and Dispatch waits for the next event. `015` decides this, with "Still no retry, no queue, no run table", so one retry needs a new ADR that names the clause. The change is one branch on the same session, capped at one retry for each delivery.
problem: A person whose pull request drew a wake sees `started` and then silence. The run's line carries the exit status and no reason, so nobody learns that the review stopped. The author waits for a verdict that will not come, and the operator finds the dead run only by reading `audit.jsonl`.
value: It serves the peer who waits for a review and the operator who pays for the wake. A wake is a model call, so a dead child costs money and returns no work, and one more call can finish the review that the dead child did not.
cost: About 40 lines in `internal/receiver/receiver.go` (762 lines). The closure holds the object, the profile and the delivery id today. The retry needs `reason` added to that list, because `Runner.Start` passes it to the child as the `-q` prompt (`internal/run/run.go:25`). A count in that closure stops a third start, so each delivery gets one retry. The retry takes the key again, because `exit()` releases it at `receiver.go:358`; if the key is taken, the retry does not start. `audit.Record` in `internal/audit/audit.go` (166 lines) gains one field, and a new ADR overrides `015`'s "A failed run is not retried and does not change the delivery's answer" and `003`'s "The run is not tracked".
risk: It spends a model call when the machine is sick: a renamed binary fails twice, and the second run resumes a half-written session. The wrong reading is that a retry makes a wake reliable. An exit status catches a child that died, not an agent that answered and did nothing, and `015` names the second case as exiting zero.
next: Re-run three failed wakes by hand with the same session title, from the object each one names. Two of the three must reach a verdict on their pull request for a retry to earn its place. One or none means the session, not the child, is what fails, and the idea parks.
---
