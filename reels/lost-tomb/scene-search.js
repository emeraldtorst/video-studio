const { seg, eo, ei, eio, lerp, TextFx } = kit;
kit.scene('search', {
  init(kit) {
    // looking straight down: a patchwork of felt terrain, a river, contour stitches round the hills
    const r = kit.rng(101), tones = ['var(--steppe)', 'var(--mid)', 'color-mix(in srgb, var(--steppe) 60%, var(--ground))', 'color-mix(in srgb, var(--mid) 60%, var(--steppe))', 'var(--far)'];
    let patches = '';
    for (let y = 0; y < 2000; y += 200) for (let x = 0; x < 1160; x += 230) {
      const w = 230 + r() * 40, h = 200 + r() * 40, d = 'M' + W.f(x + r() * 20) + ' ' + W.f(y + r() * 20) + 'L' + W.f(x + w) + ' ' + W.f(y + r() * 20) + 'L' + W.f(x + w - r() * 20) + ' ' + W.f(y + h) + 'L' + W.f(x) + ' ' + W.f(y + h - r() * 20) + 'Z';
      patches += '<path d="' + d + '" style="fill:' + tones[Math.floor(r() * tones.length)] + '"/>';
    }
    let contours = '';
    [[300, 1100], [780, 1350], [620, 760]].forEach(([cx, cy]) => { for (let k = 1; k <= 4; k++) contours += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + 40 * k + '" ry="' + 28 * k + '" style="fill:none;stroke:var(--thread);stroke-width:3;stroke-dasharray:9 8"/>'; });
    const sat = '<g class="search-sat"><path d="M-130 -16H-40V16H-130ZM40 -16H130V16H40Z" style="fill:color-mix(in srgb, var(--far) 70%, var(--accent))"/><path d="M-130 0H130" style="stroke:var(--felt);stroke-width:3"/>' + W.felt('M-34 -30H34V30H-34Z', 'var(--felt)', 'search-body', { sw: 2, dash: '6 5' }) + '<circle r="9" cy="38" style="fill:var(--accent)"/></g>';
    const v = this.v = W.view(kit, 'search', [
      patches + '<path d="M-40 400C200 520 160 820 420 980S760 1100 700 1400S860 1800 1120 1900" style="fill:none;stroke:color-mix(in srgb, var(--sky) 60%, var(--felt));stroke-width:34;stroke-linecap:round"/>' + contours,
      '<g class="search-scan"><path d="M-90 -90H90V90H-90Z" style="fill:color-mix(in srgb, var(--accent) 12%, transparent);stroke:var(--accent);stroke-width:6;stroke-dasharray:22 12"/><path d="M-130 0H-100M100 0H130M0 -130V-100M0 100V130" style="stroke:var(--accent);stroke-width:6"/></g>' + sat,
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words card search-w1" style="top:280px;width:auto"><p class="kick">Today</p><p class="sub">Scientists search with satellites</p></div>'));
    kit.stage.append(kit.h('<div class="words card search-w2" style="top:280px"><p class="kick">800 years later</p><h1 class="big search-b">Still undiscovered</h1><p class="sub search-s">Genghis Khan’s tomb has never been found</p></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { sat: q('.search-sat'), scan: q('.search-scan'), w1: q('.search-w1'), w2: q('.search-w2'), b: q('.search-b'), s: q('.search-s') });
  },
  render(t) {
    // the camera drifts high over the map
    this.v.L[0].style.transform = 'translateY(' + W.f(-80 * t / 9.2) + 'px) scale(' + (1.06 - 0.04 * t / 9.2).toFixed(4) + ')';
    this.sat.setAttribute('transform', 'translate(' + W.f(lerp(-200, 1280, seg(t, 0, 9.2))) + ' ' + W.f(820 + 40 * Math.sin(t * 0.6)) + ') rotate(-12)');
    // the scan frame hops between three hills and finds nothing
    const spots = [[300, 1100], [780, 1350], [620, 760], [540, 1250]];
    const k = Math.min(3, Math.floor(t / 1.6)), f = eio(seg(t - k * 1.6, 0, 0.8)), a = spots[Math.max(0, k - 1)], b = spots[k];
    const x = k === 0 ? b[0] : lerp(a[0], b[0], f), y = k === 0 ? b[1] : lerp(a[1], b[1], f);
    this.scan.setAttribute('transform', 'translate(' + W.f(x) + ' ' + W.f(y) + ') scale(' + (1 + 0.05 * Math.sin(t * 3)).toFixed(3) + ')');
    this.scan.style.opacity = (1 - seg(t, 5.0, 5.6)).toFixed(2);
    this.w1.style.opacity = (eo(seg(t, -0.5, 0)) * (1 - seg(t, 4.4, 4.9))).toFixed(2);
    this.w2.style.opacity = eo(seg(t, 4.9, 5.4)).toFixed(2);
    TextFx.fadeFromRight(this.b, t, 5.0);
    this.s.style.opacity = eo(seg(t, 5.9, 6.5)).toFixed(2);
  },
});
