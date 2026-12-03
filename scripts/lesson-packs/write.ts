import crypto from "crypto";
import fs from "fs";
import path from "path";
import { COURSE, LESSONS_BY_ID } from "../../src/data/courseBuild";
import { LOOSE_PACK, battleLessons, packCourse, packKeyOf, type LessonPack } from "../../src/data/lessonPacks";
import { BATTLE_PACK, SEARCH_PACK, type ContentManifest } from "../../src/data/contentManifest";
import { battleCandidatesFrom } from "../../src/services/battleQuestions";
import { storyPlans } from "../../src/data/storyBuild";
import { QUESTION_TIERS } from "../../src/data/questionTierTable";
import { MEMORIZE_DUA_LESSONS } from "../../src/data/memorizeDuas";
import { buildContentEntries } from "../../src/utils/contentSearch";
import type { Challenge } from "../../src/types";
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { readCatalog } = require("../../src/translations/contentCatalog") as { readCatalog: (language: string) => Record<string, string> };

const ROOT = path.join(__dirname, "..", "..");
/** The languages whose lesson text is split into units with the lessons (src/translations/content/<language>/, read through contentCatalog.js). */
export const CONTENT_LANGUAGES = ["ar", "bn", "ur", "id", "fr"] as const;

/** A packed question carries its harder versions (null: it has none), so the app never loads the whole table. */
export const withTiers = (challenge: Challenge): Challenge => ({ ...challenge, tierEntry: QUESTION_TIERS[challenge.prompt] ?? null });

/** Every string in a value, however deep. */
function collectStrings(value: unknown, into: Set<string>) {
  // Lesson text is looked up trimmed (contentLocalization.ts), so both ways.
  if (typeof value === "string") {
    into.add(value);
    into.add(value.trim());
  }
  else if (Array.isArray(value)) for (const item of value) collectStrings(item, into);
  else if (value && typeof value === "object") for (const item of Object.values(value)) collectStrings(item, into);
  return into;
}

/**
 * The units that ship inside the app, so a new learner can start every topic at once, even with no internet: the
 * first unit of each topic, the lessons no circle holds, and the units of the duas Memorize lists.
 */
export function starterKeys(packOf: Record<string, string>) {
  const keys = new Set<string>([LOOSE_PACK]);
  for (const section of COURSE.sections) {
    const first = section.nodes[0];
    if (first) keys.add(packKeyOf(first.branchId));
  }
  for (const slug of MEMORIZE_DUA_LESSONS) {
    const key = packOf[`lesson-deep-dua-${slug}`];
    if (key) keys.add(key);
  }
  return keys;
}

/**
 * The files the app is made of, followed from index.ts through every import, but not into the lesson files (the
 * app reads those through src/data/generated). Their quoted strings are the text the app shows outside lessons.
 */
