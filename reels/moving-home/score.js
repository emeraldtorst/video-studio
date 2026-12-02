kit.score(function (S, T) {
  // A gentle pentatonic lute over a pad; low, because the voice and the steppe ambience go on top.
  S.tempo(84, { t0: 0 });
  S.program('pad', 'pad', { rev: 0.6, gain: -5 });
  S.program('lute', 'pluck', { rev: 0.4, pan: -0.15, gain: -4 });
  S.program('bass', 'bass', { gain: -7 });
  S.chord('pad', ['G3', 'D4', 'A4'], { t: 0, dur: T.roll, vel: 30 });
  S.chord('pad', ['E3', 'B3', 'G4'], { t: T.roll, dur: T.evening - T.roll, vel: 32 });
  S.chord('pad', ['C3', 'G3', 'E4'], { t: T.evening, dur: T.today - T.evening, vel: 34 });
  S.chord('pad', ['G3', 'D4', 'B4', 'D5'], { t: T.today, dur: T.END - T.today, vel: 44 });
  const mel = ['G4', 'A4', 'B4', 'D5', 'E5', 'D5', 'B4', 'A4'];
  S.run('lute', [...mel, ...mel, ...mel, ...mel].slice(0, 30), { t: 0.4, step: 60 / 84, vel: 38 });
  S.drums({ tom: 'x.......', shaker: '..o...o.' }, { from: T.seasons / (60 / 84), repeat: Math.floor((T.today - T.seasons) / (4 * 60 / 84)) });
  for (const [a, n] of [[0, 'G2'], [T.roll, 'E2'], [T.evening, 'C2'], [T.today, 'G2']]) S.note('bass', n, { t: a, dur: 2, vel: 54 });
  S.fx('chime', T.stove + 0.35, { vel: 40 });
  S.master({ gain: -9, fadeOut: 2 });
});
