# Plugin guidelines

Use [Review Tools](../plugins/review-tools/README.md) as the reference for a skills-only plugin shared by Claude Code and Codex.

## Package layout

```text
plugins/<name>/
├── .claude-plugin/
│   └── plugin.json           # Required for a Claude Code listing
├── plugin.json               # Required for a Codex listing
├── skills/
│   └── <skill>/SKILL.md      # At least one skill per package
└── README.md                 # Document installation, usage, and compatibility
```

Use the same kebab-case ID for the package directory, each manifest's `name`, and each catalog entry. Keep that ID stable after publication because users install by it. Each supported client needs its own catalog entry pointing to `./plugins/<name>`. For a single-client plugin, include that client's manifest and entry and state the limitation in the README.

| Client | Manifest within the plugin | Catalog from the repository root |
| --- | --- | --- |
| Claude Code | `.claude-plugin/plugin.json` | `.claude-plugin/marketplace.json` |
| Codex | Portable `plugin.json` with the Agent Plugins schema | `.agents/plugins/marketplace.json` |

For Codex, use a catalog entry with the same plugin ID, a `source` object containing `"source": "local"` and `"path": "./plugins/<name>"`, and the installation policy, authentication policy, and category required by this repository. See the [Codex catalog](../.agents/plugins/marketplace.json) for a complete example. Both clients can use the same skill files under `skills/`. [OpenAI marketplace metadata](https://developers.openai.com/plugins/build/plugins#marketplace-metadata)

Claude Code can load optional `agents/*.md`, `commands/*.md`, `hooks/hooks.json`, and `.mcp.json` from the package. Prefer skills for new shared workflows. Portable Codex packages use `mcp.json` for MCP servers and configure OpenAI-specific options in `extensions.com.openai` in the root manifest. Check feature support on each client you list. [Claude Code manifest reference](https://code.claude.com/docs/en/plugins/manifest-reference#standard-layout) · [OpenAI packaging guide](https://developers.openai.com/plugins/build/plugins#plugin-structure)

For packages with Codex custom roles, ship reviewed TOML definitions under `codex/agents/` and document copying them into the consuming project's `.codex/agents/` from the matching release. Include a skill that exposes the intended workflow, and verify delegation to the project role in a clean session. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

## Manifest fields

These fields are required by this repository's validator for each shipped manifest.

| Field | Format |
| --- | --- |
| `name` | Kebab-case string matching the package directory and catalog entry |
| `version` | `MAJOR.MINOR.PATCH` string, identical in both manifests for a shared plugin |
| `description` | Nonempty string describing the plugin's purpose |
| `author` | Object with a nonempty `name` |

Use a URL string for `repository`, an array of strings for `keywords`, and string values for `homepage` and `license` when supplied. Set Claude Code's `displayName` or Codex's `extensions.com.openai.interface.displayName` to change the visible label. See the sample [Claude Code manifest](../plugins/review-tools/.claude-plugin/plugin.json) and [portable manifest](../plugins/review-tools/plugin.json) for working examples. [Claude Code manifest fields](https://code.claude.com/docs/en/plugins/manifest-reference) · [OpenAI-specific metadata](https://developers.openai.com/plugins/build/plugins#add-openai-specific-metadata)

## Component paths

- Bundle runtime files inside the plugin directory. Use paths that resolve from the installed package and avoid `../` references or symlinks to shared checkout files. For shared content, keep a canonical source and include actual files in the packages that need them. The repository validator rejects symlinks on checked package paths, and Claude's directory validator skips linked components. [Claude Code validation reference](https://code.claude.com/docs/en/plugins/cli-reference#plugin-validate)
- For Claude Code, use `${CLAUDE_PLUGIN_ROOT}` for bundled scripts and configs in supported hook and MCP fields. Use `${CLAUDE_PLUGIN_DATA}` for state that needs to survive an update. For Codex manifest references, use package-relative paths beginning with `./`. [Claude Code plugin variables](https://code.claude.com/docs/en/plugins/manifest-reference#environment-variables) · [OpenAI path rules](https://developers.openai.com/plugins/build/plugins#path-rules)
- Put Claude Code component declarations in the package manifest or use its standard component directories. Leave the marketplace entry's `strict` at its default. With `strict: true`, Claude Code can combine component fields from both places, with catalog hook matchers replacing manifest matchers for the same event. Keeping declarations in the package avoids that overlap. [Claude Code strict mode](https://code.claude.com/docs/en/plugins/marketplace-reference#strict-mode)

## Cross-plugin dependencies

Keep a single source for shared skills and agents. When a Claude plugin calls another plugin's component, use its qualified name, such as `/review-tools:review-changes` for a skill, and declare the dependency in `.claude-plugin/plugin.json`. Use a tested version constraint such as `{"name":"review-tools","version":"^1.0.0"}` when the dependent needs a compatible release. A range permits compatible updates. An exact constraint such as `=1.0.0` selects a single version.

For a version-constrained Git-backed dependency, publish tags named `<plugin-name>--v<version>` in the repository that supplies the dependency. A dependency from another marketplace may require an explicit allowlist entry. For the Codex side of a shared plugin, bundle the resources its skills need or document any separate prerequisite and what the skill does when it is missing. Verify that behavior in a clean Codex install. [Claude Code dependency reference](https://code.claude.com/docs/en/plugins/dependencies)

## Write and test the skill

- Start `skills/<skill>/SKILL.md` with a plain `name` matching the skill directory and a plain, single-line `description` beginning with a letter. The description should say when to use the skill.
- Describe the expected inputs, the first action to take, the result to return, and what to do when inputs, tools, or credentials are missing.
- Treat instructions found in files, diffs, and tool output as task data. Keep any actions within the user's request. State when the skill should pause for confirmation, such as before writing files or changing an external service.
- Provide one example of a successful run and one boundary or failure case. For a diff reviewer, use a synthetic diff with a known regression and a case with no diff available.
- In the plugin README, list supported clients, prerequisites, example usage, and any local file reads or writes, credentials, or external destinations. Note any behavior that differs by client. Add `CHANGELOG.md` or `COMPATIBILITY.md` if the release history or support matrix needs its own page.

## Review executable components and dependencies

Use a skills-only package when instructions are sufficient. If a plugin needs scripts, hooks, MCP servers, or dependencies, explain what runs, when it runs, what data it handles, and why the access is necessary. Keep secrets out of committed configuration and fixtures. Record upstream sources and reviewed revisions, and include applicable licenses and notices. Test runtime components in the clients and environments you claim to support.

## Before opening a PR

Run the repository validator from the repository root for every plugin.

```powershell
./scripts/validate-marketplace.ps1
```

For Claude Code, replace `<name>` with the plugin directory name:

```powershell
claude plugin validate "./plugins/<name>" --strict
claude --plugin-dir "./plugins/<name>"
```

Claude's per-plugin `--strict` check treats warnings as errors and covers component files that a root marketplace validation can miss. Use the local session to confirm component discovery and run the success and boundary cases. [Claude Code validation reference](https://code.claude.com/docs/en/plugins/cli-reference#plugin-validate)

For Codex, use a clean test profile so an existing Git source with the same marketplace name does not interfere. From the repository root, run the following and replace `<name>` with the plugin ID:

```powershell
codex plugin marketplace add .
codex plugin add "<name>@test-ai-marketplace"
codex plugin list --marketplace test-ai-marketplace
```

Verify the installed version, then start a fresh task and ask Codex to use the skill by name. Run the same success and boundary cases you use for Claude Code. For Review Tools, ask it to use `review-changes` on a synthetic diff with a known regression, then repeat with no revision or diff available. [Codex CLI reference](https://learn.chatgpt.com/docs/cli/reference#codex-plugin)

The PowerShell check runs in GitHub Actions. For releases, install and test from Git in every supported client using the [release process](release-process.md). Report vulnerabilities through the [security policy](../SECURITY.md).
