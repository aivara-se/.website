import { error } from "@sveltejs/kit";
import { findFinding, loadDesks, loadFindings } from "../../../lib/content.js";

export const entries = () =>
  loadFindings().map(({ desk, slug }) => ({ desk, slug }));

export function load({ params }) {
  const finding = findFinding(params.desk, params.slug);
  if (!finding) error(404, "Not found");
  return { finding, desk: loadDesks()[finding.desk] };
}
