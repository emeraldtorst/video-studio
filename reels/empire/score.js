kit.score(function (S, T) {
  // A driving pulse under the narration; kept low because voice and sound effects are mixed on top.
  const B = 60 / 100;
  S.tempo(100, { t0: 0 });
  S.program('pad', 'pad', { rev: 0.6, gain: -5 });
  S.program('bass', 'bass', { gain: -6 });
  S.program('bell', 'glock', { rev: 0.5, pan: 0.2, gain: -9 });
  S.chord('pad', ['D3', 'A3', 'F4'], { t: 0, dur: T.y1206, vel: 30 });
  S.chord('pad', ['D3', 'A3', 'E4'], { t: T.y1206, dur: T.peak - T.y1206, vel: 32 });
  S.chord('pad', ['Bb2', 'F3', 'D4'], { t: T.peak, dur: T.silk - T.peak, vel: 36 });
  S.chord('pad', ['C3', 'G3', 'E4'], { t: T.silk, dur: T.end - T.silk, vel: 36 });
  S.chord('pad', ['D3', 'A3', 'F#4', 'A4'], { t: T.end, dur: T.END - T.end, vel: 48 });
  const bars = (a, b) => Math.max(1, Math.floor((b - a) / (4 * B)));
  S.drums({ kick: 'x...x...', hat: '..o...o.' }, { from: T.y1206 / B, repeat: bars(T.y1206, T.end) });
  S.drums({ snare: '....x...' }, { from: T.spread / B, repeat: bars(T.spread, T.end) });
  for (const [a, n] of [[T.y1206, 'D2'], [T.spread, 'D2'], [T.peak, 'Bb1'], [T.silk, 'C2'], [T.end, 'D2']]) S.note('bass', n, { t: a, dur: 1.6, vel: 60 });
  S.ticks([0.1, 0.25, 0.4, 0.55, 0.7, 0.85, 1.0, 1.15].map((t) => T.area + t), { vel: 22 });
  S.run('bell', ['A5', 'D6', 'F#6', 'A6'], { t: T.end + 0.3, step: 0.15, vel: 34, cresc: 1 });
  S.master({ gain: -9, fadeOut: 1.8 });
});
