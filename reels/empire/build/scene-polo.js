const { seg, eio } = kit;
const p = (t) => eio(seg(t, 0.4, 4.0));
kit.scene('polo', W.mapScene('polo', {
  head: '<p class="tag">Marco Polo</p><p class="hl mid">Venice to Beijing</p>',
  cam: (t) => { const [x, y] = W.routeAt(p(t)); return [x, y + 40, 1.35]; },
  cars: (t, i) => (i === 0 ? p(t) : null),
  labels: [['Venice', 'venice', 0, 1.6], ['Samarkand', 'samarkand', 1.9, 3.2], ['Beijing', 'beijing', 3.4]],
}));
