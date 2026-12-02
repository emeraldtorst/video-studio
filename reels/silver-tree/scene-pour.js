const { seg, eo, eob, eio, lerp, TextFx } = kit;
kit.scene('pour', {
  init(kit) {
    const v = this.v = W.view(kit, 'pour', [W.hall('pour-hall'), '<g transform="translate(540 1560) scale(0.8)">' + W.tree(kit, 'pour-t') + '</g>']);
    v.L.forEach((el) => { el.style.transformOrigin = '540px 1300px'; });
    kit.stage.append(v.root);
    this.T = W.bindTree(v.root, 'pour-t');
    // the trumpet's call: rings that spread from the bell
    this.T.angel.insertAdjacentHTML('beforeend', '<g class="pour-rings">' + [0, 1, 2].map(() => '<circle cx="104" cy="-128" style="fill:none;stroke:var(--accent);stroke-width:6;stroke-dasharray:14 10"/>').join('') + '</g>');
    this.rings = Array.from(v.root.querySelectorAll('.pour-rings circle'));
    const names = ['Wine', 'Mare’s milk', 'Rice wine', 'Honey mead'];
    kit.stage.append(kit.h('<div class="words card pour-list" style="top:270px;width:auto"><p class="kick">Four drinks</p>' + names.map((w, i) => '<p class="sub"><span class="four-dot" style="background:' + W.DRINK[i] + '"></span>' + w + '</p>').join('') + '</div>'));
    kit.css('.four-dot{display:inline-block;width:30px;height:30px;border-radius:50%;margin-right:18px;vertical-align:-2px;box-shadow:0 0 0 3px color-mix(in srgb, var(--second) 40%, transparent)}');
    kit.stage.append(kit.h('<div class="words card pour-end" style="top:270px"><h1 class="big pour-b">The Silver Tree of Karakorum</h1><p class="sub pour-s">William of Rubruck saw it in 1254</p></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { list: q('.pour-list'), end: q('.pour-end'), b: q('.pour-b'), s: q('.pour-s') });
  },
  render(t) {
    const T = this.T;
    // camera: rise to the angel, hold, then pull back to the whole tree
    const a = eio(seg(t, 0.6, 2.8)), b = eio(seg(t, 5.2, 6.4));
    const Z = lerp(lerp(1.15, 1.7, a), 0.92, b) + 0.01 * t / 9.7, ty = lerp(lerp(120, 697, a), 120, b);
    this.v.L[1].style.transform = 'translateY(' + W.f(ty) + 'px) scale(' + Z.toFixed(4) + ')';
    this.v.L[0].style.transform = 'scale(' + lerp(lerp(1.08, 1.2, a), 1.0, b).toFixed(4) + ')';
    W.sway(T, t);
    this.list.style.opacity = (1 - seg(t, 0.3, 0.9)).toFixed(2);
    // the angel lifts its trumpet
    const up = eob(seg(t, 3.9, 4.6), 1.6);
    T.arm.setAttribute('transform', 'translate(6 -94) rotate(' + lerp(70, -18, up).toFixed(1) + ')');
    this.rings.forEach((el, i) => { const q = (((t - 4.6 - i * 0.4) / 1.2) % 1 + 1) % 1, on = t >= 4.6 + i * 0.4 && t < 7.4; el.setAttribute('r', W.f(20 + 150 * q)); el.style.opacity = on ? ((1 - q) * 0.8).toFixed(2) : 0; });
    // and the tree begins to pour
    for (let i = 0; i < 4; i++) {
      W.pour(T, i, eo(seg(t, 5.5 + i * 0.12, 6.2 + i * 0.12)));
      T.st[i].style.strokeWidth = W.f(11 + 2 * Math.sin(t * 7 + i));
    }
    this.end.style.opacity = eo(seg(t, 5.9, 6.4)).toFixed(2);
    TextFx.fadeFromRight(this.b, t, 6.0);
    this.s.style.opacity = eo(seg(t, 6.8, 7.3)).toFixed(2);
  },
});
