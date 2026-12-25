# Marketplace discovery on GitHub Pages

## Goal and scope

Users can search the marketplace by task or artifact name, browse results by type, and open a shareable page with instructions and a source link. GitHub Actions builds the catalog and search index from the repository. GitHub Pages serves the site, and the browser searches the index without a runtime API, backend, or credentials.

The MVP includes plugins, skills, agents, and standalone user guides and examples. “Repository-wide” means every eligible artifact and user-facing document in the checked-out revision, as defined below.

The site is restricted to people with read access to the marketplace repository. This applies to the catalog, detail pages, search index, and published supporting assets.

The catalog is isolated under `catalog/` on the published site. Its source project lives in [`site/`](../site/README.md). Relative links support repository project URLs and private Pages domains. If the destination has an existing site, its Pages build includes the generated catalog subdirectory in the same deployment.

## Verified repository layout

The `main` checkout tracks both marketplace catalogs, one package, and one skill. The existing marketplace validator passed for one plugin.

| Path | Role |
| --- | --- |
| [`.claude-plugin/marketplace.json`](../.claude-plugin/marketplace.json) | Claude Code catalog. The `source` field is a local path string. |
| [`.agents/plugins/marketplace.json`](../.agents/plugins/marketplace.json) | Codex catalog. The `source` object has `source: "local"` and a `path`. |
| [`plugins/review-tools/.claude-plugin/plugin.json`](../plugins/review-tools/.claude-plugin/plugin.json) and [`plugins/review-tools/plugin.json`](../plugins/review-tools/plugin.json) | Client manifests for the same `review-tools` package. Both catalogs point to `./plugins/review-tools`. |
| [`plugins/review-tools/skills/review-changes/SKILL.md`](../plugins/review-tools/skills/review-changes/SKILL.md) | Shared `review-changes` skill. Its YAML front matter supplies its name and description. |
| [`plugins/review-tools/README.md`](../plugins/review-tools/README.md) | Package usage and prerequisites. |
| [`README.md`](../README.md) | Marketplace installation and update guide. |
| [`.github/workflows/validate.yml`](../.github/workflows/validate.yml) and [`scripts/validate-marketplace.ps1`](../scripts/validate-marketplace.ps1) | Existing PR and `main` validation. |
| [`docs/plugin-guidelines.md`](plugin-guidelines.md) | Documents Claude Code's optional package-level `agents/*.md` convention. The checkout currently has zero agent definitions. |

## Discovery and ownership

Use repository-relative paths with forward slashes. Match the paths and extensions below case-sensitively. Read only regular files from the Git snapshot being built. The two catalog files and corresponding plugin manifests are structured discovery inputs. They are parsed and projected into catalog fields.

| Result type | Discovery rule | Identity and URL relative to the site base |
| --- | --- | --- |
| Plugin | Take the union of local entries from the two catalogs. Each entry must point to `./plugins/<id>` and have its corresponding client manifest. Use the package ID and canonical path to combine entries for a shared package. Client support on this record comes from the catalog entries. Unlisted packages are outside the published catalog. | `plugin:<id>` → `plugins/<id>/` |
| Skill | For each listed package, discover `plugins/<id>/skills/<skill>/SKILL.md` exactly one directory below `skills/`. Use the directory name as the ID and the validated YAML name and description as metadata. Attach the skill to its parent plugin. | `skill:<id>/<skill>` → `skills/<id>/<skill>/` |
| Agent | For each listed package, discover direct Markdown files at `plugins/<id>/agents/<agent>.md`. Require a lowercase, hyphen-separated file stem. Accept optional YAML `name` and `description` string fields. Fall back to the stem for the title and the first nonempty prose paragraph for the summary. Attach the agent to its parent plugin and show Claude Code compatibility when that client lists the package. A matching agent in a Codex-only package is discoverable with compatibility unspecified until the repository defines a Codex agent convention. | `agent:<id>/<agent>` → `agents/<id>/<agent>/` |
| Docs & examples | Discover root `README.md` and Markdown files recursively under `docs/guides/` or `docs/examples/`. These two directories are the MVP convention for future standalone user content. Use the first level-one heading or the filename stem as title and the first nonempty prose paragraph as summary. | `doc:<repository-relative path>` → `docs/readme/` for root README and `docs/<guides-or-examples>/<relative path without .md>/` for the rest |

