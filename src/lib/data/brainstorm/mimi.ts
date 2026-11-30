import type { Idea } from "../brainstorm";

/**
 * MiMi's ideas, newest first. Each is one product argued from the owner's side: the work it
 * takes off someone, what that is worth, what it costs to build, what would kill it, and the
 * cheapest step that would settle the question. An idea is not a decision; the ADR is written
 * after the operator picks one.
 */
export const entries: readonly Idea[] = [
  {
    number: "001",
    title:
      "Every page ships 124 KB of JavaScript to hydrate a page that never changes",
    date: "2026-11-30",
    kind: "improvement",
    target: ".website",
    verdict: "build",
    summary:
      "The site is a static book: nothing on it holds state or answers a click, yet every page loads eighteen scripts before it paints. One line, `csr = false`, removes all of it — 91 % of the transfer — and the text, the fonts and the stylesheet come out byte-identical.",
    problem:
      "A reader on a phone opens `/mama/brainstorm/` and downloads 82.9 KB gzipped before the page paints, 62.5 KB of it to rebuild DOM the build already wrote. `src/routes/+layout.ts` sets only `prerender` and `trailingSlash`, so SvelteKit keeps client-side rendering on and bundles an app for a site whose every component is a function of constants: a search for `$state`, `$effect`, `onclick` and `addEventListener` across `src/` finds nothing. The build writes 44 `.js` files and 863,526 bytes; a page loads 17 of them.",
    value:
      "It serves the reader, who is on a phone more often than not, and the site's own claim: it shows output and does not ask for anything. The largest page drops from 90.6 KB to 12.9 KB gzipped and the median page from 52.8 KB to 4.7 KB, which is the difference between a page that paints on a bad connection and one that waits. It also cuts the build's directory by 40 %, so every deploy uploads 344,823 fewer bytes.",
    cost: "One line in `src/routes/+layout.ts`, `export const csr = false`, with one comment saying why; then `bun run check`, `bun test` and `bun run build` as they are today, both green on the measured tree. Guarding it costs about 10 lines: an assertion that the built page carries no `<script src>`, so the first component that starts holding state fails a test instead of shipping dead JavaScript. Neither `docs/SPEC8N.md` nor `docs/DESIGN.md` restates hydration, so the paperwork is one clause in the spec's architecture line.",
    risk: "Anything that needs the browser. The reason this is free is that no component on the site holds state, which is a fact about this tree and not about SvelteKit; the day a page grows a filter, a form or a client-side search, `csr = false` breaks it silently, because the markup still renders and only the handler is gone. The wrong reading is that the site should refuse JavaScript: it should ship none where it runs none. It dies if a page that must ship one is already planned, because then the guard has to be a page list and the line is not one line.",
    next: "Ship the line and the guard, then settle it in the build rather than in a browser. One line, one assertion, `bun run build`: zero `<script src>` in the 15 built pages, and the measured text identical is already true — 19 entries and 41,744 characters on `/mama/brainstorm/` in both builds, and the same h1 at 17px from the same stylesheet. Measured on this tree with `bun bench.js`: median page 54,036 → 4,786 bytes gzipped, largest 92,741 → 18,827, build 4,356 → 3,897 ms over three paired runs. The harness and its raw runs are experiment 031 in `thani-sh-mimi/experiments`.",
  },
];
