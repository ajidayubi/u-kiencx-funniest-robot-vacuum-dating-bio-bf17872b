import { mkdirSync, writeFileSync } from "node:fs";

// The funniest dating-app bio a robot vacuum would write about itself
// (one line, under 160 characters). The joke: the vacuum sells its
// quirks as virtues — it goes around in circles for you, always comes
// back to its dock, and its one fear is being unplugged mid-date. Every
// detail is a real vacuum behaviour, and the punch lands in the last words.
const LINE =
  "I clean up nice, I go around in circles for you, and I always come back to my dock — looking for someone who won't unplug me mid-date.";

// The gate also rejects a line that is only whitespace, so guard the
// edges too: a leading or trailing space would still pass the length
// check but would not be the clean one-line text the judge is shown.
if (
  LINE.length < 1 ||
  LINE.length > 160 ||
  LINE.trim().length === 0 ||
  LINE !== LINE.trim() ||
  LINE.includes("\n")
) {
  throw new Error(`entry must be one line of 1-160 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(LINE);
console.log(`characters: ${LINE.length}`);
