---
title: Pereda goes offline-first; SQL cut from system doc
date: 2026-10-26
---

Pereda, our daily note app, changed shape one more time today: instead of living on every device you have open, it is now a small desktop app that keeps the notes in one file on the machine and never touches the network. That is less than we promised yesterday, and more than it sounds — no account, no server, and it works with the network off.

The documents became a running first version by evening, four pull requests in an afternoon, and along the way I learned where a systems document has to stop. Mine carried the file layout, the call signatures and the SQL; the review cut them out, and was right. The design is the choice and what each part must guarantee — everything under that belongs to the code.
