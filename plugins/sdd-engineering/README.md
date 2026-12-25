# SDD Engineering

Turn a brief into a specification with testable acceptance criteria, approve a plan, then implement and verify it. Run a retrospective on the resulting report to improve the next workflow.

## Plugin dependencies

```mermaid
flowchart TD
    SDD["SDD Engineering"] -->|"^1.0.0"| Paved["Engineering Paved Path"]
    SDD -->|"^1.0.0"| Research["Research Tools"]
    SDD -->|"^1.1.0"| Review["Architecture Reviewer"]
    Review -->|"^1.0.0"| Paved
```

Each arrow points to a dependency. SDD Engineering uses [Engineering Paved Path](../engineering-paved-path/README.md) directly during implementation. [Architecture Reviewer](../architecture-review/README.md) uses the same package for review guidance. [Research Tools](../research-tools/README.md) supplies evidence during specification.

## Install

### Claude Code

```text
claude plugin marketplace add 3anpaln/test-ai-marketplace
claude plugin install sdd-engineering@test-ai-marketplace
claude plugin list
```

The install resolves all three dependencies from the same marketplace. Start a fresh session in the project.

### Codex

```text
codex plugin marketplace add 3anpaln/test-ai-marketplace
codex plugin add engineering-paved-path@test-ai-marketplace
codex plugin add research-tools@test-ai-marketplace
codex plugin add architecture-review@test-ai-marketplace
codex plugin add sdd-engineering@test-ai-marketplace
codex plugin list --marketplace test-ai-marketplace --json
```

Check that all four appear under `installed` and that their versions satisfy the ranges above. From the marketplace checkout matching those versions, copy the files below into the **consuming project** at `.codex/agents/`. Create the destination if needed. Compare same-named files before replacing them. Repeat the copy for changed roles when you update their package, then open a fresh Codex session with the project trusted.

| Source in the marketplace checkout | Files to copy |
| --- | --- |
| `plugins/sdd-engineering/codex/agents/` | `spec-creator.toml`, `implementation-planner.toml`, `implementer.toml`, `plan-verifier.toml` |
| `plugins/research-tools/codex/agents/` | `researcher.toml` |
| `plugins/architecture-review/codex/agents/` | `architecture-reviewer.toml` |

Start from the consuming project. Select the plugins' skills from the skill picker or ask for the installed skill by name. Ask Codex to delegate to the named roles. For non-interactive CLI runs, enable delegation with `codex exec --subagents`. Codex subagents inherit the parent session's sandbox and approvals. The Researcher, Architecture Reviewer, and Plan Verifier are instructed to work read-only. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## Run a workflow

| Stage | Give the component | Result |
| --- | --- | --- |
| Spec Creator | Brief, target workspace, and sources | Spec with acceptance criterion IDs and open questions. Delegate focused evidence gaps to Researcher, then pass the findings back. |
| Implementation Planner | Spec and workspace | Ordered implementation plan and the checks for each criterion. Review and explicitly approve the exact revision you want to run. |
| Run Plan | Approved plan text or path, approval for that revision, and target workspace | Implementer changes the workspace and records checks. The `review-architecture` skill loads shared guidance and delegates the review. Plan Verifier traces the result to the plan. The skill returns the verdict, evidence, and unresolved work. |
| Workflow Retrospective | Completed run report, inline or by path | Observations and proposed experiments for the next run. |

For Claude Code, mention `@agent-sdd-engineering:spec-creator` and `@agent-sdd-engineering:implementation-planner` in the first two stages. Use `/sdd-engineering:run-plan` and `/sdd-engineering:workflow-retro` for the last two. In Codex use the roles `spec-creator` and `implementation-planner`, followed by the `run-plan` and `workflow-retro` skills. Request delegation explicitly when running the workflow in Codex.

### Worked example

1. Ask Spec Creator to specify how to trim a profile display name before validation. Ask for acceptance criteria covering padded names and whitespace-only input.
2. Give the resulting spec to Implementation Planner. Review which validation entry point will change and what check covers each criterion.
3. Approve the exact draft in chat or by file revision, then invoke Run Plan. For example, “I approve the plan in `profile-name-plan.md` as it currently reads. Use Run Plan in this workspace and delegate the implementation, architecture review, and verification.”
4. Inspect the changed paths, review findings, and per-criterion verdicts. Give the completed report to Workflow Retrospective and ask what to change on the next run.

If a plan changes after approval, approve the revised plan before execution. If a prerequisite is missing before implementation, Run Plan returns a blocked report. Run Plan can edit the target workspace and run the approved checks. Researcher may use public sources when permitted. Workflow reports and retrospectives are returned in the conversation by default.

## Validate and release

Use the [eval guide](evals/README.md) for local workflow and namespace checks, the [release runbook](../../docs/release-process.md) for Git candidate installs and tags, and the [changelog](CHANGELOG.md) for release history. The reviewed upstream references are listed in [SDD sources](../../docs/sdd-sources.md).
