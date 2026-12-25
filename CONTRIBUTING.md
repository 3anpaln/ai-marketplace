# Contributing

## Add or update a plugin

Read the [plugin guidelines](docs/plugin-guidelines.md) for skill authoring, packaging, and security expectations.

1. Use a lowercase, hyphen-separated ID and put the package in `plugins/<name>/`. Keep an existing plugin's ID stable.
2. Put shared instructions in `skills/<skill-name>/SKILL.md`. Start the file with YAML front matter containing a plain `name` matching the directory and a plain, single-line `description` beginning with a letter. Add the skill instructions below the front matter.
3. Add `.claude-plugin/plugin.json` for Claude Code and root `plugin.json` for Codex. Each manifest needs the plugin ID, a `MAJOR.MINOR.PATCH` version, a description, and an author name. Keep the versions equal for a shared plugin. Include a catalog entry for each manifest you ship and link to `./plugins/<name>` from that catalog. A client-specific plugin ships only the manifest and catalog entry for that client. Explain the choice in the plugin README and PR.
4. Document example usage, prerequisites, supported clients, file access, and any external calls or credentials in the plugin README. Keep runtime assets inside the package. If adding third-party material, confirm redistribution rights and include the applicable notices.
5. If a published plugin's installable content changes, bump its version in each shipped manifest. Update the root README if the change affects discovery or installation.

This starter uses bundled plugin sources and plain two-field skill front matter. Update the validator and these instructions together if the repository adopts another source type or front matter convention.

## Validate and submit

Run these commands from the repository root:

```powershell
./scripts/validate-marketplace.ps1
claude plugin validate .
```

The first command works in Windows PowerShell 5.1 and PowerShell 7. It parses the catalogs and checks names, source paths, policies, expected manifests, versions, and skill files without loading the plugins. The second command requires the Claude Code CLI.

Use the [release process](docs/release-process.md) to test an installation or update. Open a PR with the affected plugin IDs, version changes, client versions tested, results, and any permission or data-access changes. Report vulnerabilities through the [security policy](SECURITY.md).
