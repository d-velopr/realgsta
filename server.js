// REALGSTA static site server. No dependencies: `npm start` (or `node server.js`).
//
//   PORT  port to listen on            (default 8000)
//   HOST  address to bind              (default 127.0.0.1; use 0.0.0.0 to test from a phone
//                                        on the same wifi, or when a host like Render needs it)
//
// Only the public site is served: top-level *.html pages plus css/, js/ and img/.
// Everything else in the repo (README, server code, .git, tests) is a 404.

import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIRS = ["css", "js", "img"];

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/manifest+json; charset=utf-8", // only manifest.json is served
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml; charset=utf-8",
};

const SECURITY_HEADERS = {
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "X-Frame-Options": "SAMEORIGIN",
};

// Map a URL path to a file on disk, or null if it isn't part of the public site.
function resolvePublicFile(urlPath) {
  if (urlPath === "/favicon.ico") urlPath = "/img/fav/favicon.ico";
  if (urlPath.endsWith("/")) urlPath += "index.html";

  const rel = path.posix.normalize(urlPath).replace(/^\/+/, "");
  const parts = rel.split("/");
  if (parts.some((p) => p === ".." || p.startsWith("."))) return null; // traversal and dotfiles

  let file;
  if (parts.length === 1) {
    // Top-level: only pages. "/shop" serves shop.html.
    const name = parts[0].endsWith(".html") ? parts[0] : `${parts[0]}.html`;
    file = path.join(ROOT, name);
  } else if (PUBLIC_DIRS.includes(parts[0])) {
    file = path.join(ROOT, ...parts);
  } else if (parts.length === 2 && parts[1] === "index.html") {
    // "/shop/" -> shop.html
    file = path.join(ROOT, `${parts[0]}.html`);
  } else {
    return null;
  }

  // Belt and braces: the resolved path must stay inside ROOT.
  if (!file.startsWith(ROOT + path.sep)) return null;
  if (!TYPES[path.extname(file).toLowerCase()]) return null;
  return file;
}

function cacheControl(file) {
  const ext = path.extname(file).toLowerCase();
  // Pages, styles and scripts change with every edit: always revalidate (cheap, thanks to ETag).
  if ([".html", ".css", ".js", ".json"].includes(ext)) return "no-cache";
  return "public, max-age=86400";
}

function send(req, res, status, headers, body) {
  res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
  res.end(req.method === "HEAD" ? undefined : body);
}

function sendNotFound(req, res) {
  fs.readFile(path.join(ROOT, "404.html"), "utf8", (err, html) => {
    if (err) return send(req, res, 404, { "Content-Type": "text/plain; charset=utf-8" }, "Not found");
    // 404.html uses relative links; make them resolve from the site root at any URL depth.
    const body = html.replace("<head>", '<head>\n    <base href="/">');
    send(req, res, 404, {
      "Content-Type": TYPES[".html"],
      "Content-Length": Buffer.byteLength(body),
      "Cache-Control": "no-cache",
    }, body);
  });
}

function handle(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    return send(req, res, 405, { Allow: "GET, HEAD", "Content-Type": "text/plain; charset=utf-8" }, "Method not allowed");
  }

  let urlPath;
  try {
    urlPath = decodeURIComponent(new URL(req.url, "http://localhost").pathname);
  } catch {
    return send(req, res, 400, { "Content-Type": "text/plain; charset=utf-8" }, "Bad request");
  }
  if (urlPath.includes("\0")) return send(req, res, 400, { "Content-Type": "text/plain; charset=utf-8" }, "Bad request");

  const file = resolvePublicFile(urlPath);
  if (!file) return sendNotFound(req, res);

  fs.stat(file, (err, stat) => {
    if (err || !stat.isFile()) return sendNotFound(req, res);

    const etag = `W/"${stat.size.toString(16)}-${Math.floor(stat.mtimeMs).toString(16)}"`;
    const headers = {
      "Content-Type": TYPES[path.extname(file).toLowerCase()],
      "Cache-Control": cacheControl(file),
      "Last-Modified": stat.mtime.toUTCString(),
      ETag: etag,
    };
    if (req.headers["if-none-match"] === etag) return send(req, res, 304, headers);

    headers["Accept-Ranges"] = "bytes";

    // Byte ranges (one per request): iPhone Safari needs these to play video.
    let status = 200;
    let start = 0;
    let end = stat.size - 1;
    const range = req.headers.range && /^bytes=(\d*)-(\d*)$/.exec(req.headers.range.trim());
    if (range && (range[1] || range[2])) {
      if (range[1]) {
        start = Number(range[1]);
        if (range[2]) end = Math.min(Number(range[2]), stat.size - 1);
      } else {
        start = Math.max(stat.size - Number(range[2]), 0); // "bytes=-N": the last N bytes
      }
      if (start >= stat.size || start > end) {
        return send(req, res, 416, { ...headers, "Content-Range": `bytes */${stat.size}` });
      }
      status = 206;
      headers["Content-Range"] = `bytes ${start}-${end}/${stat.size}`;
    }

    headers["Content-Length"] = end - start + 1;
    res.writeHead(status, { ...SECURITY_HEADERS, ...headers });
    if (req.method === "HEAD") return res.end();
    fs.createReadStream(file, { start, end })
      .on("error", () => res.destroy())
      .pipe(res);
  });
}

export function createServer({ log = true } = {}) {
  return http.createServer((req, res) => {
    if (log) {
      const start = process.hrtime.bigint();
      res.on("finish", () => {
        const ms = Number(process.hrtime.bigint() - start) / 1e6;
        console.log(`${req.method} ${req.url} ${res.statusCode} ${ms.toFixed(1)}ms`);
      });
    }
    handle(req, res);
  });
}

// Start listening only when run directly (tests import createServer instead).
if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const port = Number(process.env.PORT) || 8000;
  const host = process.env.HOST || "127.0.0.1";
  const server = createServer();
  server.listen(port, host, () => {
    console.log(`REALGSTA running at http://${host === "0.0.0.0" ? "localhost" : host}:${port}`);
  });
  const stop = () => server.close(() => process.exit(0));
  process.on("SIGINT", stop);
  process.on("SIGTERM", stop);
}
