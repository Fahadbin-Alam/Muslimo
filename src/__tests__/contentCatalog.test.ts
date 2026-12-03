/**
 * Each language's lesson text is kept in a few files split by the English line's first letter
 * (src/translations/contentCatalog.js), so no file grows near GitHub's 100 MB limit. These checks keep it that way.
 */
import fs from "fs";
import path from "path";

// eslint-disable-next-line @typescript-eslint/no-require-imports
const catalogFiles = require("../translations/contentCatalog") as {
  DIR: string;
  FILES: string[];
  groupOf: (english: string) => string;
  fileOf: (language: string, group: string) => string;
  catalogLanguages: () => string[];
};
const { DIR, FILES, groupOf, fileOf, catalogLanguages } = catalogFiles;

const MAX_BYTES = 45 * 1024 * 1024;

describe("lesson text files", () => {
  it("has one folder per language and no old single-file catalogs", () => {
    expect(catalogLanguages()).toEqual(["ar", "bn", "fr", "id", "ur"]);
    const loose = fs.readdirSync(DIR).filter((name) => name.endsWith(".json"));
    expect(loose).toEqual([]);
  });

  it.each(["ar", "bn", "fr", "id", "ur"])("%s: every line sits in the file its first letter names, once", (language) => {
    const extra = fs.readdirSync(path.join(DIR, language)).filter((name) => !FILES.includes(name.replace(/\.json$/, "")));
    expect(extra).toEqual([]);
    const seen = new Set<string>();
    const misplaced: string[] = [];
    const twice: string[] = [];
    for (const group of FILES) {
      const file = fileOf(language, group);
      expect(fs.statSync(file).size).toBeLessThan(MAX_BYTES);
      const lines = JSON.parse(fs.readFileSync(file, "utf8")) as Record<string, unknown>;
      for (const [english, text] of Object.entries(lines)) {
        if (groupOf(english) !== group) misplaced.push(`${group}.json: ${english.slice(0, 60)}`);
        if (seen.has(english)) twice.push(english.slice(0, 60));
        seen.add(english);
        if (typeof text !== "string") misplaced.push(`${group}.json: ${english.slice(0, 60)} is not text`);
      }
    }
    expect(misplaced).toEqual([]);
    expect(twice).toEqual([]);
  });

  it("names the right file for a line", () => {
    expect(groupOf("Allah is One.")).toBe("A");
    expect(groupOf("bilal called the adhan")).toBe("B-H");
    expect(groupOf("Who was the first?")).toBe("W-Z");
    expect(groupOf("“Quote”")).toBe("other");
    expect(groupOf("")).toBe("other");
  });
});
