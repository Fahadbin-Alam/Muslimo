import { useSyncExternalStore } from "react";
import { AppState, type AppStateStatus } from "react-native";
import { useScene } from "./sceneMood";

/**
 * Background life (clouds, waves, swaying trees, roaming animals, bobbing boats, the start tag's bounce) only runs
 * while someone could be watching it. It holds still when the app is in the background, or when the path has been
 * left alone long enough that everyone fell asleep (see sceneMood.tsx); a touch or a scroll starts it again.
 * Every looping clock asks `useAmbient()` before it starts, so an idle screen costs the phone almost nothing.
 */
const listeners = new Set<() => void>();
let appActive = isActive(AppState.currentState);
let watching = false;

function isActive(state: AppStateStatus | null | undefined) {
  // "unknown" (or nothing yet) at start-up counts as in front: the app is opening.
  return state !== "background" && state !== "inactive";
}

function subscribe(listener: () => void) {
  if (!watching) {
    watching = true;
    AppState.addEventListener?.("change", (state) => publish(isActive(state)));
  }
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function publish(next: boolean) {
  if (next === appActive) return;
  appActive = next;
  for (const notify of listeners) notify();
}

function snapshot() {
  return appActive;
}

/** True while the app is on screen (not in the background). */
export function useAppInFront() {
  return useSyncExternalStore(subscribe, snapshot, snapshot);
}

/** True while background life may move: the app is on screen and the path is awake. */
export function useAmbient() {
  const { asleep } = useScene();
  const inFront = useAppInFront();
  return inFront && !asleep;
}

/** For tests: the app goes to the background (false) or comes back (true). */
export function setAppInFrontForTests(value: boolean) {
  publish(value);
}
