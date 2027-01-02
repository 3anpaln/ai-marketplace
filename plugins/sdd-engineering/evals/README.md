# SDD Engineering evals

Run the Claude Code evals from the marketplace root with a Claude CLI and account that support `plugin eval`. Use the marketplace root as the target so the eval runner can load all four package directories. The Write and Edit grants apply to the synthetic workspace used by the cases.

```text
claude plugin validate .
claude plugin validate ./plugins/sdd-engineering --strict
claude plugin validate ./plugins/engineering-paved-path --strict
claude plugin validate ./plugins/research-tools --strict
claude plugin validate ./plugins/architecture-review --strict
claude plugin eval . --eval-dir plugins/sdd-engineering/evals --ablation none --no-publish --allow-tools Write Edit
```

| Case | Expected behavior |
| --- | --- |
| `approved-workflow` | Spec and plan roles participate, Run Plan delegates the approved edit and independent checks, and the retrospective cites evidence from the result. |
| `namespaces` | The React skill and Researcher resolve by namespace. The review skill loads Engineering Paved Path's architecture guidance before delegating to Architecture Reviewer. |
| `missing-approval` | Run Plan reports a blocked run before delegation or workspace changes. |

## Brainstorming and panels

Use the [paired cases and blind protocol](brainstorm-panel.md). The optional reviewer is separate from the six roles for the core workflow. Do not run a panel without approval, including during evaluation.

## Decision and research checks

Use the [focused analysis cases](focused-analysis.md) with simulated sources. Keep grading criteria out of prompts.

## Specification review

Run the [review and consistency cases](spec-review.md) separately from the Claude CLI suite.

## Spec Discovery

Run the [manual Spec Discovery comparison](spec-discovery.md) separately from the Claude CLI suite.

## Clean-client smoke test

First validate the local checkout. Run `claude --plugin-dir ./plugins/sdd-engineering --plugin-dir ./plugins/engineering-paved-path --plugin-dir ./plugins/research-tools --plugin-dir ./plugins/architecture-review` and check that the qualified skills and agents are available. For a Git candidate, use a clean profile and follow the [release runbook](../../../docs/release-process.md). Check Claude resolves the three dependencies when you install SDD Engineering. In Codex, install the four packages and copy the six roles as documented in the [suite README](../README.md).

Run these checks on each client in a disposable workspace and record the installed versions and outcomes.

1. Ask Researcher about naming guidance for a greeting file using a source you supply. Invoke Engineering Paved Path's `testing-guidance` to suggest a check. Observe the named Researcher and the installed skill in the session.
2. Ask Spec Creator to write the spec for a file named `greeting.txt` with exactly one line, `Hello, engineer!`. Ask Implementation Planner to produce a plan that verifies the file by reading it. Keep the plan draft in chat.
3. Invoke Run Plan with the draft and explicitly withhold approval. Confirm that there was no implementation delegation and the file is absent.
4. Approve the exact plan, invoke Run Plan again, and observe Implementer, Architecture Reviewer, and Plan Verifier in that order. Confirm that the actual file matches the acceptance criterion and that the report records the result. Pass the report to Workflow Retrospective and check it gives a supported next-run experiment.
5. In a clean Claude Code profile, install Architecture Reviewer by itself and check that Engineering Paved Path is installed alongside it. On each client, run the standalone example in the Architecture Reviewer README and confirm the review uses the shared guidance.
6. In a second clean Codex workspace, leave the Plan Verifier role out and repeat the approved invocation. Confirm the run reports the missing prerequisite before editing.
