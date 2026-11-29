import type { Challenge, LearningCourse, Lesson } from "../types";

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

/** What the app keeps in memory: the course, the lessons without their questions, and where each lesson's are. */
export type LessonIndex = {
  course: LearningCourse;
  /** Each lesson as courseBuild.ts makes it, without `challenges`. */
  lessons: Record<string, Omit<Lesson, "challenges">>;
  /** The pack (by number) holding each lesson's questions. */
  packOf: Record<string, number>;
  battle: BattleLessons;
};

/** One pack: lesson id to its questions. */
export type LessonPack = Record<string, Challenge[]>;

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

  const packs: LessonPack[] = [];
  const packOf: Record<string, number> = {};
  let current: LessonPack = {};
  let size = 0;
  for (const id of order) {
    const challenges = lessonsById[id].challenges;
    const bytes = JSON.stringify(challenges).length;
    if (size > 0 && size + bytes > packBytes) {
      packs.push(current);
      current = {};
      size = 0;
    }
    current[id] = challenges;
    size += bytes;
    packOf[id] = packs.length;
  }
  if (size > 0 || !packs.length) packs.push(current);

  // Keep the lessons in the order courseBuild.ts made them: some screens list Object.values(LESSONS_BY_ID).
  const lessons: LessonIndex["lessons"] = {};
  for (const [id, lesson] of Object.entries(lessonsById)) {
    const { challenges: _challenges, ...page } = lesson;
    lessons[id] = page;
  }
  return { index: { course, lessons, packOf, battle }, packs };
}

/**
 * The lessons as the app uses them: each lesson's `challenges` is read from its pack the first time it is asked for,
 * and the last few packs opened are kept (a lesson asks for its questions many times while it is played).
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

  const lessons: Record<string, Lesson> = {};
  for (const [id, page] of Object.entries(index.lessons)) {
    const lesson = page as Lesson;
    const pack = index.packOf[id];
    Object.defineProperty(lesson, "challenges", {
      enumerable: true,
      configurable: true,
      get: () => (pack === undefined ? [] : packFor(pack)[id] ?? []),
      // Nothing in the app changes a lesson's questions; if something ever does, the lesson keeps its own copy.
      set(value: Challenge[]) {
        Object.defineProperty(lesson, "challenges", { value, enumerable: true, configurable: true, writable: true });
      }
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
