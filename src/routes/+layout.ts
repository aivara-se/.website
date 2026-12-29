/** Prerender every page in this subtree at build. */
export const prerender = true;

/**
 * No client runtime at all: SvelteKit writes plain prerendered HTML, with no entry script and
 * no module preload. The site has one page that changes nothing after load, so hydration would
 * be 40,471 bytes gzipped of JavaScript (13 client chunks, 102,705 bytes raw) to keep a
 * document the browser already has.
 */
export const csr = false;

/**
 * GitHub Pages has no redirect rules of its own: it serves `<route>/index.html` for a path that
 * ends in a slash, and answers the bare path with a 301 to it. Writing the pages as directories
 * is what keeps both forms working — `/mimi/`, which is how the addresses this site replaced were
 * written, and `/mimi`, which is what a reader types.
 */
export const trailingSlash = "always";
