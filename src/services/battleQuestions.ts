import { LESSONS_BY_ID, allNodes } from "../data/course";
import { BATTLE_LESSONS } from "../data/courseContent";
import { answerShowsInText, isContextBound } from "../api/islamicLearningApi";
import { getTopicCopy } from "../i18n";
import type { Challenge, Lesson, SupportedLanguage, TopicId } from "../types";
import { localizeLessonContent } from "./contentLocalization";
import { BATTLE_QUESTIONS } from "./ummah";

/** `topic` names the question's topic, never its lesson: a lesson title can give the answer away. */
export type BattleQuestion = Challenge & { lessonId: string; topic: string };

/** A battle question: by its id, or (from the ready-made list) by its place in its lesson. */
type Candidate = { lessonId: string; challengeId?: string; challengeIndex?: number; topicId: TopicId; difficulty: number };

let candidates: Candidate[] | undefined;
let pool: Candidate[] | undefined;
let poolMin = 0;

/**
 * Every question fit for a battle, with its circle's difficulty: asked on its own (not a review copy, not bound to its
 * lesson's card, not giving the answer away), with a single right choice. The app gets this list ready-made with the
 * course (lessonPacks.ts), so a battle never opens every lesson to find its questions.
 */
function nodesByLesson() {
  const nodeOf = new Map<string, { difficulty?: number; topicId: TopicId }>();
  for (const node of allNodes) for (const lessonId of node.lessonIds) if (!nodeOf.has(lessonId)) nodeOf.set(lessonId, node);
  return nodeOf;
}

export function battleCandidatesFrom(lessons: Iterable<Lesson>): Array<Candidate & { challengeId: string }> {
  const nodeOf = nodesByLesson();
  const found: Array<Candidate & { challengeId: string }> = [];
  for (const lesson of lessons) {
    const node = nodeOf.get(lesson.id);
    if (!node || node.topicId === "ramadan") continue;
    for (const challenge of lesson.challenges) {
      if (challenge.isReview || challenge.choices.length < 2 || isContextBound(challenge.prompt) || answerShowsInText(challenge)) continue;
      if (!challenge.choices.some((choice) => choice.id === challenge.correctChoiceId)) continue;
      found.push({ lessonId: lesson.id, challengeId: challenge.id, topicId: node.topicId, difficulty: node.difficulty ?? 1 });
    }
  }
  return found;
}

/** The ready-made list (each lesson with the places of its battle questions), in the same order as found above. */
function fromReadyList(ready: ReadonlyArray<readonly [string, readonly number[]]>): Candidate[] {
  const nodeOf = nodesByLesson();
  const found: Candidate[] = [];
  for (const [lessonId, places] of ready) {
    const node = nodeOf.get(lessonId);
    if (!node) continue;
    for (const challengeIndex of places) found.push({ lessonId, challengeIndex, topicId: node.topicId, difficulty: node.difficulty ?? 1 });
  }
  return found;
}

/** Questions fit for a battle from hard circles (difficulty 4 and up; 3 and up for the youngest). */
function battlePool(minDifficulty: number) {
  if (pool && poolMin === minDifficulty) return pool;
  candidates ??= BATTLE_LESSONS ? fromReadyList(BATTLE_LESSONS) : battleCandidatesFrom(Object.values(LESSONS_BY_ID));
  pool = candidates.filter((candidate) => candidate.difficulty >= minDifficulty);
  poolMin = minDifficulty;
  return pool;
}

function shuffle<T>(items: T[], random: () => number) {
  const list = items.slice();
  for (let index = list.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(random() * (index + 1));
    [list[index], list[swap]] = [list[swap], list[index]];
  }
  return list;
}

/** BATTLE_QUESTIONS hard questions from different lessons, choices shuffled, in the learner's language. */
export function pickBattleQuestions(options: { language?: SupportedLanguage; young?: boolean; random?: () => number } = {}): BattleQuestion[] {
  const random = options.random ?? Math.random;
  const picked: BattleQuestion[] = [];
  const lessons = new Set<string>();
  for (const pick of shuffle(battlePool(options.young ? 3 : 4), random)) {
    if (picked.length >= BATTLE_QUESTIONS) break;
    if (lessons.has(pick.lessonId)) continue;
    const lesson = localizeLessonContent(LESSONS_BY_ID[pick.lessonId], options.language ?? "en");
    const challenge =
      pick.challengeId !== undefined ? lesson.challenges.find((item) => item.id === pick.challengeId) : lesson.challenges[pick.challengeIndex ?? -1];
    if (!challenge) continue;
    lessons.add(pick.lessonId);
    picked.push({
      ...challenge,
      id: `battle_${picked.length}_${challenge.id}`,
      choices: challenge.type === "true_false" ? challenge.choices : shuffle(challenge.choices, random),
      lessonId: lesson.id,
      topic: getTopicCopy(pick.topicId, options.language ?? "en").title
    });
  }
  return picked;
}

/** The same numbers from the same seed on every phone (mulberry32), so two friends get the same battle. */
export function seededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * A friend battle's questions: picked from the battle's seed, so both friends answer the same ones (each in their
 * own language). Always the full hard pool, whoever is younger, so it is the same battle for both.
 */
export function pickFriendBattleQuestions(seed: number, language?: SupportedLanguage) {
  return pickBattleQuestions({ language, random: seededRandom(seed) });
}
