import fs from "fs";
import os from "os";
import path from "path";
import { COURSE, LESSONS_BY_ID } from "../data/courseBuild";
import { battleLessons, lessonsFromPacks, packCourse, packKeyOf, type LessonIndex, type LessonPack } from "../data/lessonPacks";
import type { BundledContent, ContentManifest } from "../data/contentManifest";
import { battleCandidatesFrom } from "../services/battleQuestions";
import { withTiers, writeLessonPacks } from "../../scripts/lesson-packs/write";
import { storyPlans } from "../data/storyBuild";
import { QUESTION_TIERS } from "../data/questionTierTable";

// The app reads the course from packs made when it is bundled (lessonPacks.ts). These check the packs give back
// exactly the course the lesson files build, every lesson and every question.

const plain = <T,>(value: T): T => JSON.parse(JSON.stringify(value)) as T;
/** The same, without the harder versions a packed question carries (questions built from the files look them up). */
const withoutTiers = <T,>(value: T): T => JSON.parse(JSON.stringify(value, (key, item) => (key === "tierEntry" ? undefined : item))) as T;

describe("lesson packs", () => {
  const found = battleCandidatesFrom(Object.values(LESSONS_BY_ID));
  const battle = battleLessons(LESSONS_BY_ID, found);
  const { index, packs } = packCourse(COURSE, LESSONS_BY_ID, battle, withTiers);
  index.stories = storyPlans().map((story) => ({
    ...story,
    scenes: story.scenes.map((scene) => (scene.question ? { ...scene, question: withTiers(scene.question) } : scene))
  }));
  let dir: string;

  beforeAll(() => {
    dir = fs.mkdtempSync(path.join(os.tmpdir(), "lesson-packs-"));
    writeLessonPacks(path.join(dir, "generated"), { content: path.join(dir, "content") });
  });
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

  test("the written files hold the same index, and every unit inside the app or on the website", () => {
    const written = require(path.join(dir, "generated", "lessonIndex.js")) as LessonIndex;
    expect(written).toEqual(plain({ ...index, battle: [] }));
    const bundled = require(path.join(dir, "generated", "bundled.js")) as BundledContent;
    const manifest = require(path.join(dir, "generated", "manifest.js")) as ContentManifest;
    for (const [key, pack] of Object.entries(packs)) {
      const inApp = bundled.packs[key];
      const file = manifest.units[key]?.en;
      expect(Boolean(inApp) !== Boolean(file)).toBe(true);
      const read = inApp ? inApp() : JSON.parse(fs.readFileSync(path.join(dir, "content", "c", `${file![0]}.json`), "utf8"));
      expect(read).toEqual(plain(pack));
      if (file) expect(fs.statSync(path.join(dir, "content", "c", `${file[0]}.json`)).size).toBe(file[1]);
    }
    // Each topic's first unit ships inside the app.
    for (const section of COURSE.sections) expect(bundled.packs[packKeyOf(section.nodes[0].branchId)]).toBeDefined();
    expect(Object.keys(bundled.packs).length).toBeLessThan(Object.keys(packs).length / 5);
  });

  test("every translated line is in the language file or in each unit that has it", () => {
    const manifest = require(path.join(dir, "generated", "manifest.js")) as ContentManifest;
    const bundled = require(path.join(dir, "generated", "bundled.js")) as BundledContent;
    for (const language of ["bn", "ur", "ar"]) {
      const full = JSON.parse(fs.readFileSync(path.join(__dirname, "..", "translations", "content", `${language}.json`), "utf8")) as Record<string, string>;
      const core = JSON.parse(fs.readFileSync(path.join(dir, "generated", "languages", `${language}.json`), "utf8")) as Record<string, string>;
      expect(Object.keys(core).length).toBeLessThan(Object.keys(full).length * 0.7);
      for (const [key, pack] of Object.entries(packs)) {
        const inApp = bundled.slices[language]?.[key];
        const file = manifest.units[key]?.[language];
        const slice: Record<string, string> = inApp ? inApp() : file ? JSON.parse(fs.readFileSync(path.join(dir, "content", "c", `${file[0]}.json`), "utf8")) : {};
        const strings = new Set<string>();
        JSON.stringify(pack, (_key, value) => {
          if (typeof value === "string") strings.add(value.trim());
          return value;
        });
        for (const text of strings) if (full[text] !== undefined) expect(core[text] ?? slice[text]).toBe(full[text]);
      }
    }
  });

  test("every lesson and question comes back the same, in the same order", () => {
    const loaded = lessonsFromPacks(plain(index), (key) => plain(packs[key]));
    expect(Object.keys(loaded.lessons)).toEqual(Object.keys(LESSONS_BY_ID));
    for (const id of Object.keys(LESSONS_BY_ID)) {
      expect(withoutTiers(loaded.lessons[id])).toEqual(plain(LESSONS_BY_ID[id]));
    }
    expect(plain(index.course)).toEqual(plain(COURSE));
  });

  test("packs are opened only when a lesson's questions are asked for, and a few are kept", () => {
    const opened: string[] = [];
    const loaded = lessonsFromPacks(plain(index), (key) => {
      opened.push(key);
      return plain(packs[key]);
    }, 2);
    const ids = Object.keys(LESSONS_BY_ID);
    // Reading the course and the lesson pages opens nothing.
    expect(ids.map((id) => loaded.lessons[id].title).length).toBe(ids.length);
    expect(opened).toEqual([]);
    const first = loaded.lessons[ids[0]];
    expect(first.challenges).toBe(first.challenges);
    expect(opened).toHaveLength(1);
    // A copy of a lesson carries its questions.
    expect(withoutTiers({ ...first }.challenges)).toEqual(plain(LESSONS_BY_ID[ids[0]].challenges));
    const last = loaded.lessons[ids[ids.length - 1]];
    void last.challenges;
    void loaded.lessons[ids[Math.floor(ids.length / 2)]].challenges;
    void first.challenges;
    expect(loaded.packsOpened()).toBe(opened.length);
    expect(opened.length).toBeLessThanOrEqual(4);
  });

  test("a unit's lessons share its pack", () => {
    for (const section of COURSE.sections) {
      for (const node of section.nodes) {
        const used = new Set(node.lessonIds.filter((id) => LESSONS_BY_ID[id]).map((id) => index.packOf[id]));
        expect(used.size).toBeLessThanOrEqual(1);
      }
    }
    expect(Object.keys(packs).length).toBeGreaterThan(100);
  });

  test("a unit not on the phone reads as a lesson with no questions, and is looked for again", () => {
    let there = false;
    const id = Object.keys(LESSONS_BY_ID).find((key) => LESSONS_BY_ID[key].challenges.length)!;
    const loaded = lessonsFromPacks(plain(index), (key) => (there ? plain(packs[key]) : undefined));
    expect(loaded.lessons[id].challenges).toEqual([]);
    there = true;
    expect(withoutTiers(loaded.lessons[id].challenges)).toEqual(plain(LESSONS_BY_ID[id].challenges));
  });

  test("a packed question is asked at every tier exactly as the table asks it", () => {
    const { atTier } = require("../data/questionTiers") as typeof import("../data/questionTiers");
    let tiered = 0;
    for (const pack of Object.values(packs)) {
      for (const lesson of Object.values(pack)) {
        for (const packed of lesson.challenges ?? []) {
          const { tierEntry, ...fromFiles } = packed;
          if (tierEntry) tiered += 1;
          for (const tier of [2, 3, 4, 5] as const) {
            expect(withoutTiers(atTier(packed, tier))).toEqual(withoutTiers(atTier(fromFiles as typeof packed, tier)));
          }
        }
      }
    }
    expect(tiered).toBeGreaterThan(1000);
  });

  test("every question with harder versions carries them in its pack, so the app needs no table", () => {
    const carried = new Set<string>();
    for (const pack of Object.values(packs))
      for (const lesson of Object.values(pack))
        for (const challenge of [...(lesson.challenges ?? []), ...(lesson.levelQuestions ?? [])])
          if (challenge.tierEntry) carried.add(challenge.prompt);
    const missing = Object.keys(QUESTION_TIERS).filter((prompt) => !carried.has(prompt));
    expect(missing).toEqual([]);
  });

  test("stories made ahead come back the same as the ones built from the deep units", () => {
    const { buildStoriesForTests } = require("../data/storyBuild") as typeof import("../data/storyBuild");
    const { STORIES } = require("../data/stories") as typeof import("../data/stories");
    const plans = plain(storyPlans());
    expect(plain(STORIES)).toEqual(plain(buildStoriesForTests()));
    expect(plans.length).toBe(STORIES.length);
    expect(plans.length).toBeGreaterThan(10);
  });

  test("the ready-made battle list names the same questions in the same order", () => {
    const fromList = battle.flatMap(([lessonId, places]) => places.map((place) => ({ lessonId, challengeId: LESSONS_BY_ID[lessonId].challenges[place].id })));
    expect(fromList).toEqual(found.map(({ lessonId, challengeId }) => ({ lessonId, challengeId })));
    expect(found.length).toBeGreaterThan(1000);
  });
});
