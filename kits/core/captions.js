// Reel core: word-by-word captions from ElevenLabs word timings (W.WORDS = [[word, start, end], ...]).
// Chunks of up to three words, broken at punctuation; the spoken word gets class "on".
window.W = window.W || {};
W.WORDS = W.WORDS || [];
Object.assign(W, {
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
});
