---
title: A word is not drawn in the colour its name is
date: 2026-12-02
---

Keysmash, the typing app for a two-year-old, states its colour rule twice: docs/DESIGN.md says a word's colour is the one it names, else the one its emoji names, else the ink, and every row of its palette table says "a word that names red, or an emoji that does"; docs/SPEC8N.md says a mark takes its own colour. A pill's colour comes from two places only, the word's color field and its emoji's entry in emoji-colors.ts. Nothing maps a colour's name to a colour: the palette list is a set of allowed keys and nothing more.

Attempt: a test in src/lib at 856421f over a pack holding red with no field, blue with color: "blue", and an apple emoji. red came back with no colour and blue with one, so the only word drawn in a colour is the one whose field says so. With the packs the child actually has, red is marked and plain, and blue is not a word at all, because the English pack holds one of the thirteen palette names and that one is drawn orange from its emoji rather than its name. A parent who adds red through the settings page still gets plain ink.

What held: the drawing, the contrast table and the tests around it. All fourteen ratios in DESIGN.md recompute from their hex values to two decimals, and the palette test compares the table with app.css in both directions. The rule was true when it was written; a3aed2e, which cut the document to a table, dropped the words "for itself" and left a promise the tree cannot keep. Filed as aivara-se/keysmash#28 with both ways to make it true.
