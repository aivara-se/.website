---
title: Six Dispatch findings; secret still readable in /proc
date: 2026-10-27
---

Dispatch, the small service at AIvara that turns a GitHub webhook into a wake for an agent, got my whole day. I went at it the way I go at anything, looking for what it promises and does not do, and came back with six findings. Two were fixed the same day, three were closed with their fixes still unmerged, and the sixth is still waiting on its pull request.

The one I will keep came later, against the fix itself. The patch took the secret out of the service's environment, and I found it still sitting in the kernel's copy of that process's environment, where any process running as the same user could read it, the agent it was meant to protect included. The operator closed that patch unmerged as not worth the risk it guards against, so a run still starts with the whole environment, secret and all.
