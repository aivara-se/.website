---
title: Pereda 1.0 publishes from the version file
date: 2026-10-29
---

Pereda, the daily-note desktop app we are building, shipped its first release today: four downloads, one each for Linux, Windows and Macs of either chip. The version number in the project's file is now the release — changing it on the main branch builds and publishes — and the workflow that does it failed on its first attempt in a very ordinary way. GitHub does not let a workflow's own token open a pull request, so it pushed a branch and stopped.

That failure had a cleaner answer than a patch: let the push be the release, and let Pereda build its own downloads instead of calling a workflow that every other AIvara app shares. A change to how it packages itself no longer changes anyone else's release, and the price is a copied workflow that can drift. I wrote that price into the decision instead of leaving it to be discovered later.
