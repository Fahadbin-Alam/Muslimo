import fs from "fs";
import os from "os";
import path from "path";
import { BATTLE_LESSONS, COURSE, LESSONS_BY_ID } from "../data/courseBuild";
import { battleLessons, lessonsFromPacks, packCourse, type LessonIndex, type LessonPack } from "../data/lessonPacks";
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
    writeLessonPacks(path.join(dir, "generated"));
  });
  afterAll(() => fs.rmSync(dir, { recursive: true, force: true }));

  test("the written files hold the same index and packs", () => {
    const written = require(path.join(dir, "generated", "lessonIndex.js")) as LessonIndex;
    expect(written).toEqual(plain(index));
    const files = require(path.join(dir, "generated", "packs.js")) as Array<() => () => string>;
    expect(files).toHaveLength(packs.length);
    packs.forEach((pack, number) => expect(JSON.parse(files[number]()())).toEqual(plain(pack)));
  });

  test("every lesson and question comes back the same, in the same order", () => {
    const loaded = lessonsFromPacks(plain(index), (number) => plain(packs[number]));
    expect(Object.keys(loaded.lessons)).toEqual(Object.keys(LESSONS_BY_ID));
    for (const id of Object.keys(LESSONS_BY_ID)) {
      expect(withoutTiers(loaded.lessons[id])).toEqual(plain(LESSONS_BY_ID[id]));
    }
    expect(plain(index.course)).toEqual(plain(COURSE));
  });

  test("packs are opened only when a lesson's questions are asked for, and a few are kept", () => {
    const opened: number[] = [];
    const loaded = lessonsFromPacks(plain(index), (number) => {
      opened.push(number);
      return plain(packs[number]);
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

  test("a unit's lessons share a pack", () => {
    for (const section of COURSE.sections) {
      for (const node of section.nodes) {
        const used = new Set(node.lessonIds.filter((id) => LESSONS_BY_ID[id]).map((id) => index.packOf[id]));
        expect(used.size).toBeLessThanOrEqual(2);
      }
    }
    expect(packs.length).toBeGreaterThan(10);
  });

  test("a packed question is asked at every tier exactly as the table asks it", () => {
    const { atTier } = require("../data/questionTiers") as typeof import("../data/questionTiers");
    let tiered = 0;
    for (const pack of packs) {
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
    for (const pack of packs)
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
    expect(BATTLE_LESSONS).toBeUndefined();
    const fromList = battle.flatMap(([lessonId, places]) => places.map((place) => ({ lessonId, challengeId: LESSONS_BY_ID[lessonId].challenges[place].id })));
    expect(fromList).toEqual(found.map(({ lessonId, challengeId }) => ({ lessonId, challengeId })));
    expect(found.length).toBeGreaterThan(1000);
  });
});
