const { seg, eio } = kit;
kit.scene('hook', W.mapScene('hook', {
  head: '<p class="hl">One empire</p>',
  cam: (t) => W.lerpCam([3096, 432, 1.1], [3096, 432, 0.78], eio(seg(t, 0, 1.9))),
  all: (t) => 1200 + 3000 * (1 - Math.pow(1 - seg(t, 0.1, 1.5), 3)),
}));
