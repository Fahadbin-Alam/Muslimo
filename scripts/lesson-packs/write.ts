import fs from "fs";
import path from "path";
import { COURSE, LESSONS_BY_ID } from "../../src/data/courseBuild";
import { battleLessons, packCourse } from "../../src/data/lessonPacks";
import { battleCandidatesFrom } from "../../src/services/battleQuestions";

/** Writes the course index and the lesson packs (see src/data/lessonPacks.ts) into `out`. */
export function writeLessonPacks(out: string) {
  const battle = battleLessons(LESSONS_BY_ID, battleCandidatesFrom(Object.values(LESSONS_BY_ID)));
  const { index, packs } = packCourse(COURSE, LESSONS_BY_ID, battle);
  const temp = `${out}.making`;
  fs.rmSync(temp, { recursive: true, force: true });
  fs.mkdirSync(path.join(temp, "packs"), { recursive: true });
  const head = "// Made from the lesson files by scripts/lesson-packs when the app is bundled. Do not edit.\n";
  // Text read with JSON.parse: much quicker for a phone to load than the same data written as code.
  fs.writeFileSync(path.join(temp, "lessonIndex.js"), `${head}module.exports = JSON.parse(${JSON.stringify(JSON.stringify(index))});\n`);
  const names = packs.map((_, number) => `p${String(number).padStart(4, "0")}`);
  packs.forEach((pack, number) => {
    fs.writeFileSync(path.join(temp, "packs", `${names[number]}.js`), `${head}module.exports = () => ${JSON.stringify(JSON.stringify(pack))};\n`);
  });
  fs.writeFileSync(
    path.join(temp, "packs.js"),
    `${head}module.exports = [\n${names.map((name) => `  () => require("./packs/${name}"),`).join("\n")}\n];\n`
  );
  fs.rmSync(out, { recursive: true, force: true });
  fs.renameSync(temp, out);
  return { lessons: Object.keys(LESSONS_BY_ID).length, packs: packs.length };
}
