// Each language's lesson text (English line -> translated line) is kept in a few files, not one: one file grew past
// 50 MB, which GitHub warns about (it refuses files over 100 MB). The files are split by the English line's first
// letter, so it is plain which file a new line goes in:
//
//   src/translations/content/<language>/A.json      lines starting with A
//   src/translations/content/<language>/B-H.json    B to H, and so on (GROUPS below)
//   src/translations/content/<language>/other.json  lines starting with anything else (a quote mark, a digit, Arabic)
//
// Add a line to the file its first letter names (capital or small letter alike). Tools read and write every file
// through readCatalog and writeCatalog here (scripts/i18n/content_catalog.py for Python), which keep each line in its
// right file. A test (contentCatalog.test.ts) checks no line sits in the wrong file.
const fs = require("fs");
const path = require("path");

const DIR = path.join(__dirname, "content");
/** [file name, first letters it holds]. Every A to Z letter is in exactly one; anything else goes in "other". */
const GROUPS = [
  ["A", "A"],
  ["B-H", "BCDEFGH"],
  ["I-P", "IJKLMNOP"],
  ["Q-S", "QRS"],
  ["T-V", "TUV"],
  ["W-Z", "WXYZ"]
];
const OTHER = "other";
const FILES = [...GROUPS.map(([name]) => name), OTHER];

/** The file (without .json) an English line belongs in. */
function groupOf(english) {
  const first = english.charAt(0).toUpperCase();
  for (const [name, letters] of GROUPS) if (letters.includes(first) && first !== "") return name;
  return OTHER;
}

function fileOf(language, group) {
  return path.join(DIR, language, `${group}.json`);
}

/** A language's whole catalog, read from its files (in file order, then line order). */
function readCatalog(language) {
  const catalog = {};
  for (const group of FILES) {
    const file = fileOf(language, group);
    if (!fs.existsSync(file)) continue;
    Object.assign(catalog, JSON.parse(fs.readFileSync(file, "utf8")));
  }
  return catalog;
}

/** Writes a language's whole catalog back, each line into its file, in the catalog's own order. */
function writeCatalog(language, catalog) {
  const parts = Object.fromEntries(FILES.map((group) => [group, {}]));
  for (const [english, text] of Object.entries(catalog)) parts[groupOf(english)][english] = text;
  fs.mkdirSync(path.join(DIR, language), { recursive: true });
  for (const group of FILES) fs.writeFileSync(fileOf(language, group), `${JSON.stringify(parts[group], null, 2)}\n`);
}

/** The languages that have lesson text files. */
function catalogLanguages() {
  return fs
    .readdirSync(DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

module.exports = { DIR, GROUPS, OTHER, FILES, groupOf, fileOf, readCatalog, writeCatalog, catalogLanguages };
