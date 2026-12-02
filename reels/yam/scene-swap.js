const { seg, eo, ei, eio, eob, lerp, TextFx } = kit;
kit.scene('swap', {
  init(kit) {
    this.a = W.horse(kit, 'swap-a', { rider: true, fill: 'var(--near)', riderFill: 'var(--main)' });
    this.b = W.horse(kit, 'swap-b', { rider: true, fill: 'color-mix(in srgb, var(--felt) 70%, var(--steppe))', riderFill: 'var(--main)' });
    this.dust = W.dust(kit, 'swap-dust', 10, 9);
    const v = this.v = W.view(kit, 'swap', [
      W.hill(kit, 'swap-mtn', 41, 1100, 150, 'var(--far)', 3),
      W.hill(kit, 'swap-steppe', 42, 1360, 50, 'var(--steppe)', 3) + W.ger('swap-ger', 820, 1500, 1.15, 'var(--main)') +
        '<path d="M520 1600V1470M760 1600V1470M500 1490H780" style="fill:none;stroke:var(--timber, color-mix(in srgb, var(--main) 45%, var(--ground)));stroke-width:12;stroke-linecap:round"/>',
      this.dust.markup + '<g class="swap-ag">' + this.a.markup + '</g><g class="swap-bg">' + this.b.markup + '</g><g class="swap-jump">' + W.rider('swap-rd', { riderFill: 'var(--main)' }) + '</g>',
      W.hill(kit, 'swap-near', 43, 1800, 50, 'var(--near)', 3) + W.grass(kit, 12, 24, 0, 1080, 1800, 1900, 'color-mix(in srgb, var(--near) 70%, var(--ground))'),
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words" style="top:280px"><p class="kick">At every station</p><h1 class="big swap-t">Leap. Ride on.</h1></div>'));
    this.a.bind(v.root); this.b.bind(v.root);
    const q = (s) => v.root.querySelector(s);
    this.dust.bind(q('.swap-dust'));
    Object.assign(this, { ag: q('.swap-ag'), bg: q('.swap-bg'), jump: q('.swap-jump'), t1: kit.stage.querySelector('.swap-t') });
  },
  render(t) {
    const s = 0.85, Y = 1610;
    W.drift(this.v.L, eio(seg(t, 0, 4.3)), 20, 0.04);
    // the tired horse gallops in and stops at the rail
    const ax = lerp(-260, 300, eo(seg(t, 0, 1.3)));
    this.ag.setAttribute('transform', 'translate(' + W.f(ax) + ' ' + Y + ') scale(' + s + ')');
    this.a.pose(t, t < 1.0 ? 'gallop' : t < 1.4 ? 'walk' : 'stand');
    this.a.rider.style.opacity = t < 1.5 ? 1 : 0;
    // the rider leaps across to the fresh horse
    const j = seg(t, 1.5, 2.1), jx = lerp(ax + 4 * s, 640 + 4 * s, eio(j)), jy = lerp(Y - 210 * s, Y - 210 * s, j) - 190 * Math.sin(Math.PI * j);
    this.jump.setAttribute('transform', 'translate(' + W.f(jx) + ' ' + W.f(jy) + ') scale(' + s + ') rotate(' + W.f(-25 * Math.sin(Math.PI * j)) + ')');
    this.jump.style.opacity = t >= 1.5 && t < 2.1 ? 1 : 0;
    // and away on the fresh one
    const bx = lerp(640, 1450, ei(seg(t, 2.1, 4.3)));
    this.bg.setAttribute('transform', 'translate(' + W.f(bx) + ' ' + Y + ') scale(' + s + ')');
    this.b.pose(t, t < 2.1 ? 'stand' : 'gallop');
    this.b.rider.style.opacity = t >= 2.1 ? 1 : 0;
    this.dust.render(t, t < 1.6 ? ax - 60 : bx - 80, Y - 10, t < 1.4 ? 1 - seg(t, 1.0, 1.4) : seg(t, 2.1, 2.4));
    TextFx.fadeFromRight(this.t1, t, 1.5);
  },
});
