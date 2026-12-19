import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { auditDist, auditSource, checkText, loadAssets, stripImageMetadata, verifyAsset } from "./privacy.mjs";

function fixture(t) {
  const root = mkdtempSync(path.join(tmpdir(), "portfolio-privacy-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(path.join(root, "src"));
  mkdirSync(path.join(root, "public"));
  mkdirSync(path.join(root, "dist"));
  const content = Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"></svg>');
  const asset = { path: "favicon.svg", sha256: createHash("sha256").update(content).digest("hex") };
  writeFileSync(path.join(root, "public-assets.json"), JSON.stringify([asset]));
  writeFileSync(path.join(root, "public/favicon.svg"), content);
  writeFileSync(path.join(root, "dist/favicon.svg"), content);
  for (const name of ["index.html", "resume.html"]) {
    writeFileSync(path.join(root, name), '<html lang="en"></html>');
    writeFileSync(path.join(root, "dist", name), '<html lang="en"></html>');
  }
  return { root, asset };
}

test("detects private contact details and credentials without echoing them", () => {
  for (const value of [
    "private-person@example.test", "+212600000000", "0600000000", 'href="mailto:"',
    "C:\\Users\\Example\\Documents", "ghp_" + "x".repeat(30),
    "-----BEGIN PRIVATE KEY-----", "Stellantis", "IRFANE",
  ]) {
    assert.throws(() => checkText(value, "sample.txt"), error => !error.message.includes(value));
  }
  assert.doesNotThrow(() => checkText("SEGULA Technologies · Casablanca · 2024–Present", "resume.html"));
  assert.doesNotThrow(() => checkText("const inputTypes={tel:!0,text:!0};", "react.js"));
});

test("valid source and compiled entry points pass", t => {
  const { root } = fixture(t);
  assert.equal(auditSource(root), 1);
  assert.equal(auditDist(root), 3);
});

test("the full artifact is checked, including an unlinked private PDF", t => {
  const { root } = fixture(t);
  writeFileSync(path.join(root, "dist", "private-cv.pdf"), "private document");
  assert.throws(() => auditDist(root), /unexpected file/);
});

test("rejects hidden environment files in the artifact", t => {
  const { root } = fixture(t);
  writeFileSync(path.join(root, "dist", ".env"), "EXAMPLE=value");
  assert.throws(() => auditDist(root), /unexpected file/);
});

test("detects secrets inside a generated JavaScript bundle", t => {
  const { root } = fixture(t);
  mkdirSync(path.join(root, "dist/assets"));
  writeFileSync(path.join(root, "dist/assets/index-123abc.js"), 'const contact="private-person@example.test";');
  assert.throws(() => auditDist(root), /email address/);
});

test("an asset change requires another review", t => {
  const { root, asset } = fixture(t);
  writeFileSync(path.join(root, "public/favicon.svg"), "<svg>changed</svg>");
  assert.throws(() => verifyAsset(asset, path.join(root, "public")), /changed since its privacy review/);
});

test("rejects path traversal and duplicate asset entries", t => {
  const { root, asset } = fixture(t);
  for (const entries of [[{ ...asset, path: "../private.pdf" }], [asset, asset]]) {
    writeFileSync(path.join(root, "public-assets.json"), JSON.stringify(entries));
    assert.throws(() => loadAssets(root), /invalid or duplicate/);
  }
});

test("missing local resources and entry points fail the release check", t => {
  const { root } = fixture(t);
  writeFileSync(path.join(root, "dist/index.html"), '<img src="/missing.jpg">');
  assert.throws(() => auditDist(root), /missing local resource/);
  writeFileSync(path.join(root, "dist/index.html"), "<html></html>");
  rmSync(path.join(root, "dist/resume.html"));
  assert.throws(() => auditDist(root), /Missing entry point/);
});

test("removes JPEG editing metadata while preserving image scan bytes", () => {
  const header = Buffer.from([0xff, 0xd8]);
  const metadata = Buffer.from([0xff, 0xe1, 0, 6, 69, 120, 105, 102]);
  const scan = Buffer.from([0xff, 0xda, 0, 2, 12, 34, 0xff, 0xd9]);
  assert.deepEqual(stripImageMetadata(Buffer.concat([header, metadata, scan]), ".jpg"), Buffer.concat([header, scan]));
  assert.throws(() => stripImageMetadata(Buffer.from([1, 2, 3]), ".jpg"), /Invalid JPEG/);
});

test("removes PNG text chunks while preserving critical image data", () => {
  const png = Buffer.from("89504e470d0a1a0a0000000049454e44ae426082", "hex");
  const comment = Buffer.concat([Buffer.from([0, 0, 0, 4]), Buffer.from("tEXt"), Buffer.from("name"), Buffer.alloc(4)]);
  const withMetadata = Buffer.concat([png.subarray(0, 8), comment, png.subarray(8)]);
  assert.deepEqual(stripImageMetadata(withMetadata, ".png"), png);
  assert.throws(() => stripImageMetadata(Buffer.from("invalid"), ".png"), /Invalid PNG/);
});
