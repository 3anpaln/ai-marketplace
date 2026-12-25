# Marketplace maintainer guide

## Configure GitHub

- In the `main` ruleset, require pull requests and the **Validate marketplace** status check. The job is available to select after it first runs. The `.github/CODEOWNERS` file assigns the current repository owner and covers itself and the workflows. Add a second eligible owner before requiring Code Owner approval so the current owner's own PRs can receive a review. Enable stale review dismissal when requiring reviews.
- For a public repository, enable private vulnerability reporting and verify the contact route in [SECURITY.md](../SECURITY.md). Enable secret scanning and push protection where available.
- Keep PR validation read-only and free of secrets. The workflow checks committed files. Preserve that boundary when adding runtime tests that need credentials or run plugin code.

## Review plugin changes

- Confirm the correct catalogs, manifests, versions, and skill files are in the diff. Review skill instructions as well as executable code.
- For hooks, scripts, and MCP configuration, verify what runs, when it runs, what files or credentials it can access, and where it sends data. Review the exact upstream revisions and applicable licenses. Scan added fixtures and docs for credentials and private data.
- Run the PowerShell validator and `claude plugin validate .`. Use the [plugin guidelines](plugin-guidelines.md) for authoring and packaging expectations.

## Release plugins

Follow the [release process](release-process.md) for versioning, Git-based install and update tests, publication, and rollback.

## References

- [Claude Code marketplace validation](https://code.claude.com/docs/en/plugins/create-marketplace#validate-and-test)
- [Claude Code hosting and updates](https://code.claude.com/docs/en/plugins/host-marketplace)
- [OpenAI plugin packaging](https://developers.openai.com/plugins/build/plugins)
- [Codex CLI reference](https://learn.chatgpt.com/docs/cli/reference)
- [GitHub rulesets](https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/managing-rulesets/available-rules-for-rulesets)
