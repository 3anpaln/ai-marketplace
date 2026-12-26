# SDD Engineering release rehearsal

**Status** The public release tags, stable channel, and updated catalog are live. The clean install, upgrade, exact-version rollback, and all three live Codex workflow checks passed in rehearsal. The cost experiment finished and the compact-handoff change missed the savings gate.

## Public release

| Artifact | Verified state |
| --- | --- |
| Release PR | [#5 merged into `main`](https://github.com/3anpaln/ai-marketplace/pull/5). Marketplace and catalog checks passed. |
| SDD Engineering `1.0.0` | [Public release tag](https://github.com/3anpaln/ai-marketplace/tree/sdd-engineering--v1.0.0) at `531e1eb1ee48`, the exact verified rollback commit. |
| SDD Engineering `1.1.0` | [Public release tag](https://github.com/3anpaln/ai-marketplace/tree/sdd-engineering--v1.1.0) at `2c7626b9dcc1`. The shipped workflow package trees match the tested candidate. |
| Stable channel | [Public `stable` branch](https://github.com/3anpaln/ai-marketplace/tree/stable) points to the `1.0.0` tag commit. |
| Dependency tags | [Engineering Paved Path `1.0.0`](https://github.com/3anpaln/ai-marketplace/tree/engineering-paved-path--v1.0.0), [Research Tools `1.1.0`](https://github.com/3anpaln/ai-marketplace/tree/research-tools--v1.1.0), and [Architecture Review `1.0.0`](https://github.com/3anpaln/ai-marketplace/tree/architecture-review--v1.0.0). |
| GitHub Pages | The [live SDD Engineering catalog page](https://3anpaln.github.io/ai-marketplace/catalog/plugins/sdd-engineering/) returned HTTP 200 and displayed **Published v1.1.0** and **Stable v1.0.0**. The stable badge linked to the exact manifest. [Successful deployment run](https://github.com/3anpaln/ai-marketplace/actions/runs/51979308797) |

Fresh Codex CLI profiles installed all four packages from the public `stable` branch and, separately, from the public `sdd-engineering--v1.1.0` tag. The plugin list returned the expected SDD Engineering version and all dependencies enabled in both profiles.

## Codex rehearsal

Codex CLI 0.180.0 used a fresh profile and a separate Git project containing the six Codex agents and an approved greeting fixture. No DevDigest files or Claude Code were used in this rehearsal.

| Phase | Installed SDD Engineering | Verification |
| --- | --- | --- |
| Clean install | `1.0.0` | Codex listed SDD Engineering and all three dependencies as installed and enabled. |
| Stable promotion | `1.1.0` | Marketplace upgrade returned no errors. The existing installation picked up the candidate. |
| Exact stable rollback | `1.0.0` | Marketplace upgrade returned no errors. The existing installation returned to the original release and all three dependencies remained enabled. |

A fresh Codex app-server scan at each phase found Run Plan enabled. Its installed contents matched the selected release tag, and the stable branch's tree matched that tag in each phase. See the [redacted install and activation evidence](codex-rehearsal-evidence.json).

The isolated profile completed the package transitions. Each live workflow used a fresh trusted checkout of the consuming fixture and byte-matched copies of the skills from that phase's installation. The signed-in Codex profile supplied model access. User hooks, plugins, and configured MCP integrations were disabled for the live subprocesses.

| Live workflow | Outcome |
| --- | --- |
| Clean-install `1.0.0` | Verified. AC-1 passed and the Plan Verifier observed the single UTF-8 line `Hello, engineer!`. |
| Candidate `1.1.0` | Verified. The report opened with the required Criterion, Result, and Evidence table. Its single AC-1 row showed `passed` and the observed greeting. |
| Post-rollback `1.0.0` | Verified. AC-1 passed again. The rollback tree and Run Plan SHA-256 matched the clean-install phase. |

All three Codex traces recorded Run Plan and Workflow Retrospective reads and invocations of the five named workflow agents. The [live evidence](codex-live-workflow-evidence.json) records the checks, versions, and CLI token usage. The [updated demo](./sdd-codex-rehearsal-demo.mp4) in the share package shows the live public pages alongside the verified Codex rehearsal results.

## Earlier rehearsal and remaining checks

In the earlier rehearsal, Claude Code 2.1.358 ran in a separate Git project with an isolated profile and no local DevDigest files or configuration. The project used the Git marketplace's `stable` ref for all three phases. The follow-up verified the catalog, Git artifacts, and marketplace manifests without running Claude Code.

| Check | Result | Evidence |
| --- | --- | --- |
| Clean project install | Passed | `claude plugin list --json` reported SDD Engineering `1.0.0` and all three dependencies enabled at project scope. |
| Upgrade | Passed | Marketplace refresh and `claude plugin update` moved the existing project install from `1.0.0` to `1.1.0`. |
| Exact rollback | Passed | The same commands moved the existing install back to `1.0.0`. The stable Git tree matched the `sdd-engineering--v1.0.0` tag and the cached Run Plan skill matched the tagged file. The stable branch advanced through normal Git pushes. |
| Runtime version | Passed | A fresh Claude session emitted a startup trace with the installed SDD Engineering version and registered `sdd-engineering:run-plan`. See the [redacted CLI and startup evidence](release-rehearsal-evidence.json). |
| Release tooling | Passed locally | The disposable remote initialized, promoted, and rolled back `stable`. The rollback tree matches the `1.0.0` release, and the consuming-project Git bundle verified successfully. |
| Workflow and `1.1.0` behavior | Passed in Codex | The approved live workflow passed at all three points, including the candidate evidence-table check and the post-rollback smoke. |
| Catalog | Passed and deployed | All four catalog tests and the five-plugin marketplace validator passed. The live detail page shows both versions and links to the stable manifest. |
| Cost experiment | Completed | Five baseline and five optimized workflows passed after the quota reset. Estimated API-equivalent cost per success rose **22.9%**, from **$0.1414** to **$0.1738**, including observed usage from interrupted attempts. The 150-word handoff cap could not be verified from the saved traces. [Cost report and quality gate](COST-BASELINE.md) |

## Artifacts and publication

- Marketplace source and public catalog are available at [3anpaln/ai-marketplace](https://github.com/3anpaln/ai-marketplace) and [GitHub Pages](https://3anpaln.github.io/ai-marketplace/catalog/). The checkout's `origin` uses the old `test-ai-marketplace` URL. Git resolved both repository URLs to the same default-branch commit, and Pages responded at the `ai-marketplace` URL.
- The public Codex consuming project contains the six agent configurations and the approved smoke fixture. The verified rehearsal commit is the head of `main`. The share package also includes a Git bundle of that commit. [Consuming project](https://github.com/3anpaln/sdd-codex-consumer) · [Verified commit `c342c62`](https://github.com/3anpaln/sdd-codex-consumer/commit/c342c6202640c4404218ab2c25b503e4078830db)
- After a future stable transition, dispatch the Pages workflow from `main` to refresh the displayed version. [Stable release runbook](release-process.md#restore-an-exact-release-on-the-stable-channel)

## Demo walkthrough

1. The live catalog shows Published `1.1.0` and Stable `1.0.0`. [Live catalog](https://3anpaln.github.io/ai-marketplace/catalog/plugins/sdd-engineering/)
2. GitHub shows both public release tags and the `stable` branch at the exact `1.0.0` commit. [Release tags](https://github.com/3anpaln/ai-marketplace/tags) · [Stable channel](https://github.com/3anpaln/ai-marketplace/tree/stable)
3. The video shows the public consuming project at its verified fixture commit. [Consuming-project commit](https://github.com/3anpaln/sdd-codex-consumer/commit/c342c6202640c4404218ab2c25b503e4078830db)
4. The recorded workflow evidence shows the clean install with all three dependencies enabled, the update to `1.1.0` and its passing criterion table, and the passing smoke after rollback to exactly `1.0.0`.
