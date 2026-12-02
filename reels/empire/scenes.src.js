//@scene hook
const { seg, eio } = kit;
kit.scene('hook', W.mapScene('hook', {
  head: '<p class="hl">One empire</p>',
  cam: (t) => W.lerpCam([3096, 432, 1.1], [3096, 432, 0.78], eio(seg(t, 0, 1.9))),
  all: (t) => 1200 + 3000 * (1 - Math.pow(1 - seg(t, 0.1, 1.5), 3)),
}));
//@scene sixth
const { seg, eio, eob } = kit;
kit.scene('sixth', W.mapScene('sixth', {
  head: '<p class="hl gold sixth-n">1/6</p><p class="tag">of all the land on Earth</p>',
  cam: (t) => W.lerpCam([3096, 470, 0.78], [2160, 700, 0.25], eio(seg(t, 0, 1.3))),
  all: () => 4200,
}));
//@scene y1206
const { seg, eio } = kit;
kit.scene('y1206', W.mapScene('y1206', {
  head: '<p class="tag">Mongolia</p><p class="hl">1206</p>',
  cam: (t) => W.lerpCam([3393, 393, 2.5], [3393, 400, 2.05], eio(seg(t, 0, 3.4))),
  ring: true,
}));
//@scene khan
const { seg, eio } = kit;
kit.scene('khan', W.mapScene('khan', {
  head: '<p class="tag">United under one leader</p><p class="hl mid">Genghis Khan</p>',
  cam: (t) => W.lerpCam([3393, 400, 2.05], [3330, 420, 1.6], eio(seg(t, 0, 3.7))),
  ring: true,
}));
//@scene spread
const { seg, eio, lerp } = kit;
kit.scene('spread', W.mapScene('spread', {
  head: '<p class="tag">Within 20 years</p><p class="hl spread-y">1206</p>',
  cam: (t) => W.lerpCam([3330, 420, 1.6], [3000, 470, 0.95], eio(seg(t, 0, 2.8))),
  labels: [['China', 'china', 2.3], ['Caspian Sea', 'caspian', 3.0]],
  init() { this.y = this.kit.stage.querySelector('.spread-y'); },
  onRender(t) { this.y.textContent = String(Math.round(lerp(1206, 1227, eio(seg(t, 0.3, 3.8))))); },
}));
//@scene peak
const { seg, eio, lerp } = kit;
kit.scene('peak', W.mapScene('peak', {
  head: '<p class="tag">By</p><p class="hl gold peak-y">1279</p>',
  cam: (t) => W.lerpCam([3000, 470, 0.95], [3000, 480, 0.66], eio(seg(t, 0, 1.9))),
  init() { this.y = this.kit.stage.querySelector('.peak-y'); },
  onRender(t) { this.y.textContent = String(Math.round(lerp(1227, 1279, eio(seg(t, 0.1, 1.2))))); },
}));
//@scene area
const { seg, eio } = kit;
kit.scene('area', W.mapScene('area', {
  head: '<p class="hl mid gold"><span class="area-n">24,000,000</span></p><p class="tag">square kilometres</p>',
  cam: (t) => W.lerpCam([3000, 480, 0.66], [2950, 480, 0.6], eio(seg(t, 0, 2.8))),
  init() { this.n = this.kit.stage.querySelector('.area-n'); },
  onRender(t, T, kit) { kit.count(this.n, t, 0, 1.2); },
}));
//@scene silk
const { seg, eio } = kit;
kit.scene('silk', W.mapScene('silk', {
  head: '<p class="tag">And across it ran</p><p class="hl mid">The Silk Road</p>',
  cam: (t) => W.lerpCam([2950, 480, 0.6], [2900, 470, 0.62], eio(seg(t, 0, 2.3))),
  route: (T) => eio(seg(T, 20.8, 23.2)),
  labels: [['Venice', 'venice', 0.3], ['Beijing', 'beijing', 1.8]],
}));
//@scene safe
const { seg, eio } = kit;
kit.scene('safe', W.mapScene('safe', {
  head: '<p class="hl mid">Safer than in centuries</p>',
  cam: (t) => W.lerpCam([2900, 470, 0.62], [2900, 470, 0.72], eio(seg(t, 0, 2.5))),
  cars: (t, i) => ((t * 0.14 + i / 3) % 1 + 1) % 1,
  labels: [['Samarkand', 'samarkand', 0.4], ['Tabriz', 'tabriz', 0.9]],
}));
//@scene polo
const { seg, eio } = kit;
const p = (t) => eio(seg(t, 0.4, 4.0));
kit.scene('polo', W.mapScene('polo', {
  head: '<p class="tag">Marco Polo</p><p class="hl mid">Venice to Beijing</p>',
  cam: (t) => { const [x, y] = W.routeAt(p(t)); return [x, y + 40, 1.35]; },
  cars: (t, i) => (i === 0 ? p(t) : null),
  labels: [['Venice', 'venice', 0, 1.6], ['Samarkand', 'samarkand', 1.9, 3.2], ['Beijing', 'beijing', 3.4]],
}));
//@scene end
const { seg, eio } = kit;
kit.scene('end', W.mapScene('end', {
  head: '<p class="tag">The Mongol Empire</p><p class="hl mid">The largest land empire in history</p>',
  cam: (t) => W.lerpCam([3393, 393, 1.35], [2900, 600, 0.42], eio(seg(t, 0, 2.2))),
  ring: true,
}));
