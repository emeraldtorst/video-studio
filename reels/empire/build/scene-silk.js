const { seg, eio } = kit;
kit.scene('silk', W.mapScene('silk', {
  head: '<p class="tag">And across it ran</p><p class="hl mid">The Silk Road</p>',
  cam: (t) => W.lerpCam([2950, 480, 0.6], [2900, 470, 0.62], eio(seg(t, 0, 2.3))),
  route: (T) => eio(seg(T, 20.8, 23.2)),
  labels: [['Venice', 'venice', 0.3], ['Beijing', 'beijing', 1.8]],
}));
