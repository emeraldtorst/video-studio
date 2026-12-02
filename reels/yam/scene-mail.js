const { seg, eo, eio, lerp, TextFx } = kit;
Object.assign(W, {
  // Grass that repeats every 1080 px, drawn twice, for scrolling layers.
  grass2(kit, seed, n, y0, y1, fill) { const g = W.grass(kit, seed, n, 0, 1080, y0, y1, fill); return g + '<g transform="translate(1080 0)">' + g + '</g>'; },
  // Dust kicked up behind hooves, each puff from its own seed.
  dust(kit, cls, n, seed) {
    const r = kit.rng(seed), list = Array.from({ length: n }, () => ({ at: r(), dx: -60 - r() * 140, up: 20 + r() * 50, s: 12 + r() * 14 }));
    return {
      markup: '<g class="' + cls + '">' + list.map(() => '<circle style="fill:color-mix(in srgb, var(--steppe) 60%, var(--felt))"/>').join('') + '</g>',
      bind(g) { list.forEach((p, i) => { p.el = g.children[i]; }); },
      render(t, x, y, on) { for (const p of list) { const q = ((t * 1.6 + p.at) % 1 + 1) % 1; p.el.setAttribute('cx', W.f(x + p.dx * q)); p.el.setAttribute('cy', W.f(y - p.up * q)); p.el.setAttribute('r', W.f(p.s * (0.5 + q))); p.el.style.opacity = (on * (1 - q) * 0.55).toFixed(2); } },
    };
  },
});
kit.scene('mail', {
  init(kit) {
    this.horse = W.horse(kit, 'mail-horse', { rider: true, fill: 'var(--near)', riderFill: 'var(--main)' });
    this.dust = W.dust(kit, 'mail-dust', 10, 5);
    const v = this.v = W.view(kit, 'mail', [
      W.stars(kit, 'mail-stars', 3, 60, 700) + '<g class="mail-s0">' + W.band(kit, 'mail-far', 21, 1060, 170, 'var(--far)') + '</g>',
      '<g class="mail-s1">' + W.band(kit, 'mail-mid', 22, 1260, 90, 'var(--mid)') + '</g>',
      '<g class="mail-s2">' + W.band(kit, 'mail-steppe', 23, 1440, 60, 'var(--steppe)') + W.grass2(kit, 6, 26, 1480, 1700, 'color-mix(in srgb, var(--steppe) 70%, var(--ground))') + '</g>' + this.dust.markup + '<g transform="translate(470 1660) scale(0.95)">' + this.horse.markup + '</g>',
      '<g class="mail-s3">' + W.band(kit, 'mail-near', 24, 1790, 70, 'var(--near)') + W.grass2(kit, 7, 18, 1800, 1900, 'color-mix(in srgb, var(--near) 70%, var(--ground))') + '</g>',
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words" style="top:280px"><p class="kick">800 years ago</p><h1 class="big mail-b">The Yam</h1><p class="sub mail-s">The fastest mail of its age</p></div>'));
    this.horse.bind(v.root);
    const q = (s) => v.root.querySelector(s);
    this.dust.bind(q('.mail-dust'));
    Object.assign(this, { s: [q('.mail-s0'), q('.mail-s1'), q('.mail-s2'), q('.mail-s3')], b: kit.stage.querySelector('.mail-b'), sub: kit.stage.querySelector('.mail-s') });
  },
  render(t) {
    const v = this.v;
    [30, 90, 280, 560].forEach((sp, i) => W.scroll(this.s[i], t, sp));
    v.L.forEach((el, i) => { el.style.transform = 'scale(' + (1 + 0.03 * (i + 1) / 4 * t / 7).toFixed(4) + ')'; });
    W.twinkle(v.root, 'mail-stars', t);
    v.root.querySelector('.mail-stars').style.opacity = (0.7 - 0.5 * seg(t, 0, 7)).toFixed(2);
    this.horse.pose(t, 'gallop');
    this.dust.render(t, 400, 1650, 1);
    TextFx.fadeFromRight(this.b, t, -0.5);
    this.sub.style.opacity = eo(seg(t, 2.6, 3.2)).toFixed(2);
  },
});
