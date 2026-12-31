# SDD Engineering

Turn a brief into a specification with testable acceptance criteria, approve a plan, then implement it and verify the result. Engineering Paved Path supplies reusable implementation guidance. Research Tools and Architecture Reviewer also work independently.

## Install

### Claude Code

```text
claude plugin marketplace add 3anpaln/ai-marketplace
claude plugin install sdd-engineering@ai-marketplace
claude plugin list
```

The install resolves Engineering Paved Path, Research Tools, and Architecture Reviewer from the same marketplace at compatible `1.x` versions. Start a fresh session in the project.

### Codex

```text
codex plugin marketplace add 3anpaln/ai-marketplace
codex plugin add engineering-paved-path@ai-marketplace
codex plugin add research-tools@ai-marketplace
codex plugin add architecture-review@ai-marketplace
codex plugin add sdd-engineering@ai-marketplace
codex plugin list --marketplace ai-marketplace --json
```

Check that all four appear under `installed` at compatible `1.x` versions. From the marketplace checkout matching those versions, copy the files below into the **consuming project** at `.codex/agents/`. Create the destination if needed. Compare same-named files before replacing them. Repeat the copy for changed roles when you update their package, then open a fresh Codex session with the project trusted.

| Source in the marketplace checkout | Files to copy |
| --- | --- |
| `plugins/sdd-engineering/codex/agents/` | `spec-creator.toml`, `implementation-planner.toml`, `implementer.toml`, `plan-verifier.toml` |
| `plugins/research-tools/codex/agents/` | `researcher.toml` |
| `plugins/architecture-review/codex/agents/` | `architecture-reviewer.toml` |

Start from the consuming project. Select the plugins' skills from the skill picker or ask for the installed skill by name. Ask Codex to delegate to the named roles. For non-interactive CLI runs, enable delegation with `codex exec --subagents`. Codex subagents inherit the parent session's sandbox and approvals. The Researcher, Architecture Reviewer, and Plan Verifier are instructed to work read-only. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## Optional discovery before Spec Creator

In Codex, try `$sdd-discovery We want Redis for the dashboard. Help us decide what to specify.`

The skill checks the intended outcome, proposes an approach and asks only about consequential gaps. Pass its brief to Spec Creator. Skip discovery when you already have a clear brief. Discovery alone requires no delegated roles or file writes.

Choose a depth in plain language. Standard is the default. High-stakes work defaults to Deep. The targets guide effort, so a clear request can skip questions at any depth.

| Example | When to use | Interview and brief targets |
| --- | --- | --- |
| `$sdd-discovery Fast. Review the CSV spec and give only the changes for Excel support.` | Small edits to a known feature | Up to 2 questions, 75 words |
| `$sdd-discovery Standard. Compare email and in-app reminders for missed appointments.` | Explore a feature with competing options | Up to 5 questions, 150 words |
| `$sdd-discovery Deep. Define account closure with outstanding balances.` | Irreversible actions or sensitive decisions | Questions as needed, 300 words |

For an existing spec, give its path or paste the text. Expect changes and open decisions only. Ask explicitly for a full rewrite or a saved file. Resolve provisional blockers before treating the brief as ready. Discovery does not authorize implementation.

## Investigate a problem or test a change

For an observed regression, invoke `$a3-analysis Upload failures tripled after two releases. Should we roll back?` In Claude Code use `/sdd-engineering:a3-analysis`. The skill returns the gap, evidence, hypotheses, next check and conditional action. It works independently without delegated roles.

For a feature request start with `$sdd-discovery`. For a completed run start with `$workflow-retro`. Both can consult A3 for unexplained recurring problems. Supply prior findings inline to avoid repeating the investigation. For example, ask `$sdd-discovery Use the A3 findings above to draft a brief. Keep unresolved causes provisional.`

Use Plan, Do, Check, Act (PDCA) when a change needs a measured trial. Try `$sdd-discovery Plan a PDCA pilot to reduce failed jobs without duplicating charges.`

1. **Plan.** Discovery proposes the comparison, time window and stop rules. Spec Creator and Implementation Planner preserve them alongside the delivery checks.
2. **Do.** Run Plan requires explicit approval of the revision and pilot scope. Stop on a breached safeguard.
3. **Check.** Plan Verifier and Run Plan report delivery separately from measured outcomes. A staging pass leaves production impact unknown.
4. **Act.** Give the completed report and observations to `$workflow-retro`. Review its recommendation to adopt, revise, pause or stop. Send open hypotheses back to discovery. A recommendation grants no rollout authority.

When upgrading Codex from 1.3, compare and refresh all four SDD role files listed above. Restart the session after updating.

## Review before planning or execution

Use `$spec-review Review spec.md for blocking ambiguities before planning.` In Claude Code use `/sdd-engineering:spec-review`. The review works independently and changes no files.

For a consistency check try `$spec-review Compare spec.md v4 with plan.md and the test report. Show the criterion mapping and identify unsupported claims.` Supply authoritative revisions and identify excerpts. Missing evidence stays unverified. A review cannot approve a plan.

The planner checks coverage even if you skip standalone review. Run Plan stops before delegation on conflicts, missing required criteria or scope drift. An approved plan with self-contained criteria still works without a separate spec. Refresh `.codex/agents/implementation-planner.toml` from this package when upgrading from 1.5.

## Run a workflow

| Stage | Give the component | Result |
| --- | --- | --- |
| Spec Creator | Brief, target workspace, and sources | Spec with acceptance criterion IDs and open questions. Delegate focused evidence gaps to Researcher, then pass the findings back. |
| Spec Review (optional) | Spec and any related plan or evidence | Readiness, cited gaps and focused corrections. Repeat after planning for a consistency check. |
| Implementation Planner | Spec and workspace | Ordered implementation plan and the checks for each criterion. Review and explicitly approve the exact revision you want to run. |
| Run Plan | Approved plan text or path, approval for that revision, and target workspace | Implementer changes the workspace and records checks. Architecture Reviewer examines the change. Plan Verifier traces the result to the plan. The skill returns the verdict, evidence, and unresolved work. |
| Workflow Retrospective | Completed run report, inline or by path | Observations and proposed experiments for the next run. |

For Claude Code, mention `@agent-sdd-engineering:spec-creator` and `@agent-sdd-engineering:implementation-planner` for specification and planning. Use `/sdd-engineering:run-plan` and `/sdd-engineering:workflow-retro` for the last two. In Codex use the roles `spec-creator` and `implementation-planner`, followed by the `run-plan` and `workflow-retro` skills. Request delegation explicitly when running the workflow in Codex.

For example, give Spec Creator a brief for trimming a profile display name before validation. Ask the planner to cover both padded names and whitespace-only input. After reviewing the result, say “I approve the plan in `profile-name-plan.md` as it currently reads. Use Run Plan in this workspace and delegate to the implementation, architecture-review, and verification roles.” Pass the returned report to Workflow Retrospective.

If a plan changes after approval, approve the revised plan before execution. If a prerequisite is missing before implementation, Run Plan returns a blocked report. Run Plan can edit the target workspace and run the approved checks. Researcher may use public sources when permitted. Workflow reports and retrospectives are returned in the conversation by default.

## Validate and release

Use the [eval guide](evals/README.md) for local workflow and namespace checks, the [release runbook](../../docs/release-process.md) for Git candidate installs and tags, and the [changelog](CHANGELOG.md) for release history. The reviewed upstream references are listed in [SDD sources](../../docs/sdd-sources.md).
