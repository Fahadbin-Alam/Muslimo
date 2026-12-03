import { useSyncExternalStore } from "react";
import type { UserProfile } from "../types";

// When the daily reminder rings. By default ("auto") it learns the time of day this person usually
// does a lesson, from the first lesson of each recent day kept on this phone, and rings then. Until
// there are a few days to go on it rings at 7 PM, like before. The learner can also pick a fixed
// time in Settings. Saved on this phone at once, like the path scenery.

export type ReminderTimeChoice = "auto" | "morning" | "afternoon" | "evening" | "night";

export const REMINDER_TIME_CHOICES: ReminderTimeChoice[] = ["auto", "morning", "afternoon", "evening", "night"];

export const REMINDER_TIME_LABELS: Record<ReminderTimeChoice, string> = {
  auto: "Auto",
  morning: "Morning",
  afternoon: "Afternoon",
  evening: "Evening",
  night: "Night"
};

/** Minutes after midnight for each fixed choice. */
const FIXED_MINUTES: Record<Exclude<ReminderTimeChoice, "auto">, number> = {
  morning: 7 * 60,
  afternoon: 16 * 60,
  evening: 19 * 60,
  night: 21 * 60
};

/** The time used before the app knows the learner's habit: the old fixed evening reminder. */
export const DEFAULT_REMINDER_MINUTE = 19 * 60;
/** A learned time never rings earlier than 6 AM (after Fajr for most) or later than 9:30 PM. */
const EARLIEST_MINUTE = 6 * 60;
const LATEST_MINUTE = 21 * 60 + 30;
/** Days of first-lesson times kept, and how many are needed before the habit is trusted. */
const KEEP_DAYS = 14;
const MIN_DAYS = 3;
/** Lessons this close together (either side) count as the same habit. */
const HABIT_WINDOW = 90;
const DAY_MINUTES = 24 * 60;

const CHOICE_KEY = "sira-path-reminder-time";
const LOG_KEY = "sira-path-learning-times";

export interface LearningTimeSample {
  /** Local date, YYYY-MM-DD. */
  day: string;
  /** Minutes after local midnight of that day's first lesson. */
  minute: number;
}

// Loaded when first used, like deviceSettings, so screens can import this without the phone's storage.
function storage(): typeof import("./appStorage") | null {
  try {
    return require("./appStorage") as typeof import("./appStorage");
  } catch {
    return null;
  }
}

function getStoredItem(key: "sira-path-reminder-time" | "sira-path-learning-times") {
  return storage()?.getStoredItem(key) ?? null;
}

function setStoredItem(key: "sira-path-reminder-time" | "sira-path-learning-times", value: string) {
  storage()?.setStoredItem(key, value);
}

const listeners = new Set<() => void>();
let choiceMemory: ReminderTimeChoice | undefined;

export function getReminderTimeChoice(): ReminderTimeChoice {
  if (choiceMemory) return choiceMemory;
  let saved: string | null = null;
  try {
    saved = getStoredItem(CHOICE_KEY);
  } catch {
    saved = null;
  }
  choiceMemory = REMINDER_TIME_CHOICES.includes(saved as ReminderTimeChoice) ? (saved as ReminderTimeChoice) : "auto";
  return choiceMemory;
}

