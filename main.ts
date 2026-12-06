// The Worst Sentence in a Code Review — make.fun entry.
// Writes one line, the single worst sentence you could hear in a code
// review, to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Candidate lines considered (each one line, 1-280 chars). Winner marked.
// 1. "This 400-line diff renames one variable and somehow still breaks login."
// 2. "You named the function `doStuff`, and after reading it, I still don't know what stuff it does."
// 3. "Your commit message says 'fix bug' and the diff adds 600 lines, so which one of you is lying?"
// 4. "I ran your branch, the tests passed, and that somehow made me more worried, not less."
// 5. "I read your PR description, then I read the diff, and I still have no idea what this does."
// 6. "The test you skipped is the one that would have caught the bug you just shipped to production."
// 7. "I approved this PR without reading it, and after seeing this diff, I wish I still hadn't."
// 8. "Your variable named `data2` is doing more work in this PR than your tests are."
// Winner: #1 — names a concrete diff (400 lines), a concrete act (renames
// one variable) and a concrete casualty (login); sounds like a reviewer
// across the desk; fresh angle, not a stock complaint.
const SENTENCE =
  "This 400-line diff renames one variable and somehow still breaks login.";

// The gate allows 1-280 characters, a single line, not only whitespace.
// Check it here so a bad edit fails loudly instead of shipping silently.
const line = SENTENCE.replace(/\r?\n/g, " ").trim();
if (line.length < 1 || line.length > 280 || /\n/.test(SENTENCE)) {
  throw new Error(`entry must be one line of 1-280 characters, got ${line.length}`);
}

function writeEntry(outDir: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

writeEntry(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
