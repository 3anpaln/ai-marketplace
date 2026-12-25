# Marketplace catalog site

The catalog lives at **/catalog/** under the GitHub Pages site URL. For a project site at https://owner.github.io/repository/, open https://owner.github.io/repository/catalog/. All site links and assets use relative paths, so the same output also works at the root of a private Pages domain.

The UI follows the supplied Catalog design. It uses IBM Plex Sans and Mono, the dark and light palettes, a compact search toolbar, color-coded cards and filters, and static detail pages. The design export's sample data and browser runtime have been replaced with generated repository data and local assets.

## Build and preview

Run from this directory with Node.js 22 or newer and Git.

~~~sh
npm ci
npm test
npm run build -- --working-tree
npm run preview
~~~

Open http://127.0.0.1:4173/catalog/. This preview includes local changes and eligible untracked marketplace files. GitHub Actions uses `npm run build` to read regular files from the checked-out Git commit.

Working-tree preview links still point to the current commit on GitHub. Uncommitted documents may only be available in the preview. Set CATALOG_PREVIEW_PREFIX to /test-ai-marketplace to test the same output under a repository subpath.

The generated site is in dist/catalog/. GitHub requires the workflow entry point in .github/workflows/catalog-pages.yml. The generator, UI, dependencies, and preview server live in this directory. See the [MVP specification](../docs/marketplace-pages-mvp.md) for artifact discovery and publication rules.

## Deploy privately

Choose a private or internal project repository in a GitHub Enterprise Cloud organization. The publishing repository's read permissions determine who can access the catalog and its search index. The current public, personally owned remote is ineligible for private Pages. [GitHub Pages access control](https://docs.github.com/en/enterprise-cloud@latest/pages/getting-started-with-github-pages/about-privately-published-github-pages-sites)

1. A repository administrator confirms that the intended teams and users have read access.
2. In **Settings → Pages**, set the publishing source to **GitHub Actions** and the site visibility to **Private**. In **Settings → Environments**, allow deployment from `main` in the `github-pages` environment.
3. After confirming private visibility, set the repository Actions variable `CATALOG_PRIVATE_PAGES` to `true`. Push or merge the catalog and workflow to `main`, or run the **Marketplace catalog** workflow manually from `main` if the files are already there. The workflow checks Pages visibility before deploying. Pull requests build and validate the catalog.
4. Open the deployment URL posted by the workflow, which ends in `/catalog/`. Use a repository reader to check the catalog, a detail page, and the search index. Request all three URLs directly while signed out and as a signed-in user without read access to confirm GitHub denies access.

GitHub Pages serves a single deployment per repository. If the destination already publishes a website, incorporate the generated dist/catalog/ directory into that site's existing Pages artifact at catalog/ and apply the same private visibility check in its deployment job. The standalone catalog workflow uploads the catalog tree, a root redirect to catalog/, and its Pages marker.
