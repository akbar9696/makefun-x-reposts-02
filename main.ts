// makefun-x-reposts-02 entry (Node 22, standard library only).
// The entry is the posts themselves: 12 quote posts of my own on X,
// all from @dioowryyy, each quoting a different @makefunai pool post,
// each carrying make.fun / @makefunai and my play code.
// This program only copies POSTS.json from the repository root to
// /output/POSTS.json, where the house gate reads it.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
