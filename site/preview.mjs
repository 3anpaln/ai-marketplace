import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { sep, resolve, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("./dist", import.meta.url));
const types = {
  ".html": "text/html; charset=utf-8", ".css": "text/css; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8", ".json": "application/json", ".woff2": "font/woff2", ".woff": "font/woff",
  ".png": "image/png", ".jpeg": "image/jpeg", ".jpg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp",
};
const port = Number(process.env.CATALOG_PREVIEW_PORT || 4173);
const prefix = process.env.CATALOG_PREVIEW_PREFIX || "";
if (prefix && !/^\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(prefix)) throw new Error("Invalid preview prefix");

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    const path = decodeURIComponent(url.pathname);
    if (path === "/" || path === prefix + "/" || path === prefix + "/catalog") {
      response.writeHead(302, { Location: prefix + "/catalog/" + url.search }).end();
      return;
    }
    if (!path.startsWith(prefix + "/catalog/")) throw new Error("Not found");
    const target = resolve(root, "." + path.slice(prefix.length) + (path.endsWith("/") ? "index.html" : ""));
    if (!target.startsWith(root + sep)) throw new Error("Not found");
    const file = await readFile(target);
    response.writeHead(200, { "Content-Type": types[extname(target)] ?? "application/octet-stream" }).end(file);
  } catch {
    response.writeHead(404).end("Not found");
  }
}).listen(port, "127.0.0.1", () => console.log("Catalog preview: http://127.0.0.1:" + port + prefix + "/catalog/"));
