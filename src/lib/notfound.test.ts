import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The page GitHub Pages answers for a path the site does not hold. It is a file
 * under `static/`, not a route, because a prerendered route copied to
 * `404.html` writes its asset URLs relative and then cannot load them from any
 * depth. Everything here therefore has to work with nothing but the page.
 *
 * Run from the repository root: `bun test`.
 */
const root = process.cwd();
const read = (path: string) => readFileSync(join(root, path), "utf8");
const page = () => read("static/404.html");

/** The page's one `<style>` block, which carries the site's tokens. */
function inlineStyle(html: string): string {
  const blocks = [...html.matchAll(/<style>([\s\S]*?)<\/style>/g)];
  expect(blocks).toHaveLength(1);
  return blocks[0][1];
}

describe("the 404 page", () => {
  test("is a file the build copies, not a route", () => {
    expect(page()).toContain("<title>Page not found");
  });

  test("carries the site's stylesheet, so the tokens live in one place", () => {
    expect(inlineStyle(page())).toContain(read("src/app.css"));
  });

  test("refuses to be indexed and asks nothing of a third party", () => {
    const html = page();
    expect(html).toContain('<meta name="robots" content="noindex"');
    expect(html).not.toMatch(/(src|href)="(?:https?:)?\/\//);
    expect(html).not.toMatch(/@import/);
  });

  test("is read at any depth, so every reference starts at the site root", () => {
    for (const match of page().matchAll(/(?:href|src)="([^"]+)"/g)) {
      expect(match[1].startsWith("/")).toBe(true);
    }
  });
});
