kit.score(function (S, T) {
  // Kept low: a narration is mixed over this score.
  S.tempo(72, { t0: 0 });
  S.program('pad', 'pad', { rev: 0.75, gain: -5 });
  S.program('lute', 'pluck', { rev: 0.5, pan: -0.2, gain: -5 });
  S.program('bell', 'glock', { rev: 0.65, pan: 0.2, gain: -9 });
  S.program('bass', 'bass', { gain: -8 });
  S.chord('pad', ['D3', 'A3', 'D4'], { t: 0, dur: T.tree, vel: 28 });
  S.note('bass', 'D2', { t: 0, dur: T.tree, vel: 40 });
  S.run('lute', ['D4', 'E4', 'F4', 'A4', 'G4', 'F4', 'E4', 'D4'], { t: 0.6, step: 0.8, vel: 34 });
  S.chord('pad', ['F3', 'C4', 'A4'], { t: T.tree, dur: T.four - T.tree, vel: 32 });
  S.run('bell', ['A5', 'C6', 'D6', 'F6', 'A6'], { t: T.tree + 1.9, step: 0.18, vel: 30, cresc: 1 });
  S.fx('sparkle', T.tree + 2.7, { vel: 34 });
  S.chord('pad', ['D3', 'A3', 'F4'], { t: T.four, dur: T.pour - T.four, vel: 30 });
  [2.8, 3.6, 4.7, 5.7].forEach((t, i) => S.note('bell', ['D6', 'F6', 'A6', 'D7'][i], { t: T.four + t, dur: 0.8, vel: 30 }));
  S.chord('pad', ['Bb2', 'F3', 'D4'], { t: T.pour, dur: 3.9, vel: 30 });
  S.fx('revswell', T.pour + 4.4, { dur: 1.2 });
  S.fx('chime', T.pour + 4.55, { vel: 50 });
  S.chord('pad', ['D3', 'A3', 'F#4', 'A4'], { t: T.pour + 4.6, dur: T.END - T.pour - 4.6, vel: 52 });
  S.note('bass', 'D2', { t: T.pour + 4.6, dur: 4, vel: 58 });
  S.run('lute', ['A4', 'D5', 'F#5', 'A5'], { t: T.pour + 5.5, step: 0.25, vel: 40 });
  S.fx('sparkle', T.pour + 6.0, { vel: 36 });
  S.master({ gain: -8, fadeOut: 2 });
});
