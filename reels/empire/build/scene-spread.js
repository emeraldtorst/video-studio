const { seg, eio, lerp } = kit;
kit.scene('spread', W.mapScene('spread', {
  head: '<p class="tag">Within 20 years</p><p class="hl spread-y">1206</p>',
  cam: (t) => W.lerpCam([3330, 420, 1.6], [3000, 470, 0.95], eio(seg(t, 0, 2.8))),
  labels: [['China', 'china', 2.3], ['Caspian Sea', 'caspian', 3.0]],
  init() { this.y = this.kit.stage.querySelector('.spread-y'); },
  onRender(t) { this.y.textContent = String(Math.round(lerp(1206, 1227, eio(seg(t, 0.3, 3.8))))); },
}));
