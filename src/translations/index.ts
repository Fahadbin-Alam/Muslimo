import type { SupportedLanguage } from "../types";
import { contentNow, loadContent } from "./contentFiles";

// English text -> translated text. `ui/` holds the app's screens; `content/` holds lessons, topics and
// placement questions (see scripts/i18n). The screens' lines are part of the app. A language's other text is a file
// of its own (contentFiles.ts), read only when someone picks the language (or searches in its letters): until it has
// been read, translationOf finds only the screens' lines. App.tsx reads the learner's language before the first
// screen, and TopicApp waits for a newly picked one before it switches (ensureLanguage). The two halves are read
// where they are, never copied into one object: a merged copy would hold every line twice.
//
// The lines found only inside one unit's lessons are not in that file: they come with the unit, in the learner's
// language only (src/services/lessonContent.ts), and are looked up while the unit's lessons are in use (the units
// opened most recently, see noteContentOpened).
export type TranslationCatalog = Record<string, string>;

const EMPTY_CATALOG: TranslationCatalog = {};
const uiLoaded: Partial<Record<SupportedLanguage, TranslationCatalog>> = {};
const contentLoaded: Partial<Record<SupportedLanguage, TranslationCatalog>> = {};
const contentPending: Partial<Record<SupportedLanguage, Promise<boolean>>> = {};
const merged: Partial<Record<SupportedLanguage, TranslationCatalog>> = {};
const own = Object.prototype.hasOwnProperty;

function loadUi(language: SupportedLanguage): TranslationCatalog | undefined {
  switch (language) {
    case "ar":
      return require("./ui/ar.json");
    case "bn":
      return require("./ui/bn.json");
    case "ur":
      return require("./ui/ur.json");
    case "id":
      return require("./ui/id.json");
    case "fr":
      return require("./ui/fr.json");
    default:
      return undefined;
  }
}

function uiOf(language: SupportedLanguage): TranslationCatalog | undefined {
  if (language === "en") {
    return undefined;
  }

  return (uiLoaded[language] ??= loadUi(language));
}

function contentOf(language: SupportedLanguage): TranslationCatalog | undefined {
  if (language === "en") {
    return undefined;
  }

  return (contentLoaded[language] ??= contentNow(language));
}

/** True once the language's lesson text has been read (English always is). */
export function isLanguageReady(language: SupportedLanguage): boolean {
  return language === "en" || uiOf(language) === undefined || contentOf(language) !== undefined;
}

/**
 * Reads the language's lesson text, once. Resolves true when it is ready; false when the file could not be read
 * (the app then shows those lines in English, and a later call tries again).
 */
export function ensureLanguage(language: SupportedLanguage): Promise<boolean> {
  if (isLanguageReady(language)) {
    return Promise.resolve(true);
  }

  return (contentPending[language] ??= loadContent(language).then(
    (catalog) => {
      contentLoaded[language] = catalog;
      delete merged[language];
      return true;
    },
    () => {
      delete contentPending[language];
      return false;
    }
  ));
}

type SliceSource = (key: string, language: string) => TranslationCatalog | undefined;
let sliceSource: SliceSource | undefined;
/** The units whose text is looked up, most recent last. */
const recentUnits: string[] = [];
/** Units always looked up while they are wanted (the search's words). */
const pinnedUnits = new Set<string>();
/** How many units' text is kept at once: a review can mix questions from a dozen units. */
const RECENT_UNITS = 32;
/** `${language}|${unit}` to the unit's text; null when it is not on the phone (asked again after a download). */
const slices = new Map<string, TranslationCatalog | null>();

/** Where a unit's text in a language is read from (courseContent.ts). */
export function setContentSlices(source: SliceSource) {
  sliceSource = source;
  slices.clear();
}

/** A unit's lessons are in use: its text is looked up from now on (until a few dozen other units have been). */
export function noteContentOpened(key: string) {
  const at = recentUnits.lastIndexOf(key);
  if (at === recentUnits.length - 1 && at >= 0) return;
  if (at >= 0) recentUnits.splice(at, 1);
  recentUnits.push(key);
  if (recentUnits.length > RECENT_UNITS) {
    const gone = recentUnits.shift()!;
    if (!pinnedUnits.has(gone)) for (const cached of [...slices.keys()]) if (cached.endsWith(`|${gone}`)) slices.delete(cached);
  }
}

/** Keeps a unit's text looked up (true) or lets it go (false). */
export function pinContent(key: string, pinned: boolean) {
  if (pinned) pinnedUnits.add(key);
  else {
    pinnedUnits.delete(key);
    if (!recentUnits.includes(key)) for (const cached of [...slices.keys()]) if (cached.endsWith(`|${key}`)) slices.delete(cached);
  }
}

/** Something new was saved on the phone: units read as missing are looked for again. */
export function contentSaved() {
  for (const [key, value] of [...slices.entries()]) if (value === null) slices.delete(key);
}

function sliceOf(language: SupportedLanguage, key: string) {
  const cacheKey = `${language}|${key}`;
  let slice = slices.get(cacheKey);
  if (slice === undefined) {
    slice = sliceSource?.(key, language) ?? null;
    slices.set(cacheKey, slice);
  }
  return slice;
}

/** The language's text for an English line, or undefined when it has none. A screen's line wins over a lesson's. */
export function translationOf(language: SupportedLanguage, text: string): string | undefined {
  const ui = uiOf(language);
  if (!ui) {
    return undefined;
  }
  if (own.call(ui, text)) {
    return ui[text];
  }
  const content = contentOf(language);
  if (content && own.call(content, text)) {
    return content[text];
  }
  if (!sliceSource) {
    return undefined;
  }
  for (let at = recentUnits.length - 1; at >= 0; at -= 1) {
    const slice = sliceOf(language, recentUnits[at]);
    if (slice && own.call(slice, text)) return slice[text];
  }
  for (const key of pinnedUnits) {
    const slice = sliceOf(language, key);
    if (slice && own.call(slice, text)) return slice[text];
  }
  return undefined;
}

/**
 * The whole catalog as one object, for checks that walk every line (tests, scripts). It is a merged copy, built the
 * first time it is asked for: the app reads single lines with translationOf instead.
 */
export function getCatalog(language: SupportedLanguage): TranslationCatalog {
  const ui = uiOf(language);
  if (!ui) {
    return EMPTY_CATALOG;
  }

  return (merged[language] ??= { ...(contentOf(language) ?? EMPTY_CATALOG), ...ui });
}

/** The languages whose lesson text is in memory now (for the test that the app opens without the ones it does not show). */
export function loadedLanguages(): SupportedLanguage[] {
  return (Object.keys(contentLoaded) as SupportedLanguage[]).filter((language) => contentLoaded[language]);
}
