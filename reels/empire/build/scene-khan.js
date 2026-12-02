const { seg, eio } = kit;
kit.scene('khan', W.mapScene('khan', {
  head: '<p class="tag">United under one leader</p><p class="hl mid">Genghis Khan</p>',
  cam: (t) => W.lerpCam([3393, 400, 2.05], [3330, 420, 1.6], eio(seg(t, 0, 3.7))),
  ring: true,
}));
