import { mkdirSync, writeFileSync } from "node:fs";

// The Hundred-Play Pitch Jam: one original game pitch in exactly four lines.
// Name, a one-sentence hook, the core loop of the first thirty seconds,
// and why every run is different. The program writes it to /output/entry.txt.
const lines: string[] = [
  "Name: Lowtide Light",
  "Hook: You are the last lighthouse keeper on a coast where the sea sends back one drowned ship a night, and only your lamp can talk it home.",
  "Core loop: In the first thirty seconds you light the lamp, read the tide chart, and choose which of three dark shapes in the fog to guide to shore before the beam swings away.",
  "Why replay: Every night deals a new tide chart, a new ship roster, and one cursed cargo; a no-wreck streak to protect and a logbook that gains one rescued name per night pull you back for one more dawn.",
];

const entry = lines.join("\n") + "\n";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
