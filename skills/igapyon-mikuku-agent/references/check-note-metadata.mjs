import { readFile } from "node:fs/promises";

const [stage, file] = process.argv.slice(2);
if (!["draft", "published"].includes(stage) || !file) {
  throw new Error("Usage: node check-note-metadata.mjs draft|published article.md");
}

// Check the flat scalar fields used by mikuku-articles. Leave complex YAML to manual review.
const article = await readFile(file, "utf8");
const header = article.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/u);
if (!header) throw new Error("Missing front matter delimiters");
const fields = new Map();
const issues = [];
for (const line of header[1].split(/\r?\n/u)) {
  const match = line.match(/^([\w-]+):[ \t]*(.*)$/u);
  if (!match) continue;
  const [, key, value] = match;
  if (fields.has(key)) issues.push(`duplicate ${key}`);
  fields.set(key, value.trim().replace(/^(['"])(.*)\1$/u, "$2"));
}
for (const key of ["title", "tags", "author", "writer_agent", "url"]) {
  const value = fields.get(key);
  if (!value || /\{\{|^null$|^~$/iu.test(value)) issues.push(`check ${key}`);
}
const defaultCredits = { author: "みくく (mikuku)", editor: "Toshiki Iga (igapyon)", writer_agent: "みくく" };
for (const [key, value] of Object.entries(defaultCredits)) {
  if (fields.get(key) !== value) console.warn(`Verify article credits. Default for new articles: ${key}: ${value}`);
}
if (fields.get("published_to") !== "note") issues.push("expected published_to: note");
if (fields.has("status") && fields.get("status") !== stage) issues.push("status differs from stage");
const date = fields.get("release_date");
if (stage === "published" || date !== undefined) {
  if (!/^\d{4}-\d{2}-\d{2}$/u.test(date) || !Number.isFinite(Date.parse(date))
      || new Date(date).toISOString().slice(0, 10) !== date) issues.push("check release_date");
}
if (stage === "published" && !/^https:\/\/note\.com\/[^/\s]+\/n\/[\w-]+(?:[?#].*)?$/u.test(fields.get("url"))) {
  issues.push("check published Note article URL");
}
if (stage === "draft" && fields.get("url") !== "((TBD))") issues.push("check draft URL");
if (issues.length) {
  console.error(issues.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Checked ${stage} metadata in ${file}`);
}
