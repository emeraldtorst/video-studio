const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('end', {
  init(kit) {
    const v = this.v = W.view(kit, 'end', [
      W.stars(kit, 'end-stars', 17, 120, 1100) + W.hill(kit, 'end-mtn', 61, 1080, 180, 'var(--far)', 3),
      W.hill(kit, 'end-steppe', 62, 1300, 40, 'var(--mid)', 3) +
        '<defs><radialGradient id="end-glow"><stop offset="0" style="stop-color:var(--accent);stop-opacity:.55"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></radialGradient></defs>' +
        '<ellipse class="end-light" cx="540" cy="1380" rx="380" ry="200" fill="url(#end-glow)"/>' +
        '<g class="end-ger">' + W.ger('end-g', 540, 1430, 1.9, 'var(--accent)') + '</g>',
      W.hill(kit, 'end-near', 63, 1720, 70, 'var(--near)', 3) + W.grass(kit, 14, 30, 0, 1080, 1740, 1900, 'color-mix(in srgb, var(--near) 70%, var(--ground))'),
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words" style="top:280px"><p class="kick">Mongolia</p><h1 class="big end-b">1227</h1><p class="sub end-s">The founder of the largest land empire in history dies</p></div>'));
    const q = (s) => v.root.querySelector(s);
    Object.assign(this, { ger: q('.end-ger'), light: q('.end-light'), door: q('.end-g').lastElementChild, b: kit.stage.querySelector('.end-b'), s: kit.stage.querySelector('.end-s') });
  },
  render(t) {
    W.drift(this.v.L, eio(seg(t, 0, 7.2)), -30, 0.07);
    W.twinkle(this.v.root, 'end-stars', t);
    // the lamp inside goes out, then the ger itself fades into the night
    const out = eo(seg(t, 4.3, 5.4));
    this.light.style.opacity = ((1 - out) * (0.85 + 0.15 * Math.sin(t * 3))).toFixed(2);
    this.door.style.fill = out > 0.5 ? 'color-mix(in srgb, var(--ground) 80%, var(--main))' : 'var(--accent)';
    this.door.style.opacity = (out > 0.5 ? 1 : 1 - out * 0.6).toFixed(2);
    this.ger.style.opacity = (1 - 0.82 * eio(seg(t, 5.8, 7.0))).toFixed(2);
    TextFx.fadeFromRight(this.b, t, -0.5);
    this.s.style.opacity = eo(seg(t, 1.4, 2.0)).toFixed(2);
  },
});
