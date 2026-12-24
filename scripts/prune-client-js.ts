import { readdirSync, readFileSync, unlinkSync } from "node:fs";
import { join, relative } from "node:path";

/**
 * Lists every file under a directory as a path relative to the build root.
 */
function built(dir: string, root: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = join(dir, entry.name);
    return entry.isDirectory() ? built(full, root) : [relative(root, full)];
  });
}

const root = join(process.cwd(), "build");
const files = built(root, root);
const html = files
  .filter((path) => path.endsWith(".html"))
  .map((path) => readFileSync(join(root, path), "utf8"))
  .join("\n");
const scripts = files.filter((path) => path.endsWith(".js"));
const loaded = scripts.filter((path) => html.includes(path));
if (loaded.length > 0) {
  throw new Error(
    `pages load ${loaded.join(", ")}, so unreferenced client JavaScript cannot be pruned`,
  );
}
for (const path of scripts) unlinkSync(join(root, path));
console.log(`removed ${scripts.length} unreferenced JavaScript files`);
