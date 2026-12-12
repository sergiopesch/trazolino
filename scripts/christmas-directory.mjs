import { readFileSync, writeFileSync } from "node:fs";
import beginner from "../src/christmas/beginner.js";
import intermediate from "../src/christmas/intermediate.js";
import expert from "../src/christmas/expert.js";

// Keep path data, teaching text and narration out of the initial module graph.
const directory = [beginner, intermediate, expert].map(group =>
  group.map(({id, title, steps}) => ({ id, title, count: steps.length + 3 })));
const path = new URL("../src/christmas/directory.json", import.meta.url);
const data = JSON.stringify(directory, null, 2) + "\n";
if (process.argv.includes("--write")) writeFileSync(path, data);
else if (readFileSync(path, "utf8") !== data)
  throw new Error("Run node scripts/christmas-directory.mjs --write after editing the lessons.");
