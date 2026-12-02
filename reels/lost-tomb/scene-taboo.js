const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('taboo', {
  init(kit) {
    // Burkhan Khaldun: a great felt mountain with pine forest on its slopes, ringed by a stitched forbidden boundary
    const r = kit.rng(91);
    let pines = '';
    for (let i = 0; i < 70; i++) {
      const x = 120 + r() * 840, top = 820 + Math.abs(x - 540) * 0.95, y = top + 80 + r() * (1500 - top - 80), s = 18 + (y - 900) * 0.04;
      pines += 'M' + W.f(x) + ' ' + W.f(y - 3.2 * s) + 'L' + W.f(x + s) + ' ' + W.f(y) + 'L' + W.f(x - s) + ' ' + W.f(y) + 'Z';
    }
    const v = this.v = W.view(kit, 'taboo', [
      W.stars(kit, 'taboo-stars', 92, 80, 800) + W.hill(kit, 'taboo-far', 93, 1150, 140, 'var(--far)', 3),
      W.felt('M-60 1560L540 780Q580 760 620 800L1140 1560Z', 'color-mix(in srgb, var(--mid) 75%, var(--ground))', 'taboo-mtn', { inset: 0.96 }) +
        '<path d="' + pines + '" style="fill:color-mix(in srgb, var(--ground) 70%, var(--steppe))"/>' +
        '<ellipse class="taboo-ring" cx="540" cy="1340" rx="500" ry="260" pathLength="1000" style="fill:none;stroke:var(--accent);stroke-width:9;stroke-dasharray:0 1000;stroke-linecap:round"/>',
      W.hill(kit, 'taboo-near', 94, 1700, 70, 'var(--near)', 3) + W.grass(kit, 17, 28, 0, 1080, 1720, 1900, 'color-mix(in srgb, var(--near) 70%, var(--ground))'),
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words" style="top:280px"><p class="kick">Ikh Khorig, the Great Taboo</p><h1 class="big taboo-b">Burkhan Khaldun</h1><p class="sub taboo-s">Forbidden land for centuries</p></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { ring: q('.taboo-ring'), b: q('.taboo-b'), s: q('.taboo-s') });
  },
  render(t) {
    W.drift(this.v.L, eio(seg(t, 0, 5.65)), 40, 0.06);
    W.twinkle(this.v.root, 'taboo-stars', t);
    // the boundary is stitched round the mountain, dash by dash
    const p = eio(seg(t, 0.8, 4.2));
    this.ring.style.strokeDasharray = p >= 1 ? '18 12' : W.f(1000 * p) + ' 1000';
    TextFx.fadeFromRight(this.b, t, 2.9);
    this.s.style.opacity = eo(seg(t, 4.2, 4.8)).toFixed(2);
  },
});
