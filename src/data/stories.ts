import type { Challenge, Lesson, LessonSource, TopicId } from "../types";
import { LESSONS_BY_ID } from "./course";
import { STORY_PLANS } from "./courseContent";
import { getLessonPicture, type LessonPicture } from "./lessonPictures";

// Story mode: the Seerah and the lives of the Companions told as stories, chapter by chapter. A story is made
// of the deep lessons already in the course (src/data/seerahUnits.ts, deepUnits.ts, sahabaUnits.ts), in their
// order, so every scene keeps its own checked source (Quran or a hadith with its sunnah.com number and grade)
// and nothing new is said that a lesson does not already teach. The teacher (the camel in its travel cloth)
// tells each scene; a question comes after every second scene and at the end. Pictures are places and things
// only (lessonPictures.ts), never a prophet or a Companion.

export type StoryGroup = "seerah" | "sahaba";

export type StoryScene = {
  /** The deep lesson this scene tells (English; screens localize it). */
  lesson: Lesson;
  source: LessonSource;
  /** A place or thing the scene names, the first time the story names it. */
  picture?: LessonPicture;
  /** Asked right after the scene. */
  question?: Challenge;
};

export type Story = {
  /** "story-<unit key>-<part>", kept stable so progress stays. */
  id: string;
  group: StoryGroup;
  topicId: TopicId;
  /** The unit (branch) the lessons are from. */
  unitId: string;
  /** The unit's title, e.g. "Seerah: the first revelation" or "Abu Bakr as-Siddiq". */
  title: string;
  description: string;
  /** 1-based part of the unit's story, and how many parts it has (long lives are told in parts). */
  part: number;
  parts: number;
  scenes: StoryScene[];
  /** The first picture in the story, for its row in the list. */
  cover?: LessonPicture;
};

/** A story as it ships with the course: each scene names its lesson and picture (storyBuild.ts makes these). */
export type StoryPlan = Omit<Story, "scenes" | "cover"> & {
  coverId?: string;
  scenes: Array<{ lessonId: string; pictureId?: string; question?: Challenge }>;
};

export { MAX_SCENES, partSizes, sceneAnswers } from "./storyParts";

/**
 * The stories, from the plans made with the course. A scene's lesson and source are read when the scene is shown,
 * so listing the stories opens no lesson.
 */
function fromPlans(plans: readonly StoryPlan[]): Story[] {
  return plans.map(({ coverId, scenes, ...story }) => {
    const cover = coverId ? getLessonPicture(coverId) : undefined;
    return {
      ...story,
      scenes: scenes.map(({ lessonId, pictureId, question }) => {
        const lesson = LESSONS_BY_ID[lessonId];
        const picture = pictureId ? getLessonPicture(pictureId) : undefined;
        const scene = { lesson, ...(picture ? { picture } : {}), ...(question ? { question } : {}) } as StoryScene;
        Object.defineProperty(scene, "source", {
          enumerable: true,
          configurable: true,
          get: () => lesson.learnSource ?? lesson.sources[0]
        });
        return scene;
      }),
      ...(cover ? { cover } : {})
    };
  });
}

export const STORIES: readonly Story[] = fromPlans(
  // Tests (and any build without ready-made plans) make them from the deep units.
  STORY_PLANS ?? (require("./storyBuild") as typeof import("./storyBuild")).storyPlans()
);

export function getStory(id: string): Story | undefined {
  return STORIES.find((story) => story.id === id);
}

/** The topics whose path offers story mode. */
export const STORY_TOPICS: readonly TopicId[] = ["prophets", "sahabah"];

export function storyGroupFor(topicId: TopicId | string | undefined): StoryGroup | undefined {
  return topicId === "prophets" ? "seerah" : topicId === "sahabah" ? "sahaba" : undefined;
}