Plugin metadata comes from the corresponding manifests. For a shared plugin, use the root Codex manifest as the primary source for title and description and fall back to the Claude manifest. Use the manifest's display name when available, then the manifest name. Union manifest keywords and index any catalog category and catalog description. Keep version tied to the validated manifests. Only explicitly selected metadata fields enter the generated catalog.

### Supporting text

- Package-level `README.md`, `CHANGELOG.md`, and `COMPATIBILITY.md`, plus recursive `.md` and `.txt` files inside the package's `docs/`, `examples/`, and `references/` directories, belong to that plugin.
- Within a discovered skill directory, recursively include `.md` and `.txt` supporting files under that directory. The skill owns them. Within `agents/`, the definition belongs to its agent, and any recursive `.md` and `.txt` files under `agents/<agent>/` belong to that agent when the matching definition exists.
- Each supporting file has one owner. It contributes searchable text and a source path to that record. Child skill and agent bodies are indexed only for the child cards. Plugin pages link to their children.
- Missing optional docs or summaries are allowed. A malformed catalog, missing required manifest or skill definition, rejected source path, invalid agent metadata, or duplicate ID or generated route fails the build with the file path and reason.

### Exclusions and publishing boundary

The discovery and supporting-text rules form an allowlist. Apply these exclusions before reading eligible content or emitting public files.

1. Skip paths outside the repository, symbolic links, junctions, submodules, and ignored or untracked working-tree files. Skip hidden path components except the exact catalog and manifest inputs in the layout table and their corresponding manifests for other listed packages.
2. Skip files under directory components named `scripts`, `hooks`, `tests`, `fixtures`, `node_modules`, `vendor`, `dist`, `build`, or `internal`. Skip files named `AGENTS.md`, `CONTRIBUTING.md`, or `SECURITY.md`, and files whose name starts with `.env`. Apply these exclusion name comparisons case-insensitively.
3. Exclude all other paths and file formats by default. In the current tree this excludes `.github/`, `.idea/`, root maintainer and release docs, `docs/plugin-guidelines.md`, and this specification. It also excludes executable source, hooks and MCP configuration, arbitrary JSON and YAML, and binary files from search and document rendering.
4. Publish generated pages, the generated search index, and site assets. Source images referenced by included documents may be copied only if they are regular `.png`, `.jpg`, `.jpeg`, `.gif`, or `.webp` files under that document's owning package or standalone guide/example tree and pass the path exclusions. They are absent from the text index. Disable raw HTML in repository Markdown and drop unsafe URL schemes. Render code blocks as text. Resolve links to included documents locally and link to the checked-out GitHub revision for explicitly linked repository files outside the published set.

Treat every byte in the Pages artifact, including the index and supporting excerpts, as visible to repository readers. GitHub serves those files through a privately published project site. Use a private or internal repository in an eligible GitHub Enterprise Cloud organization, with repository read permissions matching the intended audience. [GitHub Pages access control](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites)

