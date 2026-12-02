const { seg, eio } = kit;
kit.scene('end', W.mapScene('end', {
  head: '<p class="tag">The Mongol Empire</p><p class="hl mid">The largest land empire in history</p>',
  cam: (t) => W.lerpCam([3393, 393, 1.35], [2900, 600, 0.42], eio(seg(t, 0, 2.2))),
  ring: true,
}));
