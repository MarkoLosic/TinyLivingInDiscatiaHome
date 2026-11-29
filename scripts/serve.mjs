// Minimal static server for previewing the production build: `npm run preview`.
import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import zlib from "node:zlib";

const root = path.resolve(process.argv[2] ?? "build/client");
const port = Number(process.env.PORT ?? 4173);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".avif": "image/avif", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2",
  ".xml": "application/xml", ".txt": "text/plain", ".json": "application/json", ".data": "text/x-script",
};

async function tryFile(p) {
  try {
    const stat = await fs.stat(p);
    return stat.isFile() ? p : null;
  } catch {
    return null;
  }
}

http
  .createServer(async (req, res) => {
    const url = decodeURIComponent(new URL(req.url, "http://x").pathname);
    const base = path.join(root, path.normalize(url).replace(/^(\.\.[/\\])+/, ""));
    const file = (await tryFile(base)) ?? (await tryFile(path.join(base, "index.html"))) ?? (await tryFile(`${base}.html`));
    if (!file) {
      res.writeHead(404, { "content-type": types[".html"] });
      res.end(await fs.readFile(path.join(root, "404.html")).catch(() => "Not found"));
      return;
    }
    const type = types[path.extname(file)] ?? "application/octet-stream";
    const body = await fs.readFile(file);
    const compressible = /text|javascript|json|xml|svg/.test(type);
    if (compressible && /\bgzip\b/.test(req.headers["accept-encoding"] ?? "")) {
      res.writeHead(200, { "content-type": type, "content-encoding": "gzip", vary: "accept-encoding" });
      res.end(zlib.gzipSync(body));
      return;
    }
    res.writeHead(200, { "content-type": type });
    res.end(body);
  })
  .listen(port, () => console.log(`Preview: http://localhost:${port}`));
