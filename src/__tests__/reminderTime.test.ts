jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock")
);

jest.mock("expo-notifications", () => ({
  setNotificationHandler: jest.fn(),
  getPermissionsAsync: jest.fn(async () => ({ granted: true, canAskAgain: true })),
  requestPermissionsAsync: jest.fn(async () => ({ granted: true, canAskAgain: true })),
  cancelScheduledNotificationAsync: jest.fn(async () => undefined),
  scheduleNotificationAsync: jest.fn(async (request) => request.identifier),
  setNotificationChannelAsync: jest.fn(async () => undefined),
  SchedulableTriggerInputTypes: { DATE: "date" },
  AndroidImportance: { DEFAULT: 3 },
  IosAuthorizationStatus: { PROVISIONAL: 3 }
}));

import { comebackMessage } from "../services/comebackReminders";
import {
  DEFAULT_REMINDER_MINUTE,
  currentReminderMinute,
  formatReminderClock,
  getReminderTimeChoice,
  loadLearningTimes,
  recordLearningTime,
  reminderMinute,
  resetReminderTimeForTests,
  setReminderTimeChoice,
  usualLearningMinute,
  type LearningTimeSample
} from "../services/reminderTime";
import { setStoredItem } from "../services/appStorage";
import { makeUser } from "./testUtils";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const native = require("../services/islamicNotifications.native") as typeof import("../services/islamicNotifications.native");

const at = (value: string) => new Date(value).getTime();
const ALL_ON = { dailyInactivity: true, weeklyInactivity: true, streakReminders: true, islamicReminders: true };
const days = (...times: string[]): LearningTimeSample[] =>
  times.map((time, index) => {
    const [hours, minutes] = time.split(":").map(Number);
    return { day: `2026-11-${String(index + 1).padStart(2, "0")}`, minute: hours * 60 + minutes };
  });

beforeEach(() => {
  setStoredItem("sira-path-learning-times", "[]");
  setStoredItem("sira-path-reminder-time", "auto");
  resetReminderTimeForTests();
});

describe("usual learning time", () => {
  it("waits for a few days of lessons before trusting a habit", () => {
    expect(usualLearningMinute([])).toBeUndefined();
    expect(usualLearningMinute(days("07:10", "07:20"))).toBeUndefined();
    expect(reminderMinute("auto", days("07:10", "07:20"))).toBe(DEFAULT_REMINDER_MINUTE);
  });

  it("finds a morning learner and rings at that quarter hour", () => {
    const samples = days("07:40", "07:35", "07:50", "07:42");
    expect(usualLearningMinute(samples)).toBe(7 * 60 + 41);
    expect(reminderMinute("auto", samples)).toBe(7 * 60 + 30);
  });

  it("ignores one odd late night", () => {
    const samples = days("16:10", "16:30", "23:50", "16:20", "16:15");
    expect(reminderMinute("auto", samples)).toBe(16 * 60 + 15);
  });

  it("follows a habit across midnight without landing in the middle of the day", () => {
    const usual = usualLearningMinute(days("23:30", "00:10", "23:50", "23:40"));
    expect(usual === undefined ? -1 : usual >= 23 * 60 || usual < 60).toBe(true);
    // Never rings later than 9:30 PM or earlier than 6 AM.
    expect(reminderMinute("auto", days("23:30", "00:10", "23:50", "23:40"))).toBe(21 * 60 + 30);
    expect(reminderMinute("auto", days("04:50", "05:05", "05:00"))).toBe(6 * 60);
  });

  it("needs two lessons near each other to call it a habit", () => {
    expect(usualLearningMinute(days("06:00", "12:00", "18:00"))).toBeUndefined();
  });

  it("uses a fixed time when the learner picks one", () => {
    const samples = days("07:40", "07:35", "07:50");
    expect(reminderMinute("morning", samples)).toBe(7 * 60);
    expect(reminderMinute("afternoon", samples)).toBe(16 * 60);
    expect(reminderMinute("evening", samples)).toBe(19 * 60);
    expect(reminderMinute("night", samples)).toBe(21 * 60);
  });

  it("keeps only the first lesson of each day, for two weeks", () => {
    recordLearningTime(at("2026-11-01T08:00:00"));
    recordLearningTime(at("2026-11-01T20:00:00"));
    recordLearningTime(at("2026-11-01T08:00:00"));
    expect(loadLearningTimes()).toEqual([{ day: "2026-11-01", minute: 8 * 60 }]);

    for (let day = 2; day <= 20; day += 1) {
      recordLearningTime(at(`2026-11-${String(day).padStart(2, "0")}T09:00:00`));
    }
    const kept = loadLearningTimes();
    expect(kept).toHaveLength(14);
    expect(kept[kept.length - 1].day).toBe("2026-11-20");
  });

  it("remembers the choice and counts the newest lesson before planning", () => {
    setReminderTimeChoice("night");
    resetReminderTimeForTests();
    expect(getReminderTimeChoice()).toBe("night");

    setReminderTimeChoice("auto");
    recordLearningTime(at("2026-11-01T13:05:00"));
    recordLearningTime(at("2026-11-02T13:20:00"));
    expect(currentReminderMinute(at("2026-11-03T13:10:00"))).toBe(13 * 60);
  });

  it("formats the time for Settings", () => {
    expect(formatReminderClock(7 * 60 + 30)).toEqual({ clock: "7:30", half: "AM" });
    expect(formatReminderClock(21 * 60)).toEqual({ clock: "9:00", half: "PM" });
    expect(formatReminderClock(12 * 60 + 15)).toEqual({ clock: "12:15", half: "PM" });
  });
});

