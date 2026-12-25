import { posix } from "node:path";
import { parse as parseYaml } from "yaml";

const idPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const excludedDirectories = new Set(["scripts", "hooks", "tests", "fixtures", "node_modules", "vendor", "dist", "build", "internal"]);
const excludedFiles = new Set(["agents.md", "contributing.md", "security.md"]);
const clients = [
  { label: "Claude Code", catalog: ".claude-plugin/marketplace.json", manifest: ".claude-plugin/plugin.json" },
  { label: "Codex", catalog: ".agents/plugins/marketplace.json", manifest: "plugin.json" },
];

export function isPublicPath(path) {
  const parts = path.split("/");
  const file = parts.at(-1).toLowerCase();
  return parts.every((part) => part && !part.startsWith(".") && !part.includes("\\")) &&
    !parts.slice(0, -1).some((part) => excludedDirectories.has(part.toLowerCase())) &&
    !excludedFiles.has(file);
}

const isText = (path) => /\.(?:md|txt)$/.test(path);
const asString = (value) => typeof value === "string" ? value.trim() : "";
const fail = (path, message) => { throw new Error(path + ": " + message); };

export function splitFrontMatter(raw, path) {
  const text = raw.replace(/^\uFEFF/, "").replaceAll("\r\n", "\n");
  if (!text.startsWith("---\n")) return { metadata: {}, body: text };
  const end = /\n(?:---|\.\.\.)(?:\n|$)/.exec(text.slice(3));
  if (!end) return fail(path, "unclosed YAML front matter");
  try {
    const metadata = parseYaml(text.slice(4, end.index + 3)) ?? {};
    if (typeof metadata !== "object" || Array.isArray(metadata)) throw new Error("expected a mapping");
    return { metadata, body: text.slice(3 + end.index + end[0].length).trimStart() };
  } catch (error) {
    return fail(path, error.message);
  }
}

