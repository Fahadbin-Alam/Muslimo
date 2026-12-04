// Before building the app for the stores: checks the website already has every lesson file this commit's app will
// ask for (the "Publish support and privacy pages" workflow puts them there after each merge to main). A build made
// before they are up would find nothing to download for most units.
//
//   node scripts/lesson-packs/check-published.mjs        (after `npx expo export` or the lesson packs were made)
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const base = (process.env.EXPO_PUBLIC_CONTENT_BASE_URL ?? "https://fahadbin-alam.github.io/Muslimo/content/").replace(/\/?$/, "/");
const files = readFileSync(join(root, "public", "content", "files.txt"), "utf8").split("\n").filter(Boolean);

const missing = [];
let next = 0;
async function worker() {
  while (next < files.length) {
    const file = files[next++];
    const response = await fetch(base + file, { method: "HEAD" }).catch(() => undefined);
    if (!response?.ok) missing.push(file);
  }
}
await Promise.all(Array.from({ length: 16 }, worker));

if (missing.length) {
  console.error(`${missing.length} of ${files.length} lesson files are not on ${base} yet, e.g. ${missing.slice(0, 3).join(", ")}.`);
  console.error("Wait for the Pages workflow of this commit to finish (or run it), then check again before building.");
  process.exit(1);
}
console.log(`All ${files.length} lesson files are on ${base}.`);
