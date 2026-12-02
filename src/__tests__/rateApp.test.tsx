import React from "react";
import { Linking } from "react-native";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { getUiStrings } from "../i18n";
import { openRatingPage } from "../services/appUpdate";
import { createEmptyLearnerProfile } from "../services/foundationAssessment";
import type { UserProfile } from "../types";
import { ProfileView } from "../ui/screens";

jest.mock("../services/gameAudio", () => ({
  playGameSound: jest.fn(),
  primeGameAudio: jest.fn(() => true)
}));

jest.mock("../ui/screens/FormattedCount", () => {
  const actual = jest.requireActual("../ui/screens/FormattedCount");
  const { Text } = require("react-native");
  return { ...actual, FormattedCount: ({ value, style }: { value: number; style?: object }) => <Text style={style}>{actual.formatNumber(value)}</Text> };
});

const strings = getUiStrings("en");

const user: UserProfile = {
  id: 1,
  username: "amina",
  displayName: "Amina Rahman",
  avatarInitials: "AR",
  hasAccount: true,
  accountEmail: "amina@example.com",
  streakDays: 4,
  totalXp: 120,
  dailyGoalXp: 30,
  gems: 500,
  hearts: { current: 2, max: 5, unlimited: false, lastRefillDate: "2026-10-18" },
  completedLessonIds: [],
  completedNodeIds: []
};

async function solveGate() {
  const question = String(screen.getByTestId("grownup-question").props.children);
  const [a, b] = (question.match(/\d+/g) ?? []).map(Number);
  await fireEvent.press(screen.getByTestId(`grownup-option-${a * b}`));
}

describe("Rate Muslimo row on the Me tab", () => {
  it("is hidden where there is no store page to rate on", async () => {
    await render(<ProfileView user={user} strings={strings} learnerProfile={createEmptyLearnerProfile()} onOpenSettings={jest.fn()} />);
    expect(screen.queryByTestId("profile-rate")).toBeNull();
  });

  it("asks a grown-up before opening the store", async () => {
    const onRateApp = jest.fn();
    await render(<ProfileView user={user} strings={strings} learnerProfile={createEmptyLearnerProfile()} onOpenSettings={jest.fn()} onRateApp={onRateApp} />);
    await fireEvent.press(screen.getByTestId("profile-rate"));
    expect(onRateApp).not.toHaveBeenCalled();
    await solveGate();
    await act(async () => undefined);
    expect(onRateApp).toHaveBeenCalledTimes(1);
  });

  it("opens the Play page on Android and Apple's write-a-review box on iPhone", async () => {
    const open = jest.spyOn(Linking, "openURL").mockResolvedValue(true);
    await openRatingPage("android");
    await openRatingPage("ios");
    expect(open.mock.calls.map(([url]) => url)).toEqual([
      "market://details?id=com.islamiclearning.muslimo",
      "itms-apps://apps.apple.com/app/id6828072104?action=write-review"
    ]);
    open.mockRestore();
  });
});
