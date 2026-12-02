import type { Lesson } from "../types";

/**
 * The short tracking link printed on the lesson share card and sent with it (site/links.json "share"): it opens the
 * store on the phone that taps it, and each open is counted on the stats page as "Lesson share cards".
 */
export const SHARE_CARD_LINK = "https://fahadbin-alam.github.io/Muslimo/go/share/";

/** Quotes longer than this don't fit the card: the card says what was learned instead. Sacred text is never cut. */
export const SHARE_QUOTE_MAX = 320;

/**
 * What the share card after a lesson shows besides its title and the streak:
 * - "quote": the ayah or narration the learn card quoted, word for word, with its reference;
 * - "learned": the learn card's one line, with the source that says it;
 * - nothing, when the lesson has neither with a source (the card then shows the title and the streak only).
 */
export type LessonShareBody =
  | { kind: "quote"; text: string; reference: string }
  | { kind: "learned"; text: string; reference: string };

export type LessonShareCard = {
  title: string;
  streakDays: number;
  body?: LessonShareBody;
};

/**
 * The card's words for a lesson (already in the learner's language). Nothing goes on it without its source, and the
 * source is written out in full ("Sahih al-Bukhari 28", not "Bukhari 28"): people who don't know the app read it.
 */
export function lessonShareBody(lesson: Pick<Lesson, "quote" | "learnLine" | "learnSource">): LessonShareBody | undefined {
  const quote = lesson.quote?.text?.trim();
  const quoteReference = lesson.quote?.reference?.trim();
  if (quote && quoteReference && quote.length <= SHARE_QUOTE_MAX) {
    return { kind: "quote", text: quote, reference: quoteReference };
  }
  const line = lesson.learnLine?.trim();
  const reference = lesson.learnSource?.reference?.trim();
  if (line && reference) {
    return { kind: "learned", text: line, reference: reference };
  }
  return undefined;
}

export function lessonShareCard(lesson: Pick<Lesson, "quote" | "learnLine" | "learnSource">, title: string, streakDays: number): LessonShareCard {
  return { title, streakDays, body: lessonShareBody(lesson) };
}
