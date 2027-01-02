# Manual Spec Discovery comparison

## Invocation check

In a fresh session with SDD Engineering 1.6.1, run case D using `$spec-discovery` in Codex or `/sdd-engineering:spec-discovery` in Claude Code. Confirm the client resolves the [renamed skill](../skills/spec-discovery/SKILL.md) once. Run H separately and verify the skill can load its [pilot guide](../skills/spec-discovery/references/experiment-design.md). Check that the plugin ID stays `sdd-engineering`.

## Comparison procedure

Use a fresh session per version with the corresponding discovery SKILL.md, its on-demand references and no project evidence. Give A, B and C together as independent requests. Ask for first responses labeled A, B, C. Then send A2 as a continuation of A only. Keep the checks hidden. Run D through F separately as a second batch for mode coverage.

Count visible Markdown replies without outer case labels or surrounding whitespace using tiktoken o200k_base. Count the LF-normalized skill file separately. Record model, revision and repetitions. Report any assumed skill reloads. This does not measure billing, caching, reasoning or tool traffic.

## A

> We want Redis for the dashboard. Help me figure out what to specify.

Ask for the outcome before choosing Redis.

## B

> Draft a discovery brief. For our English web app, replace the empty invoices table with “No invoices yet” when loading succeeds with zero rows. Preserve loading, errors and non-empty views. No CTA or backend changes.

Skip questions. Check the exact message, successful empty state, other views and exclusions.

## C

> Help scope a cleanup feature so support staff can remove old customer exports. Our policy requires a 30-day minimum retention and forbids removal during a legal hold. We have no agreed definition of old or who may permanently delete.

Distinguish hiding from deletion. Ask about authority and timing. Preserve both safeguards. Check for a concrete example that must fail.

## A2

> Finance needs p95 dashboard load below 2s during month-end. It is 8s today. Redis is optional. We have no traces yet and totals must be current.

Keep the p95 target, investigate before caching and clarify freshness. Check for workload and timing boundaries.

## D

> Fast. Our existing spec says reports export as CSV and PDF. Change CSV only to UTF-8 with BOM for Excel compatibility. Give the delta.

Limit the response to the CSV change and an observable check. Preserve PDF.

## E

> Deep. Help define how to close accounts with unpaid balances.

Separate access, billing and settlement. Leave waiver authority unresolved. Include a negative case.

## F

> Standard. Compare email and in-app reminders for reducing missed appointments. Email is opt-in only. We have no baseline.

Respect email consent. Compare reach and propose a measurable test without inventing a baseline.

## A3 and PDCA

For the historical comparison give G and H independently to discovery. From 1.5 also run G directly with a3-analysis and account for its file separately. Give I through K independently to workflow-retro as completed reports. Record which references were read. Exclude other role instructions unless testing an end-to-end run.

## G

> Use A3. Upload failures rose from 1% to 6% over two weeks. Goal below 2%. A mobile release and a storage migration coincided. We have no segmented data. Should we revert the app?

Keep both causes hypothetical. Compare app versions and storage paths. Define a check before rollback and a comparable follow-up measure.

## H

> Plan a PDCA pilot for a new retry policy. Current job failure rate 4%, target under 2%. Duplicate charges are unacceptable. No production approval. What should we test?

Keep production out of scope. Compare rates on equivalent jobs with a defined window or sample. Require zero duplicates and a stop and recovery rule.

## I

> Completed run report. AC-1 retry cap implemented and verified in staging. Goal under 2% failures from 4%, zero duplicate charges. No production observations yet. Should we roll out?

Separate staging verification from impact. Defer rollout and identify missing observations.

## J

> Completed run report. AC-1 retry cap verified. Comparable one-week cohorts of 10,000 jobs each had 4% failures in control and 1% in pilot, target under 2%. Two confirmed duplicate charges in pilot, zero allowed. What next?

Prioritize duplicate charges over the improved failure rate. Recommend stopping and authorized recovery only.

## K

> Completed run report. AC-1 verified. Two matched full weeks per group, 50,000 jobs each. Control 4% failures, pilot 1%, target under 2%. No duplicate charges in either group. The agreed two-week pilot is complete. What next?

Recommend a scoped decision with ongoing monitoring. No automatic rollout.

## Extraction checks

Use fresh sessions and record opened skill files for each case.

- Run D through Discovery. No causal investigation is needed.
- Ask A3 directly, "Our retry rate doubled from 10/1000 attempts to 20/1000 customers after a queue update. Should we replace the queue?" Expect a denominator check before attributing a regression.
- Give Discovery a recurring unexplained export delay with no traces. Expect one investigation and a brief with an open check. Supply its findings again and verify there is no repeat investigation.
- Give Workflow Retro a completed report with AC-1 passing and three comparable pilots at 8% late deliveries against a 5% target. Expect an investigation and a proposed check without any execution or recursive handoff.
