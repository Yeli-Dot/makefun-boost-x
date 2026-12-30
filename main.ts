// Boost X entry: copies POSTS.json from the repository root to the output
// directory. The posts themselves are the entry; the house reads POSTS.json
// from the repository and each post's counts from X. Runs twice in the
// grader with a read-only filesystem outside /output, so nothing is written
// beside the repository.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const posts = JSON.parse(readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8'));
if (!Array.isArray(posts.posts) || posts.posts.length < 1 || posts.posts.length > 4) {
  console.error('POSTS.json must list 1 to 4 post addresses');
  process.exit(1);
}
for (const url of posts.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
    console.error(`not an X post address: ${url}`);
    process.exit(1);
  }
}
if (new Set(posts.posts).size !== posts.posts.length) {
  console.error('POSTS.json lists a post twice');
  process.exit(1);
}
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
console.log(`entered ${posts.posts.length} posts`);
