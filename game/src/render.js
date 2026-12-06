export function renderGame(game) {
  const $ = (id) => document.getElementById(id);
  const howto = $('screen-howto');
  const play = $('screen-play');
  const end = $('screen-end');
  if (!howto || !play || !end) return;
  howto.classList.toggle('hidden', game.screen !== 'howto');
  play.classList.toggle('hidden', game.screen !== 'play');
  end.classList.toggle('hidden', game.screen !== 'end');
  if (game.screen === 'howto') return;

  if (game.screen === 'play') {
    $('hud-score').textContent = String(game.score);
    $('hud-streak').textContent = `×${game.streak}`;
    $('hud-time').textContent = game.timeText();
    const solved = game.index + (game.banner ? 1 : 0);
    const dots = $('hud-dots');
    dots.innerHTML = '';
    for (let i = 0; i < 8; i++) {
      const d = document.createElement('span');
      d.className = 'dot' + (i < solved ? ' filled' : '');
      dots.appendChild(d);
    }

    const t = game.current();
    if (t) {
      $('tile-a').textContent = t.a;
      $('tile-b').textContent = t.b;
      const blanks = $('blanks');
      blanks.innerHTML = '';
      for (let i = 0; i < t.fused.length; i++) {
        const c = document.createElement('span');
        c.className = 'blank' + (game.banner ? ' good' : '');
        c.textContent = game.typed[i] || '';
        blanks.appendChild(c);
      }
      blanks.classList.toggle('shake', game.shake);
      const hint = $('hint-line');
      hint.textContent = game.hintRevealed ? `CUT: ${game.hintRevealed}` : '';
      hint.classList.toggle('hidden', !game.hintRevealed);
    }
    $('banner').textContent = game.banner;
    $('banner-sub').textContent = game.bannerSub;
    $('why-line').textContent = game.whyLine;
    const msg = $('message');
    msg.textContent = game.message;
    msg.classList.toggle('error', game.message === 'NOT A WELD — TRY AGAIN');
    return;
  }

  if (game.screen === 'end') {
    $('end-rank').textContent = game.rank;
    $('end-welds').textContent = `WELDS +${game.weldsPoints}`;
    $('end-streak').textContent = `STREAK +${game.streakPoints}`;
    $('end-time').textContent = `TIME +${game.timeBonus}`;
    $('end-total').textContent = `TOTAL ${game.score}`;
    $('end-summary').textContent = `${Math.min(game.index, 8)}/8 welds · ${game.timeText()} left`;
  }
}
