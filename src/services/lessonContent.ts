import { CONTENT_SETUP, COURSE } from "../data/course";
import type { ContentFile } from "../data/contentManifest";
import { getActiveLanguage } from "../i18n";
import { contentSaved } from "../translations";
import type { LearningSection, SupportedLanguage } from "../types";
import { isOnline } from "./network";
import { downloadFile, isSaved, removeSaved, savedBytes } from "./savedContent";

/**
 * Lessons the way Duolingo sends them. The app carries the first unit of every topic, so anyone can start any topic
 * straight away, even with no internet. Every other unit is downloaded from the Muslimo website when the learner
 * opens it (a few seconds at most: a unit is about 50 KB), in English and the learner's language only, and is then
 * kept on the phone for good, so it works offline from then on.
 *
 * - Everyone: the unit a lesson is in comes down when the lesson opens, and the next unit comes down quietly while
 *   the learner is on the last circles of this one, so a weak signal never stops them mid-unit.
 * - Everyone: units of lessons finished before this way of loading came in are saved again in the background.
 * - Premium: "Download for offline" on a topic saves the whole topic ahead of time (downloadTopic).
 *
 * In tests every lesson is in memory (CONTENT_SETUP is undefined there) and everything reads as ready.
 */

export type DownloadProgress = { done: number; total: number };

/** How many files download at the same time. */
const PARALLEL_DOWNLOADS = 3;

const listeners = new Set<() => void>();
const inFlight = new Map<string, Promise<boolean>>();

/** Called whenever something new is saved, so screens showing what is downloaded can look again. */
export function subscribeLessonContent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function changed() {
  contentSaved();
  listeners.forEach((listener) => listener());
}

/** The unit (pack key) a lesson is in; undefined for a lesson the course does not have. */
export function unitOfLesson(lessonId: string) {
  return CONTENT_SETUP?.packOf[lessonId];
}

const keyOfBranch = (branchId: string) => branchId.replace(/[^A-Za-z0-9_-]/g, "_");

/** The files a unit needs in a language: none when it is inside the app (or in tests). */
function filesOf(key: string, language: SupportedLanguage): ContentFile[] {
  const unit = CONTENT_SETUP?.manifest.units[key];
  if (!unit) return [];
  const files: ContentFile[] = [unit.en];
  const own = language === "en" ? undefined : unit[language];
  if (own) files.push(own);
  return files;
}

/** True when the unit is inside the app, or saved on the phone (with its text in `language`). */
export function isUnitReady(key: string, language: SupportedLanguage = getActiveLanguage()) {
  return filesOf(key, language).every(([hash]) => isSaved(hash));
}

/** True when the unit ships inside the app. */
export function isUnitInApp(key: string) {
  return !CONTENT_SETUP || !CONTENT_SETUP.manifest.units[key];
}

/** True when every one of these lessons can be played now, with no internet. */
export function lessonsReady(lessonIds: readonly string[], language: SupportedLanguage = getActiveLanguage()) {
  return unitsOf(lessonIds).every((key) => isUnitReady(key, language));
}

function unitsOf(lessonIds: readonly string[]) {
  const keys = new Set<string>();
  for (const id of lessonIds) {
    const key = unitOfLesson(id);
    if (key) keys.add(key);
  }
  return [...keys];
}

function fetchFile([hash, bytes]: ContentFile) {
  let pending = inFlight.get(hash);
  if (!pending) {
    pending = downloadFile(hash, bytes).finally(() => inFlight.delete(hash));
    inFlight.set(hash, pending);
  }
  return pending;
}

/** Downloads the files a few at a time. Resolves true when all are saved. */
async function fetchAll(files: ContentFile[], onProgress?: (progress: DownloadProgress) => void) {
  const missing = files.filter(([hash]) => !isSaved(hash));
  const total = missing.length;
  let done = 0;
  let failed = false;
  let next = 0;
  onProgress?.({ done, total });
  const worker = async () => {
    while (next < missing.length && !failed) {
      const file = missing[next];
      next += 1;
      if (await fetchFile(file)) {
        done += 1;
        onProgress?.({ done, total });
      } else failed = true;
    }
  };
  await Promise.all(Array.from({ length: Math.min(PARALLEL_DOWNLOADS, total) }, worker));
  if (done) changed();
  return !failed && done === total;
}

/**
 * Makes sure these units can be played: downloads whatever of them is not on the phone yet. Resolves true when all
 * are ready; false when one could not be downloaded (no internet), and the learner is told to connect once.
 */
export async function ensureUnits(keys: readonly string[], language: SupportedLanguage = getActiveLanguage()) {
  const files = keys.flatMap((key) => filesOf(key, language));
  if (files.every(([hash]) => isSaved(hash))) return true;
  return fetchAll(files);
}

