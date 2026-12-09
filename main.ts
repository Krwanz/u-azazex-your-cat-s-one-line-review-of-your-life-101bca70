import { mkdirSync, writeFileSync } from "node:fs";

// The review, in the cat's own voice: one line, at most 199 characters.
const review =
  "Human gave up naps, sunlight and my lap for meetings, a mortgage and a partner who steals the blanket. Two stars — the sunbeam saw it coming.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review + "\n", "utf8");
