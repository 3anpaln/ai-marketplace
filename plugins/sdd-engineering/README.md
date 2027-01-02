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
claude plugin marketplace add 3anpaln/ai-marketplace
claude plugin install sdd-engineering@ai-marketplace
claude plugin list
```

The install resolves all three dependencies from the same marketplace. Start a fresh session in the project.

### Codex

```text
codex plugin marketplace add 3anpaln/ai-marketplace
codex plugin add engineering-paved-path@ai-marketplace
codex plugin add research-tools@ai-marketplace
codex plugin add architecture-review@ai-marketplace
codex plugin add sdd-engineering@ai-marketplace
codex plugin list --marketplace ai-marketplace --json
```

Check that all four appear under `installed` and that their versions satisfy the ranges above. From the marketplace checkout matching those versions, copy the files below into the **consuming project** at `.codex/agents/`. Create the destination if needed. Compare same-named files before replacing them. Repeat the copy for changed roles when you update their package, then open a fresh Codex session with the project trusted.

| Source in the marketplace checkout | Files to copy |
| --- | --- |
| `plugins/sdd-engineering/codex/agents/` | `spec-creator.toml`, `implementation-planner.toml`, `implementer.toml`, `plan-verifier.toml` |
| `plugins/research-tools/codex/agents/` | `researcher.toml` |
| `plugins/architecture-review/codex/agents/` | `architecture-reviewer.toml` |

Start from the consuming project. Select the plugins' skills from the skill picker or ask for the installed skill by name. Ask Codex to delegate to the named roles. For non-interactive CLI runs, enable delegation with `codex exec --subagents`. Codex subagents inherit the parent session's sandbox and approvals. The Researcher, Architecture Reviewer, and Plan Verifier are instructed to work read-only. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## Concise answers and research

Ask for a decision, the options that affect it and the main trade-off. Select an option by number to expand only that path. Selection does not authorize implementation. A clear request needs no interview. If a missing decision changes the result, the skill asks for it and keeps the affected conclusion provisional.

```text
$spec-discovery Compare disabling downloads with deleting stored exports.
Keep each option to one line. Recommend one and identify the deciding constraint.
```

A follow-up might be `Expand option 2 only. Include failure cases.`

The [research rules](references/research.md) apply to all five skills. A focused check of a public fact can use an available web tool and must cite the source. Use `workspace only` to prohibit web access. Private material stays local. If no lookup tool is available, the answer identifies what remains unknown.

**Deep mode controls interview depth.** A broad web investigation needs separate explicit approval for its question, scope and search limit. Delegating to Researcher carries the same limits. If you decline, the skills continue from available evidence. These are instructions for the agent, not an operating-system permission control.

For A3, ask `$a3-analysis Compare likely causes and tell me what evidence would change the recommendation.` For PDCA, ask `$workflow-retro Compare this completed pilot with the plan and give the next decision.` Include the completed report for the retrospective. Neither request authorizes a rollout.

## Optional discovery before Spec Creator

Use `$spec-discovery` in Codex or `/sdd-engineering:spec-discovery` in Claude Code. The plugin remains `sdd-engineering`.

In Codex, try `$spec-discovery We want Redis for the dashboard. Help us decide what to specify.`

The skill checks the intended outcome, proposes an approach and asks only about consequential gaps. Pass its brief to Spec Creator. Skip discovery when you already have a clear brief. Discovery alone requires no delegated roles or file writes.

Choose a depth in plain language. Standard is the default. High-stakes work defaults to Deep. The targets guide effort, so a clear request can skip questions at any depth.

| Example | When to use | Interview and brief targets |
| --- | --- | --- |
| `$spec-discovery Fast. Review the CSV spec and give only the changes for Excel support.` | Small edits to a known feature | Up to 2 questions, 75 words |
| `$spec-discovery Standard. Compare email and in-app reminders for missed appointments.` | Explore a feature with competing options | Up to 5 questions, 150 words |
| `$spec-discovery Deep. Define account closure with outstanding balances.` | Irreversible actions or sensitive decisions | Questions as needed, 300 words |

For an existing spec, give its path or paste the text. Expect changes and open decisions only. Ask explicitly for a full rewrite or a saved file. Resolve provisional blockers before treating the brief as ready. Discovery does not authorize implementation.

## Explore a direction

Select a strategy in plain language or let Spec Discovery route by the uncertainty. Fast, Standard and Deep change depth independently. Deep does not authorize research, prototyping or a panel.

| Codex example | Expected result |
| --- | --- |
| `$spec-discovery Brainstorm Deep. Reduce repeated PR corrections without paid tooling.` | Explore distinct routes before narrowing scope. |
| `$spec-discovery Challenge. Should we require AI review before every merge?` | Test assumptions without simulating stakeholders. |
| `$spec-discovery Compare. Compare lint rules and smaller PRs for style feedback.` | Compare on shared criteria. |
| `$spec-discovery Feasibility. Can offline edits survive simultaneous changes?` | Propose a bounded check. Execution needs approval. |
| `$spec-discovery Converge. Pick one of the two options above.` | Recommend a direction and explain the deciding constraint. |
| `$spec-discovery Interview. Prepare neutral questions for spreadsheet users.` | Draft a guide for real participants without contacting anyone. |

In Claude Code start with `/sdd-engineering:spec-discovery`. Use `Expand option 2 only` to stay on one path. Ask for a brief when ready for Spec Creator.

## Optional blind panel

A panel generates hypotheses for later testing. It cannot establish real user preferences. Ordinary brainstorming, review and implementation work without it.

1. **Propose.** Try `$spec-discovery Panel 3. Review checkout v2 with a beginner, a domain expert and a strong opponent.` Or use `$spec-review Panel` with a supplied spec. Choose from [24 reviewer presets](references/panel/personas.md). Adjust domain knowledge, product familiarity, attitude and motivation separately. Suggested sizes are zero for trivial work, two for narrow decisions, three for ordinary reviews, five for several groups and seven for high impact.
   Proposals use just the compact index. You can specify names or IDs, for example `Panel 3 with 02, 13 and 07` (Beginner, Maintainer, Strong opponent).
2. **Decide.** Review the target, revision, method and roster. Say `I approve this exact three-person independent panel for checkout v2 once` or `Skip the panel`. A count or request alone never launches reviewers. Changes and reruns need fresh approval. Independent calls consume additional tokens.
3. **Blind opening.** The moderator starts a fresh session per reviewer with an opaque ID, experience level and confirmation of approval. Each asks a neutral question before any reviewer sees the proposal. Only after every question arrives does the moderator load the selected [role files](references/panel/roles/), once per approved ID. The moderator then sends the same sanitized target and facts plus each person's own profile. No prior discussion, preferred solution or peer answers. This isolates session context, not general model knowledge.
4. **Synthesize.** Review material disagreements, critical minority risks and a question to test with actual users. Findings grant no authority to implement, contact people or conduct deep research.

**Setup.** Codex users who want panels copy [perspective-reviewer.toml](codex/agents/perspective-reviewer.toml) into the consuming project's `.codex/agents/` and restart. Claude Code uses [sdd-engineering:perspective-reviewer](agents/perspective-reviewer.md). Both require fresh sessions without inherited project context and a separate follow-up to each reviewer. If unavailable, skip the panel and request an interview guide. The guardrails are agent instructions. Use a clean workspace when the client normally injects project details.

## Codex discovery demos

Copy one prompt into a session in your project. The replies below illustrate how the conversation might unfold. Actual questions depend on what the project already answers.

### Everyday starting prompt

```text
$spec-discovery
I want to [describe your idea].
Inspect relevant project context first. Identify the business purpose.
Challenge my proposed solution if appropriate and recommend the simplest viable approach.
Ask only questions that materially affect the result.
Prepare a concise brief for Spec Creator. Do not implement anything yet.
```

### Fast | Export customers

```text
$spec-discovery Fast
Add CSV export to the existing customer list.
Reuse existing permissions and filters.
```

> Should the CSV include all matching customers or only the current page? I recommend all matching customers the user can access, so pagination never silently truncates the export.

### Standard | Brainstorm a loyalty program

```text
$spec-discovery Standard
We want to introduce a customer loyalty program.
Help me discover requirements and define an MVP.
```

> Which outcome matters most: repeat purchases, order value or retention?

**Your reply**

```text
Increase repeat purchases.
```

> Start with points earned on completed purchases, a visible balance and checkout redemption. A frequent-buyer discount would be simpler to operate. Should points expire? What happens to earned points after a refund?

### Deep | Design tenant authorization

```text
$spec-discovery Deep
We need multi-tenant authorization for our SaaS.
Inspect the existing architecture first. Challenge assumptions, identify
security boundaries and compare alternatives with their trade-offs.
```

Look for a decision about who can access each tenant and tests for both allowed and denied requests. For example, can a member of two tenants switch contexts without seeing the other tenant's records?

### A3 | Investigate a slow dashboard

```text
$spec-discovery
Our dashboard takes 8 seconds to load. We are considering Redis.
Use A3 analysis to investigate the problem before recommending a solution.
```

> What load time would users consider acceptable, and under what workload? Trace a representative request across database queries, API calls and rendering before choosing a cache. Redis may help repeated reads, but it adds a freshness decision.

### PDCA | Plan a checkout experiment

```text
$spec-discovery Deep
We want to reduce checkout abandonment from 35% to 25%.
Design a PDCA experiment with measurable success criteria and rollback conditions.
```

Expect a proposed comparison with the existing checkout, a definition of abandonment, a review window and a stop rule for payment errors. Review the proposal before authorizing any pilot.

### Full workflow | Subscription cancellation

Send each step separately in the same session. Resolve blocking questions before moving on. This example keeps the spec and plan in chat.

**1. Discover the scope**

```text
$spec-discovery
We need a subscription cancellation feature.
Investigate existing behavior and prepare a brief for Spec Creator.
```

**2. Draft the specification**

```text
Delegate to spec-creator using the discovery brief and the current workspace.
Produce a specification with acceptance criterion IDs.
```

**3. Review the requirements**

```text
$spec-review
Review the specification above for contradictions, missing business rules
and untestable acceptance criteria.
```

**4. Plan the change**

```text
Delegate to implementation-planner using the revised specification and current workspace.
Map each acceptance criterion to a check and expected result. Label this draft P1.
```

**5. Approve and execute** only after reviewing the exact plan. Replace P1 if you revised it. This step can change your workspace.

```text
$run-plan
I approve the exact P1 plan above. Execute it in the current workspace.
Delegate to the implementation, architecture review and verification roles.
```

**6. Review the completed run**

```text
$workflow-retro
Analyze the completed run report above and recommend improvements for the next iteration.
```

## Investigate a problem or test a change

For an observed regression, invoke `$a3-analysis Upload failures tripled after two releases. Should we roll back?` In Claude Code use `/sdd-engineering:a3-analysis`. The skill returns the gap, evidence, hypotheses, next check and conditional action. It works independently without delegated roles.

For a feature request start with `$spec-discovery`. For a completed run start with `$workflow-retro`. Both can consult A3 for unexplained recurring problems. Supply prior findings inline to avoid repeating the investigation. For example, ask `$spec-discovery Use the A3 findings above to draft a brief. Keep unresolved causes provisional.`

Use Plan, Do, Check, Act (PDCA) when a change needs a measured trial. Try `$spec-discovery Plan a PDCA pilot to reduce failed jobs without duplicating charges.`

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
| Run Plan | Approved plan text or path, approval for that revision, and target workspace | Implementer changes the workspace and records checks. The `review-architecture` skill loads shared guidance and delegates the review. Plan Verifier traces the result to the plan. The skill returns the verdict, evidence, and unresolved work. |
| Workflow Retrospective | Completed run report, inline or by path | Observations and proposed experiments for the next run. |

For Claude Code, mention `@agent-sdd-engineering:spec-creator` and `@agent-sdd-engineering:implementation-planner` for specification and planning. Use `/sdd-engineering:run-plan` and `/sdd-engineering:workflow-retro` for the last two. In Codex use the roles `spec-creator` and `implementation-planner`, followed by the `run-plan` and `workflow-retro` skills. Request delegation explicitly when running the workflow in Codex.

### Worked example

1. Ask Spec Creator to specify how to trim a profile display name before validation. Ask for acceptance criteria covering padded names and whitespace-only input.
2. Give the resulting spec to Implementation Planner. Review which validation entry point will change and what check covers each criterion.
3. Approve the exact draft in chat or by file revision, then invoke Run Plan. For example, “I approve the plan in `profile-name-plan.md` as it currently reads. Use Run Plan in this workspace and delegate the implementation, architecture review, and verification.”
4. Inspect the changed paths, review findings, and per-criterion verdicts. Give the completed report to Workflow Retrospective and ask what to change on the next run.

If a plan changes after approval, approve the revised plan before execution. If a prerequisite is missing before implementation, Run Plan returns a blocked report. Run Plan can edit the target workspace and run the approved checks. Researcher may use public sources when permitted. Workflow reports and retrospectives are returned in the conversation by default.

## Validate and release

Use the [eval guide](evals/README.md) for local workflow and namespace checks, the [release runbook](../../docs/release-process.md) for Git candidate installs and tags, and the [changelog](CHANGELOG.md) for release history. The reviewed upstream references are listed in [SDD sources](../../docs/sdd-sources.md).
