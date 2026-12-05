import React from "react";
import { Animated } from "react-native";
import { act, render, screen } from "@testing-library/react-native";
import { setAppInFrontForTests } from "../ui/ambient";
import { camelFaceFor } from "../ui/Camel";
import { Mascot, camelOutfitFor } from "../ui/Mascot";
import { useIdleClock } from "../ui/idleLife";
import { IDLE_MS, SceneProvider } from "../ui/sceneMood";

jest.mock("../services/gameAudio", () => ({
  playGameSound: jest.fn(),
  primeGameAudio: jest.fn(() => true)
}));

function Clock() {
  useIdleClock(true, 1000);
  return null;
}

describe("the camel is the mascot", () => {
  it("shows the camel wherever a screen asks for the mascot", async () => {
    await render(<Mascot mood="cheer" size={80} tappable testID="sheet-mascot" />);
    expect(screen.getByTestId("sheet-mascot").props.accessibilityLabel).toBe("camel");
  });

  it("gives the camel a face for every mood", () => {
    expect(camelFaceFor("cheer")).toBe("happy");
    expect(camelFaceFor("sad")).toBe("sad");
    expect(camelFaceFor("cry")).toBe("sad");
    expect(camelFaceFor("sleepy")).toBe("sleep");
    expect(camelFaceFor("laugh")).toBe("laugh");
    expect(camelFaceFor("think")).toBe("calm");
    expect(camelFaceFor(undefined)).toBe("calm");
  });

  it("dresses the camel in reading glasses for scholarly topics", () => {
    expect(camelOutfitFor("scholar")).toBe("reader");
    expect(camelOutfitFor("ihram")).toBe("plain");
  });
});

describe("background life rests while nobody is looking", () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => jest.useRealTimers());

  it("stops the looping clocks once the path falls asleep, and starts them on a touch", async () => {
    const loop = jest.spyOn(Animated, "loop");
    const wake: { current: (() => void) | null } = { current: null };
    await render(
      <SceneProvider wakeRef={wake}>
        <Clock />
      </SceneProvider>
    );
    await act(async () => jest.advanceTimersByTime(1600));
    const started = loop.mock.calls.length;
    expect(started).toBeGreaterThan(0);
    const stops = loop.mock.results.map((result) => jest.spyOn(result.value as Animated.CompositeAnimation, "stop"));
    await act(async () => jest.advanceTimersByTime(IDLE_MS + 100));
    expect(stops.some((stop) => stop.mock.calls.length > 0)).toBe(true);
    await act(async () => wake.current?.());
    await act(async () => jest.advanceTimersByTime(1600));
    expect(loop.mock.calls.length).toBeGreaterThan(started);
    loop.mockRestore();
  });

  it("stops them while the app is in the background", async () => {
    const loop = jest.spyOn(Animated, "loop");
    await render(
      <SceneProvider idle={false}>
        <Clock />
      </SceneProvider>
    );
    await act(async () => jest.advanceTimersByTime(1600));
    const stops = loop.mock.results.map((result) => jest.spyOn(result.value as Animated.CompositeAnimation, "stop"));
    await act(async () => setAppInFrontForTests(false));
    expect(stops.some((stop) => stop.mock.calls.length > 0)).toBe(true);
    await act(async () => setAppInFrontForTests(true));
    loop.mockRestore();
  });
});
