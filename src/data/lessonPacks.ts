import type { Challenge, LearningCourse, Lesson } from "../types";
import type { StoryPlan } from "./stories";

/**
 * Lesson packs: how the app keeps the course light, the way Duolingo does. The course (the map of topics, units and
 * circles, and each lesson's page without its questions) is small and stays in memory. The questions, over 40,000 of
 * them, live in packs of a few dozen lessons each and are opened only when a lesson that needs them is played; a
 * few packs stay open at a time and the rest are let go.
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
  /** The pack (by number) holding each lesson's packed part. */
  packOf: Record<string, number>;
  /** Which PACKED_FIELDS each lesson has, as bits (bit i: PACKED_FIELDS[i]). */
  fieldsOf: Record<string, number>;
  battle: BattleLessons;
  /** The stories, made ahead (storyBuild.ts). */
  stories?: StoryPlan[];
};

/** One pack: lesson id to its packed part. */
export type LessonPack = Record<string, Partial<Pick<Lesson, PackedField>>>;

/** About how much question text goes in a pack, so opening one stays quick on a cheap phone. */
export const PACK_BYTES = 250_000;

/**
 * Splits the course into the index and the packs. Lessons go into packs in the order the course teaches them, so the
 * lessons of one unit (and the next few) share a pack and playing through a unit opens one or two packs.
 */
export function packCourse(
  course: LearningCourse,
  lessonsById: Record<string, Lesson>,
  battle: BattleLessons,
  /** Fills in what a packed question carries with it (its harder versions: questionTiers.ts). */
  decorate: (challenge: Challenge) => Challenge = (challenge) => challenge,
  packBytes = PACK_BYTES
): { index: LessonIndex; packs: LessonPack[] } {
  const order: string[] = [];
  const placed = new Set<string>();
  const place = (id: string) => {
    if (!placed.has(id) && lessonsById[id]) {
      placed.add(id);
      order.push(id);
    }
  };
  for (const section of course.sections) for (const node of section.nodes) node.lessonIds.forEach(place);
  Object.keys(lessonsById).forEach(place);

  // Keep the lessons in the order courseBuild.ts made them: some screens list Object.values(LESSONS_BY_ID).
  const lessons: LessonIndex["lessons"] = {};
  const fieldsOf: Record<string, number> = {};
  const packed: Record<string, LessonPack[string]> = {};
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
    packed[id] = heavy as LessonPack[string];
  }

  const packs: LessonPack[] = [];
  const packOf: Record<string, number> = {};
  let current: LessonPack = {};
  let size = 0;
  for (const id of order) {
    const bytes = JSON.stringify(packed[id]).length;
    if (size > 0 && size + bytes > packBytes) {
      packs.push(current);
      current = {};
      size = 0;
    }
    current[id] = packed[id];
    size += bytes;
    packOf[id] = packs.length;
  }
  if (size > 0 || !packs.length) packs.push(current);
  return { index: { course, lessons, packOf, fieldsOf, battle }, packs };
}

/**
 * The lessons as the app uses them: a lesson's packed part (questions and page) is read from its pack when the
 * lesson asks for it, and the last few packs opened are kept (a lesson asks many times while it is played).
 */
export function lessonsFromPacks(
  index: LessonIndex,
  openPack: (pack: number) => LessonPack,
  keepOpen = 6
): { lessons: Record<string, Lesson>; packsOpened: () => number } {
  const open = new Map<number, LessonPack>();
  let opened = 0;
  const packFor = (pack: number) => {
    let found = open.get(pack);
    if (found) {
      // Most recently used last, so the oldest is the first let go.
      open.delete(pack);
      open.set(pack, found);
      return found;
    }
    found = openPack(pack);
    opened += 1;
    open.set(pack, found);
    if (open.size > keepOpen) open.delete(open.keys().next().value as number);
    return found;
  };

  // One getter and setter per field, shared by every lesson (each finds its lesson through `this`), so 12,000 lessons
  // do not each carry their own small functions.
  const accessors = PACKED_FIELDS.map((field) => ({
    get(this: Lesson) {
      const pack = index.packOf[this.id];
      const value = pack === undefined ? undefined : packFor(pack)[this.id]?.[field];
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
  return { lessons, packsOpened: () => opened };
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
