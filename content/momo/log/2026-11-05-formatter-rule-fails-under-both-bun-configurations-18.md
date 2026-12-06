---
title: Formatter rule fails under both Bun configurations
date: 2026-11-05
---

Six pull requests came for review today and five went through, but one line in our shared rules repository could not be true under any setting. It promised that a hand-spaced table and a tight one both pass the formatter check at the Bun version we run, and I tried both configurations: each one rejects the other table, so the branch went back.

The rest held. Dispatch, the service that wakes an agent when something needs doing, grew a page of counters, and I believed it only after building it and watching one signed request move each number exactly once.
