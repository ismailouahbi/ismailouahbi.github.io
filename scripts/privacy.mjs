import { createHash } from "node:crypto";
import { existsSync, lstatSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const textExtensions = new Set([".html", ".js", ".css", ".svg", ".json", ".txt", ".ts", ".tsx"]);
const privatePatterns = [
  ["email address", /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i],
  ["Moroccan phone number", /(?:\+212|00212)[\s().-]?[567](?:[\s().-]?\d){8}\b/],
  ["local phone number", /(?<![\w.])0[567](?:[ ()-]?\d){8}(?![\w.])/],
  ["contact link", /\b(?:mailto|tel):(?=["'\x60+a-z\d])/i],
  ["private key", /-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----/],
  ["GitHub token", /(?:gh[pousr]_[a-z\d]{20,}|github_pat_[a-z\d_]{20,})/i],
  ["cloud access key", /\bAKIA[A-Z\d]{16}\b/],
  ["API secret", /\bsk-(?:proj-)?[a-z\d_-]{25,}/i],
  ["local user path", /(?:[a-z]:[\\/]+Users[\\/]|\/(?:Users|home)\/)[^\s"'<>]+/i],
  ["unreviewed employer project detail", /\b(?:Stellantis|IRFANE)\b|88[.,]9\s*%|7\s*\/\s*~102/i],
];

export function checkText(text, filename) {
  for (const [category, pattern] of privatePatterns) {
    if (pattern.test(text)) throw new Error(`${filename}: detected ${category}; review before publishing.`);
  }
}

export function listFiles(directory) {
  const result = [];
  for (const name of readdirSync(directory)) {
    const filename = path.join(directory, name);
    const stats = lstatSync(filename);
    if (stats.isSymbolicLink()) throw new Error(`Symbolic links are not publishable: ${filename}`);
    if (stats.isDirectory()) result.push(...listFiles(filename));
    else if (stats.isFile()) result.push(filename);
    else throw new Error(`Unsupported filesystem entry: ${filename}`);
  }
  return result;
}

export function loadAssets(root = projectRoot) {
  const assets = JSON.parse(readFileSync(path.join(root, "public-assets.json"), "utf8"));
  if (!Array.isArray(assets) || assets.length === 0) throw new Error("The reviewed asset manifest is empty.");
  const names = new Set();
  for (const asset of assets) {
    if (
      typeof asset.path !== "string" ||
      !/^[a-z\d][a-z\d/.-]*$/.test(asset.path) ||
      asset.path.split("/").some(part => part === ".." || part === "." || part === "" || part.startsWith(".")) ||
      !/^[a-f\d]{64}$/.test(asset.sha256) ||
      names.has(asset.path)
    ) throw new Error("The reviewed asset manifest contains an invalid or duplicate entry.");
    names.add(asset.path);
  }
  return assets;
}

export function stripImageMetadata(buffer, extension) {
  if (extension === ".png") {
    if (buffer.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a") throw new Error("Invalid PNG signature.");
    const parts = [buffer.subarray(0, 8)];
    let offset = 8;
    while (offset < buffer.length) {
      if (offset + 12 > buffer.length) throw new Error("Truncated PNG chunk.");
      const end = offset + 12 + buffer.readUInt32BE(offset);
      if (end > buffer.length) throw new Error("Truncated PNG data.");
      const type = buffer.toString("ascii", offset + 4, offset + 8);
      if (!["tEXt", "zTXt", "iTXt", "eXIf"].includes(type)) parts.push(buffer.subarray(offset, end));
      offset = end;
    }
    return Buffer.concat(parts);
  }
  if (extension === ".jpg" || extension === ".jpeg") {
    if (buffer.readUInt16BE(0) !== 0xffd8) throw new Error("Invalid JPEG signature.");
    const parts = [buffer.subarray(0, 2)];
    let offset = 2;
    while (offset < buffer.length) {
      const start = offset;
      if (buffer[offset] !== 0xff) throw new Error("Invalid JPEG marker.");
      while (buffer[offset] === 0xff) offset += 1;
      const marker = buffer[offset++];
      if (marker === 0xda || marker === 0xd9) {
        parts.push(buffer.subarray(start));
        return Buffer.concat(parts);
      }
      if (offset + 2 > buffer.length) throw new Error("Truncated JPEG marker.");
      const end = offset + buffer.readUInt16BE(offset);
      if (end > buffer.length || end <= offset + 1) throw new Error("Truncated JPEG data.");
      if (![0xe1, 0xed, 0xfe].includes(marker)) parts.push(buffer.subarray(start, end));
      offset = end;
    }
    throw new Error("JPEG image has no scan data.");
  }
  return buffer;
}

export function verifyAsset(asset, directory) {
  const filename = path.join(directory, asset.path);
  // Reject symbolic links in parent folders as well as in the file itself.
  let current = directory;
  for (const part of asset.path.split("/")) {
    current = path.join(current, part);
    if (lstatSync(current).isSymbolicLink()) throw new Error(`Symbolic link in reviewed asset: ${asset.path}`);
  }
  const content = readFileSync(filename);
  if (createHash("sha256").update(content).digest("hex") !== asset.sha256) {
    throw new Error(`${asset.path}: asset changed since its privacy review.`);
  }
  const extension = path.extname(asset.path);
  if (!stripImageMetadata(content, extension).equals(content)) {
    throw new Error(`${asset.path}: embedded image metadata must be removed.`);
  }
  if (textExtensions.has(extension)) checkText(content.toString("utf8"), asset.path);
  if (content.length > 25 * 1024 * 1024) throw new Error(`${asset.path}: exceeds the reviewed size limit.`);
  return content;
}

export function auditSource(root = projectRoot) {
  for (const filename of [...listFiles(path.join(root, "src")), path.join(root, "index.html"), path.join(root, "resume.html")]) {
    if (!textExtensions.has(path.extname(filename))) throw new Error(`${path.relative(root, filename)}: binary files belong in the reviewed asset manifest.`);
    checkText(readFileSync(filename, "utf8"), path.relative(root, filename));
  }
  const assets = loadAssets(root);
  for (const asset of assets) verifyAsset(asset, path.join(root, "public"));
  return assets.length;
}

export function auditDist(root = projectRoot) {
  const directory = path.join(root, "dist");
  if (!existsSync(directory)) throw new Error("Build the site before auditing dist.");
  const approved = new Set(loadAssets(root).map(asset => asset.path));
  const entryPoints = new Set(["index.html", "resume.html", ".nojekyll"]);
  const generated = /^assets\/[a-zA-Z\d_-]+-[a-zA-Z\d_-]+\.(?:js|css)$/;
  const legacyRedirects = new Set([
    "projects/nlp/main.html", "projects/ml/diamonds.html", "projects/eda/titanic.html",
    "projects/data-analysis/main.html", "projects/bi/business.html",
  ]);
  for (const filename of listFiles(directory)) {
    const relative = path.relative(directory, filename).split(path.sep).join("/");
    if (!approved.has(relative) && !entryPoints.has(relative) && !generated.test(relative) && !legacyRedirects.has(relative)) {
      throw new Error(`${relative}: unexpected file in the publishing directory.`);
    }
    if (textExtensions.has(path.extname(filename))) checkText(readFileSync(filename, "utf8"), relative);
    if (relative.endsWith(".html")) {
      const html = readFileSync(filename, "utf8");
      for (const match of html.matchAll(/(?:src|href)="(\/[^"#?]*)/g)) {
        const target = match[1];
        if (target.startsWith("//")) continue;
        if (!existsSync(path.join(directory, target.slice(1)))) throw new Error(`${relative}: missing local resource ${target}`);
      }
    }
  }
  for (const entry of ["index.html", "resume.html"]) {
    if (!existsSync(path.join(directory, entry))) throw new Error(`Missing entry point: ${entry}`);
  }
  for (const asset of loadAssets(root)) verifyAsset(asset, directory);
  return listFiles(directory).length;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const mode = process.argv[2];
    if (mode === "source") console.log(`Source privacy checks passed; ${auditSource()} reviewed assets verified.`);
    else if (mode === "dist") console.log(`Public artifact privacy checks passed; ${auditDist()} files verified.`);
    else throw new Error("Usage: node scripts/privacy.mjs source|dist");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
