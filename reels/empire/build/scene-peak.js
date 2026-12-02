const { seg, eio, lerp } = kit;
kit.scene('peak', W.mapScene('peak', {
  head: '<p class="tag">By</p><p class="hl gold peak-y">1279</p>',
  cam: (t) => W.lerpCam([3000, 470, 0.95], [3000, 480, 0.66], eio(seg(t, 0, 1.9))),
  init() { this.y = this.kit.stage.querySelector('.peak-y'); },
  onRender(t) { this.y.textContent = String(Math.round(lerp(1227, 1279, eio(seg(t, 0.1, 1.2))))); },
}));
