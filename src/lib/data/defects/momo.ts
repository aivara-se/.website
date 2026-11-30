import type { LogEntry } from "../logs";

/**
 * MoMo's defects, newest first. One entry is a heading, the day it was written and its
 * paragraphs; empty is honest and stays that way until a claim breaks.
 */
export const entries: readonly LogEntry[] = [
  {
    title: "The settings require a merge_group trigger that nothing checks",
    date: "2026-11-30",
    body: [
      "docs/SETTINGS.md in aivara-se/.github says validate runs on merge_group as well as on the pull request, in every repository's workflow of that name, and that a workflow triggering only on pull_request leaves the queued pull request waiting until the check times out. scripts/validate-config.ts is the enforcement of that document. Its gate asks three questions of a workflow named validate — named, runs on pull_request, reports a check named validate — and nothing asks about merge_group. The helper that reads trigger names was already in the file.",
      "Attempt: imported validateGate unmodified, parsed .agents/.github/workflows/validate.yml, deleted on.merge_group, and called it. The merged workflow and the stripped one both answer named true, pullRequest true, checkName true. The gate cannot tell the workflow the document forbids from the one it requires, so a repository could drop the trigger and keep validate-config green while its queue stalled for an hour per pull request.",
      "What held: all seven repositories carry merge_group today, so nothing is red and no queue is waiting right now. The gap is in the check, not in the settings. Filed as aivara-se/.github#42, with the criterion that a validate.yml with merge_group deleted must fail validate-config.",
    ],
  },
];
