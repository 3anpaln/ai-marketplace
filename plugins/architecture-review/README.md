# Architecture Reviewer

Review a design, implementation plan, or change for architectural risks. The `review-architecture` skill loads shared guidance, delegates to a read-only Architecture Reviewer, and returns prioritized findings with evidence.

## Install

In a Claude Code session, install Architecture Reviewer. Claude Code also installs [Engineering Paved Path](../engineering-paved-path/README.md) at a compatible `1.x` version.

```text
/plugin install architecture-review --marketplace 3anpaln/test-ai-marketplace
```

In Codex, install both plugins explicitly. If the catalog is already configured, start with the first `plugin add` command.

```text
codex plugin marketplace add 3anpaln/test-ai-marketplace
codex plugin add engineering-paved-path@test-ai-marketplace
codex plugin add architecture-review@test-ai-marketplace
```

Copy [architecture-reviewer.toml](codex/agents/architecture-reviewer.toml) from the matching package release into the consuming project's `.codex/agents/`. Start a fresh trusted project session, select `review-architecture`, and ask Codex to delegate to `architecture-reviewer`. For standalone reviews that require enforced read-only access, use a read-only parent session.

## Run a review

In Claude Code, invoke `/architecture-review:review-architecture` or mention `@agent-architecture-review:architecture-reviewer` to ask the agent directly. Provide the design, plan, or diff and the constraints it must satisfy. For a diff, include its base revision or the changed files.

> Review the proposed service split in `docs/service-plan.md`. Order creation and inventory reservation must remain atomic. Trace both operations, show where a failure could leave partial state, and suggest a check for each finding.

The reviewer checks ownership, dependency direction, interfaces, and failure paths. Findings include a priority, evidence location, likely consequence, and proposed change or verification step. Open questions identify evidence the reviewer still needs.

Every review uses `architecture-guidance` from Engineering Paved Path. The skill selects relevant React, Next.js, Fastify, testing, or defensive security guidance when the change touches those areas. If the artifact, role, or required guidance is unavailable, the skill identifies what is missing so the review can resume. SDD Engineering uses the same skill after implementation and passes the findings to Plan Verifier.

See the [SDD workflow guide](../sdd-engineering/README.md) and [changelog](CHANGELOG.md).
