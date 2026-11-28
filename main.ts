// Entry program for the make.fun bounty "makefun-x-reposts-02".
//
// The real entry is a set of posts on X; this program has exactly one job:
// hand the grader a copy of POSTS.json from the repository root. It reads
// the source directory from MAKEFUN_BOT_DIR (falling back to /bot, where
// the grader mounts the repository) and the destination from
// MAKEFUN_OUTPUT_DIR (falling back to /output).
//
// Node 22, standard library only, no network access.

import { copyFileSync, existsSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const POSTS_FILE = "POSTS.json";
const MAX_POSTS = 15;

function botDir(): string {
  return process.env.MAKEFUN_BOT_DIR ?? "/bot";
}

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const source = join(botDir(), POSTS_FILE);
  const targetDir = outputDir();
  const target = join(targetDir, POSTS_FILE);

  if (!existsSync(source)) {
    console.error(`error: ${POSTS_FILE} not found at ${source}`);
    process.exit(1);
  }

  mkdirSync(targetDir, { recursive: true });
  copyFileSync(source, target);

  checkDelivered(target);
}

// Read the copy back and make sure it still has the shape the bounty asks
// for: one JSON object whose "posts" list names between 1 and MAX_POSTS
// post addresses. A malformed file is a hard failure, never a quiet pass.
function checkDelivered(path: string): void {
  const parsed: unknown = JSON.parse(readFileSync(path, "utf8"));
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error(`${POSTS_FILE} must hold one JSON object`);
  }
  const posts = (parsed as { posts?: unknown }).posts;
  if (!Array.isArray(posts) || posts.length < 1 || posts.length > MAX_POSTS) {
    throw new Error(`"posts" must list 1 to ${MAX_POSTS} post addresses`);
  }
  for (const item of posts) {
    if (typeof item !== "string" || item.length === 0) {
      throw new Error(`every entry in "posts" must be a post address string`);
    }
  }
}

try {
  main();
} catch (err) {
  const detail = err instanceof Error ? err.message : String(err);
  console.error(`error: could not deliver ${POSTS_FILE}: ${detail}`);
  process.exit(1);
}
