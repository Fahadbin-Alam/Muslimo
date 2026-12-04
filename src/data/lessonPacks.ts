import type { Challenge, LearningCourse, Lesson } from "../types";
import type { StoryPlan } from "./stories";

/**
 * Lesson packs: how the app keeps the course light, the way Duolingo does. The course (the map of topics, units and
 * circles, and each lesson's page without its questions) is small and stays in memory. The questions, over 40,000 of
 * them, live in one pack per unit and are opened only when a lesson that needs them is played; a few packs stay open
 * at a time and the rest are let go.
 *
 * Only the first unit of each topic ships inside the app. The rest are downloaded a unit at a time, in the learner's
 * language only, and saved on the phone (src/services/lessonContent.ts), so the app stays small however many lessons
 * are added.
 *
 * The packs are made from the lesson files every time the app is bundled (scripts/lesson-packs, run by
 * metro.config.js), so they always hold exactly what courseBuild.ts builds: edit the lesson files as before.
 */

/** The battle questions found ahead of time (battleQuestions.ts): each lesson with the places of its questions, in order. */
export type BattleLessons = Array<[string, number[]]>;

/**
 * The parts of a lesson kept in its pack, read only when the lesson is opened: its questions and its page (the
 * texts, quotes and sources). What stays in memory is what the path and lists need: id, title, circle, unit, size.
 */
export const PACKED_FIELDS = [
  "challenges",
  "levelQuestions",
  "intro",
  "explanationContent",
  "whatYouWillLearn",
  "whyItMatters",
  "keyTakeaway",
  "storyMoment",
  "learnLine",
  "learnFacts",
  "quote",
  "learnSource",
  "learnDeeper",
  "sources",
  "sourceReferences",
  "unlockRules",
  "teachingMoments",
  "practiceActivities"
] as const satisfies ReadonlyArray<keyof Lesson>;

type PackedField = (typeof PACKED_FIELDS)[number];

/** What the app keeps in memory: the course, each lesson's light part, and where the rest of each lesson is. */
export type LessonIndex = {
  course: LearningCourse;
  /** Each lesson as courseBuild.ts makes it, without its PACKED_FIELDS. */
  lessons: Record<string, Partial<Lesson>>;
  /** The pack (by its key: the lesson's unit) holding each lesson's packed part. */
  packOf: Record<string, string>;
  /** Which PACKED_FIELDS each lesson has, as bits (bit i: PACKED_FIELDS[i]). */
  fieldsOf: Record<string, number>;
  battle: BattleLessons;
  /** The stories, made ahead (storyBuild.ts). */
  stories?: StoryPlan[];
};

/** One pack: lesson id to its packed part. */
export type LessonPack = Record<string, Partial<Pick<Lesson, PackedField>>>;

/** The pack of lessons that sit in no circle (a few lessons other screens open by id). */
export const LOOSE_PACK = "~loose";

/** A unit's pack key: its unit id, kept to letters, digits and dashes so it can name a file. */
export function packKeyOf(branchId: string) {
  return branchId.replace(/[^A-Za-z0-9_-]/g, "_");
}

/**
 * Splits the course into the index and the packs: one pack per unit, the way Duolingo sends a unit when the learner
 * gets to it. A unit's pack keeps its key from one version of the app to the next, so a learner's saved units stay
 * saved. A lesson in more than one circle goes in the pack of the first.
 */
