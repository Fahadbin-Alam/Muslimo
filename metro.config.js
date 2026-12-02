// Each language's lesson text ships as a file next to the app instead of inside its code (src/translations/contentFiles.ts).
// The .json files under src/translations/content stay the ones to edit: every bundle copies them to
// assets/languages/<language>.lang first, so a build can never carry an old copy.
const fs = require("fs");
const path = require("path");
const { getDefaultConfig } = require("expo/metro-config");

const LANGUAGES = ["ar", "bn", "ur", "id", "fr"];
const from = path.join(__dirname, "src/translations/content");
const to = path.join(__dirname, "assets/languages");

fs.mkdirSync(to, { recursive: true });
for (const language of LANGUAGES) {
  const source = path.join(from, `${language}.json`);
  const target = path.join(to, `${language}.lang`);
  const text = fs.readFileSync(source);
  if (!fs.existsSync(target) || !fs.readFileSync(target).equals(text)) {
    fs.writeFileSync(target, text);
  }
}

// The course ships as lesson packs (src/data/lessonPacks.ts): made from the lesson files whenever any file under src
// changed since they were last made, so a build always carries the course the files say.
const crypto = require("crypto");
const { execFileSync } = require("child_process");

function sourceStamp() {
  const hash = crypto.createHash("sha1");
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : 1))) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        if (entry.name !== "generated" && entry.name !== "__tests__") walk(full);
      } else {
        hash.update(path.relative(__dirname, full));
        hash.update(fs.readFileSync(full));
      }
    }
  };
  walk(path.join(__dirname, "src"));
  walk(path.join(__dirname, "scripts", "lesson-packs"));
  hash.update(fs.readFileSync(path.join(__dirname, "package-lock.json")));
  return hash.digest("hex");
}

const packsDir = path.join(__dirname, "src/data/generated");
const stampFile = path.join(packsDir, "stamp.txt");
const stamp = sourceStamp();
if (!fs.existsSync(stampFile) || fs.readFileSync(stampFile, "utf8") !== stamp) {
  console.log("Making the lesson packs from the lesson files (src/data/lessonPacks.ts)...");
  execFileSync(
    process.execPath,
    [require.resolve("jest/bin/jest"), "-c", path.join(__dirname, "scripts/lesson-packs/jest.config.js"), "--silent=false"],
    { cwd: __dirname, stdio: "inherit" }
  );
  fs.writeFileSync(stampFile, stamp);
}

const config = getDefaultConfig(__dirname);
config.resolver.assetExts.push("lang");

module.exports = config;
