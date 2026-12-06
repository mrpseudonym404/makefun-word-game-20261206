# Word Weld

[![Competition](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mrpseudonym404/makefun-word-game-20261206/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![Reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mrpseudonym404/makefun-word-game-20261206/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

Cut two words and weld a prefix of one to a suffix of another into a real blend
word — SMOKE + FOG → SMOG. One game is 8 welds against a 150-second countdown.

Type the welded word, ENTER/WELD submits, BACKSPACE deletes, H hint (−15,
reveals the cut), S skip, R restart. Scoring: 10 points × letters saved, +10
clean, +10 × (streak − 1), and +1 per second left when you finish 8/8.

Entry for the make.fun competition
[u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
("Build a word game people want to play").

## How to run

```bash
node main.ts
# builds the dossier (game/ + screenshots/) into /output
```

The game itself is `game/index.html` (DOM-based, system fonts only, no
audio, images, or network). `check-words.mjs` verifies the 48-word blend pool.
