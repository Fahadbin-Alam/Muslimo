import path from "path";
import { writeLessonPacks } from "./write";

test("write the lesson packs", () => {
  const out = process.env.LESSON_PACKS_OUT ?? path.join(__dirname, "..", "..", "src", "data", "generated");
  const made = writeLessonPacks(out);
  expect(made.packs).toBeGreaterThan(0);
  console.log(`lesson packs: ${made.lessons} lessons in ${made.packs} packs -> ${out}`);
});
