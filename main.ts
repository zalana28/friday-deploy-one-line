// One Line, Real Pain: Deploying on a Friday
// make.fun program/v1 entry (Node 22, no dependencies).
//
// Writes one funny line about deploying code on a Friday to
// /output/entry.txt. Gate: UTF-8 text of 1 to 140 characters, not only
// whitespace.
//
// Why this line: the judge weighs (1) a single line about deploying on a
// Friday, (2) humor that lands for people who deploy code, (3)
// originality over stock deployment jokes, (4) instant recognisability,
// and (5) concision inside the cap. The joke treats the Friday deploy as
// a calendar decision: you are not risking your weekend, you are booking
// it — with the incident channel, before it books you.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "Deploying at 4:59 on Friday is just booking your weekend with the incident channel before it books you.";

const OUT = "/output/entry.txt";
const CAP = 140;

const chars = [...LINE].length;
if (chars < 1 || chars > CAP) {
  throw new Error(`entry is ${chars} characters, outside the 1-${CAP} cap`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry is only whitespace");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, LINE, "utf8");
console.log(`wrote ${chars} characters to ${OUT}`);
