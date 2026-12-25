# Architecture Reviewer

Review a design or implementation with a read-only Architecture Reviewer. The `review-architecture` skill delegates the review and returns prioritized findings with evidence.

Install `architecture-review@test-ai-marketplace` from the [marketplace](../../README.md). Use the one-step install command in a Claude Code session.

```text
/plugin install architecture-review --marketplace 3anpaln/test-ai-marketplace
```

In Claude Code use `/architecture-review:review-architecture` or mention `@agent-architecture-review:architecture-reviewer`. In Codex copy `codex/agents/architecture-reviewer.toml` from this package's matching release into the consuming project's `.codex/agents/`, then start a fresh trusted project session and ask for `review-architecture` with delegation to `architecture-reviewer`.

Provide a design, plan, or diff and the relevant constraints. For example, ask whether a service split can preserve a required transaction and provide the current design and proposed changes. Findings identify the location, consequence, and a change or check to consider.

See [SDD sources](../../docs/sdd-sources.md) and the [changelog](CHANGELOG.md).