describe("daily reminders at the usual time", () => {
  it("rings once a day at the time given, every ladder day", () => {
    const slots = native.getComebackSlots(at("2026-10-22T07:40:00"), at("2026-10-22T07:45:00"), ALL_ON, 7 * 60 + 30);
    const daily = slots.filter((slot) => slot.step !== "resume");
    expect(daily).toHaveLength(7);
    daily.forEach((slot) => expect([slot.at.getHours(), slot.at.getMinutes()]).toEqual([7, 30]));
    // One reminder per day at most.
    const dayKeys = slots.map((slot) => slot.at.toDateString());
    expect(new Set(dayKeys).size).toBe(dayKeys.length);
  });

  it("schedules a morning learner's streak reminder for the next morning", async () => {
    jest.useFakeTimers({ now: at("2026-11-04T07:45:00"), doNotFake: ["nextTick", "setImmediate", "queueMicrotask"] });
    try {
      recordLearningTime(at("2026-11-01T07:40:00"));
      recordLearningTime(at("2026-11-02T07:35:00"));
      recordLearningTime(at("2026-11-03T07:50:00"));
      const Notifications = require("expo-notifications");
      Notifications.scheduleNotificationAsync.mockClear();
      native.scheduleIslamicReminderChecks(makeUser({ lastLearningAt: "2026-11-04T07:40:00", reminderPreferences: ALL_ON }), "en");
      await jest.runAllTimersAsync();
      for (let index = 0; index < 20; index += 1) await Promise.resolve();
      const requests = Notifications.scheduleNotificationAsync.mock.calls.map(([request]: [{ identifier: string; trigger: { date: Date } }]) => request);
      const streak = requests.find((request: { identifier: string }) => request.identifier === "sira-comeback-1");
      expect(streak).toBeDefined();
      expect(streak.trigger.date.getDate()).toBe(5);
      expect([streak.trigger.date.getHours(), streak.trigger.date.getMinutes()]).toEqual([7, 30]);
    } finally {
      jest.useRealTimers();
    }
  });

  it("says 'today', not 'tonight', since reminders can come in the morning", () => {
    for (const language of ["en", "bn", "ur", "ar"] as const) {
      for (const variant of [0, 1, 2]) {
        for (const streakDays of [0, 5]) {
          const message = comebackMessage(language, "streak", variant, { streakDays, streakFreezes: streakDays ? 1 : 0 });
          expect(`${message.title} ${message.body}`).not.toMatch(/tonight|الليلة|আজ রাতে|آج رات/);
        }
      }
    }
  });
});
