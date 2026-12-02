// Zurag kit: a wide panorama in the manner of Mongol zurag painting (flat mineral colours, ink outlines, a high
// viewpoint, rounded hills with contour lines, swirl clouds, many tiny figures). World 3240 x 1920; the camera
// crops it. Each scene: kit.scene(id, W.zScene(id, spec)); spec.cam(t) -> [cx, cy, z], spec.head, spec.onRender.
Object.assign(W, {
  f: (v) => (+v).toFixed(1),
  INK: 'stroke:var(--second);stroke-width:3;stroke-linejoin:round;stroke-linecap:round',
  C: {
    sky: 'color-mix(in srgb, var(--second) 22%, var(--ground))', mtn: 'color-mix(in srgb, var(--second) 45%, var(--main))',
    hillA: 'var(--main)', hillB: 'color-mix(in srgb, var(--main) 65%, var(--ground))', hillC: 'color-mix(in srgb, var(--main) 40%, var(--ground))',
    steppe: 'color-mix(in srgb, var(--main) 24%, var(--ground))', water: 'color-mix(in srgb, var(--second) 55%, var(--main))',
    ochre: 'color-mix(in srgb, color-mix(in srgb, var(--accent) 55%, var(--main)) 55%, var(--ground))', wood: 'color-mix(in srgb, color-mix(in srgb, var(--accent) 55%, var(--main)) 80%, var(--second))',
    felt: 'color-mix(in srgb, var(--ground) 80%, white)', skin: 'color-mix(in srgb, var(--accent) 22%, var(--ground))',
  },
  cloud(x, y, s) {
    const c = (dx, dy, r) => 'M' + W.f(x + (dx - r) * s) + ' ' + W.f(y + dy * s) + 'a' + W.f(r * s) + ' ' + W.f(r * s) + ' 0 1 0 ' + W.f(2 * r * s) + ' 0a' + W.f(r * s) + ' ' + W.f(r * s) + ' 0 1 0 ' + W.f(-2 * r * s) + ' 0Z';
    return '<path d="' + c(0, 0, 30) + c(34, -14, 34) + c(72, 0, 28) + c(36, 12, 30) + '" style="fill:var(--ground);' + W.INK + ';stroke:' + W.C.water + '"/>' +
      '<path d="M' + W.f(x + 24 * s) + ' ' + W.f(y + 4 * s) + 'c0 -16 22 -16 22 0c0 10 -12 10 -12 2" style="fill:none;stroke:' + W.C.water + ';stroke-width:3"/>';
  },
  // A row of rounded zurag hills, each with two inner contour lines.
  hills(kit, seed, x0, x1, y, h, fill) {
    const r = kit.rng(seed); let body = '', lines = '';
    for (let x = x0; x < x1;) {
      const w = 160 + r() * 200, hh = h * (0.6 + r() * 0.6), a = x, b = x + w;
      body += 'M' + W.f(a) + ' ' + y + 'C' + W.f(a + w * 0.05) + ' ' + W.f(y - hh * 1.3) + ' ' + W.f(b - w * 0.05) + ' ' + W.f(y - hh * 1.3) + ' ' + W.f(b) + ' ' + y + 'Z';
      for (const k of [0.72, 0.45]) lines += 'M' + W.f(a + w * (1 - k) / 2) + ' ' + y + 'C' + W.f(a + w * (1 - k) / 2 + w * k * 0.05) + ' ' + W.f(y - hh * 1.3 * k) + ' ' + W.f(a + w * (1 + k) / 2 - w * k * 0.05) + ' ' + W.f(y - hh * 1.3 * k) + ' ' + W.f(a + w * (1 + k) / 2) + ' ' + y;
      x += w * (0.55 + r() * 0.25);
    }
    return '<path d="' + body + '" style="fill:' + fill + ';' + W.INK + '"/><path d="' + lines + '" style="fill:none;stroke:color-mix(in srgb, var(--second) 35%, transparent);stroke-width:2"/>';
  },
  // A ger with every part in its own group, so a scene can pack it or raise it: W.pack(parts, p), p 0 = standing, 1 = packed.
  ger(cls, x, y, s) {
    const P = (a, b) => W.f(x + a * s) + ' ' + W.f(y + b * s), I = W.INK.replace('3', W.f(Math.max(2, 2.2 * s)));
    let lat = '';
    for (let a = -90; a < 90; a += 14) lat += 'M' + P(a, 0) + 'L' + P(a + 14, -66) + 'M' + P(a + 14, 0) + 'L' + P(a, -66);
    let poles = '';
    for (let a = -90; a <= 90; a += 15) poles += 'M' + P(0, -132) + 'L' + P(a, -68);
    return '<g class="' + cls + '"><ellipse cx="' + W.f(x) + '" cy="' + W.f(y + 4 * s) + '" rx="' + W.f(110 * s) + '" ry="' + W.f(14 * s) + '" style="fill:rgba(0,0,0,.12)"/>' +
      '<g class="' + cls + '-lat"><path d="' + lat + '" style="fill:none;stroke:' + W.C.wood + ';stroke-width:' + W.f(3 * s) + '"/></g>' +
      '<g class="' + cls + '-poles"><path d="' + poles + '" style="fill:none;stroke:' + W.C.wood + ';stroke-width:' + W.f(3 * s) + '"/><path d="M' + P(-12, -134) + 'h' + W.f(24 * s) + 'v' + W.f(8 * s) + 'h' + W.f(-24 * s) + 'Z" style="fill:' + W.C.wood + '"/></g>' +
      '<g class="' + cls + '-wall"><path d="M' + P(-92, 0) + 'L' + P(-92, -68) + 'L' + P(92, -68) + 'L' + P(92, 0) + 'Z" style="fill:' + W.C.felt + ';' + I + '"/><path d="M' + P(-92, -40) + 'L' + P(92, -40) + 'M' + P(-92, -24) + 'L' + P(92, -24) + '" style="stroke:' + W.C.ochre + ';stroke-width:' + W.f(4 * s) + '"/></g>' +
      '<g class="' + cls + '-roof"><path d="M' + P(-104, -66) + 'Q' + P(-50, -128) + ' ' + P(-14, -134) + 'L' + P(14, -134) + 'Q' + P(50, -128) + ' ' + P(104, -66) + 'Z" style="fill:' + W.C.felt + ';' + I + '"/><path d="M' + P(-70, -96) + 'Q' + P(0, -112) + ' ' + P(70, -96) + '" style="fill:none;stroke:var(--accent);stroke-width:' + W.f(4 * s) + '"/></g>' +
      '<g class="' + cls + '-door"><path d="M' + P(-18, 0) + 'L' + P(-18, -52) + 'L' + P(18, -52) + 'L' + P(18, 0) + 'Z" style="fill:var(--accent);' + I + '"/><path class="' + cls + '-glow" d="M' + P(-11, -4) + 'L' + P(-11, -44) + 'L' + P(11, -44) + 'L' + P(11, -4) + 'Z" style="fill:' + W.C.ochre + ';opacity:0"/></g>' +
      '<g class="' + cls + '-smoke" style="opacity:0">' + [0, 1, 2, 3].map(() => '<circle style="fill:var(--ground);' + W.INK + ';stroke:' + W.C.water + ';stroke-width:2"/>').join('') + '</g></g>';
  },
  gerParts(root, cls, x, y, s) { const q = (k) => root.querySelector('.' + cls + '-' + k); return { x, y, s, g: root.querySelector('.' + cls), lat: q('lat'), poles: q('poles'), wall: q('wall'), roof: q('roof'), door: q('door'), glow: q('glow'), smoke: q('smoke') }; },
  // p: 0 standing ... 1 packed. Wall felt rolls to the left, roof felt lifts off, poles come down, lattice folds flat.
  pack(G, p) {
    const k = (a, b) => Math.max(0, Math.min(1, (p - a) / (b - a))), L = G.x - 92 * G.s, B = G.y;
    const sx = (el, v) => el.setAttribute('transform', 'translate(' + W.f(L) + ' ' + W.f(B) + ') scale(' + Math.max(0.02, v).toFixed(3) + ' 1) translate(' + W.f(-L) + ' ' + W.f(-B) + ')');
    sx(G.wall, 1 - k(0, 0.3));
    G.roof.setAttribute('transform', 'translate(0 ' + W.f(-80 * G.s * k(0.25, 0.5)) + ')'); G.roof.style.opacity = (1 - k(0.3, 0.5)).toFixed(2);
    G.poles.style.opacity = (1 - k(0.5, 0.72)).toFixed(2);
    sx(G.lat, 1 - 0.92 * k(0.7, 1)); G.door.style.opacity = (1 - k(0.85, 1)).toFixed(2);
  },
  smoke(G, t, on) {
    G.smoke.style.opacity = on.toFixed(2);
    Array.from(G.smoke.children).forEach((c, i) => { const q = ((t * 0.35 + i / 4) % 1); c.setAttribute('cx', W.f(G.x + (Math.sin(q * 6 + i) * 18 + q * 60) * G.s)); c.setAttribute('cy', W.f(G.y - (140 + q * 220) * G.s)); c.setAttribute('r', W.f((8 + q * 22) * G.s)); c.style.opacity = (1 - q).toFixed(2); });
  },
  // Tiny people: deel, sash, hat; faceless, as zurag paints them.
  people(kit, seed, spots, s0) {
    const r = kit.rng(seed), cols = ['var(--accent)', W.C.water, W.C.ochre, 'var(--main)', W.C.wood]; let m = '';
    for (const [x, y, k] of spots) {
      const s = (k || 1) * s0, c = cols[Math.floor(r() * cols.length)], P = (a, b) => W.f(x + a * s) + ' ' + W.f(y + b * s);
      m += '<path d="M' + P(-4, 0) + 'L' + P(-3, -14) + 'M' + P(4, 0) + 'L' + P(3, -14) + '" style="' + W.INK + ';stroke-width:' + W.f(3 * s) + '"/>' +
        '<path d="M' + P(-9, -12) + 'L' + P(-6, -40) + 'L' + P(6, -40) + 'L' + P(9, -12) + 'Z" style="fill:' + c + ';' + W.INK + ';stroke-width:' + W.f(2 * s) + '"/>' +
        '<path d="M' + P(-5, -46) + 'a5 5 0 1 0 10 0a5 5 0 1 0 -10 0Z" style="fill:' + W.C.skin + ';' + W.INK + ';stroke-width:' + W.f(1.6 * s) + '"/><path d="M' + P(-6, -49) + 'L' + P(0, -60) + 'L' + P(6, -49) + 'Z" style="fill:var(--accent)"/>';
    }
    return m;
  },
  // A flock as two paths (bodies, heads); kind 'sheep' or 'goat'.
  flock(kit, seed, n, x0, x1, y0, y1, kind) {
    const r = kit.rng(seed); let b = '', h = '';
    for (let i = 0; i < n; i++) {
      const x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), s = 0.8 + (y - y0) / (y1 - y0 + 1) * 0.5, d = r() < 0.5 ? -1 : 1;
      b += 'M' + W.f(x - 14 * s) + ' ' + W.f(y) + 'a' + W.f(14 * s) + ' ' + W.f(9 * s) + ' 0 1 0 ' + W.f(28 * s) + ' 0a' + W.f(14 * s) + ' ' + W.f(9 * s) + ' 0 1 0 ' + W.f(-28 * s) + ' 0Z';
      h += 'M' + W.f(x + d * 13 * s) + ' ' + W.f(y - 4 * s) + 'a' + W.f(5 * s) + ' ' + W.f(4 * s) + ' 0 1 0 ' + W.f(d * 10 * s) + ' 0a' + W.f(5 * s) + ' ' + W.f(4 * s) + ' 0 1 0 ' + W.f(-d * 10 * s) + ' 0Z';
    }
    return '<path d="' + b + '" style="fill:' + (kind === 'goat' ? W.C.ochre : 'var(--ground)') + ';' + W.INK + ';stroke-width:2"/><path d="' + h + '" style="fill:' + (kind === 'goat' ? W.C.wood : 'var(--second)') + '"/>';
  },
  // Pack animals in side view, facing right, feet on (0,0); legs in their own group for a walk cycle.
  beast(kind, cls, s) {
    const P = (a, b) => W.f(a * s) + ' ' + W.f(b * s), sw = W.f(2.4 * s);
    const leg = (a) => '<path class="' + cls + '-leg" d="M' + P(a, -30) + 'L' + P(a, 0) + '" style="' + W.INK + ';stroke-width:' + W.f(5 * s) + '"/>';
    if (kind === 'camel') return '<g class="' + cls + '">' + [-26, -14, 22, 32].map(leg).join('') +
      '<path d="M' + P(-40, -34) + 'C' + P(-40, -60) + ' ' + P(-28, -78) + ' ' + P(-16, -62) + 'C' + P(-8, -80) + ' ' + P(10, -80) + ' ' + P(16, -60) + 'C' + P(26, -52) + ' ' + P(36, -56) + ' ' + P(42, -76) + 'L' + P(44, -92) + 'L' + P(58, -90) + 'L' + P(56, -82) + 'L' + P(48, -78) + 'C' + P(46, -50) + ' ' + P(38, -32) + ' ' + P(26, -30) + 'L' + P(-36, -28) + 'Z" style="fill:' + W.C.ochre + ';' + W.INK + ';stroke-width:' + sw + '"/>' +
      '<path d="M' + P(-34, -66) + 'a10 18 0 1 0 0.1 0Z" style="fill:' + W.C.felt + ';' + W.INK + ';stroke-width:' + sw + '"/><path d="M' + P(-4, -66) + 'L' + P(14, -86) + 'M' + P(4, -64) + 'L' + P(22, -84) + '" style="stroke:' + W.C.wood + ';stroke-width:' + W.f(5 * s) + '"/></g>';
    if (kind === 'yak') return '<g class="' + cls + '">' + [-22, -10, 16, 26].map(leg).join('') +
      '<path d="M' + P(-36, -28) + 'C' + P(-44, -50) + ' ' + P(-24, -64) + ' ' + P(0, -60) + 'C' + P(20, -64) + ' ' + P(34, -56) + ' ' + P(42, -42) + 'L' + P(48, -34) + 'L' + P(40, -26) + 'C' + P(10, -18) + ' ' + P(-20, -18) + ' ' + P(-36, -28) + 'Z" style="fill:var(--second);' + W.INK + ';stroke-width:' + sw + '"/>' +
      '<path d="M' + P(38, -46) + 'q8 -14 -2 -20M' + P(-38, -40) + 'q-14 10 -6 26" style="fill:none;stroke:var(--ground);stroke-width:' + W.f(4 * s) + '"/>' +
      '<path d="M' + P(-20, -58) + 'L' + P(-20, -84) + 'L' + P(10, -84) + 'L' + P(10, -58) + 'Z" style="fill:' + W.C.felt + ';' + W.INK + ';stroke-width:' + sw + '"/></g>';
    return '<g class="' + cls + '">' + [-24, -12, 18, 28].map(leg).join('') +
      '<path d="M' + P(-34, -30) + 'C' + P(-40, -50) + ' ' + P(-20, -54) + ' ' + P(0, -52) + 'L' + P(22, -52) + 'L' + P(36, -72) + 'L' + P(46, -70) + 'L' + P(40, -56) + 'C' + P(36, -40) + ' ' + P(30, -30) + ' ' + P(22, -30) + 'Z" style="fill:' + W.C.wood + ';' + W.INK + ';stroke-width:' + sw + '"/>' + W.people({ rng: () => () => 0.2 }, 1, [[0, -46, 1]], s) + '</g>';
  },
  walk(root, cls, t, speed) { root.querySelectorAll('.' + cls + '-leg').forEach((l, i) => { const a = 16 * Math.sin(t * speed + (i % 2) * Math.PI + (i > 1 ? 1.2 : 0)); const d = l.getAttribute('d').match(/M(-?[\d.]+) (-?[\d.]+)/); l.setAttribute('transform', 'rotate(' + a.toFixed(1) + ' ' + d[1] + ' ' + d[2] + ')'); }); },
  // The panorama, once per scene. Returns refs to the gers and the caravan.
  world(kit, id) {
    const C = W.C;
    let m = '<path d="M0 640C400 520 700 600 1000 560S1600 500 2000 570S2700 520 3240 560V700H0Z" style="fill:' + C.mtn + ';' + W.INK + '"/>';
    m += '<rect y="640" width="3240" height="1280" style="fill:' + C.steppe + '"/>';
    m += W.hills(kit, 11, -60, 3300, 700, 90, C.hillC) + W.hills(kit, 12, -100, 1200, 820, 110, C.hillB) + W.hills(kit, 13, 2000, 3300, 800, 100, C.hillB);
    m += [[260, 300, 1.3], [980, 220, 1], [1700, 330, 1.2], [2400, 240, 1.1], [3000, 320, 1]].map(([x, y, s]) => W.cloud(x, y, s)).join('');
    m += '<path d="M1400 1920C1650 1520 2000 1420 2250 1250S2850 940 3260 900" style="fill:none;stroke:' + C.water + ';stroke-width:70;' + 'stroke-linecap:round"/><path d="M1400 1920C1650 1520 2000 1420 2250 1250S2850 940 3260 900" style="fill:none;stroke:var(--ground);stroke-width:4;stroke-dasharray:14 40;opacity:.8"/>';
    m += '<path d="M600 1460C1000 1500 1300 1260 1700 1240S2300 1260 2560 1240" style="fill:none;stroke:' + C.ochre + ';stroke-width:26;stroke-linecap:round;opacity:.55"/>';
    m += W.hills(kit, 14, 1150, 1900, 1000, 60, C.hillA) + W.hills(kit, 15, 2200, 2700, 1650, 70, C.hillA);
    m += W.flock(kit, 21, 26, 1250, 1750, 1320, 1460, 'sheep') + W.flock(kit, 22, 14, 1150, 1450, 1560, 1680, 'goat') + W.flock(kit, 23, 12, 300, 620, 1480, 1600, 'sheep');
    m += '<g class="' + id + '-grass">' + [[1320, 1400], [1460, 1350], [1600, 1430], [1250, 1620], [1700, 1380]].map(([x, y]) => '<ellipse cx="' + x + '" cy="' + y + '" rx="0" ry="0" style="fill:' + C.hillA + ';opacity:.7"/>').join('') + '</g>';
    const gers = { A1: [420, 1110, 1.6], A2: [790, 1270, 1.9], C1: [2620, 1110, 1.6], C2: [2920, 1240, 1.9], C3: [2430, 1330, 1.3] };
    for (const k in gers) m += W.ger(id + '-' + k, ...gers[k]);
    m += W.people(kit, 31, [[560, 1180, 1.1], [620, 1330, 1.2], [930, 1300, 1.2], [300, 1250, 1], [1500, 1500, 1], [1820, 1200, 1], [2500, 1200, 1.1], [2780, 1330, 1.2], [3060, 1300, 1.2], [2350, 1420, 1]], 1.6);
    m += '<g class="' + id + '-car">' + [['horse', 0], ['camel', 110], ['camel', 220], ['yak', 320], ['camel', 420]].map(([k, dx], i) => '<g transform="translate(' + (-dx) + ' 0)">' + W.beast(k, id + '-b' + i, 1.6) + '</g>').join('') + '</g>';
    const root = kit.h('<div class="ground"><div class="sky"></div><div class="' + id + '-w" style="position:absolute;left:0;top:0;width:3240px;height:1920px;transform-origin:0 0"><svg width="3240" height="1920" viewBox="0 0 3240 1920" style="position:absolute;inset:0;overflow:visible">' + m + '</svg></div><div class="eve ' + id + '-eve"></div><div class="frame"></div></div>');
    const G = {}; for (const k in gers) G[k] = W.gerParts(root, id + '-' + k, ...gers[k]);
    return { root, w: root.querySelector('.' + id + '-w'), eve: root.querySelector('.' + id + '-eve'), car: root.querySelector('.' + id + '-car'), grass: Array.from(root.querySelectorAll('.' + id + '-grass ellipse')), G };
  },
  // Where the caravan is at film time T, on the track from the old camp to the new.
  carAt(T) { const p = Math.max(0, Math.min(1, (T - 3) / 22)); return [700 + 1850 * p, 1460 - 220 * Math.min(1, p * 1.6) + 20 * Math.sin(p * 9)]; },
  zcam(el, cx, cy, z) { el.style.transform = 'translate(' + W.f(540 - cx * z) + 'px,' + W.f(960 - cy * z) + 'px) scale(' + z.toFixed(4) + ')'; },
  lerpCam(a, b, p) { return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, a[2] * Math.pow(b[2] / a[2], p)]; },
  zScene(id, spec) {
    return {
      init(kit) {
        const V = this.V = W.world(kit, id);
        V.root.insertAdjacentHTML('beforeend', '<div class="words head" style="top:250px">' + (spec.head || '') + '</div><div class="cap ' + id + '-cap"></div>');
        kit.stage.append(V.root);
        Object.assign(this, { kit, head: V.root.querySelector('.head'), cap: V.root.querySelector('.' + id + '-cap') });
        if (spec.init) spec.init.call(this, kit);
      },
      render(t, kit) {
        const T = kit.start + t, V = this.V, [cx, cy, z] = spec.cam(t, T);
        W.zcam(V.w, cx, cy, z);
        // the story's state, from film time: A1 packs in the hook, A2 in the roll and fold, the new camp rises at evening
        const k = (a, b) => Math.max(0, Math.min(1, (T - a) / (b - a))), S = W.STORY;
        W.pack(V.G.A1, k(S.a1[0], S.a1[1]));
        W.pack(V.G.A2, Math.min(k(S.roll[0], S.roll[1]) * 0.5, 0.5) + k(S.fold[0], S.fold[1]) * 0.5);
        ['C3', 'C1', 'C2'].forEach((g, i) => { const p = 1 - k(S.rise[0] + i * 0.5, S.rise[0] + i * 0.5 + 1.6); W.pack(V.G[g], p); V.G[g].g.style.opacity = T < S.rise[0] - 0.2 ? 0 : 1; });
        W.smoke(V.G.C2, T, k(S.stove, S.stove + 0.8)); V.G.C2.glow.style.opacity = (0.9 * k(S.stove, S.stove + 0.6)).toFixed(2);
        V.eve.style.opacity = (0.75 * k(S.rise[0] - 0.4, S.rise[0] + 1.2)).toFixed(2);
        V.grass.forEach((e, i) => { const g = k(S.grass + i * 0.2, S.grass + i * 0.2 + 1); e.setAttribute('rx', W.f(70 * g)); e.setAttribute('ry', W.f(26 * g)); });
        const [x, y] = W.carAt(T), moving = T > 3 && T < 25;
        V.car.setAttribute('transform', 'translate(' + W.f(x) + ' ' + W.f(y + (moving ? -3 * Math.abs(Math.sin(T * 5)) : 0)) + ')');
        if (moving) W.walk(V.root, id + '-b', T, 5);
        W.caption(this.cap, T);
        const hp = Math.min(1, Math.max(0, (t + 0.05) / 0.28)), he = 1 - Math.pow(1 - hp, 3);
        this.head.style.opacity = he.toFixed(2);
        this.head.style.transform = 'translateY(' + W.f(24 * (1 - he)) + 'px) scale(' + (0.92 + 0.08 * he).toFixed(3) + ')';
        if (spec.onRender) spec.onRender.call(this, t, T, kit);
      },
    };
  },
});
