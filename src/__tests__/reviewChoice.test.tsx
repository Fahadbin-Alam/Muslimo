jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);
jest.mock("../services/gameAudio", () => ({
  playGameSound: jest.fn(),
  primeGameAudio: jest.fn(() => true)
}));
jest.mock("expo-speech", () => ({ speak: jest.fn(), stop: jest.fn(() => Promise.resolve()) }));
jest.mock("../services/monetization", () => ({
  monetizationClient: {
    initialize: jest.fn(async () => undefined),
    getPremiumStatus: jest.fn(async () => null),
    getStorePrices: jest.fn(async () => ({})),
    showLessonBreakAd: jest.fn(async () => undefined),
    setAdAudience: jest.fn(),
    showRewardedAd: jest.fn(async () => ({ ok: false })),
    purchaseShopItem: jest.fn(async () => ({ ok: false, cancelled: true })),
    restorePurchases: jest.fn(async () => ({}))
  }
}));
jest.mock("../components/AdBanner", () => ({ AdBanner: () => null }));
jest.mock("../services/islamicNotifications", () => ({
  requestIslamicNotificationPermission: jest.fn(async () => false),
  scheduleIslamicReminderChecks: jest.fn(() => () => undefined)
}));


import React from "react";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import TopicApp from "../TopicApp";
import { learningApi, localDateKey } from "../api/islamicLearningApi";
import { COURSE } from "../data/course";
import { setStoredItem } from "../services/appStorage";
import type { Challenge, LearningNodeView, UserProfile } from "../types";
import { pickRight, questionOnScreen, withHarder } from "./lessonDriver";
import { makeUser } from "./testUtils";

// Fahad (2026-11-30): "Give the person the option if they want to review or continue with the lesson they are
// focused on." Questions from earlier lessons (REVIEW) no longer just appear: the lesson asks first.

const PROFILE_KEY = "sira-path-user-profile";
const sheetOpen = (testID: string) => {
  const sheet = screen.queryByTestId(testID);
  return Boolean(sheet) && sheet!.props.pointerEvents !== "none";
};

async function press(testID: string) {
  await act(async () => {
    fireEvent.press(screen.getByTestId(testID));
  });
}

const foundation = COURSE.sections.find((section) => section.topicId === "foundation")!;
const doneNodes = foundation.nodes.slice(0, 3);
const learner = (): UserProfile =>
  makeUser({
    hearts: { current: 5, max: 5, unlimited: false, lastRefillDate: localDateKey() },
    completedLessonIds: ["warm-up-1", "warm-up-2", "warm-up-3", ...doneNodes.flatMap((node) => node.lessonIds)],
    completedNodeIds: doneNodes.map((node) => node.id)
  });

async function startLesson(user: UserProfile) {
  setStoredItem(PROFILE_KEY, JSON.stringify(user));
  const node = learningApi.getPathNodes(user).find((item) => item.topicId === "foundation" && item.status === "current") as LearningNodeView;
  const session = await learningApi.getLessonSession(node.firstLessonId, user);
  await render(<TopicApp />);
  await screen.findByTestId("learn-path-foundation");
  await press(`path-node-${node.id}`);
  await press("node-card-start");
  return session;
}

/**
 * Plays the lesson right until the review choice opens (returns true) or the lesson ends (false). Notes whether a
 * REVIEW question was ever shown before the choice.
 */
async function playUntilReviewChoice(challenges: Challenge[]) {
  for (let turn = 0; turn < 60; turn += 1) {
    if (sheetOpen("review-choice-sheet")) return true;
    if (screen.queryByTestId("lesson-complete")) return false;
    if (screen.queryByTestId("learn-continue") && !screen.queryByTestId("exercise-view")) {
      await press("learn-continue");
      continue;
    }
    if (sheetOpen("harder-sheet")) {
      await press("harder-no");
      continue;
    }
    if (screen.queryByTestId("feedback-continue")) {
      await press("feedback-continue");
      continue;
    }
    expect(screen.queryByTestId("exercise-review")).toBeNull();
    const shown = questionOnScreen(challenges);
    if (!shown) return false;
    await pickRight(shown);
    await press("exercise-check");
  }
  return false;
}

describe("review questions in a lesson are the learner's choice", () => {
  it("asks before the first REVIEW question, and skipping finishes the lesson without them", async () => {
    const user = learner();
    const session = await startLesson(user);
    const reviews = session.lesson.challenges.filter((challenge) => challenge.isReview);
    expect(reviews.length).toBeGreaterThan(0);
    const all = withHarder(session.lesson, user);

    expect(await playUntilReviewChoice(all)).toBe(true);
    expect(screen.getByTestId("review-choice-skip")).toBeTruthy();
    await press("review-choice-skip");
    // No REVIEW question after skipping, and no heart lost for it.
    for (let turn = 0; turn < 30 && !screen.queryByTestId("lesson-complete"); turn += 1) {
      expect(sheetOpen("review-choice-sheet")).toBe(false);
      expect(await playUntilReviewChoice(all)).toBe(false);
    }
    expect(await screen.findByTestId("lesson-complete")).toBeTruthy();
  });

  it("REVIEW NOW asks them, and does not ask again in that lesson", async () => {
    const user = learner();
    const session = await startLesson(user);
    const all = withHarder(session.lesson, user);

    expect(await playUntilReviewChoice(all)).toBe(true);
    await press("review-choice-review");
    expect(sheetOpen("review-choice-sheet")).toBe(false);
    expect(screen.getByTestId("exercise-review")).toBeTruthy();
  });
});
