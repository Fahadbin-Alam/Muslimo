import type { SupportedLanguage } from "../types";
import type { TranslationCatalog } from "./index";

// Tests read each language's lesson text straight from its .json files (the app loads it from one file per language:
// contentFiles.ts). The files are kept split by first letter (contentCatalog.js).
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { readCatalog } = require("./contentCatalog") as { readCatalog: (language: string) => TranslationCatalog };

const LANGUAGES: readonly SupportedLanguage[] = ["ar", "bn", "ur", "id", "fr"];
const read: Partial<Record<SupportedLanguage, TranslationCatalog>> = {};

export function contentNow(language: SupportedLanguage): TranslationCatalog | undefined {
  if (!LANGUAGES.includes(language)) return undefined;
  return (read[language] ??= readCatalog(language));
}

export async function loadContent(language: SupportedLanguage): Promise<TranslationCatalog> {
  return contentNow(language) ?? {};
}
