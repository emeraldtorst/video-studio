const { seg, eo, eio, lerp } = kit;
kit.scene('trace', {
  init(kit) {
    // a herd gallops over the grave until the ground is flat and grass covers it
    const herd = [[1500, 0.5, 260, 0.2], [1480, 0.56, 300, 0.75], [1560, 0.68, 340, 0.4], [1640, 0.8, 380, 0.05], [1700, 0.92, 420, 0.6]];
    this.herd = herd.map(([y, s, sp, ph], i) => ({ y, s, sp, ph, h: W.horse(kit, 'trace-h' + i, { fill: i % 2 ? 'var(--near)' : 'color-mix(in srgb, var(--felt) 65%, var(--steppe))' }) }));
    const v = this.v = W.view(kit, 'trace', [
      W.stars(kit, 'trace-stars', 81, 70, 800) + W.hill(kit, 'trace-mtn', 82, 980, 200, 'var(--far)', 3),
      W.hill(kit, 'trace-steppe', 83, 1260, 40, 'var(--steppe)', 3) +
        '<g class="trace-mound">' + W.felt('M260 1560Q540 1360 820 1560Z', 'color-mix(in srgb, var(--steppe) 60%, var(--ground))', 'trace-m') + '</g>' +
        '<g class="trace-grass">' + W.grass(kit, 16, 60, 200, 880, 1490, 1600, 'color-mix(in srgb, var(--steppe) 55%, var(--ground))') + '</g>' +
        this.herd.map((o, i) => '<g class="trace-g" data-i="' + i + '">' + o.h.markup + '</g>').join(''),
      W.hill(kit, 'trace-near', 84, 1790, 60, 'var(--near)', 3),
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words" style="top:280px"><p class="kick">Legend says</p><p class="sub trace-s">Horses trampled the ground until no trace was left</p></div>'));
    this.herd.forEach((o) => o.h.bind(v.root));
    const q = (s) => v.root.querySelector(s);
    Object.assign(this, { groups: Array.from(v.root.querySelectorAll('.trace-g')), mound: q('.trace-mound'), grass: q('.trace-grass'), s: kit.stage.querySelector('.trace-s') });
  },
  render(t) {
    W.drift(this.v.L, eio(seg(t, 0, 4.85)), -20, 0.05);
    this.herd.forEach((o, i) => {
      const x = ((o.ph * 1500 + o.sp * t) % 1500) - 260;
      this.groups[i].setAttribute('transform', 'translate(' + W.f(x) + ' ' + o.y + ') scale(' + o.s + ')');
      o.h.pose(t + i * 0.2, 'gallop');
    });
    const flat = eio(seg(t, 1.2, 3.4));
    this.mound.setAttribute('transform', 'translate(0 1560) scale(1 ' + Math.max(0.02, 1 - flat).toFixed(3) + ') translate(0 -1560)');
    const g = eo(seg(t, 2.8, 4.4));
    this.grass.setAttribute('transform', 'translate(0 1600) scale(1 ' + Math.max(0.001, g).toFixed(3) + ') translate(0 -1600)');
    this.s.style.opacity = eo(seg(t, -0.4, 0.2)).toFixed(2);
  },
});