function appSourceFiles() {
  const seen = new Set<string>();
  const exts = [".native.tsx", ".native.ts", ".tsx", ".ts", ".js", ".json"];
  const resolve = (from: string, spec: string) => {
    const base = path.resolve(path.dirname(from), spec);
    for (const candidate of [base, ...exts.map((ext) => base + ext), ...exts.map((ext) => path.join(base, `index${ext}`))]) {
      if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) return candidate;
    }
    return undefined;
  };
  const visit = (file: string) => {
    if (seen.has(file) || file.includes(`${path.sep}generated${path.sep}`)) return;
    // Only code and .json: not the app's asset files (pictures, sounds, the .lang files made from these very lines).
    if (!/\.(tsx?|js|json)$/.test(file)) return;
    seen.add(file);
    if (file.endsWith(".json")) return;
    const text = fs.readFileSync(file, "utf8");
    for (const match of text.matchAll(/(?:from\s+|require\(\s*|import\(\s*)["'](\.{1,2}\/[^"']+)["']/g)) {
      // A type-only import brings no code (or text) into the app.
      if (match[0].startsWith("from") && /^import\s+type\b/.test(text.slice(text.lastIndexOf("import", match.index)))) continue;
      const found = resolve(file, match[1]);
      // Also the web and native twins of a file (contentFiles.ts and contentFiles.native.ts).
      if (found) {
        visit(found);
        const twin = found.replace(/\.native\.(tsx?)$/, ".$1");
        if (twin !== found && fs.existsSync(twin)) visit(twin);
      }
    }
  };
  visit(path.join(ROOT, "index.ts"));
  return [...seen];
}

/**
 * The quoted strings in the app's own files (roughly: enough to keep a line the app shows in the language file).
 * The patterns are written without a group per character, which overflows the stack on a very long string.
 */
function appStrings() {
  const strings = new Set<string>();
  for (const file of appSourceFiles()) {
    const text = fs.readFileSync(file, "utf8");
    if (file.endsWith(".json")) {
      try {
        const data = JSON.parse(text) as unknown;
        collectStrings(data, strings);
        if (data && typeof data === "object" && !Array.isArray(data)) Object.keys(data).forEach((key) => strings.add(key));
      } catch {
        // Not data.
      }
      continue;
    }
    for (const match of text.matchAll(/"([^"\\\n]*(?:\\.[^"\\\n]*)*)"/g)) {
      try {
        strings.add(JSON.parse(`"${match[1]}"`) as string);
      } catch {
        strings.add(match[1]);
      }
    }
    for (const match of text.matchAll(/'([^'\\\n]*(?:\\.[^'\\\n]*)*)'/g)) strings.add(match[1].replace(/\\'/g, "'").replace(/\\\\/g, "\\"));
    for (const match of text.matchAll(/`([^`\\$]*(?:(?:\\.|\$(?!\{))[^`\\$]*)*)`/g)) strings.add(match[1].replace(/\\`/g, "`").replace(/\\n/g, "\n"));
  }
  return strings;
}

/** At most this many battle questions ship: plenty for battles, and a small download (a few MB in all). */
export const BATTLE_PACK_SIZE = 3000;

/**
 * The battle pack: the questions battles can ask (from circles of difficulty 3 and up, which is all a battle picks
 * from), a fixed spread of BATTLE_PACK_SIZE of them across the course, without the harder versions a battle never
 * asks. Fixed when the app is made, so two friends' phones pick from the same list.
 */
export function battleQuestionsToShip(battle: ReadonlyArray<readonly [string, readonly number[]]>) {
  const nodeOf = new Map<string, number>();
  for (const section of COURSE.sections) for (const node of section.nodes) for (const id of node.lessonIds) if (!nodeOf.has(id)) nodeOf.set(id, node.difficulty ?? 1);
  const all: Array<[string, number]> = [];
  for (const [lessonId, places] of battle) if ((nodeOf.get(lessonId) ?? 1) >= 3) for (const place of places) all.push([lessonId, place]);
  const step = Math.max(1, all.length / BATTLE_PACK_SIZE);
  const picked = new Set<number>();
  for (let at = 0; at < all.length && picked.size < BATTLE_PACK_SIZE; at += step) picked.add(Math.floor(at));
  const pack: Array<[string, Challenge[]]> = [];
  for (const at of [...picked].sort((a, b) => a - b)) {
    const [lessonId, place] = all[at];
    const challenge = LESSONS_BY_ID[lessonId].challenges[place];
    if (pack.length && pack[pack.length - 1][0] === lessonId) pack[pack.length - 1][1].push(challenge);
    else pack.push([lessonId, [challenge]]);
  }
  return pack;
}

const hashOf = (text: string) => crypto.createHash("sha1").update(text).digest("hex").slice(0, 20);
const head = "// Made from the lesson files by scripts/lesson-packs when the app is bundled. Do not edit.\n";

export type WriteOptions = {
  /** Where the files to put on the website go (one file per unit and language, named by its content). */
  content?: string;
};

/**
 * Writes what the app reads (see src/data/lessonPacks.ts and src/services/lessonContent.ts) into `out`:
 * - lessonIndex.js: the course and each lesson's light part;
 * - bundled.js and packs/, slices/: the units inside the app, with their text in every language;
 * - manifest.js: every other unit (and the search's words), as the names of its files on the website;
 * - languages/<language>.json: each language's text that is not part of one unit (screens, titles, other pages).
 * The website's files go to `content` (public/content by default, which the web build serves too).
 */
export function writeLessonPacks(out: string, options: WriteOptions = {}) {
  const contentDir = options.content ?? path.join(ROOT, "public", "content");

  const battle = battleLessons(LESSONS_BY_ID, battleCandidatesFrom(Object.values(LESSONS_BY_ID)));
  const { index, packs } = packCourse(COURSE, LESSONS_BY_ID, battle, withTiers);
  index.stories = storyPlans().map((story) => ({
    ...story,
    scenes: story.scenes.map((scene) => (scene.question ? { ...scene, question: withTiers(scene.question) } : scene))
  }));
  // The search's list of every hadith and ayah the lessons teach: a file of its own, read when search is opened.
  const search = buildContentEntries(COURSE.sections, LESSONS_BY_ID);
  // The battle questions themselves, so two friends' phones always ask the same ones, whatever units each has saved.
  const battlePack = battleQuestionsToShip(battle);
  const allPacks: Record<string, unknown> = { ...packs, [SEARCH_PACK]: search, [BATTLE_PACK]: battlePack };
  // The app finds battle questions in their pack, so the course need not carry the list.
  index.battle = [];

  // As code, a "__proto__" key would set an object's prototype instead of holding data.
  if (JSON.stringify(index).includes('"__proto__":') || Object.values(packs).some((pack) => JSON.stringify(pack).includes('"__proto__":'))) {
    throw new Error("lesson data has a __proto__ key; it cannot be written as code");
  }

  const starters = starterKeys(index.packOf);
  const stringsOf: Record<string, Set<string>> = {};
  for (const [key, pack] of Object.entries(allPacks)) stringsOf[key] = collectStrings(pack, new Set());
  // A line stays in the language file when the app may show it outside a unit: in the course, a lesson's title, a
  // story, or anywhere in the app's own files. Only lines found nowhere but in units' packs move into the units.
  const kept = collectStrings(index, new Set<string>());
  for (const text of appStrings()) kept.add(text);
  const inUnits = new Set<string>();
  for (const strings of Object.values(stringsOf)) for (const text of strings) if (!kept.has(text)) inUnits.add(text);

  const temp = `${out}.making`;
  fs.rmSync(temp, { recursive: true, force: true });
  fs.mkdirSync(path.join(temp, "packs"), { recursive: true });
  fs.mkdirSync(path.join(temp, "languages"), { recursive: true });
  fs.mkdirSync(path.join(contentDir, "c"), { recursive: true });

  const manifest: ContentManifest = { units: {} };
  const bundledPacks: string[] = [];
  const bundledSlices: Record<string, string[]> = {};
  const written = new Set<string>();
  const publish = (data: unknown): [string, number] => {
    const text = JSON.stringify(data);
    const hash = hashOf(text);
    const file = path.join(contentDir, "c", `${hash}.json`);
    if (!written.has(hash) && !(fs.existsSync(file) && fs.statSync(file).size === Buffer.byteLength(text))) fs.writeFileSync(file, text);
    written.add(hash);
    return [hash, Buffer.byteLength(text)];
  };

  const catalogs = Object.fromEntries(
    CONTENT_LANGUAGES.map((language) => [language, readCatalog(language)])
  );
  for (const language of CONTENT_LANGUAGES) {
    const core: Record<string, string> = {};
    for (const [english, text] of Object.entries(catalogs[language])) if (!inUnits.has(english)) core[english] = text;
    fs.writeFileSync(path.join(temp, "languages", `${language}.json`), JSON.stringify(core));
  }

  const sliceOf = (key: string, language: string) => {
    const catalog = catalogs[language];
    const slice: Record<string, string> = {};
    for (const text of stringsOf[key]) if (inUnits.has(text) && Object.prototype.hasOwnProperty.call(catalog, text)) slice[text] = catalog[text];
    return slice;
  };

  for (const key of Object.keys(allPacks).sort()) {
    const name = key.replace(/^~/, "_");
    if (starters.has(key)) {
      // Written as plain data (object literals), not as JSON text: Hermes keeps one copy of each repeated string for
      // the whole app, and a long text holding even one non-Latin letter is stored at two bytes a letter.
      fs.writeFileSync(path.join(temp, "packs", `${name}.js`), `${head}module.exports = () => (${JSON.stringify(allPacks[key])});\n`);
      bundledPacks.push(key);
      for (const language of CONTENT_LANGUAGES) {
        const slice = sliceOf(key, language);
        if (!Object.keys(slice).length) continue;
        fs.mkdirSync(path.join(temp, "slices", language), { recursive: true });
        fs.writeFileSync(path.join(temp, "slices", language, `${name}.js`), `${head}module.exports = () => (${JSON.stringify(slice)});\n`);
        (bundledSlices[language] ??= []).push(key);
      }
      continue;
    }
    const unit: ContentManifest["units"][string] = { en: publish(allPacks[key]) };
    for (const language of CONTENT_LANGUAGES) {
      const slice = sliceOf(key, language);
      if (Object.keys(slice).length) unit[language] = publish(slice);
    }
    manifest.units[key] = unit;
  }

  const fileName = (key: string) => key.replace(/^~/, "_");
  const bundled = [
    "module.exports = {",
    "  packs: {",
    ...bundledPacks.map((key) => `    ${JSON.stringify(key)}: () => require("./packs/${fileName(key)}")(),`),
    "  },",
    "  slices: {",
    ...Object.entries(bundledSlices).map(
      ([language, keys]) =>
        `    ${language}: {\n${keys.map((key) => `      ${JSON.stringify(key)}: () => require("./slices/${language}/${fileName(key)}")(),`).join("\n")}\n    },`
    ),
    "  }",
    "};"
  ].join("\n");
  fs.writeFileSync(path.join(temp, "bundled.js"), `${head}${bundled}\n`);
  fs.writeFileSync(path.join(temp, "manifest.js"), `${head}module.exports = ${JSON.stringify(manifest)};\n`);
  fs.writeFileSync(path.join(temp, "lessonIndex.js"), `${head}module.exports = ${JSON.stringify(index)};\n`);

  // Files of earlier runs no unit names any more are not this version's (the website keeps its own older ones).
  for (const name of fs.readdirSync(path.join(contentDir, "c"))) if (!written.has(name.replace(/\.json$/, ""))) fs.rmSync(path.join(contentDir, "c", name));
  // The list of every file the website needs for this version of the app (the publishing workflow keeps these).
  fs.writeFileSync(path.join(contentDir, "files.txt"), [...written].sort().map((hash) => `c/${hash}.json`).join("\n") + "\n");

  fs.rmSync(out, { recursive: true, force: true });
  fs.renameSync(temp, out);
  return { lessons: Object.keys(LESSONS_BY_ID).length, packs: Object.keys(packs).length, bundled: bundledPacks.length, files: written.size };
}
