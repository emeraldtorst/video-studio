const { seg, eo, eio, lerp } = kit;
kit.scene('four', {
  init(kit) {
    const v = this.v = W.view(kit, 'four', [W.hall('four-hall'), '<g transform="translate(540 1560) scale(0.8)">' + W.tree(kit, 'four-t') + '</g>']);
    v.L.forEach((el) => { el.style.transformOrigin = '540px 1300px'; });
    kit.stage.append(v.root);
    kit.css('.four-dot{display:inline-block;width:30px;height:30px;border-radius:50%;margin-right:18px;vertical-align:-2px;box-shadow:0 0 0 3px color-mix(in srgb, var(--second) 40%, transparent)}');
    const names = ['Wine', 'Mare’s milk', 'Rice wine', 'Honey mead'];
    kit.stage.append(kit.h('<div class="words card" style="top:270px;width:auto"><p class="kick">Four drinks</p>' + names.map((w, i) => '<p class="sub four-r"><span class="four-dot" style="background:' + W.DRINK[i] + '"></span>' + w + '</p>').join('') + '</div>'));
    this.T = W.bindTree(v.root, 'four-t');
    this.rows = Array.from(kit.stage.querySelectorAll('.four-r'));
  },
  render(t) {
    const p = eio(seg(t, 0, 6.8));
    this.v.L[0].style.transform = 'scale(' + (1.03 + 0.05 * p).toFixed(4) + ')';
    this.v.L[1].style.transform = 'translateY(' + W.f(120 * p) + 'px) scale(' + lerp(1.02, 1.15, p).toFixed(4) + ')';
    W.sway(this.T, t);
    [2.8, 3.6, 4.7, 5.7].forEach((at, i) => {
      const q = eo(seg(t, at - 0.1, at + 0.4));
      this.rows[i].style.opacity = q.toFixed(2);
      this.rows[i].style.transform = 'translateX(' + W.f(28 * (1 - q)) + 'px)';
      W.pour(this.T, i, 0.3 * eo(seg(t, at, at + 0.6)));
    });
  },
});
