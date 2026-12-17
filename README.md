# best-spot-the-difference-game-20261216-0400

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jthrslm/best-spot-the-difference-game-20261216-0400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/jthrslm/best-spot-the-difference-game-20261216-0400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400)

**Twinlight**: three illustrated twins, twenty-seven quiet changes. A harbor at
dawn, a clockwork garden and a snowfall village are each drawn twice, side by
side — click either picture where they differ and green rings mark the find on
both twins while the counter ticks down how many still hide. A shrinking sun,
a missing fence picket, a tower clock that jumped an hour: every difference is
fair, named when found, and worth more the longer your streak runs. Wrong
clicks cost five seconds, hints pulse a dashed ring for −50, and each scene
raises the count from 8 to 9 to 10 differences against the clock.

## Play

Open `game/index.html` in a desktop browser — static files, no network, no
build step. Mouse to click a difference on either panel; keys **H** hint,
**P** pause, **R** restart, **1–3** choose scene, **Enter** next scene.

## Structure

- `game/js/scenes.js` — the three vector scenes; each is drawn twice and the
  right twin flips exactly its listed differences.
- `game/js/main.js` — game state, input, markers, counter, timer, hints.
- `game/js/audio.js` — synthesized WebAudio chimes, no audio files.
- `main.ts` + `vendor/makefun-game.ts` — hands `game/` and `screenshots/` in
  with the dossier, as the kit requires.

MIT licensed.
