const { seg, eio } = kit;
kit.scene('y1206', W.mapScene('y1206', {
  head: '<p class="tag">Mongolia</p><p class="hl">1206</p>',
  cam: (t) => W.lerpCam([3393, 393, 2.5], [3393, 400, 2.05], eio(seg(t, 0, 3.4))),
  ring: true,
}));
