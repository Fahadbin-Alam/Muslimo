// Runs make.test.ts, which builds the course from the lesson files (src/data/courseBuild.ts) and writes the packs the app
// reads (src/data/generated). Jest is used because it already knows how to load the app's TypeScript and React Native
// files. metro.config.js runs this whenever the files under src changed.
const path = require("path");
const root = path.join(__dirname, "..", "..");
const app = require(path.join(root, "package.json")).jest;

module.exports = {
  ...app,
  rootDir: root,
  testMatch: ["<rootDir>/scripts/lesson-packs/make.test.ts"],
  setupFilesAfterEnv: [],
  globalSetup: undefined
};
