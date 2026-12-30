import { createHash } from "node:crypto";
import { readFile, realpath } from "node:fs/promises";
import path from "node:path";

export const sha256 = (value) => createHash("sha256").update(value).digest("hex");

export async function readRunState(runDir) {
  return readFile(path.join(runDir, "run-state.md"), "utf8").catch(error => {
    if (error.code === "ENOENT") return "";
    throw error;
  });
}

export async function verifyPromptAudit(runDir) {
  const [report, text, prompt] = await Promise.all([
    readFile(path.join(runDir, "prompt-audit.md"), "utf8"),
    readFile(path.join(runDir, "graphic-recording-text.md")),
    readFile(path.join(runDir, "image-prompt.md")),
  ]);
  const header = report.split(/^## /mu)[0].split(/\r?\n/u);
  if (!(header.includes("- status: pass") || header.includes("- status: pass-with-warnings"))
      || !header.includes(`- source-sha256: ${sha256(text)}`)
      || !header.includes(`- prompt-sha256: ${sha256(prompt)}`)) {
    throw new Error("Missing matching pass for current whole-article prompt audit.");
  }
  return sha256(prompt);
}

// Older runs predate the shared H2 design fields.
export async function readH2Design(runDir) {
  const state = await readRunState(runDir);
  if (!/^- h2-(character-reference|outfit):/mu.test(state)) return null;
  const fields = ["h2-character-reference", "h2-outfit"].map(name => {
    const entries = state.split(/\r?\n/u).filter(line => line.startsWith(`- ${name}:`));
    const value = entries[0]?.slice(name.length + 3).trim();
    if (entries.length !== 1 || !value || /^(?:TBD|\{\{.*\}\})$/iu.test(value)) {
      throw new Error(`Set ${name} once in run-state.md before composing section prompts.`);
    }
    return value;
  });
  return `Use the same character reference: ${fields[0]}\nKeep this outfit in every section: ${fields[1]}`;
}

export function safeImagePath(value) {
  return typeof value === "string" && /^images\/[^\s?#<>\\]+\.png$/u.test(value)
    && path.posix.normalize(value) === value;
}

export async function readJsonIfExists(file) {
  try { return JSON.parse(await readFile(file, "utf8")); }
  catch (error) { if (error.code === "ENOENT") return null; throw error; }
}

// Only exact blocks installed by this helper are excluded from source comparison.
// Unmanaged illustrations, whitespace and all other article content remain input.
export async function readArticleContext(articlePath) {
  const article = await readFile(articlePath, "utf8");
  const manifestPath = `${articlePath}.graphic-recording.json`;
  const manifest = await readJsonIfExists(manifestPath) ?? { version: 1, placements: [] };
  if (manifest.version !== 1 || !Array.isArray(manifest.placements)) {
    throw new Error(`Invalid image ownership record: ${manifestPath}`);
  }
  let source = article;
  const targets = new Set();
  for (const item of manifest.placements) {
    if (!safeImagePath(item.target) || targets.has(item.target)
      || typeof item.kind !== "string" || !/^[a-f0-9]{64}$/u.test(item.sha256)
      || typeof item.link !== "string" || item.link.includes("\n")
      || !item.link.startsWith("![") || !item.link.endsWith(`](${item.target})`)) {
      throw new Error(`Invalid image ownership entry: ${manifestPath}`);
    }
    targets.add(item.target);
    const block = `\n\n${item.link}\n${item.terminal ? "" : "\n"}`;
    const start = source.indexOf(block);
    if (start < 0 || source.indexOf(block, start + 1) >= 0) {
      throw new Error(`Managed image block changed or duplicated; reconcile the article and ownership record: ${item.target}`);
    }
    source = source.slice(0, start) + (item.terminal ? "" : "\n") + source.slice(start + block.length);
  }
  return { article, source, manifest, manifestPath, articlePath: await realpath(articlePath) };
}

export async function verifyWholeSource(runDir, context) {
  const record = await readJsonIfExists(path.join(runDir, "whole-article-source.json"));
  if (!record || record.version !== 1 || record.articlePath !== context.articlePath
    || record.articleSha256 !== sha256(context.source)) {
    throw new Error("Whole-article source does not match this article; use a new run and capture its source before generation.");
  }
  return record;
}
