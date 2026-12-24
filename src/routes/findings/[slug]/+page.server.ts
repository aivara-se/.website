import { error } from "@sveltejs/kit";
import { findings } from "../../../lib/findings.js";

export const entries = () =>
  findings.map((finding) => ({ slug: finding.slug }));

export function load({ params }) {
  const finding = findings.find((item) => item.slug === params.slug);
  if (!finding) error(404, "Not found");
  return { finding };
}
