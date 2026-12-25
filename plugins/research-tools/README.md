# Research Tools

Investigate a focused technical question with the read-only Researcher agent. Use `research-topic` to trace behavior in a workspace, verify a claim against a versioned public source, or gather evidence for a specification.

## Install

In a Claude Code session, use the one-step install command.

```text
/plugin install research-tools --marketplace 3anpaln/test-ai-marketplace
```

In Codex, add the catalog if needed and install the package.

```text
codex plugin marketplace add 3anpaln/test-ai-marketplace
codex plugin add research-tools@test-ai-marketplace
```

Copy [researcher.toml](codex/agents/researcher.toml) from the matching package release into the consuming project's `.codex/agents/`. Start a fresh trusted project session, then select `research-topic` and ask Codex to delegate to `researcher`.

## Ask a focused question

In Claude Code, invoke `/research-tools:research-topic` or mention `@agent-research-tools:researcher`. Provide a question, any known sources, and the limits on what the agent may inspect. You can request a workspace-only investigation or permit public documentation lookup.

> Does the installed web framework support this lifecycle callback on route plugins? Check the installed version and cite the package source or matching versioned documentation.

Expect a short answer, findings with file or URL citations, and a list of unresolved questions or inaccessible sources. Public lookups depend on the client's available tools and permissions. The same agent can supply evidence to SDD Engineering's specification stage.

See the [changelog](CHANGELOG.md).