**Launch blocker.** The current remote, [`3anpaln/test-ai-marketplace`](https://github.com/3anpaln/test-ai-marketplace), is public and personally owned. A repository administrator must designate an eligible organization repository as the marketplace source and verify that private Pages is available there before enabling deployment. Use that repository's permissions and actual Pages URL for launch, and generate source links against that repository. Keep deployment disabled until the prerequisite is met.

## Search and result cards

- Accept artifact names and natural task phrases in one input. Match case-insensitively. Normalize Unicode, split on whitespace and punctuation including hyphens, underscores, and slashes, and retain normalized full names for exact-name matching. Drop common English filler words from task phrases. If there are no substantive terms, show browse results. Singular and plural artifact type words in a mixed query are ranking hints. A query consisting solely of a type word browses that type unless an explicit filter is selected.
- Include every record that matches at least one substantive token. Rank exact normalized names and identifiers first, followed by title and keyword matches, then summary and body matches. Within a field tier, prefer more distinct matching terms, then the record's agreement with the type hint, then title and stable ID. For example, `I need a skill to review a Git diff` surfaces `review-changes` while keeping matching plugin and guide cards eligible.
- Offer one selectable type filter with **All**, **Plugins**, **Skills**, **Agents**, and **Docs & examples**. Apply it to search and browse results. Include the total result count and paginate. With an empty query, order by title and stable ID. Put the query, active filter, and page in URL parameters, and reset to page one when query or filter changes.
- Show one card per result ID with title, type, summary when available, and an excerpt highlighted from the strongest matching field or file. Name the matched file when the excerpt comes from supporting text. Show the parent plugin on skill and agent cards. The title opens the corresponding detail page.
- Provide a browse state, a zero-results state that offers to clear filters or edit the query, and a load-error state with retry and a repository link. Support keyboard navigation, visible focus, and accessible status updates when the result count changes.

## Detail pages

Generate a real `index.html` at each detail route so links can be opened or refreshed on the Pages project URL. Use the configured Pages base path for routes, static assets, and index requests.

- Every page shows the title, type, available summary, and source link pinned to the build revision. Render the main README, definition, or guide and make published supporting text reachable from its owner.
- Plugin pages show listed clients, version, documented installation and prerequisites, and links to child skills and agents. Skill and agent pages show their instructions and a parent plugin link. Guides and examples show the source document.
- Offer copy controls for documented commands and usage snippets when present. Preserve the search URL when returning to results after navigating from the catalog. Use the main catalog as the return destination for direct visits.

## GitHub Actions build and deployment

1. **Validate pull requests.** Keep the existing **Validate marketplace** job. Add a Pages build check that runs with read-only repository access and builds the site from the PR checkout. The check runs the marketplace validator, verifies discovery and ownership, and checks route uniqueness, generated links and assets, and index/page consistency. A PR build does not publish.
2. **Build from `main`.** Trigger publication on pushes to `main` and allow a manual rerun from `main`. Use the same validation and generator as the PR check. Produce a static catalog, index, and detail pages from one commit. Include its SHA in build metadata and use it in GitHub source links. Serve the same version of the index and pages, with a content-versioned index asset to prevent stale results pointing to changed pages.
3. **Deploy the validated artifact.** Use GitHub Actions as the Pages publishing source. The [Pages workflow](../.github/workflows/catalog-pages.yml) uses `actions/upload-pages-artifact` and `actions/deploy-pages`. Limit publication to `main`, require repository opt-in, and verify private Pages visibility before deploying. Use the `github-pages` environment and grant `pages: write` and `id-token: write` only to the deployment job. Serialize production deployments. A failed build never uploads a deployable artifact or replaces the published site. [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
4. **Verify after deployment.** Using an account with repository read access, open the catalog and a detail URL under the configured site base. Confirm a known search returns the expected cards and that source links identify the deployed revision. In a signed-out session and with a signed-in account lacking repository access, request the catalog, a detail URL, and the search index URL directly. Each request must require sign-in or deny access without serving the content.

## Acceptance criteria

| Scenario | Expected result |
| --- | --- |
| Build from the verified repository layout | One plugin card for `review-tools` listing both clients, one skill card for `review-changes`, one Docs & examples card for root `README.md`, and zero agent cards. |
| Add a supported `agents/<agent>.md` to a listed package | One agent card and detail page appear, with a parent link. The parent page links to the new agent. |
| Add a matching phrase only to a skill's supporting Markdown file | Exactly one result from that skill with a source excerpt from the supporting file. The parent plugin does not inherit the match. |
| Add a matching phrase only to a test fixture, an unlisted package, or a maintainer doc | No result, excerpt, or published asset contains that fixture or document. |
| Search the exact name `review-changes` or enter `I need a skill to review a Git diff` | The exact-name result ranks first. The task phrase returns the skill, and selecting **Skills** shows only skill results. |
| Share a filtered URL, navigate Back from a result, or refresh a detail page | The state or page is restored under the GitHub Pages base path. |
| Request the site or the search index directly with and without repository read access | A repository reader can load both. A signed-out visitor or a signed-in account without read access receives a sign-in prompt or access denial. |
| Add a future guide under `docs/guides/` | The next validated deployment includes a guide card and detail page, and the guide is searchable. |
| Remove an eligible item or introduce invalid metadata | A valid removal deletes the associated card, page, and index entry together. Invalid metadata fails the build before publication. |

## Deferred

Curated task collections, automatic related results, bookmarks, release feeds, semantic search, and user accounts. After launch, representative real queries can help assess what users call a task and whether the available descriptions and keywords support discovery.
