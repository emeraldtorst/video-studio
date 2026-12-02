const { seg, eio, eob } = kit;
kit.scene('sixth', W.mapScene('sixth', {
  head: '<p class="hl gold sixth-n">1/6</p><p class="tag">of all the land on Earth</p>',
  cam: (t) => W.lerpCam([3096, 470, 0.78], [2160, 700, 0.25], eio(seg(t, 0, 1.3))),
  all: () => 4200,
}));
