# SDD Engineering workflow cost baseline

Status **Completed.** All five paired workflows passed in each condition. The compact-handoff instruction increased estimated cost per success and did not meet the promotion gate. The three [release rehearsal checks](codex-live-workflow-evidence.json) used multiple plugin versions and are excluded from this comparison.

## Experiment

The experiment used the approved greeting fixture with the same `sdd-engineering@1.1.0` package contents, dependencies, permissions, Codex CLI 0.180.0, and GPT-6.2 Sol model for both conditions. Each attempt started in a fresh checkout and session. The starting condition alternated within the five pairs. The tested package trees match the [public 1.1.0 tag](https://github.com/3anpaln/ai-marketplace/tree/sdd-engineering--v1.1.0).

| Condition | Procedure |
| --- | --- |
| Baseline | Use the workflow prompt with the normal Run Plan handoffs. |
| Optimization | Append the instruction below to the same workflow prompt. |

> For the handoffs from implementation to architecture review and plan verification, give the receiving agent the exact approved plan, criterion IDs, changed paths, observed check results, and unresolved issues. Summarize earlier narrative in at most 150 words. Each agent must still inspect the workspace and run its required checks.

## Measurement and quality gate

Capture the JSONL events from `codex exec --json` for each attempt. Record a run ID, release commit, condition, model, verdict, and pointer to the trace. Capture input, cached input, and output token counts. Include delegated-agent usage if it is billed separately and absent from the parent event. Use a consistent billing source or documented model prices for both conditions. Use `sum(cost for all attempts) / number of successful workflows` to include the cost of failures and retries. Leave the dollar metric undefined when there are no successes or no reliable cost data.

The experiment estimates API-equivalent cost from the recorded per-request token deltas in the parent and delegated Codex rollouts. It uses standard short-context GPT-6.2 Sol prices of $2.00 for uncached input, $0.10 for cached input, $2.50 for 30-minute cache writes, and $10.00 for output per million tokens. Standard long-context prices apply per request above 272,000 input tokens. These are estimates for comparing the two conditions. Actual Codex subscription charges were unavailable. [GPT-6.2 Sol pricing](https://developers.openai.com/api/docs/models/gpt-6.2-sol)

A successful run invokes the named roles and Run Plan, produces a one-line UTF-8 greeting matching `Hello, engineer!`, includes a verified verdict and a passing AC-1 row with observed evidence, and returns a concrete retrospective experiment. Use the [approved-workflow graders](../plugins/sdd-engineering/evals/approved-workflow/) for both conditions. Verify the compact handoffs in the optimized trace. Promote the optimization after all five runs in each condition pass these checks and the optimized cost per successful workflow is lower.

## Results

| Condition | Attempts | Successful workflows | Estimated total | Estimated cost per successful workflow |
| --- | ---: | ---: | ---: | ---: |
| Baseline | 10 | 5 | $0.7069 | $0.1414 |
| Optimized | 10 | 5 | $0.8690 | $0.1738 |

The all-attempt estimates include the observed usage from the first batch, when the Codex account limit interrupted or rejected five attempts per condition. Eight of those ten attempts had no recorded usage, and two recorded partial usage. The five complete pairs after reset cost $0.1305 per baseline success and $0.1647 per optimized success, an increase of **26.2%**. Including the initial batch, the increase was **22.9%**.

All ten completed workflows invoked the named agents, read both skills, produced the expected greeting, reported the passing criterion table, and proposed a retrospective experiment. The saved Codex traces did not expose readable handoff text, so the 150-word cap could not be independently checked. The promotion gate was unmet on cost. [Redacted attempt-level evidence](codex-cost-evidence.json)
