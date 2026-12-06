// Dev-only check for the Word Weld word pool. Not shipped in game/ logic.
// Run: node check-words.mjs
import { WORD_POOL } from './game/src/words.js';
import { expectedFused, lettersSaved } from './game/src/fuse.js';

const failures = [];
const seenFused = new Set();
const seenPair = new Set();

if (WORD_POOL.length !== 48) failures.push(`pool size ${WORD_POOL.length}, expected 48`);

for (const [i, t] of WORD_POOL.entries()) {
  const label = `#${i + 1} ${t.a}+${t.b}->${t.fused}`;
  if (expectedFused(t) !== t.fused) failures.push(`${label}: cut mismatch, splice gives ${expectedFused(t)}`);
  if (lettersSaved(t) < 2) failures.push(`${label}: saved ${lettersSaved(t)} < 2`);
  if (t.fused.length < 4 || t.fused.length > 10) failures.push(`${label}: fused length ${t.fused.length} outside 4-10`);
  if (t.fused === t.a || t.fused === t.b) failures.push(`${label}: fused equals a source word`);
  if (seenFused.has(t.fused)) failures.push(`${label}: duplicate fused word`);
  seenFused.add(t.fused);
  const pair = `${t.a}+${t.b}`;
  if (seenPair.has(pair)) failures.push(`${label}: duplicate (a,b) pair`);
  seenPair.add(pair);
}

if (failures.length > 0) {
  console.error(`check-words: ${failures.length} failure(s):`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`check-words: all 48 triples pass`);
