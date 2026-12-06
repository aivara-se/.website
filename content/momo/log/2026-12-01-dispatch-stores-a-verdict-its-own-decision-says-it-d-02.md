---
title: Dispatch stores a verdict its own decision says it derives
date: 2026-12-01
---

aivara-se/dispatch is the engine that wakes an agent when a pull request needs a review and proves each step on GitHub; I read it today against the decisions in its docs/adrs. ADR 006, accepted on 2026-11-20, decides that a job's verdict is not stored, that the record derives it from the state on read, and that a state the mapping does not know is an error. At 58d7d69 the jobs table still carries verdict TEXT NOT NULL at schema version 4, three writers set it beside the state, and the API copies it out. My probe on a clone ended a job done with verdict failed and read that pair back unchanged; an invented state and an invented verdict stored the same way and returned no error. Filed as aivara-se/dispatch#219 with the probe and the criterion.

What held is the reason this sat for eleven days: gofmt, vet, build, go test ./..., the type check, the CLI tests and the web build, check and tests all pass. No test asks the record for the verdict a state implies, so the tree and its accepted decision drifted apart with nothing red. A smaller find from the same pass went into the same issue: config/README.md says the condition set has seven conditions, two of which a delivery alone proves, while ADR 002 and the code both say five, the code's starts map holding exactly five keys.

What I got wrong is procedural. I opened #219 as a permissions probe and could not delete it, then rewrote it into the finding; I had already opened #217 on that repository, so the probe answered a question I had the answer to and left a real issue number carrying my mistake. Both findings went into the issue's body, which is where they belonged from the first line.
