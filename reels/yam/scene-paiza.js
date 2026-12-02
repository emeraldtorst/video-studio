const { seg, eo, ei, eio, lerp, TextFx } = kit;
Object.assign(W, {
  // A paiza: a gold tablet on a cord, with a hole at the top and engraved columns of marks (no real script).
  paiza(cls) {
    let cols = '';
    for (let c = 0; c < 4; c++) { const x = -60 + c * 40; let d = 'M' + x + ' -180'; for (let y = -150; y <= 270; y += 30) d += 'Q' + (x + (y % 60 ? 12 : -12)) + ' ' + (y - 15) + ' ' + x + ' ' + y; cols += d; }
    return '<g class="' + cls + '"><path d="M0 -560V-276" style="stroke:var(--main);stroke-width:8"/>' +
      W.felt('M-110 -260Q-110 -300 -70 -300L70 -300Q110 -300 110 -260L110 300Q110 340 70 340L-70 340Q-110 340 -110 300Z', 'var(--accent)', cls + '-plate', { thread: 'color-mix(in srgb, var(--ground) 45%, transparent)', inset: 0.9 }) +
      '<path d="M-22 -250a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z" style="fill:var(--ground)"/>' +
      '<path d="' + cols + '" style="fill:none;stroke:color-mix(in srgb, var(--accent) 55%, var(--ground));stroke-width:7;stroke-linecap:round"/></g>';
  },
});
kit.scene('paiza', {
  init(kit) {
    const route = 'M60 1430C200 1380 260 1470 400 1420S600 1330 760 1380S900 1430 1020 1350';
    let stops = '';
    [[220, 1420], [400, 1420], [580, 1360], [760, 1380], [940, 1390]].forEach(([x, y], i) => { stops += W.ger('paiza-st' + i, x, y - 18, 0.26, 'var(--main)'); });
    this.horse = W.horse(kit, 'paiza-horse', { rider: true, fill: 'var(--near)', riderFill: 'var(--main)' });
    const v = this.v = W.view(kit, 'paiza', [
      '<path class="paiza-sun" d="M-60 0a60 60 0 1 0 120 0a60 60 0 1 0 -120 0Z" style="fill:var(--felt)"/>' + W.hill(kit, 'paiza-mtn', 51, 1150, 150, 'var(--far)', 3),
      W.hill(kit, 'paiza-steppe', 52, 1300, 50, 'var(--steppe)', 4) + '<path class="paiza-route" d="' + route + '" pathLength="1000" style="fill:none;stroke:var(--accent);stroke-width:8;stroke-linecap:round;stroke-dasharray:0 1000"/>' + stops +
        '<g class="paiza-rider">' + this.horse.markup + '</g>' + W.grass(kit, 13, 24, 0, 1080, 1480, 1700, 'color-mix(in srgb, var(--steppe) 70%, var(--ground))'),
      '<g class="paiza-tab">' + W.paiza('paiza-p') + '</g>',
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words card paiza-w1" style="top:1250px"><p class="kick">The paiza</p><p class="sub">A metal pass that opened every station</p></div>'));
    kit.stage.append(kit.h('<div class="words paiza-w2" style="top:280px"><p class="kick">One urgent message</p><h1 class="big"><span class="paiza-n">200+ km</span></h1><p class="sub paiza-s">in a single day</p></div>'));
    this.horse.bind(v.root);
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { tab: q('.paiza-tab'), sun: q('.paiza-sun'), routeEl: q('.paiza-route'), rider: q('.paiza-rider'), w1: q('.paiza-w1'), w2: q('.paiza-w2'), n: q('.paiza-n'), s: q('.paiza-s'), L1: v.L[1], L0: v.L[0] });
  },
  render(t) {
    // the paiza swings on its cord, then rises away
    const away = ei(seg(t, 2.6, 3.4)), sw = 7 * Math.sin(t * 2.2) * (1 - 0.5 * seg(t, 0, 2.6));
    this.tab.setAttribute('transform', 'translate(540 ' + W.f(860 - 1300 * away) + ') rotate(' + W.f(sw) + ' 0 -560)');
    this.w1.style.opacity = (eo(seg(t, -0.5, 0)) * (1 - seg(t, 2.4, 2.9))).toFixed(2);
    // then the day: the sun crosses the sky while the route fills, station to station
    const show = eo(seg(t, 2.8, 3.6)), p = eio(seg(t, 3.0, 7.4)), d = seg(t, 2.8, 10.25);
    this.L0.style.opacity = this.L1.style.opacity = show.toFixed(2);
    this.L1.style.transform = 'scale(' + (1 + 0.04 * d).toFixed(4) + ')';
    this.sun.setAttribute('transform', 'translate(' + W.f(lerp(120, 960, d)) + ' ' + W.f(1120 - 520 * Math.sin(Math.PI * d)) + ')');
    this.routeEl.style.strokeDasharray = W.f(1000 * p) + ' 1000';
    const x = lerp(60, 1020, p), y = 1420 - 40 * Math.sin(p * 9);
    this.rider.setAttribute('transform', 'translate(' + W.f(x) + ' ' + W.f(y) + ') scale(0.34)');
    this.rider.style.opacity = (show * (1 - seg(t, 7.4, 7.9))).toFixed(2);
    this.horse.pose(t, 'gallop');
    this.w2.style.opacity = show.toFixed(2);
    kit.count(this.n, t, 3.2, 6.4);
    this.s.style.opacity = eo(seg(t, 6.4, 7.0)).toFixed(2);
  },
});
