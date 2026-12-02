const { seg, eio } = kit;
kit.scene('area', W.mapScene('area', {
  head: '<p class="hl mid gold"><span class="area-n">24,000,000</span></p><p class="tag">square kilometres</p>',
  cam: (t) => W.lerpCam([3000, 480, 0.66], [2950, 480, 0.6], eio(seg(t, 0, 2.8))),
  init() { this.n = this.kit.stage.querySelector('.area-n'); },
  onRender(t, T, kit) { kit.count(this.n, t, 0, 1.2); },
}));
