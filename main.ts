// Where the GPS Finally Gives Up — make.fun bounty entry (program/v1).
// Writes the one line the navigation device says out loud at the moment
// it gives up on you, to /output/entry.txt. Deterministic: no input, no
// randomness, no network — the same bytes on every run.
import { mkdirSync, writeFileSync } from "node:fs";

// Voice: the GPS itself confessing — flat, passive-aggressive, abandoning the driver.
const LINE =
  "I have been lying to you for the last three miles. There is no road here. There never was. Good luck.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