export function setReminderTimeChoice(choice: ReminderTimeChoice) {
  choiceMemory = choice;
  try {
    setStoredItem(CHOICE_KEY, choice);
  } catch {
    // Kept in memory for this run.
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function useReminderTimeChoice(): ReminderTimeChoice {
  return useSyncExternalStore(subscribe, getReminderTimeChoice, getReminderTimeChoice);
}

export function loadLearningTimes(): LearningTimeSample[] {
  try {
    const parsed = JSON.parse(getStoredItem(LOG_KEY) ?? "[]");
    return Array.isArray(parsed)
      ? parsed.filter((item): item is LearningTimeSample => typeof item?.day === "string" && Number.isFinite(item?.minute))
      : [];
  } catch {
    return [];
  }
}

/**
 * Notes a lesson's time if it is the first one seen on its day. Called with the learner's last lesson
 * time each time reminders are planned, so calling it again with the same time changes nothing.
 */
export function recordLearningTime(at: number | undefined) {
  if (!at || !Number.isFinite(at)) {
    return;
  }
  const samples = loadLearningTimes();
  const day = localDateKey(at);
  if (samples.some((sample) => sample.day === day)) {
    return;
  }
  const date = new Date(at);
  const next = [...samples, { day, minute: date.getHours() * 60 + date.getMinutes() }]
    .sort((left, right) => left.day.localeCompare(right.day))
    .slice(-KEEP_DAYS);
  try {
    setStoredItem(LOG_KEY, JSON.stringify(next));
  } catch {
    // Without storage the reminder keeps its default time.
  }
}

/** YYYY-MM-DD on this phone's clock (the same as reminderContent's, without loading storage). */
function localDateKey(value: number) {
  const date = new Date(value);
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

/** Signed minutes from `from` to `to` the short way round the clock (-720..720). */
function clockOffset(from: number, to: number) {
  return ((((to - from) % DAY_MINUTES) + DAY_MINUTES + DAY_MINUTES / 2) % DAY_MINUTES) - DAY_MINUTES / 2;
}

/**
 * The time of day this learner usually starts learning, in minutes after midnight, or undefined while
 * there is no clear habit yet. Finds the busiest 3-hour stretch of the clock (recent days count a
 * little more) and takes the middle lesson time in it, so one odd late night doesn't move it.
 */
export function usualLearningMinute(samples: LearningTimeSample[]): number | undefined {
  const recent = [...samples].sort((left, right) => left.day.localeCompare(right.day)).slice(-KEEP_DAYS);
  if (recent.length < MIN_DAYS) {
    return undefined;
  }
  let best: { minute: number; score: number; members: number[] } | undefined;
  recent.forEach((center) => {
    const members: number[] = [];
    let score = 0;
    recent.forEach((sample, index) => {
      const offset = clockOffset(center.minute, sample.minute);
      if (Math.abs(offset) <= HABIT_WINDOW) {
        members.push(offset);
        score += 1 + index / recent.length;
      }
    });
    if (!best || score > best.score) {
      best = { minute: center.minute, score, members };
    }
  });
  // One lesson time on its own isn't a habit.
  if (!best || best.members.length < 2) {
    return undefined;
  }
  const sorted = [...best.members].sort((left, right) => left - right);
  const middle = sorted.length % 2 === 1
    ? sorted[(sorted.length - 1) / 2]
    : (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2;
  return Math.round((((best.minute + middle) % DAY_MINUTES) + DAY_MINUTES) % DAY_MINUTES);
}

/**
 * Minutes after midnight when the daily reminder rings. A fixed choice rings at its time. Auto rings at
 * the usual learning time, rounded down to the quarter hour and kept between 6 AM and 9:30 PM, or at
 * 7 PM until there is a habit to go on.
 */
export function reminderMinute(choice: ReminderTimeChoice, samples: LearningTimeSample[]): number {
  if (choice !== "auto") {
    return FIXED_MINUTES[choice];
  }
  const usual = usualLearningMinute(samples);
  if (usual === undefined) {
    return DEFAULT_REMINDER_MINUTE;
  }
  const quarter = Math.floor(usual / 15) * 15;
  return Math.min(LATEST_MINUTE, Math.max(EARLIEST_MINUTE, quarter));
}

/** Whether Auto has found the learner's habit yet (Settings says the time it found). */
export function hasLearnedReminderTime(samples: LearningTimeSample[] = loadLearningTimes()) {
  return usualLearningMinute(samples) !== undefined;
}

/**
 * The reminder time for this phone right now. Records the last lesson first, so the newest lesson
 * always counts towards the habit before anything is planned from it.
 */
export function currentReminderMinute(lastLessonAt?: number) {
  recordLearningTime(lastLessonAt);
  return reminderMinute(getReminderTimeChoice(), loadLearningTimes());
}

/** The real last lesson only; opening the app is not a lesson and says nothing about the habit. */
export function lastLessonTime(user: Pick<UserProfile, "lastLearningAt"> | undefined) {
  const at = user?.lastLearningAt ? new Date(user.lastLearningAt).getTime() : NaN;
  return Number.isFinite(at) ? at : undefined;
}

/** `date`'s day at the reminder time. */
export function atReminderMinute(date: Date, minute: number) {
  const at = new Date(date);
  at.setHours(Math.floor(minute / 60), minute % 60, 0, 0);
  return at;
}

/** "7:30" and "AM"/"PM", for Settings to show (the words go through t()). */
export function formatReminderClock(minute: number) {
  const hours = Math.floor(minute / 60);
  const minutes = String(minute % 60).padStart(2, "0");
  return { clock: `${hours % 12 === 0 ? 12 : hours % 12}:${minutes}`, half: hours < 12 ? ("AM" as const) : ("PM" as const) };
}

/** For tests: forget the saved choice so the next read loads it again. */
export function resetReminderTimeForTests() {
  choiceMemory = undefined;
}
