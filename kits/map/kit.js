// Map reel kit (vertical 1080x1920): a dot-matrix world from W.MAP (kits/map/data.js, loaded first), a camera,
// city labels, counters and word-by-word captions. Each scene is a few lines: kit.scene(id, W.mapScene(id, spec)).
Object.assign(W, {
  f: (v) => (+v).toFixed(1),
  // Narration words [text, start, end] in seconds, from ElevenLabs. Set by the reel's first scene.
  WORDS: [],
  ROUTE: ['venice', 'constantinople', 'tabriz', 'merv', 'samarkand', 'kashgar', 'dunhuang', 'beijing'],
  routePts() {
    if (W._rp) return W._rp;
    const P = W.ROUTE.map((n) => W.MAP.px[n]), pts = [];
    for (let i = 1; i < P.length; i++) {
      const [x0, y0] = P[i - 1], [x1, y1] = P[i], cx = (x0 + x1) / 2, cy = Math.min(y0, y1) - 60;
      for (let k = i === 1 ? 0 : 1; k <= 20; k++) { const u = k / 20; pts.push([(1 - u) ** 2 * x0 + 2 * u * (1 - u) * cx + u * u * x1, (1 - u) ** 2 * y0 + 2 * u * (1 - u) * cy + u * u * y1]); }
    }
    let L = 0; const acc = [0];
    for (let i = 1; i < pts.length; i++) { L += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); acc.push(L); }
    return (W._rp = { pts, acc, L });
  },
  routeAt(p) {
    const { pts, acc, L } = W.routePts(), d = Math.max(0, Math.min(1, p)) * L;
    let i = 1; while (i < acc.length - 1 && acc[i] < d) i++;
    const u = (d - acc[i - 1]) / (acc[i] - acc[i - 1] || 1);
    return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * u, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * u];
  },
  // How far each era's gold has spread from Karakorum at film time T (radius in map pixels).
  eras(T) {
    const g = (a, b) => Math.max(0, Math.min(1, (T - a) / (b - a)));
    const e = (x) => 1 - Math.pow(1 - x, 3);
    return { 1206: 700 * e(g(5.2, 7.4)), 1227: 3200 * e(g(11.8, 15.6)), 1279: 4200 * e(g(16.1, 19.4)) };
  },
  world(id) {
    const M = W.MAP, k = M.px.karakorum, E = ['1206', '1227', '1279'];
    const d = W.routePts().pts.map((p, i) => (i ? 'L' : 'M') + W.f(p[0]) + ' ' + W.f(p[1])).join('');
    return '<div class="' + id + '-map" style="position:absolute;left:0;top:0;width:' + M.w + 'px;height:' + M.h + 'px;transform-origin:0 0">' +
      '<svg width="' + M.w + '" height="' + M.h + '" viewBox="0 0 ' + M.w + ' ' + M.h + '" style="position:absolute;inset:0;overflow:visible"><defs>' +
      E.map((e) => '<mask id="' + id + '-m' + e + '" maskUnits="userSpaceOnUse" x="-2000" y="-2000" width="' + (M.w + 4000) + '" height="' + (M.h + 4000) + '"><circle class="' + id + '-r' + e + '" cx="' + k[0] + '" cy="' + k[1] + '" r="0" style="fill:#fff"/></mask>').join('') + '</defs>' +
      '<path d="' + M.dots.land + '" style="fill:var(--land)"/>' +
      E.map((e) => '<path d="' + M.dots['e' + e] + '" style="fill:var(--land)"/><path class="' + id + '-gold" d="' + M.dots['e' + e] + '" mask="url(#' + id + '-m' + e + ')" style="fill:var(--main)"/>').join('') +
      '<path class="' + id + '-route" d="' + d + '" pathLength="1000" style="fill:none;stroke:var(--accent);stroke-width:9;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:0 1000"/>' +
      '<g class="' + id + '-cars">' + [0, 1, 2].map(() => '<circle r="13" style="fill:var(--second);stroke:var(--accent);stroke-width:5;opacity:0"/>').join('') + '</g>' +
      '<circle class="' + id + '-ring" cx="' + k[0] + '" cy="' + k[1] + '" r="40" style="fill:none;stroke:var(--second);stroke-width:5;opacity:0"/>' +
      '<circle cx="' + k[0] + '" cy="' + k[1] + '" r="11" style="fill:var(--second)"/></svg></div>';
  },
  // Camera: put map point (cx, cy) at the stage point (540, 860), at zoom z.
  cam(el, cx, cy, z) { el.style.transform = 'translate(' + W.f(540 - cx * z) + 'px,' + W.f(860 - cy * z) + 'px) scale(' + z.toFixed(4) + ')'; },
  lerpCam(a, b, p) { return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p, a[2] * Math.pow(b[2] / a[2], p)]; },
  // Captions: chunks of up to three words, broken at punctuation; the spoken word lights up.
  chunks() {
    if (W._ch) return W._ch;
    const out = []; let cur = [];
    W.WORDS.forEach((w, i) => { cur.push(i); if (/[.,:;!?]$/.test(w[0]) || cur.length === 3) { out.push(cur); cur = []; } });
    if (cur.length) out.push(cur);
    return (W._ch = out);
  },
  caption(el, T) {
    const C = W.chunks(), Wd = W.WORDS;
    let c = -1;
    for (let i = 0; i < C.length; i++) if (T >= Wd[C[i][0]][1] - 0.05) c = i;
    const last = C[C.length - 1], done = T > Wd[last[last.length - 1]][2] + 0.6;
    if (c < 0 || done) { el.style.opacity = 0; return; }
    const html = C[c].map((i) => '<span' + (T >= Wd[i][1] - 0.03 ? ' class="on"' : '') + '>' + Wd[i][0] + '</span>').join(' ');
    if (el.innerHTML !== html) el.innerHTML = html;
    const p = Math.min(1, (T - Wd[C[c][0]][1] + 0.05) / 0.14);
    el.style.opacity = 1;
    el.style.transform = 'scale(' + (0.88 + 0.12 * (1 - Math.pow(1 - p, 3))).toFixed(3) + ')';
  },
  // A scene of the map reel. spec: cam(t) -> [cx, cy, z]; head: markup for the top; labels: [[text, place, from, to]];
  // route(T) -> 0..1; cars: bool; ring: bool; all: show every era (the hook); onRender(t, T, self).
  mapScene(id, spec) {
    return {
      init(kit) {
        const labels = (spec.labels || []).map(([txt], i) => '<div class="pin ' + id + '-pin" data-i="' + i + '"><i></i>' + txt + '</div>').join('');
        kit.stage.append(kit.h('<div class="ground">' + W.world(id) + '<div class="vig"></div>' + labels +
          '<div class="words head" style="top:270px">' + (spec.head || '') + '</div><div class="cap ' + id + '-cap"></div></div>'));
        const q = (s) => kit.stage.querySelector(s), qa = (s) => Array.from(kit.stage.querySelectorAll(s));
        Object.assign(this, { kit, head: q('.head'), map: q('.' + id + '-map'), cap: q('.' + id + '-cap'), route: q('.' + id + '-route'), ring: q('.' + id + '-ring'),
          r: { 1206: q('.' + id + '-r1206'), 1227: q('.' + id + '-r1227'), 1279: q('.' + id + '-r1279') }, cars: qa('.' + id + '-cars circle'), pins: qa('.' + id + '-pin'), gold: qa('.' + id + '-gold') });
        if (spec.init) spec.init.call(this, kit);
      },
      render(t, kit) {
        const T = kit.start + t, [cx, cy, z] = spec.cam(t);
        W.cam(this.map, cx, cy, z);
        const R = spec.all ? spec.all(t) : W.eras(T);
        for (const e in this.r) this.r[e].setAttribute('r', W.f(typeof R === 'number' ? R : R[e]));
        const glow = 0.85 + 0.15 * Math.sin(T * 2.4);
        this.gold.forEach((g) => { g.style.opacity = glow.toFixed(2); });
        const rp = spec.route ? spec.route(T) : T > 20.7 ? 1 : 0;
        this.route.style.strokeDasharray = W.f(1000 * rp) + ' 1000';
        this.cars.forEach((c, i) => {
          const on = spec.cars ? spec.cars(t, i) : null;
          c.style.opacity = on === null ? 0 : 1;
          if (on !== null) { const [x, y] = W.routeAt(on); c.setAttribute('cx', W.f(x)); c.setAttribute('cy', W.f(y)); }
        });
        const rg = spec.ring ? (t * 0.9) % 1 : -1;
        this.ring.setAttribute('r', W.f(30 + 160 * Math.max(0, rg)));
        this.ring.style.opacity = rg < 0 ? 0 : ((1 - rg) * 0.9).toFixed(2);
        (spec.labels || []).forEach(([, place, from, to], i) => {
          const [x, y] = W.MAP.px[place], el = this.pins[i], p = Math.max(0, Math.min(1, (t - from) / 0.25)), off = to !== undefined && t > to;
          el.style.transform = 'translate(' + W.f(540 + (x - cx) * z) + 'px,' + W.f(860 + (y - cy) * z) + 'px) scale(' + (0.6 + 0.4 * p).toFixed(3) + ')';
          el.style.opacity = off ? 0 : p.toFixed(2);
        });
        W.caption(this.cap, T);
        const hp = Math.min(1, Math.max(0, (t + 0.05) / 0.28)), he = 1 - Math.pow(1 - hp, 3);
        this.head.style.opacity = he.toFixed(2);
        this.head.style.transform = 'translateY(' + W.f(24 * (1 - he)) + 'px) scale(' + (0.92 + 0.08 * he).toFixed(3) + ')';
        if (spec.onRender) spec.onRender.call(this, t, T, kit);
      },
    };
  },
});
