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
import { Share } from "react-native";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import TopicApp from "../TopicApp";
import { learningApi, localDateKey } from "../api/islamicLearningApi";
import { setStoredItem } from "../services/appStorage";
import { SHARE_CARD_LINK } from "../services/lessonShare";
import type { LearningNodeView } from "../types";
import { finishLessonRight } from "./lessonDriver";
import { makeUser } from "./testUtils";

// Fahad asked for a share card after each lesson: what was learned, with its source, the streak and Muslimo's link.

const PROFILE_KEY = "sira-path-user-profile";

async function press(testID: string) {
  await act(async () => {
    fireEvent.press(screen.getByTestId(testID));
  });
}

async function finishFirstLesson() {
  const user = makeUser({ hasAccount: true, lastTopicId: "foundation", hearts: { current: 5, max: 5, unlimited: false, lastRefillDate: localDateKey() } });
  setStoredItem(PROFILE_KEY, JSON.stringify(user));
  const node = learningApi.getPathNodes(user).find((item) => item.status !== "locked" && item.status !== "completed") as LearningNodeView;
  const session = await learningApi.getLessonSession(node.firstLessonId, user);
  await render(<TopicApp />);
  await screen.findByTestId("learn-path-foundation");
  await press(`path-node-${node.id}`);
  await press("node-card-start");
  await finishLessonRight(session.lesson.challenges);
  expect(await screen.findByTestId("lesson-complete")).toBeTruthy();
  return session.lesson;
}

describe("the share card after a lesson", () => {
  beforeEach(() => {
    jest.spyOn(Share, "share").mockResolvedValue({ action: "sharedAction" });
  });

  it("opens from Lesson complete with the lesson's words and source, and shares the counted link", async () => {
    setStoredItem("sira-path-kids-mode", "off");
    await finishFirstLesson();
    await press("complete-share");
    expect(screen.getByTestId("lesson-share-card")).toBeTruthy();
    expect(screen.getByTestId("lesson-share-reference").props.children).toBeTruthy();
    await press("lesson-share-send");
    expect(Share.share).toHaveBeenCalledWith(expect.objectContaining({ message: expect.stringContaining(SHARE_CARD_LINK) }));
    expect(screen.queryByTestId("lesson-share-pop")).toBeNull();
    expect(screen.getByTestId("lesson-complete")).toBeTruthy();
  });

  it("is not offered in Kids mode", async () => {
    setStoredItem("sira-path-kids-mode", "on");
    await finishFirstLesson();
    expect(screen.queryByTestId("complete-share")).toBeNull();
  });
});
