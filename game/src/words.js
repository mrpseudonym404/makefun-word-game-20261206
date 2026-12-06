export const WORD_POOL = [
  { a: 'SMOKE', b: 'FOG', fused: 'SMOG', cutA: 2, cutB: 1 },
  { a: 'BREAKFAST', b: 'LUNCH', fused: 'BRUNCH', cutA: 2, cutB: 1 },
  { a: 'MOTOR', b: 'HOTEL', fused: 'MOTEL', cutA: 2, cutB: 2 },
  { a: 'SPOON', b: 'FORK', fused: 'SPORK', cutA: 3, cutB: 2 },
  { a: 'CAMERA', b: 'RECORDER', fused: 'CAMCORDER', cutA: 3, cutB: 2 },
  { a: 'WEB', b: 'SEMINAR', fused: 'WEBINAR', cutA: 3, cutB: 3 },
  { a: 'CHILL', b: 'RELAX', fused: 'CHILLAX', cutA: 5, cutB: 3 },
  { a: 'STAY', b: 'VACATION', fused: 'STAYCATION', cutA: 4, cutB: 2 },
  { a: 'NET', b: 'ETIQUETTE', fused: 'NETIQUETTE', cutA: 3, cutB: 2 },
  { a: 'EMOTION', b: 'ICON', fused: 'EMOTICON', cutA: 4, cutB: 0 },
  { a: 'HELICOPTER', b: 'AIRPORT', fused: 'HELIPORT', cutA: 4, cutB: 3 },
  { a: 'COSTUME', b: 'PLAY', fused: 'COSPLAY', cutA: 3, cutB: 0 },
  { a: 'DRAMA', b: 'COMEDY', fused: 'DRAMEDY', cutA: 4, cutB: 3 },
  { a: 'TRAVEL', b: 'CATALOGUE', fused: 'TRAVELOGUE', cutA: 6, cutB: 5 },
  { a: 'GUEST', b: 'HOST', fused: 'GHOST', cutA: 1, cutB: 0 },
  { a: 'GLAMOUR', b: 'CAMPING', fused: 'GLAMPING', cutA: 4, cutB: 3 },
  { a: 'BROTHER', b: 'ROMANCE', fused: 'BROMANCE', cutA: 3, cutB: 2 },
  { a: 'SHEEP', b: 'PEOPLE', fused: 'SHEEPLE', cutA: 5, cutB: 4 },
  { a: 'VIDEO', b: 'LOG', fused: 'VLOG', cutA: 1, cutB: 0 },
  { a: 'ELECTRONIC', b: 'BOOK', fused: 'EBOOK', cutA: 1, cutB: 0 },
  { a: 'WEB', b: 'BROADCAST', fused: 'WEBCAST', cutA: 3, cutB: 5 },
  { a: 'SEX', b: 'TEXTING', fused: 'SEXTING', cutA: 3, cutB: 3 },
  { a: 'PHONE', b: 'TABLET', fused: 'PHABLET', cutA: 2, cutB: 1 },
  { a: 'NET', b: 'CITIZEN', fused: 'NETIZEN', cutA: 3, cutB: 3 },
  { a: 'MOCK', b: 'COCKTAIL', fused: 'MOCKTAIL', cutA: 4, cutB: 4 },
  { a: 'CROISSANT', b: 'DONUT', fused: 'CRONUT', cutA: 3, cutB: 2 },
  { a: 'LION', b: 'TIGER', fused: 'LIGER', cutA: 2, cutB: 2 },
  { a: 'TIGER', b: 'LION', fused: 'TIGON', cutA: 3, cutB: 2 },
  { a: 'ZEBRA', b: 'HORSE', fused: 'ZORSE', cutA: 1, cutB: 1 },
  { a: 'BOAT', b: 'HOTEL', fused: 'BOATEL', cutA: 3, cutB: 2 },
  { a: 'FLOAT', b: 'HOTEL', fused: 'FLOTEL', cutA: 3, cutB: 2 },
  { a: 'DANCE', b: 'EXERCISE', fused: 'DANCERCISE', cutA: 4, cutB: 2 },
  { a: 'HACK', b: 'MARATHON', fused: 'HACKATHON', cutA: 4, cutB: 3 },
  { a: 'TELEVISION', b: 'MARATHON', fused: 'TELETHON', cutA: 4, cutB: 4 },
  { a: 'BRITAIN', b: 'EXIT', fused: 'BREXIT', cutA: 2, cutB: 0 },
  { a: 'GREECE', b: 'EXIT', fused: 'GREXIT', cutA: 2, cutB: 0 },
  { a: 'BREAKFAST', b: 'DINNER', fused: 'BRINNER', cutA: 2, cutB: 1 },
  { a: 'CHOCOLATE', b: 'MARTINI', fused: 'CHOCOTINI', cutA: 5, cutB: 3 },
  { a: 'BRITISH', b: 'SITCOM', fused: 'BRITCOM', cutA: 4, cutB: 3 },
  { a: 'EUROPE', b: 'ZONE', fused: 'EUROZONE', cutA: 4, cutB: 0 },
  { a: 'EUROPE', b: 'TELEVISION', fused: 'EUROVISION', cutA: 4, cutB: 4 },
  { a: 'APPLE', b: 'MARTINI', fused: 'APPLETINI', cutA: 5, cutB: 3 },
  { a: 'BROWNIE', b: 'COOKIE', fused: 'BROOKIE', cutA: 3, cutB: 2 },
  { a: 'BROTHER', b: 'JOSEPH', fused: 'BROSEPH', cutA: 3, cutB: 2 },
  { a: 'WALK', b: 'MARATHON', fused: 'WALKATHON', cutA: 4, cutB: 3 },
  { a: 'WEB', b: 'MARATHON', fused: 'WEBATHON', cutA: 3, cutB: 3 },
  { a: 'SOULS', b: 'BLOODBORNE', fused: 'SOULSBORNE', cutA: 5, cutB: 5 },
  { a: 'GIGANTIC', b: 'ENORMOUS', fused: 'GINORMOUS', cutA: 2, cutB: 1 },
];

export function pickWelds(rng, count = 8) {
  const pool = WORD_POOL.slice();
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}
