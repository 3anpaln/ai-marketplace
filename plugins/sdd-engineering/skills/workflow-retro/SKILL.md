---
name: workflow-retro
description: Analyze a completed SDD run and propose improvements to the workflow.
---

Use the supplied run report as the primary evidence. Accept an inline report or a readable file in the target workspace. A completed run may have a verified, failed, or blocked outcome. If the report is missing or the run is still in progress, identify the missing evidence and wait for a completed report.

1. Summarize the outcome and the observed sequence of specification, planning, implementation, review, and verification. Mark gaps in the record.
2. Identify what helped and where a handoff, decision, check, or dependency caused rework. Cite specific entries in the run report. Label inferred causes.
3. Propose up to three changes. For each, identify the affected stage or component, the action to try, and how a future run could show it helped.

For an outcome target or pilot, include PDCA Check and Act in Outcome. Compare actuals with baseline, target and safeguards over comparable windows. Keep delivery verdict separate. Recommend stopping and following an approved recovery plan on any safeguard breach, even if the target passed. For missing or incomparable observations, defer and specify the next measurement. For recurring unexplained misses, reuse findings or consult [A3](../a3-analysis/SKILL.md) once. Include its next check in Next-run experiments. For a single miss, revisit the hypothesis. For a supported gain with safeguards met, propose a scoped standard and monitoring. Name the next review or missing owner. Never execute changes or infer rollout approval.

Return Outcome, Observations, and Next-run experiments. Keep the review read-only and present proposals for the user to decide on.

## Examples

- A run revealed that an acceptance criterion had no test. Recommend adding the missing mapping during planning and checking it before the next approval.
- A run report is absent. Ask for the report or its path before proposing changes.
