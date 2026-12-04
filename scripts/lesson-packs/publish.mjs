// Adds this version's lesson files (public/content, made by scripts/lesson-packs) to the store of every version's
// files, and lets go of files no recent version needs. The website serves the store at /Muslimo/content/, so a phone
// on any recent app version finds the units its own version was made with (src/services/lessonContent.ts).
//
//   node scripts/lesson-packs/publish.mjs <store dir> <version name>
//
// The store holds c/<hash>.json (a unit's lessons or its text in one language, named by what it holds, so a name never
// changes meaning) and versions/<version>.txt (the files one version of the app asks for, with the day it was made).
// A version's list is kept for KEEP_DAYS, and the newest KEEP_VERSIONS always: an app on the phone for months still
// gets its units. A file no kept list names is removed.
import { copyFileSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const KEEP_DAYS = 365;
const KEEP_VERSIONS = 40;

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const [store, version] = process.argv.slice(2);
if (!store || !version || !/^[A-Za-z0-9._-]+$/.test(version)) {
  console.error("Usage: node scripts/lesson-packs/publish.mjs <store dir> <version name>");
  process.exit(1);
}

const made = join(root, "public", "content");
const files = readFileSync(join(made, "files.txt"), "utf8").split("\n").filter(Boolean);
mkdirSync(join(store, "c"), { recursive: true });
mkdirSync(join(store, "versions"), { recursive: true });

let added = 0;
for (const file of files) {
  const to = join(store, file);
  if (!existsSync(to) || statSync(to).size !== statSync(join(made, file)).size) {
    copyFileSync(join(made, file), to);
    added += 1;
  }
}
const today = new Date().toISOString().slice(0, 10);
writeFileSync(join(store, "versions", `${version}.txt`), `# ${today}\n${files.join("\n")}\n`);

// Which versions stay: the newest few, and any made in the last KEEP_DAYS.
const lists = readdirSync(join(store, "versions"))
  .filter((name) => name.endsWith(".txt"))
  .map((name) => {
    const text = readFileSync(join(store, "versions", name), "utf8");
    const day = /^# (\d{4}-\d{2}-\d{2})/.exec(text)?.[1] ?? "1970-01-01";
    return { name, day, files: text.split("\n").filter((line) => line && !line.startsWith("#")) };
  })
  .sort((a, b) => (a.day < b.day ? 1 : a.day > b.day ? -1 : 0));
const cutoff = new Date(Date.now() - KEEP_DAYS * 86_400_000).toISOString().slice(0, 10);
const kept = lists.filter((list, index) => index < KEEP_VERSIONS || list.day >= cutoff || list.name === `${version}.txt`);
for (const list of lists) if (!kept.includes(list)) rmSync(join(store, "versions", list.name));

const needed = new Set(kept.flatMap((list) => list.files));
let removed = 0;
for (const name of readdirSync(join(store, "c"))) {
  if (!needed.has(`c/${name}`)) {
    rmSync(join(store, "c", name));
    removed += 1;
  }
}

console.log(`Lesson files: ${files.length} for ${version} (${added} new), ${needed.size} kept for ${kept.length} versions, ${removed} removed.`);
