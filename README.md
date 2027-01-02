# AI Marketplace

A Git marketplace for Claude Code and Codex. [Review Tools](plugins/review-tools/README.md) provides a shared skill for reviewing a Git diff or pasted patch.

[SDD Engineering](plugins/sdd-engineering/README.md) runs a spec-driven workflow using [Engineering Paved Path](plugins/engineering-paved-path/README.md) for shared skills, [Research Tools](plugins/research-tools/README.md) for technical research, and [Architecture Reviewer](plugins/architecture-review/README.md) for design and implementation review.

Start with [Spec Discovery examples](plugins/sdd-engineering/README.md#codex-discovery-demos) to turn a feature idea into a testable brief.

## Install

Claude Code

```text
claude plugin marketplace add 3anpaln/ai-marketplace
claude plugin install review-tools@ai-marketplace
```

Start a new session and run `/review-tools:review-changes`.

Codex

```text
codex plugin marketplace add 3anpaln/ai-marketplace
codex plugin add review-tools@ai-marketplace
```

Start a new task and ask Codex to use `review-changes` to review your current diff. Use a client version that supports these CLI commands. A private checkout requires Git credentials with access to the repository.

To test an unpublished local checkout, pass its repository root to the marketplace add command, for example `claude plugin marketplace add .` or `codex plugin marketplace add .` from this directory.

## Update

```text
claude plugin marketplace update ai-marketplace
claude plugin update review-tools@ai-marketplace
codex plugin marketplace upgrade ai-marketplace
```

Start a fresh session or task after updating, and use `claude plugin list` or `codex plugin list` to check the installation.

## Maintain

The Claude Code catalog is at `.claude-plugin/marketplace.json`. The Codex catalog is at `.agents/plugins/marketplace.json`. Both point to packages in `plugins/`. From the repository root, run:

```powershell
./scripts/validate-marketplace.ps1
```

See [Contributing](CONTRIBUTING.md), the [plugin guidelines](docs/plugin-guidelines.md), the [release process](docs/release-process.md), and the [maintainer guide](docs/maintainers.md). Report security issues through the [security policy](SECURITY.md).
