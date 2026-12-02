kit.score(function (S, T) {
  // Kept low and slow: a narration is mixed over this score.
  S.tempo(60, { t0: 0 });
  S.program('pad', 'pad', { rev: 0.8, gain: -5 });
  S.program('lute', 'pluck', { rev: 0.55, pan: -0.2, gain: -6 });
  S.program('bass', 'bass', { gain: -8 });
  S.program('bell', 'vibes', { rev: 0.7, pan: 0.2, gain: -9 });
  S.chord('pad', ['A2', 'E3', 'C4'], { t: 0, dur: T.secret, vel: 28 });
  S.note('bass', 'A1', { t: 0, dur: T.secret, vel: 38 });
  S.run('lute', ['A3', 'C4', 'E4', 'D4', 'C4'], { t: 0.8, step: 0.9, vel: 32 });
  S.fx('revswell', T.end + 4.4, { dur: 1 });
  S.chord('pad', ['F2', 'C3', 'A3'], { t: T.secret, dur: T.trace - T.secret, vel: 30 });
  S.drums({ tom: 'x.......' }, { from: T.secret, repeat: 2 });
  S.chord('pad', ['D3', 'A3', 'F4'], { t: T.trace, dur: T.taboo - T.trace, vel: 30 });
  S.drums({ tom: 'x..xx..x' }, { from: T.trace, repeat: 2 });
  S.chord('pad', ['A2', 'E3', 'C4'], { t: T.taboo, dur: T.search - T.taboo, vel: 32 });
  S.note('bell', 'E5', { t: T.taboo + 0.8, dur: 2, vel: 34 }); S.note('bell', 'A4', { t: T.taboo + 3.0, dur: 2, vel: 30 });
  S.chord('pad', ['F2', 'C3', 'A3', 'E4'], { t: T.search, dur: 4.9, vel: 28 });
  S.ticks([0.8, 2.4, 4.0].map((t) => T.search + t), { vel: 20 });
  S.chord('pad', ['A2', 'E3', 'A3', 'C4'], { t: T.search + 4.9, dur: T.END - T.search - 4.9, vel: 46 });
  S.note('bass', 'A1', { t: T.search + 4.9, dur: 4.3, vel: 50 });
  S.note('bell', 'A5', { t: T.search + 5.0, dur: 3, vel: 36 });
  S.master({ gain: -8, fadeOut: 2.4 });
});