export function packCourse(
  course: LearningCourse,
  lessonsById: Record<string, Lesson>,
  battle: BattleLessons,
  /** Fills in what a packed question carries with it (its harder versions: questionTiers.ts). */
  decorate: (challenge: Challenge) => Challenge = (challenge) => challenge
): { index: LessonIndex; packs: Record<string, LessonPack> } {
  const packOf: Record<string, string> = {};
  for (const section of course.sections) {
    for (const node of section.nodes) {
      for (const id of node.lessonIds) if (lessonsById[id] && packOf[id] === undefined) packOf[id] = packKeyOf(node.branchId);
    }
  }

  // Keep the lessons in the order courseBuild.ts made them: some screens list Object.values(LESSONS_BY_ID).
  const lessons: LessonIndex["lessons"] = {};
  const fieldsOf: Record<string, number> = {};
  const packs: Record<string, LessonPack> = {};
  for (const [id, lesson] of Object.entries(lessonsById)) {
    const light: Partial<Lesson> = {};
    const heavy: Record<string, unknown> = {};
    let bits = 0;
    for (const [key, value] of Object.entries(lesson)) {
      const at = (PACKED_FIELDS as readonly string[]).indexOf(key);
      if (at >= 0 && value !== undefined) {
        heavy[key] = key === "challenges" || key === "levelQuestions" ? (value as Challenge[]).map(decorate) : value;
        bits |= 1 << at;
      } else {
        (light as Record<string, unknown>)[key] = value;
      }
    }
    lessons[id] = light;
    fieldsOf[id] = bits;
    const key = (packOf[id] ??= LOOSE_PACK);
    (packs[key] ??= {})[id] = heavy as LessonPack[string];
  }
  return { index: { course, lessons, packOf, fieldsOf, battle }, packs };
}

/**
 * The lessons as the app uses them: a lesson's packed part (questions and page) is read from its pack when the
 * lesson asks for it, and the last few packs opened are kept (a lesson asks many times while it is played). A pack
 * that is not on the phone yet (lessonContent.ts downloads it) reads as a lesson with no questions and no page, and
 * is looked for again the next time it is asked for.
 */
export function lessonsFromPacks(
  index: LessonIndex,
  openPack: (key: string) => LessonPack | undefined,
  keepOpen = 8
): { lessons: Record<string, Lesson>; packsOpened: () => number; openKeys: () => string[] } {
  const open = new Map<string, LessonPack>();
  let opened = 0;
  const packFor = (key: string) => {
    let found = open.get(key);
    if (found) {
      // Most recently used last, so the oldest is the first let go.
      open.delete(key);
      open.set(key, found);
      return found;
    }
    found = openPack(key);
    if (!found) return undefined;
    opened += 1;
    open.set(key, found);
    if (open.size > keepOpen) open.delete(open.keys().next().value as string);
    return found;
  };

  // One getter and setter per field, shared by every lesson (each finds its lesson through `this`), so 12,000 lessons
  // do not each carry their own small functions.
  const accessors = PACKED_FIELDS.map((field) => ({
    get(this: Lesson) {
      const key = index.packOf[this.id];
      const value = key === undefined ? undefined : packFor(key)?.[this.id]?.[field];
      return value ?? (field === "challenges" ? [] : undefined);
    },
    // Nothing in the app changes a lesson; if something ever does, the lesson keeps its own copy of that part.
    set(this: Lesson, value: unknown) {
      Object.defineProperty(this, field, { value, enumerable: true, configurable: true, writable: true });
    }
  }));

  const lessons: Record<string, Lesson> = {};
  for (const [id, light] of Object.entries(index.lessons)) {
    const lesson = light as Lesson;
    const bits = index.fieldsOf[id] ?? 0;
    PACKED_FIELDS.forEach((field, at) => {
      // Questions always answer (an empty list when a lesson has none); the page's parts only when the lesson has them.
      if (!(bits & (1 << at)) && field !== "challenges") return;
      Object.defineProperty(lesson, field, { ...accessors[at], enumerable: true, configurable: true });
    });
    lessons[id] = lesson;
  }
  return { lessons, packsOpened: () => opened, openKeys: () => [...open.keys()] };
}

/** Battle questions (by id, in order) as the ready-made list: each lesson once, with the places of its questions. */
export function battleLessons(lessonsById: Record<string, Lesson>, found: ReadonlyArray<{ lessonId: string; challengeId: string }>): BattleLessons {
  const list: BattleLessons = [];
  let last: [string, number[]] | undefined;
  for (const { lessonId, challengeId } of found) {
    const place = lessonsById[lessonId].challenges.findIndex((challenge) => challenge.id === challengeId);
    if (!last || last[0] !== lessonId) {
      last = [lessonId, []];
      list.push(last);
    }
    last[1].push(place);
  }
  return list;
}
