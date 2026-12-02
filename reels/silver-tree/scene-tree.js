const { seg, eo, eob, eio, lerp, TextFx } = kit;
Object.assign(W, {
  SP: [[-200, -440], [200, -480], [-320, -620], [320, -660]],
  DRINK: ['var(--main)', 'var(--felt)', 'color-mix(in srgb, var(--felt) 55%, var(--accent))', 'var(--accent)'],
  // The Khan's hall: red felt walls hung in panels, a gold stitched frieze, a carpet, warm light behind the tree.
  hall(cls) {
    let panels = '', zig = '';
    for (let x = 54; x < 1080; x += 216) panels += 'M' + x + ' 140H' + (x + 108) + 'V1580H' + x + 'Z';
    for (let x = 0; x <= 1080; x += 36) zig += (x ? 'L' : 'M') + x + ' ' + (x % 72 ? 238 : 214);
    return '<g class="' + cls + '"><rect width="1080" height="1600" style="fill:color-mix(in srgb, var(--main) 74%, var(--ground))"/>' +
      '<path d="' + panels + '" style="fill:color-mix(in srgb, var(--main) 60%, var(--ground))"/>' +
      '<defs><radialGradient id="' + cls + '-glow"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.5"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></radialGradient></defs>' +
      '<ellipse cx="540" cy="1080" rx="600" ry="760" fill="url(#' + cls + '-glow)"/>' +
      '<rect y="196" width="1080" height="60" style="fill:color-mix(in srgb, var(--ground) 70%, var(--main))"/><path d="' + zig + '" style="fill:none;stroke:var(--accent);stroke-width:5;stroke-dasharray:10 6"/>' +
      '<path d="M0 1570H1080V1920H0Z" style="fill:color-mix(in srgb, var(--ground) 72%, var(--main))"/>' +
      W.felt('M200 1600L880 1600L1010 1900L70 1900Z', 'color-mix(in srgb, var(--accent) 38%, var(--main))', cls + '-carpet') + '</g>';
  },
  streamD(i) { const [x, y] = W.SP[i], d = x < 0 ? -1 : 1; return 'M' + x + ' ' + (y + 8) + 'C' + (x + d * 40) + ' ' + (y + 14) + ' ' + (x + d * 46) + ' ' + (y + 90) + ' ' + (x + d * 46) + ' -36'; },
  // The silver tree, standing on (0,0): a trunk wound with gilded serpents, four branches ending in serpent spouts
  // over silver basins, a crown of silver leaves and gold fruit, and the angel with its trumpet on top.
  tree(kit, cls) {
    const r = kit.rng(31), f = W.f;
    let m = '<g class="' + cls + '">';
    W.SP.forEach(([x], i) => { const bx = x + (x < 0 ? -46 : 46); m += W.felt('M' + (bx - 62) + ' -40Q' + bx + ' 30 ' + (bx + 62) + ' -40Z', 'var(--silver)', cls + '-basin' + i, { sw: 2 }); });
    W.SP.forEach((_, i) => { m += '<path class="' + cls + '-st" d="' + W.streamD(i) + '" style="fill:none;stroke:' + W.DRINK[i] + ';stroke-width:11;stroke-linecap:round;stroke-dasharray:0 2000"/>'; });
    m += '<g class="' + cls + '-trunk">' + W.felt('M-48 0C-40 -220 -30 -420 -26 -770L26 -770C30 -420 40 -220 48 0Z', 'var(--silver)', cls + '-bark', { inset: 0.9 }) +
      '<path d="M-30 -40C-26 -260 -20 -470 -15 -750" style="fill:none;stroke:var(--second);stroke-width:7;opacity:.55;stroke-linecap:round"/>';
    for (const ph of [0, Math.PI]) {
      let d = '';
      for (let y = -30; y >= -760; y -= 20) { const w = 46 - 22 * (-y / 760); d += (y === -30 ? 'M' : 'L') + f(w * Math.sin(-y / 46 + ph)) + ' ' + y; }
      m += '<path d="' + d + '" style="fill:none;stroke:var(--accent);stroke-width:7;stroke-dasharray:18 8;stroke-linecap:round"/>';
    }
    m += '</g>';
    W.SP.forEach(([x, y], i) => {
      const d = x < 0 ? -1 : 1, by = y + 120, br = 'M0 ' + by + 'C' + (d * 60) + ' ' + (by - 10) + ' ' + (x - d * 60) + ' ' + (y - 40) + ' ' + x + ' ' + (y - 6);
      m += '<g class="' + cls + '-br" data-by="' + by + '"><path d="' + br + '" style="fill:none;stroke:color-mix(in srgb, var(--silver) 70%, var(--ground));stroke-width:30;stroke-linecap:round"/><path d="' + br + '" style="fill:none;stroke:var(--silver);stroke-width:20;stroke-linecap:round"/>' +
        W.felt('M' + (x - 16) + ' ' + (y - 10) + 'Q' + x + ' ' + (y - 34) + ' ' + (x + 16) + ' ' + (y - 10) + 'L' + (x + 7) + ' ' + (y + 12) + 'L' + (x - 7) + ' ' + (y + 12) + 'Z', 'var(--accent)', cls + '-spout' + i, { sw: 2, dash: '5 5' }) + '</g>';
    });
    let la = '', lb = '', fr = '';
    for (let k = 0; k < 64; k++) {
      const a = r() * Math.PI * 2, rad = Math.sqrt(r()), x = Math.cos(a) * rad * 330, y = -780 + Math.sin(a) * rad * 210, u = r() * Math.PI * 2, ux = Math.cos(u), uy = Math.sin(u), s = 26 + r() * 16;
      const d = 'M' + f(x) + ' ' + f(y) + 'Q' + f(x + ux * s / 2 - uy * s / 3.4) + ' ' + f(y + uy * s / 2 + ux * s / 3.4) + ' ' + f(x + ux * s) + ' ' + f(y + uy * s) + 'Q' + f(x + ux * s / 2 + uy * s / 3.4) + ' ' + f(y + uy * s / 2 - ux * s / 3.4) + ' ' + f(x) + ' ' + f(y) + 'Z';
      if (k % 2) la += d; else lb += d;
    }
    for (let k = 0; k < 16; k++) { const a = r() * Math.PI * 2, rad = Math.sqrt(r()) * 0.9, x = Math.cos(a) * rad * 300, y = -780 + Math.sin(a) * rad * 190; fr += 'M' + f(x - 9) + ' ' + f(y) + 'a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z'; }
    m += '<g class="' + cls + '-crown"><path d="M0 -770L-120 -860M0 -770L130 -850M0 -770L-200 -760M0 -770L210 -770" style="fill:none;stroke:var(--silver);stroke-width:14;stroke-linecap:round"/><path d="' + lb + '" style="fill:color-mix(in srgb, var(--silver) 80%, var(--ground))"/><path d="' + la + '" style="fill:var(--second)"/><path d="' + fr + '" style="fill:var(--accent)"/></g>';
    m += '<g class="' + cls + '-angel" transform="translate(0 -960)"><path d="M-6 -96Q-80 -150 -96 -50Q-54 -84 -8 -66Z" style="fill:color-mix(in srgb, var(--second) 85%, var(--accent))"/>' +
      W.felt('M-34 0Q-22 -70 0 -110Q22 -70 34 0Z', 'var(--silver)', cls + '-robe', { sw: 2, dash: '6 5' }) + '<path d="M-17 -126a17 17 0 1 0 34 0a17 17 0 1 0 -34 0Z" style="fill:var(--second)"/>' +
      '<g class="' + cls + '-arm" transform="translate(6 -94) rotate(70)"><path d="M0 -6L44 -5L44 6L0 6Z" style="fill:var(--silver)"/><path d="M42 -5L88 -12L98 -26L102 16L92 6L42 6Z" style="fill:var(--accent)"/></g></g>';
    return m + '</g>';
  },
  bindTree(root, cls) {
    const q = (s) => root.querySelector(s), qa = (s) => Array.from(root.querySelectorAll(s));
    return { trunk: q('.' + cls + '-trunk'), br: qa('.' + cls + '-br'), crown: q('.' + cls + '-crown'), angel: q('.' + cls + '-angel'), arm: q('.' + cls + '-arm'), st: qa('.' + cls + '-st') };
  },
  pour(T, i, len) { T.st[i].style.strokeDasharray = W.f(len * 900) + ' 2000'; },
  sway(T, t) { T.crown.setAttribute('transform', 'rotate(' + (0.8 * Math.sin(t * 1.1)).toFixed(2) + ' 0 -770)'); },
});
kit.scene('tree', {
  init(kit) {
    const v = this.v = W.view(kit, 'tree', [W.hall('tree-hall'), '<g transform="translate(540 1560) scale(0.8)">' + W.tree(kit, 'tree-t') + '</g>']);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words card" style="top:270px"><p class="kick">In the Khan’s hall</p><h1 class="big tree-b">Made of silver</h1><p class="sub tree-s">Built by Guillaume Boucher, a goldsmith from Paris</p></div>'));
    this.T = W.bindTree(v.root, 'tree-t');
    Object.assign(this, { b: kit.stage.querySelector('.tree-b'), s: kit.stage.querySelector('.tree-s') });
  },
  render(t) {
    const T = this.T;
    this.v.L[0].style.transform = 'scale(' + (1 + 0.03 * t / 6.3).toFixed(4) + ')';
    this.v.L[1].style.transform = 'scale(' + (1 + 0.02 * t / 6.3).toFixed(4) + ')';
    T.trunk.setAttribute('transform', 'scale(1 ' + Math.max(0.001, eo(seg(t, 0, 1.6))).toFixed(3) + ')');
    T.br.forEach((el, i) => { const by = +el.dataset.by, p = Math.max(0.001, eob(seg(t, 1.0 + i * 0.25, 1.8 + i * 0.25), 1.6)); el.setAttribute('transform', 'translate(0 ' + by + ') scale(' + p.toFixed(3) + ') translate(0 ' + -by + ')'); });
    const c = Math.max(0.001, eob(seg(t, 1.9, 2.9), 1.5));
    T.crown.setAttribute('transform', 'translate(0 -780) scale(' + c.toFixed(3) + ') rotate(' + (0.8 * Math.sin(t * 1.1)).toFixed(2) + ') translate(0 780)');
    const a = eo(seg(t, 2.7, 3.3));
    T.angel.setAttribute('transform', 'translate(0 ' + W.f(-960 + 40 * (1 - a)) + ')');
    T.angel.style.opacity = a.toFixed(2);
    TextFx.fadeFromRight(this.b, t, 1.2);
    this.s.style.opacity = eo(seg(t, 2.9, 3.5)).toFixed(2);
  },
});
