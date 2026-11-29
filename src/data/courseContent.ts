import type { LearningCourse, Lesson } from "../types";
import type { StoryPlan } from "./stories";
import { lessonsFromPacks, type BattleLessons, type LessonIndex, type LessonPack } from "./lessonPacks";

// The course as the app holds it (see lessonPacks.ts). src/data/generated is made from the lesson files each time the
// app is bundled (metro.config.js runs scripts/lesson-packs); tests build the course itself instead (courseBuild.ts).
const index = require("./generated/lessonIndex") as LessonIndex;
// Each entry requires its pack only when called, so a pack's text is not even read until a lesson needs it.
const packFiles = require("./generated/packs") as Array<() => () => string>;

const built = lessonsFromPacks(index, (pack) => JSON.parse(packFiles[pack]()()) as LessonPack);

export const COURSE: LearningCourse = index.course;
export const LESSONS_BY_ID: Record<string, Lesson> = built.lessons;
export const STORY_PLANS: StoryPlan[] | undefined = index.stories;
export const BATTLE_LESSONS: BattleLessons | undefined = index.battle;
/** How many packs have been opened since the app started (tests and the memory check use it). */
export const packsOpened = built.packsOpened;
// For the memory check (scripts and the web smoke test): how many packs the app has opened.
(globalThis as { __lessonPacksOpened?: () => number }).__lessonPacksOpened = built.packsOpened;
