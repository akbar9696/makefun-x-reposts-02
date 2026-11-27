// makefun-x-reposts-02 entry (Node 22, standard library only).
// The entry is the posts themselves: 12 quote posts of my own on X,
// all from @dioowryyy, each quoting a different @makefunai pool post,
// each carrying make.fun / @makefunai and my play code.
// This program only copies POSTS.json from the repository root to
// /output/POSTS.json, where the house gate reads it.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
const postsPath = join(BOT_DIR, 'POSTS.json');
let posts: unknown;
try {
  posts = JSON.parse(readFileSync(postsPath, 'utf8'));
} catch (err) {
  console.error(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
const list = (posts as { posts?: unknown }).posts;
if (!Array.isArray(list) || list.length < 1 || list.length > 15) {
  console.error('POSTS.json must list 1 to 15 post addresses');
  process.exit(1);
}
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
  console.log(`Copied POSTS.json with ${list.length} posts to ${OUTPUT_DIR}`);
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
