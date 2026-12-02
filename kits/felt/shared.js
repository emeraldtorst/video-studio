// Felt & stitch kit for vertical reels (1080x1920). Every shape is cut felt:
// a soft shadow under it and a running stitch just inside its edge.
window.W = {
  f: (v) => (+v).toFixed(1),
  felt(d, fill, cls, o = {}) {
    const st = o.stitch === false ? '' : '<path d="' + d + '" style="fill:none;stroke:' + (o.thread || 'var(--thread)') + ';stroke-width:' + (o.sw || 3) + ';stroke-dasharray:' + (o.dash || '11 9') + ';stroke-linecap:round;transform-box:fill-box;transform-origin:center;transform:scale(' + (o.inset || 0.93) + ')"/>';
    return '<g class="' + cls + '"><path d="' + d + '" style="fill:rgba(0,0,0,.28);transform:translate(' + (o.sx ?? 5) + 'px,' + (o.sy ?? 9) + 'px)"/><path d="' + d + '" style="fill:' + fill + '"/>' + st + '</g>';
  },
  // A band of rolling felt hills; its stitch runs along the top edge.
  hill(kit, cls, seed, y, amp, fill, bumps = 4) {
    const r = kit.rng(seed), p = [];
    for (let i = 0; i <= bumps; i++) p.push([-140 + (1360 / bumps) * i, y + (r() - 0.5) * amp]);
    let top = 'M' + p[0][0] + ' ' + W.f(p[0][1]);
    for (let i = 1; i < p.length; i++) { const [x0, y0] = p[i - 1], [x1, y1] = p[i], m = x0 + (x1 - x0) / 2; top += 'C' + W.f(m) + ' ' + W.f(y0) + ' ' + W.f(m) + ' ' + W.f(y1) + ' ' + W.f(x1) + ' ' + W.f(y1); }
    return '<g class="' + cls + '"><path d="' + top + 'V2400H-140Z" style="fill:rgba(0,0,0,.22);transform:translateY(-9px)"/><path d="' + top + 'V2400H-140Z" style="fill:' + fill + '"/><path d="' + top + '" style="fill:none;stroke:var(--thread);stroke-width:3;stroke-dasharray:11 9;transform:translateY(16px)"/></g>';
  },
  stars(kit, cls, seed, n, h) {
    const r = kit.rng(seed); let a = '', b = '';
    for (let i = 0; i < n; i++) {
      const x = r() * 1080, y = r() * h, s = 2.5 + r() * 4.5, d = 'M' + W.f(x - s) + ' ' + W.f(y) + 'L' + W.f(x) + ' ' + W.f(y - s * 1.7) + 'L' + W.f(x + s) + ' ' + W.f(y) + 'L' + W.f(x) + ' ' + W.f(y + s * 1.7) + 'Z';
      if (i % 2) a += d; else b += d;
    }
    return '<g class="' + cls + '"><path class="' + cls + '-a" d="' + a + '" style="fill:var(--felt)"/><path class="' + cls + '-b" d="' + b + '" style="fill:var(--accent)"/></g>';
  },
  twinkle(root, cls, t) {
    root.querySelector('.' + cls + '-a').style.opacity = (0.6 + 0.4 * Math.sin(t * 1.3)).toFixed(2);
    root.querySelector('.' + cls + '-b').style.opacity = (0.6 + 0.4 * Math.sin(t * 1.3 + 2)).toFixed(2);
  },
  grass(kit, seed, n, x0, x1, y0, y1, fill) {
    const r = kit.rng(seed); let d = '';
    for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), s = 0.6 + r() * 0.9; d += 'M' + W.f(x - 9 * s) + ' ' + W.f(y) + 'q-3 ' + W.f(-14 * s) + ' ' + W.f(-10 * s) + ' ' + W.f(-24 * s) + 'q12 6 ' + W.f(15 * s) + ' ' + W.f(17 * s) + 'q1 ' + W.f(-18 * s) + ' ' + W.f(8 * s) + ' ' + W.f(-30 * s) + 'q4 16 1 ' + W.f(29 * s) + 'q8 -10 ' + W.f(19 * s) + ' ' + W.f(-13 * s) + 'q-6 10 ' + W.f(-9 * s) + ' ' + W.f(21 * s) + 'Z'; }
    return '<path d="' + d + '" style="fill:' + fill + '"/>';
  },
  // A felt ger (yurt): lattice wall, domed roof, crown ring, a painted door. Stands on (x, y).
  ger(cls, x, y, s, door) {
    const P = (a, b) => W.f(x + a * s) + ' ' + W.f(y + b * s);
    return '<g class="' + cls + '">' +
      W.felt('M' + P(-92, 0) + 'L' + P(-92, -70) + 'Q' + P(0, -80) + ' ' + P(92, -70) + 'L' + P(92, 0) + 'Z', 'var(--felt)', cls + '-wall', { sw: 2.5 }) +
      '<path d="M' + P(-92, -40) + 'Q' + P(0, -48) + ' ' + P(92, -40) + '" style="fill:none;stroke:var(--main);stroke-width:' + W.f(7 * s) + '"/>' +
      W.felt('M' + P(-104, -66) + 'Q' + P(-56, -140) + ' ' + P(0, -152) + 'Q' + P(56, -140) + ' ' + P(104, -66) + 'Q' + P(0, -84) + ' ' + P(-104, -66) + 'Z', 'color-mix(in srgb, var(--felt) 86%, var(--ground))', cls + '-roof', { sw: 2.5 }) +
      '<path d="M' + P(-16, -160) + 'h' + W.f(32 * s) + 'v' + W.f(12 * s) + 'h' + W.f(-32 * s) + 'Z" style="fill:var(--accent)"/>' +
      '<path d="M' + P(-20, 0) + 'V' + W.f(y - 54 * s) + 'H' + W.f(x + 20 * s) + 'V' + W.f(y) + 'Z" style="fill:' + (door || 'var(--accent)') + '"/></g>';
  },
  // A band of hills that repeats every 1080 px, drawn twice, so a scene can scroll it forever.
  band(kit, cls, seed, y, amp, fill, bumps = 3) {
    const r = kit.rng(seed), p = [];
    for (let i = 0; i < bumps; i++) p.push([(1080 / bumps) * i, y + (r() - 0.5) * amp]);
    let top = 'M0 ' + W.f(p[0][1]);
    for (let i = 1; i <= bumps * 2; i++) { const [x0, y0] = [p[(i - 1) % bumps][0] + 1080 * Math.floor((i - 1) / bumps), p[(i - 1) % bumps][1]], [x1, y1] = [p[i % bumps][0] + 1080 * Math.floor(i / bumps), p[i % bumps][1]], m = x0 + (x1 - x0) / 2; top += 'C' + W.f(m) + ' ' + W.f(y0) + ' ' + W.f(m) + ' ' + W.f(y1) + ' ' + W.f(x1) + ' ' + W.f(y1); }
    return '<g class="' + cls + '"><path d="' + top + 'V2400H0Z" style="fill:rgba(0,0,0,.22);transform:translateY(-9px)"/><path d="' + top + 'V2400H0Z" style="fill:' + fill + '"/><path d="' + top + '" style="fill:none;stroke:var(--thread);stroke-width:3;stroke-dasharray:11 9;transform:translateY(16px)"/></g>';
  },
  scroll(el, t, speed) { el.setAttribute('transform', 'translate(' + W.f(-((speed * t) % 1080 + 1080) % 1080) + ' 0)'); },
  // A rider in a felt deel and pointed hat, seated at (0,0), facing right.
  rider(cls, o = {}) {
    return '<g class="' + cls + '"><path class="' + cls + '-sash" d="M-18 -42Q-52 -30 -78 -8Q-48 -20 -18 -26Z" style="fill:var(--accent)"/>' +
      W.felt('M-20 0C-25 -30 -18 -60 0 -80L15 -85C30 -80 35 -60 30 -40L58 -30L60 -23L28 -26C25 -10 20 0 18 6C8 22 -5 30 -15 36L-24 30C-18 20 -14 10 -20 0Z', o.riderFill || 'var(--main)', cls + '-coat', { sw: 2, dash: '6 6' }) +
      '<path d="M-6 -100a15 15 0 1 0 30 0a15 15 0 1 0 -30 0Z" style="fill:var(--felt)"/><path d="M-12 -104Q8 -142 30 -104Z" style="fill:' + (o.hat || 'var(--accent)') + '"/></g>';
  },
  // A cut-felt horse in side view, facing right, hooves on (0,0). Legs swing from the hips; an optional rider sits on top.
  horse(kit, cls, o = {}) {
    const fill = o.fill || 'var(--near)', dark = 'color-mix(in srgb, ' + fill + ' 66%, var(--ground))';
    const L = [[55, -132, 0, 1], [-85, -137, 0.5, 1], [70, -130, 0.25, 0], [-70, -135, 0.75, 0]];
    const legs = (far) => L.filter((l) => l[3] === far).map((l) => '<g class="' + cls + '-leg" transform="translate(' + l[0] + ' ' + l[1] + ')"><path d="M-10 0L10 0L7 64L8 118L14 130L-6 130L-5 64Z" style="fill:' + (far ? dark : fill) + '"/></g>').join('');
    const body = 'M-110 -175C-115 -205 -60 -215 0 -210C40 -208 70 -215 95 -235C115 -255 130 -275 150 -280L158 -292L163 -279C178 -268 192 -235 196 -218C198 -208 186 -202 176 -206C160 -214 140 -222 128 -212C118 -200 112 -180 108 -160C104 -140 90 -125 70 -122C20 -116 -40 -116 -80 -124C-100 -128 -112 -145 -110 -175Z';
    const rider = o.rider ? '<g class="' + cls + '-rider" transform="translate(4 -210)">' + W.rider(cls + '-rd', o) + '</g>' : '';
    const markup = '<g class="' + cls + '"><g class="' + cls + '-bob"><path class="' + cls + '-tail" d="M-106 -182C-140 -190 -168 -160 -172 -118C-158 -138 -140 -150 -110 -160Z" style="fill:' + dark + '"/>' + legs(1) +
      W.felt(body, fill, cls + '-torso', { inset: 0.92 }) + '<path d="M90 -230C110 -255 128 -276 150 -284L144 -268C126 -254 108 -238 98 -220Z" style="fill:' + dark + '"/>' + legs(0) + rider + '</g></g>';
    return {
      markup,
      bind(root) { const g = root.querySelector('.' + cls); this.bob = g.querySelector('.' + cls + '-bob'); this.legs = Array.from(g.querySelectorAll('.' + cls + '-leg')); this.tail = g.querySelector('.' + cls + '-tail'); this.sash = g.querySelector('.' + cls + '-rd-sash'); this.rider = g.querySelector('.' + cls + '-rider'); },
      // gait: 'gallop', 'walk' or 'stand'
      pose(t, gait) {
        const sp = gait === 'gallop' ? 2.4 : gait === 'walk' ? 1.1 : 0, amp = gait === 'gallop' ? 34 : gait === 'walk' ? 14 : 0;
        this.legs.forEach((el, i) => { const l = L[i]; el.setAttribute('transform', 'translate(' + l[0] + ' ' + l[1] + ') rotate(' + (amp * Math.sin(2 * Math.PI * (sp * t + l[2]))).toFixed(1) + ')'); });
        this.bob.setAttribute('transform', 'translate(0 ' + (-(gait === 'gallop' ? 12 : 3) * Math.abs(Math.sin(Math.PI * sp * t))).toFixed(1) + ')');
        this.tail.setAttribute('transform', 'rotate(' + ((gait === 'gallop' ? -14 : 0) + 5 * Math.sin(t * 3)).toFixed(1) + ' -106 -182)');
        if (this.sash) this.sash.setAttribute('transform', 'rotate(' + (8 * Math.sin(t * 5)).toFixed(1) + ' -18 -34)');
      },
    };
  },
  // The whole frame: sky, felt layers back to front, then grain and a soft edge.
  view(kit, id, layers) {
    const root = kit.h('<div class="ground ' + id + '-root"><div class="sky"></div>' + layers.map((m, i) => '<svg class="art ' + id + '-L' + i + '" viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice">' + m + '</svg>').join('') + '<div class="grain"></div><div class="vig"></div></div>');
    const L = layers.map((_, i) => root.querySelector('.' + id + '-L' + i));
    L.forEach((el) => { el.style.transformOrigin = '540px 1100px'; });
    return { root, L };
  },
  // Parallax: p runs 0..1; nearer layers travel further.
  drift(L, p, dy, dz) { L.forEach((el, i) => { const k = (i + 1) / L.length; el.style.transform = 'translateY(' + W.f(dy * k * p) + 'px) scale(' + (1 + dz * k * p).toFixed(4) + ')'; }); },
};
