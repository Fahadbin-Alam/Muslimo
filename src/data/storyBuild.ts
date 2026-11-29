import type { DeepUnit } from "./deepKit";
import { COURSE, LESSONS_BY_ID } from "./course";
import { DEEP_UNITS } from "./deepUnits";
import { pictureForLesson, pictureForText } from "./lessonPictures";
import { SAHABA_UNITS } from "./sahabaUnits";
import { SEERAH_UNITS } from "./seerahUnits";
import type { Story, StoryGroup, StoryPlan, StoryScene } from "./stories";
import { partSizes, sceneAnswers } from "./storyParts";
import type { Challenge, Lesson, LessonSource } from "../types";

// Builds the stories from the deep units (see stories.ts). The app gets them ready-made with the course
// (lessonPacks.ts), so it never loads the deep units' files to tell a story; tests build them here.

/** The Companions told as stories, in the order the Sahabah topic teaches them. */
const SAHABA_KEYS = ["abubakr", "umar", "uthman", "ali", ...SAHABA_UNITS.map((unit) => unit.key), "muhajirun"];

function lessonsOf(unit: DeepUnit): Lesson[] {
  return unit.lessons.flatMap((item) => {
    const lesson = LESSONS_BY_ID[`lesson-deep-${unit.key}-${item.slug}`];
    return lesson ? [lesson] : [];
  });
}

/**
 * The question after a scene: one of the scene's own lesson questions whose answer the scene just said, turning
 * through them from scene to scene so true/false and multiple choice both come up.
 */
function questionFor(lesson: Lesson, source: LessonSource | undefined, sceneNumber: number): Challenge | undefined {
  const own = lesson.challenges.filter((challenge) => challenge.type === "multiple_choice" || challenge.type === "true_false");
  if (!own.length) return undefined;
  const turned = own.map((_, index) => own[(sceneNumber + index) % own.length]);
  const picked = turned.find((challenge) => sceneAnswers(lesson, source, challenge));
  return picked ? { ...picked, id: `story-${picked.id}`, sourceLessonId: lesson.id, sourceNodeId: lesson.nodeId } : undefined;
}

function buildStories(group: StoryGroup, units: DeepUnit[]): Story[] {
  return units.flatMap((unit) => {
    const lessons = lessonsOf(unit);
    const section = COURSE.sections.find((item) => item.topicId === unit.topicId);
    const branch = section?.branches.find((item) => item.id === unit.branchId);
    if (!lessons.length || !branch) return [];
    const sizes = partSizes(lessons.length);
    let start = 0;
    return sizes.map((size, index) => {
      const chunk = lessons.slice(start, start + size);
      start += size;
      const shown = new Set<string>();
      const scenes = chunk.map((lesson, sceneIndex): StoryScene => {
        const source = lesson.learnSource ?? lesson.sources[0];
        const found = pictureForLesson(lesson) ?? pictureForText(lesson.learnFacts?.join("\n"));
        const picture = found && !shown.has(found.id) ? found : undefined;
        if (picture) shown.add(picture.id);
        const asks = sceneIndex % 2 === 1 || sceneIndex === chunk.length - 1;
        const question = asks ? questionFor(lesson, source, sceneIndex) : undefined;
        return { lesson, source, ...(picture ? { picture } : {}), ...(question ? { question } : {}) };
      });
      return {
        id: `story-${unit.key}-${index + 1}`,
        group,
        topicId: unit.topicId,
        unitId: unit.branchId,
        title: branch.title,
        description: branch.description,
        part: index + 1,
        parts: sizes.length,
        scenes,
        ...(scenes.find((scene) => scene.picture) ? { cover: scenes.find((scene) => scene.picture)!.picture } : {})
      };
    });
  });
}

function buildAll(): Story[] {
  const byKey = new Map(DEEP_UNITS.map((unit) => [unit.key, unit]));

  return [
  ...buildStories("seerah", [...SEERAH_UNITS]),
  ...buildStories(
    "sahaba",
    SAHABA_KEYS.flatMap((key) => {
      const unit = byKey.get(key);
      return unit ? [unit] : [];
    })
  )
  ];

}

/** The stories as plans: each scene names its lesson (and picture) instead of carrying them. */
export function storyPlans(): StoryPlan[] {
  return buildAll().map(({ scenes, cover, ...story }) => ({
    ...story,
    ...(cover ? { coverId: cover.id } : {}),
    scenes: scenes.map((scene) => ({
      lessonId: scene.lesson.id,
      ...(scene.picture ? { pictureId: scene.picture.id } : {}),
      ...(scene.question ? { question: scene.question } : {})
    }))
  }));
}

/** The stories exactly as the deep units build them (tests compare them with the ready-made ones). */
export const buildStoriesForTests = buildAll;
