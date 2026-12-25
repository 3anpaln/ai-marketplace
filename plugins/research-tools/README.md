# Research Tools

Investigate a focused technical question with the read-only Researcher agent. The `research-topic` skill delegates the question and returns findings with citations and open questions.

Install `research-tools@ai-marketplace` from the [marketplace](../../README.md). Use the one-step install command in a Claude Code session.

```text
/plugin install research-tools --marketplace 3anpaln/ai-marketplace
```

In Claude Code use `/research-tools:research-topic` or mention `@agent-research-tools:researcher`. In Codex copy `codex/agents/researcher.toml` from this package's matching release into the consuming project's `.codex/agents/`, then start a fresh trusted project session and ask for `research-topic` with delegation to `researcher`.

Include the question, sources, and scope. For example, ask whether the installed web framework has a lifecycle callback and request citations to the installed package or its versioned docs. The agent inspects the workspace and can consult public sources when permitted. If a source is unavailable, it records the gap.

By default, responses start with **Answer**. A single fact gets an inline citation. Multiple findings appear under **Evidence**. **Open questions** covers unresolved issues and source gaps only. You can request a different format.

See [SDD sources](../../docs/sdd-sources.md) and the [changelog](CHANGELOG.md).
