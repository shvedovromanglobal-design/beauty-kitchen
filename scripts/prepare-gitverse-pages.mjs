import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(projectDir, "out");
const siteDir = path.join(projectDir, "_site");
const cssDir = path.join(outDir, "_next", "static", "chunks");

await rm(siteDir, { recursive: true, force: true });
await mkdir(siteDir, { recursive: true });
await cp(outDir, siteDir, { recursive: true });

const cssFiles = (await readdir(cssDir))
  .filter((file) => file.endsWith(".css"))
  .sort();

if (cssFiles.length === 0) throw new Error("Не найден CSS статической сборки");

const css = (await Promise.all(cssFiles.map((file) => readFile(path.join(cssDir, file), "utf8")))).join("\n");
await writeFile(path.join(siteDir, "styles.css"), css);

async function collectHtmlFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    if (entry.name === "_next") continue;
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...(await collectHtmlFiles(entryPath)));
    if (entry.isFile() && entry.name.endsWith(".html")) files.push(entryPath);
  }
  return files;
}

for (const htmlPath of await collectHtmlFiles(siteDir)) {
  let stylesheetAdded = false;
  let html = await readFile(htmlPath, "utf8");
  html = html.replace(
    /<link\b(?=[^>]*\brel=["']stylesheet["'])(?=[^>]*\bhref=["'][^"']*\/_next\/static\/[^"']+\.css[^"']*["'])[^>]*>/gi,
    () => {
      if (stylesheetAdded) return "";
      stylesheetAdded = true;
      return '<link rel="stylesheet" href="/styles.css">';
    },
  );
  html = html.replace(/<link\b(?=[^>]*\bas=["']script["'])[^>]*>/gi, "");
  html = html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  await writeFile(htmlPath, html);
}

await rm(path.join(siteDir, "_next"), { recursive: true, force: true });

const indexHtml = await readFile(path.join(siteDir, "index.html"), "utf8");
if (indexHtml.includes("/_next/") || /<script\b/i.test(indexHtml)) {
  throw new Error("В index.html остались зависимости Next.js");
}
await writeFile(path.join(siteDir, "404.html"), indexHtml);

console.log(`GitVerse-версия подготовлена в ${siteDir}`);
