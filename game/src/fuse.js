export function checkWeld(triple, typed) {
  if (!triple || typeof typed !== 'string') return false;
  return typed.toUpperCase() === triple.fused;
}

export function scoreWeld(triple, { hintUsed, streak }) {
  const saved = lettersSaved(triple);
  const base = saved * 10;
  const clean = hintUsed ? 0 : 10;
  const streakBonus = streak >= 2 ? 10 * (streak - 1) : 0;
  return { saved, base, clean, streakBonus, total: base + clean + streakBonus };
}

export function lettersSaved(triple) {
  return triple.a.length + triple.b.length - triple.fused.length;
}

export function expectedFused(triple) {
  return triple.a.slice(0, triple.cutA) + triple.b.slice(triple.cutB);
}
