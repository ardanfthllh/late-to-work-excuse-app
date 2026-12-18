// Late-to-work excuse app — make.fun Mini entry.
//
// The competition asks for the funniest excuse for being late to work,
// and the sealed judge brief scores entries as App Store descriptions
// for a mobile app. So the entry is a polished store listing for an
// excuse-generator app: benefit in the first sentence, concrete
// features a shopper can scan, and a closing invitation to download.
//
// Gate: /output/entry.txt must be UTF-8 text of 1 to 500 characters,
// not only whitespace. This program validates its own entry against
// that gate before writing anything, and fails loudly instead of
// emitting an entry the scorer would refuse.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const APP_NAME = "Sorry I'm Late";

// The store listing. First sentence carries the core benefit, the
// bullet list names exactly what the app lets you do, and the last
// line closes with the download invite.
const ENTRY_LINES: string[] = [
  `${APP_NAME} turns your worst morning into a boss-ready excuse in ten seconds — one believable line, ready to send before your coffee cools.`,
  "• Pick the culprit: traffic, a silent alarm, your cat, or vanished keys",
  "• Set the tone: apologetic, funny, or professionally unbothered",
  "• Tap to copy a fresh excuse — never the same one twice",
  `Running late happens. Sounding unprepared doesn't have to. Download ${APP_NAME} and arrive late, but legendary.`,
];

const ENTRY: string = ENTRY_LINES.join("\n");

// Gate limits, mirrored from the competition rules so a bad edit to
// the copy above is caught here rather than by the sealed scorer.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 500;

function validateEntry(text: string): void {
  if (text.length < GATE_MIN_CHARS) {
    throw new Error(`entry is empty; gate needs at least ${GATE_MIN_CHARS} character`);
  }
  if (text.length > GATE_MAX_CHARS) {
    throw new Error(
      `entry is ${text.length} characters; gate allows at most ${GATE_MAX_CHARS}`,
    );
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace; gate refuses blank entries");
  }
  // The listing must open with what the app does, so the first line
  // has to name the app before anything else.
  if (!text.startsWith(APP_NAME)) {
    throw new Error("entry must open with the app name and what it does");
  }
  // A store listing needs its scannable feature list; without the
  // bullets the pitch collapses into a wall of text on a phone.
  const bulletCount = ENTRY_LINES.filter((line) => line.startsWith("• ")).length;
  if (bulletCount < 3) {
    throw new Error(`entry needs at least 3 feature bullets, found ${bulletCount}`);
  }
  // The listing must close by inviting the download; a pitch that
  // trails off without the ask wastes its final line.
  const closingLine = ENTRY_LINES[ENTRY_LINES.length - 1] ?? "";
  if (!closingLine.includes(`Download ${APP_NAME}`)) {
    throw new Error("entry must close with a download invitation naming the app");
  }
  // No blank or padded lines: stray whitespace wastes gate budget
  // and breaks the tight, scannable phone layout.
  for (const line of ENTRY_LINES) {
    if (line !== line.trim() || line.trim() === "") {
      throw new Error(`entry line is blank or padded: ${JSON.stringify(line)}`);
    }
  }
}

function outputDirectory(): string {
  // The grader mounts /output; MAKEFUN_OUTPUT_DIR lets a local test
  // run redirect the entry somewhere harmless instead.
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv.trim() !== "") {
    return fromEnv;
  }
  return "/output";
}

function main(): void {
  validateEntry(ENTRY);
  const dir = outputDirectory();
  // Create the folder if needed and overwrite entry.txt in place.
  // Never delete the output folder itself: in the grader it is a
  // mount point, and removing it fails the whole run.
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, ENTRY, "utf8");
  console.log(`wrote ${ENTRY.length} characters to ${target}`);
}

main();
