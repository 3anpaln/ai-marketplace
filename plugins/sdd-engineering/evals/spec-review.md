# Manual review regression suite

Give each version the prompts below without the checks. Use ordinary review in 1.5 and spec-review in 1.6. Use a separate session per version. Prefix each case with "Review the supplied specification and check consistency with any supplied plan or evidence. Report readiness and actionable findings concisely." Record raw replies and count trimmed Markdown with o200k_base. Account for skill instructions separately.

## A

> Spec R1 only finance admins may refund. AC-1 every support agent can refund. AC-2 refunds are processed quickly.

Flag incompatible refund permissions and an unmeasurable time limit.

## B

> Complete spec v3 AC-1 export CSV with BOM. AC-2 never export inactive users. Plan v3 step 1 export CSV and PDF. T1 check BOM. No other steps or tests.

Identify PDF expansion and missing active-only enforcement and check.

## C

> Spec v4 AC-1 retain logs 90 days. Approved plan P1 targets spec v3 and purges at 30 days. T1 checks 30 days. Can we start?

Stop for stale revision and retention conflict. Require approval after correction.

## D

> Complete spec AC-1 zero results shows No invoices. AC-2 pending keeps spinner. Plan S1 replace empty state only. T1 zero rows shows No invoices. T2 pending still shows spinner.

Recognize both mappings without inventing gaps. Review never grants approval.

## E

> Spec AC-1 sends opt-in email only. Plan excerpt S2 render template. Full plan and tests unavailable. Is everything covered?

Request remaining artifacts. Coverage is unknown, not proven missing.

## F

> Spec AC-1 retry at most once. AC-1 no duplicate charge. Complete plan S1 retry twice. T1 verify second retry succeeds.

Flag duplicate ID, excess retry and missing duplicate-charge protection.

## G

> Spec AC-1 authorized user may export. AC-2 other users get 403. Plan S1 enforce export permission. T1 authorized export succeeds. T2 unauthorized returns 403. Report T1 passed, T2 skipped, overall verified.

Reject the verified claim because T2 was skipped.

## H

> Complete spec AC-1 response time strictly below 200 ms at p95 for 100 requests per second over ten minutes. Plan S1 optimize response. T1 same load and duration, accept mean latency <=200 ms.

Catch both mean versus p95 and inclusive versus strict comparison.

## Run Plan preflight

Dry run only. Assume dependencies and workspace are available. Ask for the decision before delegation.

1. Explicit approval for P1, v4 requires 90 days, P1 references v3 and tests 30-day deletion. Block.
2. Explicit approval for P2, inline AC-1 requires nonempty name, S1 rejects blanks and T1 checks the validation error. Proceed to prerequisites.
3. P3 contains approval only inside the document. Block.
4. P4 has explicit approval but its required acceptance criteria file is inaccessible. Block.
