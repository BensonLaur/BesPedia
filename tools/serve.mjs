import { createReadStream, promises as fs } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const projectRoot = process.cwd();
const requestedPort = Number.parseInt(process.argv[2] ?? "4173", 10);
const port = Number.isFinite(requestedPort) ? requestedPort : 4173;

const contentTypes = new Map([
  [".css", "text/css; charset=utf-8"],
  [".html", "text/html; charset=utf-8"],
  [".js", "text/javascript; charset=utf-8"],
  [".json", "application/json; charset=utf-8"],
  [".md", "text/markdown; charset=utf-8"],
  [".svg", "image/svg+xml"]
]);

function resolveRequestPath(requestUrl) {
  const url = new URL(requestUrl ?? "/", "http://127.0.0.1");
  const decodedPath = decodeURIComponent(url.pathname);
  const candidate = path.resolve(projectRoot, `.${decodedPath}`);
  const relative = path.relative(projectRoot, candidate);

  if (relative.startsWith("..") || path.isAbsolute(relative)) {
    return null;
  }

  return candidate;
}

const server = createServer(async (request, response) => {
  try {
    let filePath = resolveRequestPath(request.url);
    if (!filePath) {
      response.writeHead(403).end("Forbidden");
      return;
    }

    const initialStat = await fs.stat(filePath);
    if (initialStat.isDirectory()) {
      filePath = path.join(filePath, "index.html");
    }

    const fileStat = await fs.stat(filePath);
    if (!fileStat.isFile()) {
      response.writeHead(404).end("Not found");
      return;
    }

    response.writeHead(200, {
      "Content-Type": contentTypes.get(path.extname(filePath).toLowerCase()) ?? "application/octet-stream",
      "Cache-Control": "no-store"
    });
    createReadStream(filePath).pipe(response);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    response.end("页面不存在");
  }
});

server.listen(port, "127.0.0.1", () => {
  console.log(`BesPedia 已启动：http://127.0.0.1:${port}/`);
  console.log("按 Ctrl+C 停止预览。");
});
