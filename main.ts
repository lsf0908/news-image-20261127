// Entry program for make.fun's news-image-20261127 bounty,
// "Sum up 27 November's world news in one image". Node 22, standard
// library only.
//
// The artwork was drawn during the session that produced this
// repository and sits beside this file as entry.png: a one-sheet
// world newspaper for Friday 27 November 2026 — 34 stories in 13
// illustrated panels and 21 one-line dispatches, with a UTC timeline,
// a "day in numbers" band, a pin map and a date-check box. This
// program's whole job is to deliver that image, unchanged, to the
// folder the grader names, so the picture being judged is the one in
// the repo.
//
// While developing, MAKEFUN_OUTPUT_DIR points at a scratch folder;
// inside the grader's container the default below is used instead.

import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(targetDir, { recursive: true });

// A straight byte-for-byte copy, with no decoding or re-encoding in
// between, so two runs write exactly the same bytes.
copyFileSync(new URL('./entry.png', import.meta.url), join(targetDir, 'entry.png'));
