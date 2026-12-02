import http from "node:http";
import fs from "node:fs/promises";
import path from "node:path";
import { execFile } from "node:child_process";

const DIST_DIR = path.resolve("dist");
const PORT = Number(process.env.PORT || 4173);

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".mjs": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
};

function runBuild() {
  return new Promise((resolve, reject) => {
    execFile(process.execPath, ["scripts/build.mjs"], (err, stdout, stderr) => {
      if (stdout) process.stdout.write(stdout);
      if (stderr) process.stderr.write(stderr);
      if (err) reject(err);
      else resolve();
    });
  });
}

async function resolveFile(urlPathname) {
  const cleanPath = decodeURIComponent(urlPathname.split("?")[0]);
  const safePath = path.normalize(cleanPath).replace(/^(\.\.[/\\])+/, "");
  const fullPath = path.join(DIST_DIR, safePath);

  try {
    const stat = await fs.stat(fullPath);
    if (stat.isDirectory()) {
      return path.join(fullPath, "index.html");
    }
    return fullPath;
  } catch {
    const asHtml = path.join(DIST_DIR, safePath, "index.html");
    try {
      await fs.access(asHtml);
      return asHtml;
    } catch {
      return null;
    }
  }
}

await runBuild();

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url || "/", `http://localhost:${PORT}`);

  // Local stub mirror for Vercel Function /api/contact during static preview
  if (url.pathname === "/api/contact" && req.method === "POST") {
    let raw = "";
    for await (const chunk of req) raw += chunk;
    try {
      const mod = await import("../api/contact.js");
      const mockReq = {
        method: "POST",
        headers: req.headers,
        body: raw ? JSON.parse(raw) : {},
      };
      const mockRes = {
        statusCode: 200,
        headers: { "Content-Type": "application/json; charset=utf-8" },
        setHeader(k, v) {
          this.headers[k] = v;
        },
        status(code) {
          this.statusCode = code;
          return this;
        },
        json(payload) {
          res.writeHead(this.statusCode, this.headers);
          res.end(JSON.stringify(payload));
        },
      };
      await mod.default(mockReq, mockRes);
      return;
    } catch {
      res.writeHead(400, { "Content-Type": "application/json; charset=utf-8" });
      res.end(JSON.stringify({ ok: false, error: "Invalid JSON payload" }));
      return;
    }
  }

  const filePath = await resolveFile(url.pathname);
  if (!filePath) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("404 Not Found");
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || "application/octet-stream";
  const content = await fs.readFile(filePath);
  res.writeHead(200, {
    "Content-Type": contentType,
    "X-Robots-Tag": "noindex, nofollow",
  });
  res.end(content);
});

server.listen(PORT, "127.0.0.1", () => {
  process.stdout.write(`dokma.vn dev server running at http://127.0.0.1:${PORT}\n`);
});