/** The same, for the units these lessons are in. */
export function ensureLessons(lessonIds: readonly string[], language: SupportedLanguage = getActiveLanguage()) {
  return ensureUnits(unitsOf(lessonIds), language);
}

/** Downloads these units quietly when online; never throws and never waits for an answer. */
export function saveUnitsQuietly(keys: readonly string[], language: SupportedLanguage = getActiveLanguage()) {
  if (!CONTENT_SETUP || !isOnline()) return Promise.resolve(false);
  return ensureUnits(keys, language).catch(() => false);
}

function sectionOfNode(nodeId: string) {
  return COURSE.sections.find((section) => section.nodes.some((node) => node.id === nodeId));
}

/** The units of a topic, in the order the path teaches them. */
export function unitsOfSection(section: Pick<LearningSection, "nodes">) {
  const keys: string[] = [];
  for (const node of section.nodes) {
    const key = keyOfBranch(node.branchId);
    if (!keys.includes(key)) keys.push(key);
  }
  return keys;
}

/**
 * The unit a circle is in, and the next unit of its topic when the circle is among the last few of its unit: what
 * opening the circle saves on the phone.
 */
export function unitsForNode(nodeId: string, ahead = 3) {
  const section = sectionOfNode(nodeId);
  if (!section) return [];
  const at = section.nodes.findIndex((node) => node.id === nodeId);
  const node = section.nodes[at];
  const keys = [keyOfBranch(node.branchId)];
  const later = section.nodes.slice(at + 1);
  const leftInUnit = later.filter((item) => item.branchId === node.branchId).length;
  const nextUnit = later.find((item) => item.branchId !== node.branchId);
  if (nextUnit && leftInUnit < ahead) keys.push(keyOfBranch(nextUnit.branchId));
  return keys;
}

/** What a topic's "Download for offline" would do: how many of its units are saved, and how much is left to get. */
export function topicDownloadState(section: Pick<LearningSection, "nodes">, language: SupportedLanguage = getActiveLanguage()) {
  const keys = unitsOfSection(section);
  let ready = 0;
  let bytesLeft = 0;
  for (const key of keys) {
    const missing = filesOf(key, language).filter(([hash]) => !isSaved(hash));
    if (!missing.length) ready += 1;
    bytesLeft += missing.reduce((sum, [, bytes]) => sum + bytes, 0);
  }
  return { ready, total: keys.length, bytesLeft, complete: ready === keys.length };
}

/** Premium: saves every unit of a topic on the phone, so the whole topic works with no internet. */
export function downloadTopic(section: Pick<LearningSection, "nodes">, onProgress?: (progress: DownloadProgress) => void, language: SupportedLanguage = getActiveLanguage()) {
  const files = unitsOfSection(section).flatMap((key) => filesOf(key, language));
  return fetchAll(files, onProgress);
}

/**
 * The units of every lesson the learner has finished, saved again in the background (the learner played them
 * before this app version, or picked another language since). Reviews, quizzes and practice ask their questions.
 */
export function saveFinishedUnits(completedLessonIds: readonly string[] | undefined, language: SupportedLanguage = getActiveLanguage()) {
  return saveUnitsQuietly(unitsOf(completedLessonIds ?? []), language);
}

/** Bytes the downloaded lessons take on the phone. */
export function downloadedLessonBytes() {
  return CONTENT_SETUP ? savedBytes() : 0;
}

/** Removes downloaded units, keeping the ones of lessons the learner has finished. */
export function removeDownloadedLessons(keepLessonIds: readonly string[] = []) {
  if (!CONTENT_SETUP) return;
  const keep = new Set<string>();
  for (const key of unitsOf(keepLessonIds)) {
    const unit = CONTENT_SETUP.manifest.units[key];
    if (unit) for (const file of Object.values(unit)) if (file) keep.add(file[0]);
  }
  removeSaved(keep);
  changed();
}

/** Tests only. */
export function resetLessonContentForTests() {
  inFlight.clear();
  listeners.clear();
}

/**
 * The learner picked another language: every unit already on the phone gets its text in that language too, quietly,
 * so the lessons they saved keep working offline in the new language.
 */
export function saveLanguageForSavedUnits(language: SupportedLanguage) {
  if (!CONTENT_SETUP || language === "en") return Promise.resolve(false);
  const keys = Object.entries(CONTENT_SETUP.manifest.units)
    .filter(([, unit]) => isSaved(unit.en[0]))
    .map(([key]) => key);
  return saveUnitsQuietly(keys, language);
}
