import { CONFIG } from './config.js';
import { pickWelds } from './words.js';
import { checkWeld, scoreWeld } from './fuse.js';

export function createGame(rng) {
  const game = {
    screen: 'howto',
    welds: [],
    index: 0,
    typed: '',
    score: 0,
    streak: 0,
    bestStreak: 0,
    hintUsed: false,
    hintRevealed: '',
    secondsLeft: CONFIG.GAME_SECONDS,
    weldsPoints: 0,
    streakPoints: 0,
    timeBonus: 0,
    banner: '',
    bannerSub: '',
    whyLine: '',
    message: '',
    shake: false,
    rank: '',
    timerId: null,
    advanceTimer: null,
    awaitingAdvance: false,
    onChange: null,
  };

  game.notify = () => { if (game.onChange) game.onChange(game); };

  game.current = () => game.welds[game.index];

  game.start = () => {
    game.welds = pickWelds(rng, CONFIG.WELDS_PER_GAME);
    game.index = 0;
    game.typed = '';
    game.score = 0;
    game.streak = 0;
    game.bestStreak = 0;
    game.hintUsed = false;
    game.hintRevealed = '';
    game.secondsLeft = CONFIG.GAME_SECONDS;
    game.weldsPoints = 0;
    game.streakPoints = 0;
    game.timeBonus = 0;
    game.banner = '';
    game.bannerSub = '';
    game.whyLine = '';
    game.message = '';
    game.shake = false;
    game.awaitingAdvance = false;
    if (game.advanceTimer) { clearTimeout(game.advanceTimer); game.advanceTimer = null; }
    game.screen = 'play';
    game.notify();
  };

  game.typeLetter = (ch) => {
    if (game.screen !== 'play' || game.awaitingAdvance) return;
    const t = game.current();
    if (!t || game.typed.length >= t.fused.length) return;
    if (!/^[A-Z]$/.test(ch)) return;
    game.typed += ch;
    game.message = '';
    game.notify();
  };

  game.backspace = () => {
    if (game.screen !== 'play' || game.awaitingAdvance) return;
    game.typed = game.typed.slice(0, -1);
    game.notify();
  };

  game.submit = () => {
    if (game.screen !== 'play' || game.awaitingAdvance) return;
    const t = game.current();
    if (!t) return;
    if (game.typed.length < t.fused.length) {
      game.message = 'KEEP TYPING';
      game.notify();
      return;
    }
    if (!checkWeld(t, game.typed)) {
      game.message = 'NOT A WELD — TRY AGAIN';
      game.shake = true;
      game.notify();
      setTimeout(() => { game.shake = false; game.notify(); }, 400);
      return;
    }
    game.streak += 1;
    if (game.streak > game.bestStreak) game.bestStreak = game.streak;
    const parts = scoreWeld(t, { hintUsed: game.hintUsed, streak: game.streak });
    game.weldsPoints += parts.base + parts.clean;
    game.streakPoints += parts.streakBonus;
    game.score += parts.total;
    game.banner = `+${parts.base} WELD!`;
    game.bannerSub = parts.streakBonus > 0 ? `+${parts.streakBonus} STREAK ×${game.streak}` : '';
    game.whyLine = `${t.a} + ${t.b} → ${t.fused} · ${parts.saved} letters saved`;
    game.message = '';
    game.notify();
    game.awaitingAdvance = true;
    game.advanceTimer = setTimeout(() => game.advance(), 1100);
  };

  game.advance = () => {
    if (game.advanceTimer) { clearTimeout(game.advanceTimer); game.advanceTimer = null; }
    game.awaitingAdvance = false;
    game.index += 1;
    game.typed = '';
    game.hintUsed = false;
    game.hintRevealed = '';
    game.banner = '';
    game.bannerSub = '';
    game.whyLine = '';
    if (game.index >= CONFIG.WELDS_PER_GAME) game.finish(true);
    else game.notify();
  };

  game.hint = () => {
    if (game.screen !== 'play' || game.hintUsed || game.awaitingAdvance) return;
    const t = game.current();
    if (!t) return;
    game.hintUsed = true;
    game.score = Math.max(0, game.score - CONFIG.HINT_COST);
    game.hintRevealed = `${t.a.slice(0, t.cutA)}✂${t.b.slice(t.cutB)}`;
    game.message = '−15 HINT';
    game.notify();
  };

  game.skip = () => {
    if (game.screen !== 'play' || game.awaitingAdvance) return;
    game.streak = 0;
    game.banner = '';
    game.bannerSub = '';
    game.whyLine = '';
    game.message = '';
    game.advance();
  };

  game.tick = () => {
    if (game.screen !== 'play') return;
    game.secondsLeft -= 1;
    if (game.secondsLeft <= 0) {
      game.secondsLeft = 0;
      game.finish(false);
    }
    game.notify();
  };

  game.finish = (completed) => {
    if (game.screen === 'end') return;
    game.timeBonus = completed ? game.secondsLeft : 0;
    game.score += game.timeBonus;
    game.rank = game.score >= CONFIG.RANK_MASTER
      ? 'MASTER WELDER!'
      : game.score >= CONFIG.RANK_SOLID ? 'SOLID WELDER' : 'APPRENTICE WELDER';
    game.screen = 'end';
    game.stopTimer();
    game.notify();
  };

  game.startTimer = () => {
    game.stopTimer();
    game.timerId = setInterval(() => game.tick(), 1000);
  };

  game.stopTimer = () => {
    if (game.timerId !== null) { clearInterval(game.timerId); game.timerId = null; }
  };

  game.timeText = () => {
    const m = Math.floor(game.secondsLeft / 60);
    const s = game.secondsLeft % 60;
    return `${m}:${String(s).padStart(2, '0')}`;
  };

  return game;
}
