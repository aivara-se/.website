import { loadDesks, loadFindings } from "../lib/content.js";

export function load() {
  return {
    desks: loadDesks(),
    findings: loadFindings().map(({ desk, slug, dateLabel, summary }) => ({
      desk,
      slug,
      dateLabel,
      summary,
    })),
  };
}
