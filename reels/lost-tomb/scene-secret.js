const { seg, eo, eio, lerp, TextFx } = kit;
kit.scene('secret', {
  init(kit) {
    // a night procession winding up into the mountains, each rider with a small lamp
    this.riders = [0, 1, 2, 3, 4, 5].map((i) => W.horse(kit, 'secret-h' + i, { rider: true, fill: 'color-mix(in srgb, var(--near) 70%, var(--ground))', riderFill: 'var(--mid)', hat: 'color-mix(in srgb, var(--felt) 60%, var(--ground))' }));
    const lamp = '<circle cx="70" cy="-250" r="12" style="fill:var(--accent)"/><circle class="secret-halo" cx="70" cy="-250" r="34" style="fill:var(--accent);opacity:.25"/>';
    const v = this.v = W.view(kit, 'secret', [
      W.stars(kit, 'secret-stars', 71, 110, 900) + W.hill(kit, 'secret-peaks', 72, 760, 300, 'var(--far)', 2),
      W.hill(kit, 'secret-mtn', 73, 1040, 220, 'var(--mid)', 3) + '<path d="M-60 1820C220 1700 300 1480 520 1400S820 1200 760 1060S640 940 700 860" style="fill:none;stroke:color-mix(in srgb, var(--felt) 22%, transparent);stroke-width:26;stroke-linecap:round"/>' +
        this.riders.map((h, i) => '<g class="secret-r" data-i="' + i + '">' + h.markup + lamp + '</g>').join(''),
      W.hill(kit, 'secret-near', 74, 1760, 80, 'var(--near)', 3) + W.grass(kit, 15, 26, 0, 1080, 1780, 1900, 'color-mix(in srgb, var(--near) 70%, var(--ground))'),
    ]);
    kit.stage.append(v.root);
    kit.stage.append(kit.h('<div class="words" style="top:280px"><p class="kick">Buried in secret</p><p class="sub secret-s">Somewhere in the mountains of Mongolia</p></div>'));
    this.riders.forEach((h) => h.bind(v.root));
    this.groups = Array.from(v.root.querySelectorAll('.secret-r'));
    this.halos = Array.from(v.root.querySelectorAll('.secret-halo'));
    this.s = kit.stage.querySelector('.secret-s');
  },
  render(t) {
    W.drift(this.v.L, eio(seg(t, 0, 5.1)), -60, 0.09);
    W.twinkle(this.v.root, 'secret-stars', t);
    // each rider follows the path; spaced along it, slowly climbing and growing smaller
    const pts = [[-60, 1820], [520, 1400], [760, 1060], [700, 860]];
    const at = (u) => { const k = Math.min(2, Math.floor(u * 3)), f = u * 3 - k, a = pts[k], b = pts[k + 1]; return [lerp(a[0], b[0], f), lerp(a[1], b[1], f)]; };
    this.groups.forEach((g, i) => {
      const u = Math.min(0.999, Math.max(0, 0.06 + i * 0.12 + t * 0.025)), [x, y] = at(u), s = lerp(0.62, 0.16, u);
      g.setAttribute('transform', 'translate(' + W.f(x) + ' ' + W.f(y) + ') scale(' + s.toFixed(3) + ')');
      this.riders[i].pose(t + i * 0.37, 'walk');
      this.halos[i].style.opacity = (0.2 + 0.08 * Math.sin(t * 4 + i)).toFixed(2);
    });
    this.s.style.opacity = eo(seg(t, 1.6, 2.2)).toFixed(2);
  },
});
