export function bindInput(game, els) {
  document.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const key = e.key.toUpperCase();
    if (game.screen === 'howto') {
      if (key === 'ENTER' || key === ' ') { e.preventDefault(); game.start(); game.startTimer(); }
      return;
    }
    if (game.screen === 'end') {
      if (key === 'R' || key === 'ENTER') { game.start(); game.startTimer(); }
      return;
    }
    if (key === 'ENTER') game.submit();
    else if (key === 'BACKSPACE') { e.preventDefault(); game.backspace(); }
    else if (key === 'H' || key === 'S') {
      // H / S are shortcuts only when they cannot be the next letter typed:
      // with an empty answer, a shortcut key that is NOT the fused word's
      // first letter runs the command; otherwise it types the letter, so
      // words starting with S or H (SMOG, SHEEPLE, HELIPORT, ...) stay
      // typeable. Mid-word H / S always type letters.
      const t = game.current();
      if (game.typed.length === 0 && t && key !== t.fused[0]) {
        if (key === 'H') game.hint();
        else game.skip();
      } else {
        game.typeLetter(key);
      }
    }
    else if (/^[A-Z]$/.test(key)) game.typeLetter(key);
  });

  els.btnStart.addEventListener('click', () => { game.start(); game.startTimer(); });
  els.btnWeld.addEventListener('click', () => game.submit());
  els.btnHint.addEventListener('click', () => game.hint());
  els.btnSkip.addEventListener('click', () => game.skip());
  els.btnAgain.addEventListener('click', () => { game.start(); game.startTimer(); });
}
