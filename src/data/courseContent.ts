import type { LearningCourse, Lesson } from "../types";
import type { StoryPlan } from "./stories";
import type { TierEntry } from "./questionTiers";
import type { BundledContent, ContentManifest } from "./contentManifest";
import { lessonsFromPacks, type LessonIndex, type LessonPack } from "./lessonPacks";
import { readSaved, savedGeneration } from "../services/savedContent";
import { noteContentOpened, setContentSlices } from "../translations";

// The course as the app holds it (see lessonPacks.ts). src/data/generated is made from the lesson files each time the
// app is bundled (metro.config.js runs scripts/lesson-packs); tests build the course itself instead (courseBuild.ts).
const index = require("./generated/lessonIndex") as LessonIndex;
const manifest = require("./generated/manifest") as ContentManifest;
const bundled = require("./generated/bundled") as BundledContent;

/** Units found missing, with the savedGeneration they were looked for at (a unit's lessons are asked for often). */
const missing = new Map<string, number>();

/** A unit's lessons: inside the app, or downloaded and saved on the phone; undefined when neither (yet). */
export function openContentPack(key: string): unknown {
  const inApp = bundled.packs[key];
  if (inApp) return inApp();
  if (missing.get(key) === savedGeneration()) return undefined;
  const file = manifest.units[key]?.en;
  const text = file ? readSaved(file[0]) : undefined;
  if (text === undefined) {
    missing.set(key, savedGeneration());
    return undefined;
  }
  try {
    return JSON.parse(text) as unknown;
  } catch {
    return undefined;
  }
}

/** A unit's text in a language, the same way; undefined when it has none or it is not on the phone. */
function openSlice(key: string, language: string): Record<string, string> | undefined {
  const inApp = bundled.slices[language]?.[key];
  if (inApp) return inApp();
  const file = manifest.units[key]?.[language];
  const text = file ? readSaved(file[0]) : undefined;
  if (text === undefined) return undefined;
  try {
    return JSON.parse(text) as Record<string, string>;
  } catch {
    return undefined;
  }
}
setContentSlices(openSlice);

const built = lessonsFromPacks(index, (key) => {
  const pack = openContentPack(key) as LessonPack | undefined;
  // The unit's text in the learner's language is looked up while its lessons are on screen.
  if (pack) noteContentOpened(key);
  return pack;
});

export const COURSE: LearningCourse = index.course;
export const LESSONS_BY_ID: Record<string, Lesson> = built.lessons;
/** What is inside the app and what is downloaded (lessonContent.ts); undefined in tests, where every lesson is here. */
export const CONTENT_SETUP: { manifest: ContentManifest; bundled: BundledContent; packOf: Readonly<Record<string, string>> } | undefined = {
  manifest,
  bundled,
  packOf: index.packOf
};
/** The stories, made ahead when the app was bundled. */
export const storyPlansNow = (): StoryPlan[] => index.stories ?? [];
/**
 * Every question in a pack carries its own harder versions, so the app has no table of them (it would bring 18 MB of
 * source files into the app). A question made some other way simply has none.
 */
export const tierTableNow = (): Readonly<Record<string, TierEntry>> => ({});
/** How many packs have been opened since the app started (tests and the memory check use it). */
export const packsOpened = built.packsOpened;
// For the memory check (scripts and the web smoke test): how many packs the app has opened.
(globalThis as { __lessonPacksOpened?: () => number }).__lessonPacksOpened = built.packsOpened;
