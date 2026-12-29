# Manual discovery comparison

Use a fresh session per version with only the corresponding SKILL.md and no project evidence. Give A, B and C together as independent requests. Ask for first responses labeled A, B, C. Then send A2 as a continuation of A only. Keep the checks hidden. Run D through F separately as a second batch for mode coverage.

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
