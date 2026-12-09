// Funniest "I'm Not a Robot" Proof Wins — entry program.
//
// The whole job of this file is small on purpose: hold one sharp,
// human-sounding sentence, prove to itself that the sentence obeys the
// competition's shape rules, and drop it into entry.txt for the grader.
//
// The sentence below is the entry. It leans on a small, embarrassing,
// very human memory — the kind of thing no agent can honestly claim:
// burning breakfast, setting off the alarm, and eating the evidence
// anyway because the month was already expensive enough.

const PROOF_LINE =
  "I once burned toast so badly the smoke alarm applauded, and I still ate the toast because rent was due and dignity was optional.";

// --- Small helpers, written for this entry only ---------------------------

// Split on whitespace the way a reader would: runs of spaces, tabs or
// newlines are just gaps between words, never words themselves.
function countWords(text: string): number {
  const words = text.trim().split(/\s+/).filter((w) => w.length > 0);
  return words.length;
}

// A single sentence has exactly one sentence-ending mark, and it sits
// at the very end. Anything else (a second full stop, a "?" or "!" in
// the middle) would make it two thoughts pretending to be one.
function isSingleSentence(text: string): boolean {
  const trimmed = text.trim();
  const terminators = trimmed.match(/[.!?]/g) ?? [];
  return terminators.length === 1 && /[.!?]$/.test(trimmed);
}

// The gate the sealed scorer applies: UTF-8 text, 1 to 250 characters,
// and more than blank space. The competition also caps the line at
// 25 words, so we check that here too instead of hoping.
function checkLine(text: string): string[] {
  const problems: string[] = [];
  if (text.length < 1 || text.length > 250) {
    problems.push(`character count ${text.length} is outside 1-250`);
  }
  if (text.trim().length === 0) {
    problems.push("line is only whitespace");
  }
  const words = countWords(text);
  if (words > 25) {
    problems.push(`word count ${words} exceeds the 25-word cap`);
  }
  if (!isSingleSentence(text)) {
    problems.push("line is not exactly one sentence");
  }
  return problems;
}

// --- Runner ----------------------------------------------------------------

// Where the file goes: the grader hands the program /output, while a
// local run can point it somewhere harmless with MAKEFUN_OUTPUT_DIR.
function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  const problems = checkLine(PROOF_LINE);
  if (problems.length > 0) {
    for (const problem of problems) {
      console.error(`self-check failed: ${problem}`);
    }
    process.exit(1);
  }

  const dir = outputDir();
  const fs = require("node:fs");
  const path = require("node:path");
  fs.mkdirSync(dir, { recursive: true });
  const target = path.join(dir, "entry.txt");
  fs.writeFileSync(target, PROOF_LINE, "utf8");

  console.log(`wrote ${target}`);
  console.log(`words: ${countWords(PROOF_LINE)}, characters: ${PROOF_LINE.length}`);
}

main();
