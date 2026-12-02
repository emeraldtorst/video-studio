const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('stations', {
  init(kit) {
    const road = 'M480 2000C180 1800 200 1700 330 1600S820 1450 700 1350S360 1220 440 1150S650 1060 590 1010S470 960 520 920';
    const st = [[300, 1620, 0.85], [720, 1390, 0.6], [430, 1185, 0.42], [610, 1045, 0.3], [505, 952, 0.22]];
    let stations = '';
    st.forEach(([x, y, s], i) => {
      const d = i % 2 ? -1 : 1;
      stations += W.ger('stations-g' + i, x, y, s, 'var(--main)') + '<g transform="translate(' + W.f(x + d * 175 * s) + ' ' + W.f(y + 6 * s) + ') scale(' + W.f(d * 0.5 * s) + ' ' + W.f(0.5 * s) + ')">' + W.horse(kit, 'stations-h' + i, { fill: i % 2 ? 'var(--felt)' : 'color-mix(in srgb, var(--felt) 60%, var(--steppe))' }).markup + '</g>';
    });
    const v = this.v = W.view(kit, 'stations', [
      W.hill(kit, 'stations-mtn', 31, 900, 140, 'var(--far)', 3),
      W.hill(kit, 'stations-plain', 32, 930, 30, 'var(--steppe)', 3) +
        '<path d="' + road + '" style="fill:none;stroke:color-mix(in srgb, var(--felt) 40%, transparent);stroke-width:46;stroke-linecap:round"/>' +
        '<path class="stations-route" d="' + road + '" pathLength="1000" style="fill:none;stroke:var(--accent);stroke-width:7;stroke-linecap:round;stroke-dasharray:0 1000"/>' + stations,
      W.hill(kit, 'stations-near', 33, 1800, 60, 'var(--near)', 3) + W.grass(kit, 8, 26, 0, 1080, 1800, 1900, 'color-mix(in srgb, var(--near) 70%, var(--ground))'),
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words" style="top:280px"><p class="kick">Relay stations</p><p class="sub stations-s">Every few dozen kilometres</p><h1 class="big stations-b">Fresh horses</h1></div>'));
    const q = (s) => kit.stage.querySelector(s);
    Object.assign(this, { route: q('.stations-route'), s: q('.stations-s'), b: q('.stations-b'), gers: Array.from(v.root.querySelectorAll('[class^="stations-g"]')).filter((el) => /^stations-g\d$/.test(el.getAttribute('class'))) });
  },
  render(t) {
    const p = eio(seg(t, 0, 5.45));
    W.drift(this.v.L, p, 50, 0.1);
    this.route.style.strokeDasharray = W.f(1000 * eio(seg(t, 0.3, 4.6))) + ' 1000';
    this.gers.forEach((g, i) => { g.style.opacity = (0.35 + 0.65 * eo(seg(t, 0.4 + i * 0.7, 0.9 + i * 0.7))).toFixed(2); });
    this.s.style.opacity = eo(seg(t, 0.9, 1.5)).toFixed(2);
    TextFx.fadeFromRight(this.b, t, 3.4);
  },
});
