import type { Challenge, Lesson, LessonSource } from "../types";

// How stories are cut into parts and which questions a scene can ask (stories.ts, storyBuild.ts).

/** A part is at most this many scenes, so a story takes a few minutes. */
export const MAX_SCENES = 7;

/** Splits n scenes into parts as even as can be, none longer than MAX_SCENES. */
export function partSizes(count: number): number[] {
  if (count <= 0) return [];
  const parts = Math.ceil(count / MAX_SCENES);
  const base = Math.floor(count / parts);
  const extra = count % parts;
  return Array.from({ length: parts }, (_, index) => base + (index < extra ? 1 : 0));
}

const longWords = (text: string) =>
  text
    .toLowerCase()
    .replace(/[^a-z0-9' ]/g, " ")
    .split(/\s+/)
    .filter((word) => word.length > 3);

/** Whether a scene says a question's answer: a true/false always can; a choice needs a word of its answer in the scene. */
export function sceneAnswers(lesson: Lesson, source: LessonSource | undefined, question: Challenge) {
  if (question.type === "true_false") return true;
  const told = [lesson.title, lesson.learnLine, lesson.intro, ...(lesson.learnFacts ?? []), source?.summary].join(" ").toLowerCase();
  const answer = question.choices.find((choice) => choice.id === question.correctChoiceId)?.label ?? "";
  return longWords(answer).some((word) => told.includes(word.replace(/s$/, "")));
}

