import { WORD_POOL } from './words.js';

export function stageShot(game, shot, params) {
  const byFused = (name) => WORD_POOL.find((t) => t.fused === name);
  const playWeld = (fused) => {
    for (const ch of fused) game.typeLetter(ch);
    game.submit();
  };
  const playAndAdvance = (fused) => {
    playWeld(fused);
    game.advance();
  };

  game.start();
  if (shot === '1') {
    game.welds = [byFused('VLOG'), byFused('LIGER'), byFused('SMOG')].concat(game.welds.slice(3));
    playAndAdvance('VLOG');
    playAndAdvance('LIGER');
    playWeld('SMOG');
    clearTimeout(game.advanceTimer);
    game.advanceTimer = null;
    game.secondsLeft = 118;
    game.notify();
  } else if (shot === '2') {
    game.screen = 'howto';
    game.notify();
  } else if (shot === '3') {
    game.welds = [byFused('VLOG'), byFused('LIGER'), byFused('BRUNCH')].concat(game.welds.slice(3));
    playAndAdvance('VLOG');
    playAndAdvance('LIGER');
    playWeld('BRUNCH');
    clearTimeout(game.advanceTimer);
    game.advanceTimer = null;
    game.secondsLeft = 118;
    game.notify();
  } else if (shot === '4') {
    game.welds = ['VLOG', 'LIGER', 'SMOG', 'BRUNCH', 'HELIPORT', 'TELETHON', 'CRONUT', 'GINORMOUS'].map(byFused);
    const firstSeven = ['VLOG', 'LIGER', 'SMOG', 'BRUNCH', 'HELIPORT', 'TELETHON', 'CRONUT'];
    for (const f of firstSeven) playAndAdvance(f);
    game.secondsLeft = 87;
    playWeld('GINORMOUS');
    game.advance();
  }
  window.__shotReady = true;
}
