kit.score(function (S, T) {
  // Kept low: a narration is mixed over this score. Hoofbeats drive it.
  const B = 60 / 120;
  S.tempo(120, { t0: 0 });
  S.program('pad', 'pad', { rev: 0.7, gain: -5 });
  S.program('lute', 'pluck', { rev: 0.45, pan: -0.2, gain: -5 });
  S.program('bass', 'bass', { gain: -8 });
  S.program('bell', 'glock', { rev: 0.6, pan: 0.2, gain: -9 });
  S.chord('pad', ['D3', 'A3', 'E4'], { t: 0, dur: T.stations, vel: 28 });
  S.drums({ tom: 'x..xx..x', woodblock: '..x...x.' }, { from: 0, repeat: Math.floor(T.stations / (4 * B)) });
  S.run('lute', ['D4', 'E4', 'G4', 'A4', 'G4', 'E4', 'D4', 'E4', 'G4', 'A4', 'B4', 'A4'], { t: 0.5, step: B, vel: 34 });
  S.chord('pad', ['G3', 'D4', 'A4'], { t: T.stations, dur: T.swap - T.stations, vel: 32 });
  [0.4, 1.1, 1.8, 2.5, 3.2].forEach((t, i) => S.note('bell', ['D6', 'E6', 'G6', 'A6', 'B6'][i], { t: T.stations + t, dur: 0.6, vel: 28 }));
  S.chord('pad', ['D3', 'A3', 'E4'], { t: T.swap, dur: T.paiza - T.swap, vel: 30 });
  S.drums({ tom: 'x..xx..x' }, { from: T.swap / B, repeat: 1 });
  S.fx('whoosh', T.swap + 1.5, { dur: 0.6, vel: 30 });
  S.fx('thud', T.swap + 2.1, { vel: 50 });
  S.drums({ tom: 'x..xx..x', woodblock: '..x...x.' }, { from: (T.swap + 2.1) / B, repeat: 1 });
  S.fx('chime', T.paiza + 1.8, { vel: 44 });
  S.chord('pad', ['B2', 'F#3', 'D4'], { t: T.paiza, dur: 3, vel: 28 });
  S.drums({ tom: 'x..xx..x', woodblock: '..x...x.' }, { from: (T.paiza + 3.0) / B, repeat: 2 });
  S.ticks([3.4, 3.8, 4.2, 4.6, 5.0, 5.4, 5.8, 6.2].map((t) => T.paiza + t), { vel: 24 });
  S.chord('pad', ['D3', 'A3', 'F#4', 'A4'], { t: T.paiza + 6.4, dur: T.END - T.paiza - 6.4, vel: 50 });
  S.note('bass', 'D2', { t: T.paiza + 6.4, dur: 3.8, vel: 56 });
  S.run('lute', ['A4', 'D5', 'E5', 'F#5', 'A5'], { t: T.paiza + 6.45, step: 0.2, vel: 40 });
  S.master({ gain: -8, fadeOut: 2 });
});
