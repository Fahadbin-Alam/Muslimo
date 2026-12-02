import { Platform } from "react-native";
import type { Directory, File } from "expo-file-system";

/**
 * The lesson files the app downloads (see lessonContent.ts), kept on the phone in the app's own documents folder, one
 * file per unit and language, named by what it holds. A saved file is read in one quick step when a lesson asks for
 * it, so a downloaded unit opens with no internet, the same as a unit inside the app.
 *
 * The web app has no folder for this: it keeps what it fetched in memory and fetches again next time (the browser's
 * own cache makes that quick).
 */

/** Where the files are: the Muslimo website, or the web app's own server (its build carries the files too). */
export function contentBaseUrl() {
  const set = process.env.EXPO_PUBLIC_CONTENT_BASE_URL;
  if (set) return set.endsWith("/") ? set : `${set}/`;
  return Platform.OS === "web" ? "content/" : "https://fahadbin-alam.github.io/Muslimo/content/";
}

const FOLDER = "lesson-content";
const onPhone = () => Platform.OS === "ios" || Platform.OS === "android";
// Loaded on first use, so screens and tests that never save lessons do not start the file module.
const fileSystem = () => require("expo-file-system") as typeof import("expo-file-system");
const inMemory = new Map<string, string>();
let generation = 0;

/** Goes up each time files are saved or removed, so a "not on the phone" answer kept from before is asked again. */
export function savedGeneration() {
  return generation;
}

function folder(): Directory {
  const { Directory: Folder, Paths } = fileSystem();
  const dir = new Folder(Paths.document, FOLDER);
  if (!dir.exists) dir.create({ intermediates: true, idempotent: true });
  return dir;
}

function fileOf(hash: string): File {
  const { File: SavedFile } = fileSystem();
  return new SavedFile(folder(), `${hash}.json`);
}

/** A saved file's text, or undefined when it is not on the phone. Never throws. */
export function readSaved(hash: string): string | undefined {
  if (!onPhone()) return inMemory.get(hash);
  try {
    const file = fileOf(hash);
    return file.exists && file.size > 0 ? file.textSync() : undefined;
  } catch {
    return undefined;
  }
}

/** Whether a file is on the phone, without reading it. */
export function isSaved(hash: string): boolean {
  if (!onPhone()) return inMemory.has(hash);
  try {
    const file = fileOf(hash);
    return file.exists && file.size > 0;
  } catch {
    return false;
  }
}

/** Downloads a file and keeps it. Resolves true once it is saved; false with no internet or a bad answer. */
export async function downloadFile(hash: string, bytes: number): Promise<boolean> {
  try {
    const response = await fetch(`${contentBaseUrl()}c/${hash}.json`);
    if (!response.ok) return false;
    const text = await response.text();
    // A cut-off download is not kept: it must be whole data of the size the app expects.
    JSON.parse(text);
    if (bytes > 0 && Math.abs(utf8Length(text) - bytes) > 0) return false;
    if (!onPhone()) {
      inMemory.set(hash, text);
      generation += 1;
      return true;
    }
    const { File: SavedFile } = fileSystem();
    const part = new SavedFile(folder(), `${hash}.part`);
    if (part.exists) part.delete();
    part.create();
    part.write(text);
    const file = fileOf(hash);
    if (file.exists) file.delete();
    part.move(file);
    generation += 1;
    return true;
  } catch {
    return false;
  }
}

/** How many bytes the saved lesson files take. */
export function savedBytes(): number {
  if (!onPhone()) return [...inMemory.values()].reduce((sum, text) => sum + utf8Length(text), 0);
  try {
    return folder()
      .list()
      .reduce((sum, item) => sum + ("size" in item && typeof item.size === "number" ? item.size : 0), 0);
  } catch {
    return 0;
  }
}

/** Removes every saved lesson file except those named in `keep`. */
export function removeSaved(keep: ReadonlySet<string> = new Set()) {
  generation += 1;
  if (!onPhone()) {
    for (const hash of [...inMemory.keys()]) if (!keep.has(hash)) inMemory.delete(hash);
    return;
  }
  try {
    for (const item of folder().list()) {
      const hash = item.name.replace(/\.(json|part)$/, "");
      if (!keep.has(hash) || item.name.endsWith(".part")) item.delete();
    }
  } catch {
    // Nothing to remove.
  }
}

function utf8Length(text: string) {
  let bytes = 0;
  for (let index = 0; index < text.length; index += 1) {
    const code = text.charCodeAt(index);
    if (code < 0x80) bytes += 1;
    else if (code < 0x800) bytes += 2;
    else if (code >= 0xd800 && code <= 0xdbff) {
      bytes += 4;
      index += 1;
    } else bytes += 3;
  }
  return bytes;
}
