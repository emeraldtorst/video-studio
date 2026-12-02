const { seg, eo, eio, lerp, TextFx } = kit;
Object.assign(W, {
  // Karakorum on its ridge: gers, the Khan's hall with two curved roofs, and an earth wall with a lit gate.
  city(kit, cls, x, y, s) {
    const P = (a, b) => W.f(x + a * s) + ' ' + W.f(y + b * s), poly = (pts) => 'M' + pts.map((p) => P(p[0], p[1])).join('L') + 'Z';
    const roof = (w, y0, h) => 'M' + P(-w, y0) + 'Q' + P(-w + 40, y0 - 10) + ' ' + P(-w + 54, y0 - h) + 'L' + P(w - 54, y0 - h) + 'Q' + P(w - 40, y0 - 10) + ' ' + P(w, y0) + 'Q' + P(0, y0 - 20) + ' ' + P(-w, y0) + 'Z';
    const tile = 'color-mix(in srgb, var(--accent) 55%, var(--ground))', earth = 'color-mix(in srgb, var(--steppe) 70%, var(--ground))';
    let m = '<g class="' + cls + '">';
    [[-255, -40, 0.42], [-175, -44, 0.5], [175, -42, 0.5], [262, -38, 0.42]].forEach(([a, b, k], i) => { m += W.ger(cls + '-ger' + i, x + a * s, y + b * s, k * s, 'var(--main)'); });
    m += W.felt(poly([[-92, -40], [-92, -128], [92, -128], [92, -40]]), 'var(--main)', cls + '-hall', { sw: 2 });
    m += '<path d="' + poly([[-22, -40], [-22, -100], [22, -100], [22, -40]]) + '" style="fill:var(--accent)"/>';
    m += W.felt(roof(150, -118, 50), tile, cls + '-roof1', { sw: 2 });
    m += W.felt(poly([[-62, -166], [-62, -206], [62, -206], [62, -166]]), 'color-mix(in srgb, var(--main) 80%, var(--ground))', cls + '-upper', { sw: 2 });
    m += W.felt(roof(112, -200, 46), tile, cls + '-roof2', { sw: 2 });
    m += '<path class="' + cls + '-gate" d="' + poly([[-40, 0], [-40, -54], [40, -54], [40, 0]]) + '" style="fill:var(--accent)"/>';
    m += W.felt(poly([[-340, 0], [-340, -46], [-40, -54], [-40, 0]]), earth, cls + '-wallL', { sw: 2 });
    m += W.felt(poly([[40, 0], [40, -54], [340, -46], [340, 0]]), earth, cls + '-wallR', { sw: 2 });
    return m + '</g>';
  },
});
kit.scene('arrive', {
  init(kit) {
    this.horse = W.horse(kit, 'arrive-horse', { rider: true, fill: 'color-mix(in srgb, var(--felt) 70%, var(--steppe))', riderFill: 'var(--far)', hat: 'var(--felt)' });
    const v = this.v = W.view(kit, 'arrive', [
      W.stars(kit, 'arrive-stars', 7, 90, 900) + W.felt('M806 400a64 64 0 1 0 128 0a64 64 0 1 0 -128 0Z', 'var(--felt)', 'arrive-moon', { sw: 2 }) + W.hill(kit, 'arrive-mtn', 11, 1000, 170, 'var(--far)', 3),
      W.hill(kit, 'arrive-ridge', 3, 1150, 50, 'var(--mid)', 3) + W.city(kit, 'arrive-city', 760, 1150, 0.95),
      W.hill(kit, 'arrive-steppe', 8, 1330, 70, 'var(--steppe)', 4) + '<path d="M-40 1760Q300 1560 560 1430T800 1170" style="fill:none;stroke:color-mix(in srgb, var(--felt) 35%, transparent);stroke-width:30;stroke-linecap:round"/>' + W.grass(kit, 4, 40, 0, 1080, 1380, 1700, 'color-mix(in srgb, var(--steppe) 70%, var(--ground))') + '<g class="arrive-rg">' + this.horse.markup + '</g>',
      W.hill(kit, 'arrive-near', 5, 1720, 70, 'var(--near)', 3) + W.grass(kit, 9, 30, 0, 1080, 1760, 1900, 'color-mix(in srgb, var(--near) 70%, var(--ground))'),
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words" style="top:280px"><p class="kick">1254</p><h1 class="big arrive-b">Karakorum</h1><p class="sub arrive-s">Capital of the Mongol Empire</p></div>'));
    this.horse.bind(v.root);
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { rg: q('.arrive-rg'), gate: q('.arrive-city-gate'), b: q('.arrive-b'), s: q('.arrive-s') });
  },
  render(t) {
    const v = this.v, p = seg(t, 0, 7.2);
    W.drift(v.L, eio(p), -40, 0.08);
    W.twinkle(v.root, 'arrive-stars', t);
    this.rg.setAttribute('transform', 'translate(' + W.f(lerp(140, 440, p)) + ' ' + W.f(lerp(1660, 1500, p)) + ') scale(' + lerp(0.62, 0.52, p).toFixed(3) + ')');
    this.horse.pose(t, 'walk');
    this.gate.style.opacity = (0.75 + 0.2 * Math.sin(t * 2)).toFixed(2);
    TextFx.fadeFromRight(this.b, t, -0.5);
    this.s.style.opacity = eo(seg(t, 0.8, 1.4)).toFixed(2);
  },
});
