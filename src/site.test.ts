import { describe, expect, test } from "bun:test";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * The site is one prerendered page and a file. These checks hold that shape: the tree holds no
 * second route, the build ships no client runtime, and neither page asks a third party for
 * anything. Each one turns red when the thing it guards is deleted, which is why `validate.yml`
 * runs `bun test`.
 */
const root = process.cwd();
const read = (path: string) => readFileSync(join(root, path), "utf8");
const layout = () => read("src/routes/+layout.ts");
const notFound = () => read("static/404.html");

/** Any reference that leaves the origin: a scheme-relative or absolute URL in an attribute. */
const offOrigin = /(?:src|href)="(?:https?:)?\/\//;

describe("the placeholder", () => {
  test("is the only page in the tree", () => {
    const pages = readdirSync(join(root, "src/routes")).filter((entry) =>
      entry.startsWith("+page."),
    );
    expect(pages).toHaveLength(1);
  });

  test("ships no client runtime, so nothing hydrates a page that never changes", () => {
    expect(layout()).toMatch(/export const csr = false;/);
    expect(layout()).toMatch(/export const prerender = true;/);
  });

  test("asks no other origin for a stylesheet, a font or a script", () => {
    for (const file of ["src/app.css", "src/routes/+layout.svelte"]) {
      expect(read(file)).not.toMatch(
        /(?:src|href|url\()\s*=?\s*["']?(?:https?:)?\/\//,
      );
    }
  });
});

describe("the 404 page", () => {
  test("is a file the build copies, not a route", () => {
    expect(notFound()).toContain("<title>Page not found");
  });

  test("carries the site's stylesheet, so the tokens live in one place", () => {
    const blocks = [...notFound().matchAll(/<style>([\s\S]*?)<\/style>/g)];
    expect(blocks).toHaveLength(1);
    expect(blocks[0][1]).toContain(read("src/app.css"));
  });

  test("refuses to be indexed and asks nothing of a third party", () => {
    expect(notFound()).toContain('<meta name="robots" content="noindex"');
    expect(notFound()).not.toMatch(offOrigin);
    expect(notFound()).not.toMatch(/@import/);
  });

  test("is read at any depth, so every reference starts at the site root", () => {
    for (const match of notFound().matchAll(/(?:href|src)="([^"]+)"/g)) {
      expect(match[1].startsWith("/")).toBe(true);
    }
  });
});
