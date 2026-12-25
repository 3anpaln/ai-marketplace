# Review Tools

`review-changes` reviews a Git diff or pasted patch for bugs, regressions, and missing coverage. It reports findings with file and line references when available.

The same skill is packaged for Claude Code and Codex. In Claude Code, run `/review-tools:review-changes`. In Codex, start a new task and ask it to use `review-changes` to review your changes. You can also paste a patch into either client.

Local diff review requires Git and read access to the checkout. The plugin is skills-only. It asks the host to read the diff and relevant files, and has no bundled scripts, hooks, MCP servers, separate credentials, or external endpoints. The host client's normal data handling applies to the task and its context.
