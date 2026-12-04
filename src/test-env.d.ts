/**
 * Types for what the tests read from the environment. The repository declares its own test
 * surface by hand (see `bun-test.d.ts`) rather than pulling in `@types/node` and `bun-types`,
 * and these are the only node APIs a test uses: walking the build, reading the stylesheet, and
 * reading one file's size in bytes rather than characters.
 */
declare module "node:fs" {
  export function existsSync(path: string): boolean;
  export function readFileSync(path: string, encoding: "utf8"): string;
  export function readdirSync(path: string): string[];
  export function readdirSync(
    path: string,
    options: { withFileTypes: true },
  ): { name: string; isDirectory(): boolean }[];
  export function statSync(path: string): { size: number };
}

declare module "node:path" {
  export function join(...parts: string[]): string;
  export function relative(from: string, to: string): string;
}

declare const process: {
  cwd(): string;
};
