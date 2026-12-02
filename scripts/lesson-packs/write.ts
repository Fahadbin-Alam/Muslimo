import fs from "fs";
import path from "path";
import { COURSE, LESSONS_BY_ID } from "../../src/data/courseBuild";
import { battleLessons, packCourse } from "../../src/data/lessonPacks";
import { battleCandidatesFrom } from "../../src/services/battleQuestions";
import { storyPlans } from "../../src/data/storyBuild";
import { QUESTION_TIERS } from "../../src/data/questionTierTable";
import type { Challenge } from "../../src/types";

/** A packed question carries its harder versions (null: it has none), so the app never loads the whole table. */
export const withTiers = (challenge: Challenge): Challenge => ({ ...challenge, tierEntry: QUESTION_TIERS[challenge.prompt] ?? null });

/** Writes the course index and the lesson packs (see src/data/lessonPacks.ts) into `out`. */
export function writeLessonPacks(out: string) {
  const battle = battleLessons(LESSONS_BY_ID, battleCandidatesFrom(Object.values(LESSONS_BY_ID)));
  const { index, packs } = packCourse(COURSE, LESSONS_BY_ID, battle, withTiers);
  index.stories = storyPlans().map((story) => ({
    ...story,
    scenes: story.scenes.map((scene) => (scene.question ? { ...scene, question: withTiers(scene.question) } : scene))
  }));
  // As code, a "__proto__" key would set an object's prototype instead of holding data.
  if (JSON.stringify(index).includes('"__proto__":') || packs.some((pack) => JSON.stringify(pack).includes('"__proto__":'))) {
    throw new Error("lesson data has a __proto__ key; it cannot be written as code");
  }
  const temp = `${out}.making`;
  fs.rmSync(temp, { recursive: true, force: true });
  fs.mkdirSync(path.join(temp, "packs"), { recursive: true });
  const head = "// Made from the lesson files by scripts/lesson-packs when the app is bundled. Do not edit.\n";
  // Written as plain data (object literals), not as JSON text: Hermes keeps one copy of each repeated string for the
  // whole app, and a long text holding even one non-Latin letter is stored at two bytes a letter. As text the packs
  // made the phone bundle about 4x bigger (97 MB against 31 MB as data, measured with hermesc).
  fs.writeFileSync(path.join(temp, "lessonIndex.js"), `${head}module.exports = ${JSON.stringify(index)};\n`);
  const names = packs.map((_, number) => `p${String(number).padStart(4, "0")}`);
  packs.forEach((pack, number) => {
    fs.writeFileSync(path.join(temp, "packs", `${names[number]}.js`), `${head}module.exports = () => (${JSON.stringify(pack)});\n`);
  });
  fs.writeFileSync(
    path.join(temp, "packs.js"),
    `${head}module.exports = [\n${names.map((name) => `  () => require("./packs/${name}"),`).join("\n")}\n];\n`
  );
  fs.rmSync(out, { recursive: true, force: true });
  fs.renameSync(temp, out);
  return { lessons: Object.keys(LESSONS_BY_ID).length, packs: packs.length };
}
