const { seg, eio } = kit;
kit.scene('safe', W.mapScene('safe', {
  head: '<p class="hl mid">Safer than in centuries</p>',
  cam: (t) => W.lerpCam([2900, 470, 0.62], [2900, 470, 0.72], eio(seg(t, 0, 2.5))),
  cars: (t, i) => ((t * 0.14 + i / 3) % 1 + 1) % 1,
  labels: [['Samarkand', 'samarkand', 0.4], ['Tabriz', 'tabriz', 0.9]],
}));
