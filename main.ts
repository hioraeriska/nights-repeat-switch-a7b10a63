// Final revision after the draft run: headphones and the winter
// are explicit now, the move-out is the irreversible consequence,
// and the two halves of the song map to before/after, closing on
// "doesn't" so the last word shuts the case.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Frank Ocean's 'Nights' in my headphones, 412 plays the winter " +
  "you moved out: I restart at the 3:30 beat switch, because the " +
  "first half still has you in it and the second doesn't.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(entry);
console.log("chars:", entry.length);
