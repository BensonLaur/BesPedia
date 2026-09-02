import { promises as fs } from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const ignoredDirectories = new Set([".git", "node_modules"]);

async function collectHtmlFiles(directory) {
  const entries = await fs.readdir(directory, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (ignoredDirectories.has(entry.name)) {
      continue;
    }

    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      files.push(...await collectHtmlFiles(fullPath));
    } else if (entry.isFile() && entry.name.endsWith(".html")) {
      files.push(fullPath);
    }
  }

  return files;
}

function lineNumberAt(text, index) {
  return text.slice(0, index).split("\n").length;
}

async function pathExists(targetPath) {
  try {
    await fs.access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function checkHtml(filePath) {
  const text = await fs.readFile(filePath, "utf8");
  const relativePath = path.relative(projectRoot, filePath).replaceAll("\\", "/");
  const errors = [];

  const requiredPatterns = [
    [/^<!doctype html>/i, "缺少 <!doctype html>"],
    [/<html[^>]+lang="zh-CN"/i, "缺少 lang=\"zh-CN\""],
    [/<meta[^>]+name="viewport"/i, "缺少 viewport meta"],
    [/<title>[^<]+<\/title>/i, "缺少页面标题"],
    [/<meta[^>]+name="description"/i, "缺少页面 description"]
  ];

  for (const [pattern, message] of requiredPatterns) {
    if (!pattern.test(text)) {
      errors.push(message);
    }
  }

  if (/<(?:script|img|source)[^>]+src="https?:\/\//i.test(text)
      || /<link[^>]+href="https?:\/\//i.test(text)) {
    errors.push("包含远端运行资源，页面必须可离线阅读");
  }

  if (/\b(?:fetch|XMLHttpRequest|WebSocket)\s*\(/.test(text)) {
    errors.push("包含运行时网络请求");
  }

  const ids = new Map();
  for (const match of text.matchAll(/\bid="([^"]+)"/g)) {
    const id = match[1];
    if (ids.has(id)) {
      errors.push(`重复 id \"${id}\"，位于第 ${lineNumberAt(text, match.index)} 行`);
    }
    ids.set(id, match.index);
  }

  for (const match of text.matchAll(/\bhref="([^"]+)"/g)) {
    const href = match[1];
    if (href.startsWith("http://") || href.startsWith("https://")
        || href.startsWith("mailto:") || href.startsWith("#")) {
      continue;
    }

    const pathname = decodeURIComponent(href.split("#", 1)[0].split("?", 1)[0]);
    if (!pathname) {
      continue;
    }

    let targetPath = path.resolve(path.dirname(filePath), pathname);
    if (pathname.endsWith("/")) {
      targetPath = path.join(targetPath, "index.html");
    }

    if (!await pathExists(targetPath)) {
      errors.push(`本地链接不存在：${href}`);
    }
  }

  return { relativePath, errors };
}

const htmlFiles = await collectHtmlFiles(projectRoot);
if (htmlFiles.length === 0) {
  console.error("未找到 HTML 文件。");
  process.exitCode = 1;
} else {
  let errorCount = 0;
  for (const filePath of htmlFiles.sort()) {
    const result = await checkHtml(filePath);
    if (result.errors.length === 0) {
      console.log(`✓ ${result.relativePath}`);
      continue;
    }

    console.error(`✗ ${result.relativePath}`);
    for (const error of result.errors) {
      console.error(`  - ${error}`);
      errorCount += 1;
    }
  }

  if (errorCount > 0) {
    console.error(`\n检查失败：${errorCount} 个问题。`);
    process.exitCode = 1;
  } else {
    console.log(`\n检查通过：${htmlFiles.length} 个 HTML 文件。`);
  }
}