export function discover(paths, readText) {
  const entries = [];
  const packages = new Map();
  const eligible = [...paths].filter(isPublicPath).sort();
  const documents = (files) => files.map((path) => ({ path, body: readText(path) }));
  const readObject = (path) => {
    try {
      const value = JSON.parse(readText(path));
      if (!value || typeof value !== "object" || Array.isArray(value)) throw new Error("expected a JSON object");
      return value;
    } catch (error) {
      return fail(path, error.message);
    }
  };

  for (const client of clients) {
    const catalog = readObject(client.catalog);
    if (!Array.isArray(catalog.plugins)) fail(client.catalog, "plugins must be an array");
    const seen = new Set();
    for (const item of catalog.plugins) {
      const id = asString(item?.name);
      if (!idPattern.test(id) || seen.has(id)) fail(client.catalog, "invalid or duplicate plugin ID " + id);
      seen.add(id);
      const source = client.label === "Codex" && item?.source?.source === "local" ? item.source.path : item?.source;
      const root = "plugins/" + id;
      if (source !== "./" + root || (client.label === "Codex" && item?.source?.source !== "local")) {
        fail(client.catalog, "expected local source ./" + root);
      }
      const manifestPath = root + "/" + client.manifest;
      const manifest = readObject(manifestPath);
      if (manifest.name !== id || !/^\d+\.\d+\.\d+$/.test(asString(manifest.version)) ||
          !asString(manifest.description) || !asString(manifest.author?.name)) {
        fail(manifestPath, "invalid name, version, description, or author");
      }
      if (!packages.has(id)) packages.set(id, []);
      packages.get(id).push({ client, item, manifest, manifestPath });
    }
  }

  for (const [id, metadata] of packages) {
    const root = "plugins/" + id;
    const packageFiles = eligible.filter((path) => path.startsWith(root + "/"));
    const primary = metadata.find(({ client }) => client.label === "Codex") ?? metadata[0];
    const version = primary.manifest.version;
    if (metadata.some(({ manifest }) => manifest.version !== version)) fail(root, "client manifest versions differ");
    const packageDocs = packageFiles.filter((path) => {
      const relative = path.slice(root.length + 1);
      return /^(?:README|CHANGELOG|COMPATIBILITY)\.md$/.test(relative) ||
        (/^(?:docs|examples|references)\//.test(relative) && isText(relative));
    });
    if (packageDocs.includes(root + "/README.md")) {
      packageDocs.splice(packageDocs.indexOf(root + "/README.md"), 1);
      packageDocs.unshift(root + "/README.md");
    }
    const displayName = (manifest) => asString(manifest.extensions?.["com.openai"]?.interface?.displayName) ||
      asString(manifest.displayName);
    const plugin = {
      id: "plugin:" + id, type: "plugin", name: id,
      title: displayName(primary.manifest) || metadata.map(({ manifest }) => displayName(manifest)).find(Boolean) || id,
      summary: primary.manifest.description,
      keywords: [...new Set(metadata.flatMap(({ item, manifest }) => [
        ...(Array.isArray(manifest.keywords) ? manifest.keywords : []), item.category,
      ]).map(asString).filter(Boolean))],
      version, author: primary.manifest.author.name, clients: metadata.map(({ client }) => client.label),
      route: "plugins/" + id + "/", source: packageDocs[0] === root + "/README.md" ? packageDocs[0] : primary.manifestPath,
      documents: documents(packageDocs), mediaRoot: root,
      catalogText: metadata.map(({ item }) => asString(item.description)).filter(Boolean).join(" "),
    };
    entries.push(plugin);

    const skillPrefixes = new Set(packageFiles.flatMap((path) => {
      const match = /^skills\/([^/]+)\//.exec(path.slice(root.length + 1));
      return match ? [root + "/skills/" + match[1] + "/"] : [];
    }));
    for (const prefix of skillPrefixes) {
      const source = prefix + "SKILL.md";
      const name = prefix.split("/").at(-2);
      const { metadata: info, body } = splitFrontMatter(readText(source), source);
      if (!idPattern.test(name) || info.name !== name || !asString(info.description)) {
        fail(source, "expected a matching skill name and a description");
      }
      entries.push({
        id: "skill:" + id + "/" + name, type: "skill", name, title: name, summary: info.description,
        keywords: [], parent: plugin.id, clients: plugin.clients, route: "skills/" + id + "/" + name + "/", source,
        documents: [{ path: source, body }, ...documents(packageFiles.filter((path) => (
          path.startsWith(prefix) && path !== source && isText(path)
        )))], mediaRoot: root,
      });
    }

    for (const source of packageFiles.filter((path) => /^agents\/[^/]+\.md$/.test(path.slice(root.length + 1)))) {
      const name = posix.basename(source, ".md");
      const { metadata: info, body } = splitFrontMatter(readText(source), source);
      if (!idPattern.test(name) || ["name", "description"].some((key) => key in info && typeof info[key] !== "string")) {
        fail(source, "expected a kebab-case agent filename and string name/description fields");
      }
      const prefix = root + "/agents/" + name + "/";
      entries.push({
        id: "agent:" + id + "/" + name, type: "agent", name, title: asString(info.name) || name,
        summary: asString(info.description) || firstParagraph(body), keywords: [], parent: plugin.id,
        clients: plugin.clients.filter((client) => client === "Claude Code"),
        route: "agents/" + id + "/" + name + "/", source, mediaRoot: root,
        documents: [{ path: source, body }, ...documents(packageFiles.filter((path) => path.startsWith(prefix) && isText(path)))],
      });
    }
  }

  for (const source of eligible.filter((path) => path === "README.md" || /^docs\/(?:guides|examples)\/.+\.md$/.test(path))) {
    const { body } = splitFrontMatter(readText(source), source);
    const name = posix.basename(source, ".md");
    entries.push({
      id: "doc:" + source, type: "doc", name, title: plainText(/^#\s+(.+)$/m.exec(body)?.[1] ?? "") || name,
      summary: firstParagraph(body), keywords: [], source,
      route: source === "README.md" ? "docs/readme/" : source.slice(0, -3) + "/",
      documents: [{ path: source, body }], mediaRoot: source === "README.md" ? null : source.split("/").slice(0, 2).join("/"),
    });
  }

  const ids = new Set();
  const routes = new Set();
  const owners = new Set();
  for (const entry of entries) {
    const route = entry.route.normalize("NFC").toLowerCase();
    if (ids.has(entry.id) || routes.has(route)) fail(entry.source, "duplicate result ID or route");
    ids.add(entry.id);
    routes.add(route);
    for (const { path } of entry.documents) {
      if (owners.has(path)) fail(path, "content has more than one owner");
      owners.add(path);
    }
  }
  return entries;
}

function firstParagraph(body) {
  const paragraph = body.replaceAll("\r\n", "\n").split(/\n\s*\n/).find((part) => /^[\p{L}\p{N}]/u.test(part.trim()));
  return plainText(paragraph ?? "").slice(0, 200);
}

function plainText(markdown) {
  return markdown.replace(/!?\[([^\]]+)\]\([^)]+\)/g, "$1").replace(/[`*_]/g, "")
    .replace(/\s+/g, " ").trim();
}
