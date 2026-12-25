import assert from "node:assert/strict";
import test from "node:test";
import { discover, isPublicPath } from "../catalog.mjs";
import { href, renderMarkdown } from "../render.mjs";
import { prepareSearch, search } from "../search.mjs";

const root = "plugins/review-kit";
const manifest = { name: "review-kit", version: "1.0.0", description: "Review Git changes.", author: { name: "Maintainer" } };
const files = new Map([
  [".claude-plugin/marketplace.json", JSON.stringify({ plugins: [{ name: "review-kit", source: "./" + root }] })],
  [".agents/plugins/marketplace.json", JSON.stringify({ plugins: [{ name: "review-kit", source: { source: "local", path: "./" + root } }] })],
  [root + "/.claude-plugin/plugin.json", JSON.stringify(manifest)],
  [root + "/plugin.json", JSON.stringify(manifest)],
  [root + "/README.md", "# Review Kit\n\nReview Git changes."],
  [root + "/skills/review/SKILL.md", "---\nname: review\ndescription: Review a diff.\n---\nUse a Git diff."],
  [root + "/skills/review/examples/example.md", "A zebra illustrates missing coverage."],
  [root + "/skills/review/fixtures/check.md", "A rhinoceros was found."],
  [root + "/agents/inspector.md", "# Inspector\n\nInspect the patch."],
  [root + "/agents/inspector/reference.txt", "Use a change log."],
  ["plugins/unlisted/README.md", "Unlisted entry."],
  ["README.md", "# Marketplace\n\nInstall a plugin."],
  ["docs/plugin-guidelines.md", "Internal contributor guide."],
  ["docs/guides/example.md", "# Example\n\nExample guide."],
]);
const read = (path) => {
  assert.ok(files.has(path), "Unexpected repository path " + path);
  return files.get(path);
};

test("discovers one shared package and assigns supporting files to the correct artifact", () => {
  const entries = discover(new Set(files.keys()), read);
  assert.deepEqual(entries.map(({ id }) => id), [
    "plugin:review-kit", "skill:review-kit/review", "agent:review-kit/inspector", "doc:README.md", "doc:docs/guides/example.md",
  ]);
  const [plugin, skill, agent] = entries;
  assert.deepEqual(plugin.clients, ["Claude Code", "Codex"]);
  assert.deepEqual(plugin.documents.map(({ path }) => path), [root + "/README.md"]);
  assert.deepEqual(skill.documents.map(({ path }) => path), [
    root + "/skills/review/SKILL.md", root + "/skills/review/examples/example.md",
  ]);
  assert.deepEqual(agent.documents.map(({ path }) => path), [
    root + "/agents/inspector.md", root + "/agents/inspector/reference.txt",
  ]);
  assert.equal(isPublicPath(root + "/docs/Internal/notes.md"), false);
});

test("rejects escaping catalog sources", () => {
  const path = ".claude-plugin/marketplace.json";
  const input = JSON.stringify({ plugins: [{ name: "review-kit", source: "../review-kit" }] });
  assert.throws(() => discover(new Set(files.keys()), (file) => file === path ? input : read(file)), /expected local source/);
});

test("ranks exact names, searches supporting docs, and keeps type hints distinct from filters", () => {
  const entries = discover(new Set(files.keys()), read).map((entry) => ({
    ...entry, documents: entry.documents.map(({ path, body }) => ({ path, text: body })),
  }));
  const records = prepareSearch(entries);
  assert.equal(search(records, "review").results[0].entry.type, "skill");
  const { results } = search(records, "I need a skill to review a Git diff");
  assert.ok(results.some(({ entry }) => entry.type === "plugin"));
  assert.deepEqual(search(records, "git diff", "skill").results.map(({ entry }) => entry.type), ["skill"]);
  const supporting = search(records, "ZEBRA").results;
  assert.equal(supporting.length, 1);
  assert.equal(supporting[0].snippet.path, root + "/skills/review/examples/example.md");
  assert.deepEqual(search(records, "rhinoceros").results, []);
});

test("renders relative detail links and keeps repository Markdown inert", () => {
  assert.equal(href("skills/review-kit/review/", "plugins/review-kit/"), "../../../plugins/review-kit/");
  const output = renderMarkdown({
    path: "README.md",
    body: "<script>alert(1)</script>\n\n[unsafe](javascript:alert%281%29)\n\n~~~sh\nprintf '<hello>'\n~~~",
  }, (target) => target.startsWith("javascript:") ? null : target, "");
  assert.doesNotMatch(output, /<script|href="javascript:/);
  assert.match(output, /data-copy-code/);
  assert.match(output, /&lt;hello&gt;/);
});
