import type { ChallengeLevel } from "./challengeLevel";
import type { Challenge } from "../types";

/**
 * Harder ways to ask the same question (Fahad, 2026-11-24: "for the same answer, rewrite it in a harder way", a few
 * levels for every category). Each question can have three tiers:
 *   1 Normal: the question as the lesson has it.
 *   2 Harder: the same fact, worded more tightly, with wrong answers close to the right one.
 *   3 Expert: the detail of the same source (who, when, how many, the exact words), still the same answer.
 * The right answer and the source never change, so a tier only asks what its lesson's source already says.
 * A true/false question's tiers are harder statements with the same truth (True stays True).
 *
 * Tiers are written in batches by hand (src/data/tiers/*), keyed by the question's English prompt and checked
 * against its answer, so a review copy of a question gets the same tiers. Every tier's words are in the bn/ur/ar
 * content catalogs (questionTiers.test.ts).
 */
/** 1 Easy (the lesson's own wording), 2 Medium, 3 Hard, 4 Super hard, 5 Extremely hard. */
export type Tier = 1 | 2 | 3 | 4 | 5;

/** A 4-choice tier: its prompt and three wrong answers. A true/false tier: just its statement. */
export type TierVersion = string | readonly [prompt: string, wrong1: string, wrong2: string, wrong3: string];

export type TierEntry = {
  /** The question's right answer, as its lesson has it ("True"/"False" for a true/false question). */
  answer: string;
  /** Level 2, Medium. */
  harder?: TierVersion;
  /** Level 3, Hard. */
  expert?: TierVersion;
  /** Level 4, Super hard: a deeper detail of the same source. */
  superHard?: TierVersion;
  /** Level 5, Extremely hard: the deepest detail of the same source. */
  extreme?: TierVersion;
};

/**
 * A question's harder versions. A question from a lesson pack carries its own (lessonPacks.ts), so the app never
 * loads the whole table; any other question looks them up in the table, loaded the first time one asks.
 */
let table: Readonly<Record<string, TierEntry>> | undefined;
export function tierEntryFor(challenge: Challenge): TierEntry | undefined {
  if (challenge.tierEntry !== undefined) return challenge.tierEntry ?? undefined;
  table ??= (require("./questionTierTable") as typeof import("./questionTierTable")).QUESTION_TIERS;
  return table[challenge.prompt];
}

/** Whether the whole table has been loaded (the memory check watches for it). */
export const tierTableLoaded = () => table !== undefined;

/** The tier a challenge level asks: Easy up to 1, then one tier a level: Medium 2, Hard 3, Super hard 4, Extremely hard 5. */
export function tierForLevel(level: number): Tier {
  if (level >= 5) return 5;
  if (level <= 1) return 1;
  return Math.floor(level) as Tier;
}

/** A question's version at `tier`, or the nearest easier one it has, with the tier it really is. */
function versionAt(entry: TierEntry, tier: Tier): { version: TierVersion; used: Exclude<Tier, 1> } | undefined {
  const versions: [Exclude<Tier, 1>, TierVersion | undefined][] = [
    [5, entry.extreme],
    [4, entry.superHard],
    [3, entry.expert],
    [2, entry.harder]
  ];
  for (const [used, version] of versions) if (used <= tier && version) return { version, used };
  return undefined;
}

function hash(value: string) {
  let result = 0;
  for (let index = 0; index < value.length; index += 1) result = (Math.imul(result, 31) + value.charCodeAt(index)) | 0;
  return Math.abs(result);
}

/** The base question a tiered one was made from (itself when it is not tiered). */
export function baseOf(challenge: Challenge): Challenge {
  return challenge.tierBase ?? challenge;
}

/** The tier a question is asked at now: 1 for the lesson's own wording. */
export function tierOf(challenge: Challenge): Tier {
  return challenge.tier ?? 1;
}

/** True when the question has a harder way to ask it. */
export function hasTiers(challenge: Challenge) {
  const base = baseOf(challenge);
  const entry = tierEntryFor(base);
  return Boolean(entry && entry.answer === answerOf(base) && (entry.harder || entry.expert || entry.superHard || entry.extreme));
}

function answerOf(challenge: Challenge) {
  return challenge.choices.find((choice) => choice.id === challenge.correctChoiceId)?.label;
}

/**
 * The question asked at `tier` (or the nearest easier tier it has): same id root, same answer, same source and Why.
 * A question with no tiers, or one whose answer is not the tier's, stays as it is.
 */
export function atTier(challenge: Challenge, tier: Tier): Challenge {
  const base = baseOf(challenge);
  if (tier === 1) return base;
  const entry = tierEntryFor(base);
  const answer = answerOf(base);
  if (!entry || entry.answer !== answer || !answer) return base;
  const found = versionAt(entry, tier);
  if (!found) return base;
  const { version, used } = found;

  if (typeof version === "string") {
    // True/false: the harder statement, the same True/False answer.
    if (base.type !== "true_false") return base;
    return { ...base, id: `${base.id}_t${used}`, prompt: version, tier: used, tierBase: base };
  }

  const [prompt, ...wrong] = version;
  const labels = [...wrong];
  labels.splice(hash(`${base.id}:${used}`) % 4, 0, answer);
  const choices = labels.map((label, index) => ({ id: String.fromCharCode(97 + index), label }));
  return {
    ...base,
    id: `${base.id}_t${used}`,
    type: "multiple_choice",
    prompt,
    choices,
    correctChoiceId: choices[labels.indexOf(answer)].id,
    tier: used,
    tierBase: base
  };
}

/** Every question of a lesson at `tier` (those with no tiers stay as they are). */
export function challengesAtTier(challenges: Challenge[], tier: Tier): Challenge[] {
  return challenges.map((challenge) => atTier(challenge, tier));
}

/** The tier a lesson is asked at for a learner at `level`. */
export function lessonTier(level: ChallengeLevel): Tier {
  return tierForLevel(level);
}
