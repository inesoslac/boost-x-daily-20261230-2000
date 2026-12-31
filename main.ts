import * as fs from 'node:fs';
import * as path from 'node:path';

function main() {
  const botDir = process.env.MAKEFUN_BOT_DIR || '/bot';
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

  const inputFilePath = path.join(botDir, 'POSTS.json');

  let rawContent: string;
  try {
    rawContent = fs.readFileSync(inputFilePath, 'utf8');
  } catch (err: any) {
    console.error(`Error: Failed to read POSTS.json from ${inputFilePath}: ${err.message}`);
    process.exit(1);
  }

  let parsed: any;
  try {
    parsed = JSON.parse(rawContent);
  } catch (err: any) {
    console.error(`Error: POSTS.json is not valid JSON: ${err.message}`);
    process.exit(1);
  }

  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    console.error('Error: POSTS.json root must be a JSON object, not an array or primitive.');
    process.exit(1);
  }

  if (!Array.isArray(parsed.posts)) {
    console.error('Error: "posts" property in POSTS.json must be an array.');
    process.exit(1);
  }

  const posts = parsed.posts;
  if (posts.length < 1 || posts.length > 4) {
    console.error(`Error: "posts" array must contain between 1 and 4 items, found ${posts.length}.`);
    process.exit(1);
  }

  const urlRegex = /^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/;
  const seenPosts = new Set<string>();

  for (let i = 0; i < posts.length; i++) {
    const post = posts[i];
    if (typeof post !== 'string' || !urlRegex.test(post)) {
      console.error(`Error: Post at index ${i} ("${post}") is not a valid X post URL matching https://x.com/<handle>/status/<digits>.`);
      process.exit(1);
    }
    if (seenPosts.has(post)) {
      console.error(`Error: Duplicate post address found: "${post}".`);
      process.exit(1);
    }
    seenPosts.add(post);
  }

  try {
    fs.mkdirSync(outputDir, { recursive: true });
  } catch (err: any) {
    console.error(`Error: Failed to create output directory ${outputDir}: ${err.message}`);
    process.exit(1);
  }

  const outputFilePath = path.join(outputDir, 'POSTS.json');
  try {
    fs.writeFileSync(outputFilePath, rawContent, 'utf8');
  } catch (err: any) {
    console.error(`Error: Failed to write POSTS.json to ${outputFilePath}: ${err.message}`);
    process.exit(1);
  }

  console.log(`Successfully validated ${posts.length} post(s):`);
  posts.forEach((post: string) => console.log(`- ${post}`));
  console.log(`Copied POSTS.json to ${outputFilePath}.`);
  process.exit(0);
}

main();
