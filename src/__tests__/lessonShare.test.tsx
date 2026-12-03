const mockCapture = jest.fn();
jest.mock("react-native-view-shot", () => ({ captureRef: (...args: unknown[]) => mockCapture(...args) }));
jest.mock("expo-sharing", () => ({ isAvailableAsync: jest.fn(async () => true), shareAsync: jest.fn(async () => undefined) }));
jest.mock("../services/gameAudio", () => ({
  playGameSound: jest.fn(),
  primeGameAudio: jest.fn(() => true)
}));

import React from "react";
import { Share, type View } from "react-native";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { LESSONS_BY_ID } from "../data/course";
import { SHARE_CARD_LINK, SHARE_QUOTE_MAX, lessonShareBody, lessonShareCard } from "../services/lessonShare";
import { lessonShareMessage } from "../services/shareApp";
import { shareLessonCard } from "../services/shareCard.native";
import { LessonComplete } from "../ui/lesson";
import { LessonSharePop } from "../ui/lesson/LessonSharePop";
import links from "../../site/links.json";

const source = (reference?: string) => ({ id: "s", site: "sunnah", category: "hadith", title: "t", url: "https://sunnah.com/x", summary: "", reference }) as never;

describe("what the lesson share card says", () => {
  it("quotes the ayah or narration word for word, with its reference", () => {
    expect(lessonShareBody({ quote: { text: "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ", reference: "Quran 3:2" } })).toEqual({ kind: "quote", text: "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ", reference: "Quran 3:2" });
    expect(lessonShareBody({ quote: { text: "Feed people.", reference: "Sahih al-Bukhari 28" } })).toEqual({ kind: "quote", text: "Feed people.", reference: "Sahih al-Bukhari 28" });
  });

  it("never cuts a long quote: it says what was learned, with the source, instead", () => {
    const long = "word ".repeat(SHARE_QUOTE_MAX);
    expect(lessonShareBody({ quote: { text: long, reference: "Sahih Muslim 1" }, learnLine: "Be kind.", learnSource: source("Sahih Muslim 1") })).toEqual({
      kind: "learned",
      text: "Be kind.",
      reference: "Sahih Muslim 1"
    });
  });

  it("puts nothing on the card without its source", () => {
    expect(lessonShareBody({ quote: { text: "Some words" } })).toBeUndefined();
    expect(lessonShareBody({ learnLine: "Be kind.", learnSource: source(undefined) })).toBeUndefined();
    expect(lessonShareBody({ learnLine: "Be kind." })).toBeUndefined();
  });

  it("every lesson's card words carry a source", () => {
    const bodies = Object.values(LESSONS_BY_ID).map((lesson) => lessonShareBody(lesson)).filter(Boolean);
    expect(bodies.length).toBeGreaterThan(5000);
    for (const body of bodies) expect(body!.reference.trim()).not.toBe("");
  });

  it("uses the counted share link, which the website builds", () => {
    expect((links.sources as Record<string, unknown>).share).toBeTruthy();
    expect(SHARE_CARD_LINK).toBe("https://fahadbin-alam.github.io/Muslimo/go/share/");
    expect(lessonShareMessage("Salam for everyone", SHARE_CARD_LINK)).toContain(SHARE_CARD_LINK);
    expect(lessonShareMessage("Salam for everyone", SHARE_CARD_LINK)).toContain("Today I learned: Salam for everyone");
  });
});

describe("the share card", () => {
  beforeEach(() => {
    mockCapture.mockReset();
    jest.spyOn(Share, "share").mockResolvedValue({ action: "sharedAction" });
  });

  it("shows the ayah, its reference, the streak and the QR code, and shares", async () => {
    const onShare = jest.fn();
    const card = lessonShareCard({ quote: { text: "ٱللَّهُ لَآ إِلَٰهَ إِلَّا هُوَ", reference: "Quran 3:2" } }, "Al Imran: the opening", 4);
    await render(<LessonSharePop visible card={card} accent="#21B573" onShare={onShare} onClose={jest.fn()} />);
    expect(screen.getByTestId("lesson-share-quote")).toBeTruthy();
    expect(screen.getByTestId("lesson-share-reference")).toHaveTextContent("Quran 3:2");
    expect(screen.getByTestId("lesson-share-streak")).toHaveTextContent("4 days in a row.");
    expect(screen.getByTestId("lesson-share-qr")).toBeTruthy();
    expect(screen.getByText("Muslimo")).toBeTruthy();
    await fireEvent.press(screen.getByTestId("lesson-share-send"));
    expect(onShare).toHaveBeenCalledTimes(1);
  });

  it("labels a learned line with its source and leaves the streak off at 0", async () => {
    const card = lessonShareCard({ learnLine: "Allah is more merciful to us than a mother to her child.", learnSource: source("Sahih al-Bukhari 5999") }, "More merciful than a mother", 0);
    await render(<LessonSharePop visible card={card} accent="#21B573" onShare={jest.fn()} onClose={jest.fn()} />);
    expect(screen.getByTestId("lesson-share-learned")).toBeTruthy();
    expect(screen.getByTestId("lesson-share-reference")).toHaveTextContent("Source: Sahih al-Bukhari 5999");
    expect(screen.queryByTestId("lesson-share-streak")).toBeNull();
  });

  it("opens from the lesson complete screen, and only when there is a card", async () => {
    jest.useFakeTimers();
    const onShare = jest.fn(async () => undefined);
    const card = lessonShareCard({ quote: { text: "Feed people.", reference: "Sahih al-Bukhari 28" } }, "Salam for everyone", 2);
    await render(<LessonComplete title="Salam for everyone" xp={10} stars={3} streakDays={2} share={card} onShare={onShare} mascotVariant="boy" accent="#21B573" onContinue={jest.fn()} />);
    await act(async () => {
      jest.advanceTimersByTime(3000);
    });
    expect(screen.queryByTestId("lesson-share-pop")).toBeNull();
    await fireEvent.press(screen.getByTestId("complete-share"));
    expect(screen.getByTestId("lesson-share-pop")).toBeTruthy();
    await fireEvent.press(screen.getByTestId("lesson-share-send"));
    expect(onShare).toHaveBeenCalledTimes(1);
    screen.unmount();

    await render(<LessonComplete title="Salam for everyone" xp={10} stars={3} streakDays={2} mascotVariant="boy" accent="#21B573" onContinue={jest.fn()} />);
    expect(screen.queryByTestId("complete-share")).toBeNull();
    await act(async () => {
      jest.advanceTimersByTime(3000);
    });
    jest.useRealTimers();
    screen.unmount();
  });

  it("sends the card as a picture with the counted link, or the text when it can't", async () => {
    mockCapture.mockResolvedValue("file:///tmp/card.png");
    await shareLessonCard({} as View, "Salam for everyone");
    expect(mockCapture).toHaveBeenCalled();
    mockCapture.mockRejectedValue(new Error("no view"));
    await shareLessonCard({} as View, "Salam for everyone");
    expect(Share.share).toHaveBeenLastCalledWith(expect.objectContaining({ message: expect.stringContaining(SHARE_CARD_LINK) }));
  });
});
