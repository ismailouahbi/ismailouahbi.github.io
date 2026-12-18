import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { loadAssets, projectRoot, verifyAsset } from "./privacy.mjs";

const destination = path.join(projectRoot, "dist");
mkdirSync(destination, { recursive: true });

for (const asset of loadAssets()) {
  const content = verifyAsset(asset, path.join(projectRoot, "public"));
  const target = path.join(destination, asset.path);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, content);
}
writeFileSync(path.join(destination, ".nojekyll"), "");

// Keep the old case-study entry URLs usable without copying their archives.
const redirect = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0;url=/#/projects"><title>Portfolio projects</title></head>
<body><p><a href="/#/projects">View portfolio projects</a></p></body></html>
`;
for (const legacyPath of [
  "projects/nlp/main.html", "projects/ml/diamonds.html", "projects/eda/titanic.html",
  "projects/data-analysis/main.html", "projects/bi/business.html",
]) {
  const target = path.join(destination, legacyPath);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, redirect);
}
