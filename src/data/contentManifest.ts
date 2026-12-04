/**
 * Where each unit the app downloads lives on the website (see src/services/lessonContent.ts). The app is made with
 * this list (scripts/lesson-packs writes it into src/data/generated/manifest.js), so a phone always asks for exactly
 * the lessons its own version was made with.
 */

/** A file on the website: its name (the hash of what it holds, so it never changes) and its size in bytes. */
export type ContentFile = [hash: string, bytes: number];

export type ContentManifest = {
  /**
   * Every unit that is not inside the app, by its pack key (lessonPacks.ts): `en` is its lessons, and each language
   * its own text for them. A language with nothing to add has no file.
   */
  units: Record<string, { en: ContentFile } & Partial<Record<string, ContentFile>>>;
};

/** The units inside the app, read straight from the app's own code. */
export type BundledContent = {
  packs: Record<string, () => unknown>;
  slices: Partial<Record<string, Record<string, () => Record<string, string>>>>;
};

/** The search's list of every hadith and ayah the lessons teach, downloaded like a unit the first time search opens. */
export const SEARCH_PACK = "~search";

/** Every battle question (battleQuestions.ts), downloaded like a unit the first time a battle starts. */
export const BATTLE_PACK = "~battle";

/** The battle pack: each lesson with its battle questions, in the order of the course's battle list. */
export type BattlePack = Array<[lessonId: string, questions: import("../types").Challenge[]]>;
