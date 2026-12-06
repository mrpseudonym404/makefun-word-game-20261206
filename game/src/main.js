export function startGame() {
  const rng = makeRandom((Math.random() * 0xffffffff) >>> 0);
  const game = createGame(rng);
  game.onChange = () => renderGame(game);
  bindInput(game, {
    btnStart: document.getElementById('btn-start'),
    btnWeld: document.getElementById('btn-weld'),
    btnHint: document.getElementById('btn-hint'),
    btnSkip: document.getElementById('btn-skip'),
    btnAgain: document.getElementById('btn-again'),
  });
  renderGame(game);
  return game;
}

import { makeRandom } from './random.js';
import { createGame } from './state.js';
import { renderGame } from './render.js';
import { bindInput } from './input.js';
import { stageShot } from './shots.js';

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

function boot() {
  const params = new URLSearchParams(location.search);
  const shot = params.get('shot');
  const game = startGame();
  window.__game = game;
  if (shot) {
    stageShot(game, shot, params);
    window.__shotReady = true;
  }
}
