//@scene hook
const { seg, eio } = kit;
kit.scene('hook', W.zScene('hook', { head: '<p class="tag">This house packs up in</p><p class="hl">1 hour</p>', cam: (t) => W.lerpCam([420, 1040, 2.3], [420, 1060, 2.0], eio(seg(t, 0, 3.1))) }));
//@scene seasons
const { seg, eio } = kit;
kit.scene('seasons', W.zScene('seasons', { head: '<p class="tag">For centuries</p><p class="hl mid">Moving with the seasons</p>', cam: (t) => W.lerpCam([800, 1150, 0.6], [2250, 1150, 0.6], eio(seg(t, 0, 4.05))) }));
//@scene times
const { seg, eio } = kit;
kit.scene('times', W.zScene('times', { head: '<p class="hl red">2–4×</p><p class="tag">a year</p>', cam: (t) => W.lerpCam([1500, 1380, 1.2], [1520, 1390, 1.35], eio(seg(t, 0, 1.85))) }));
//@scene grass
const { seg, eio } = kit;
kit.scene('grass', W.zScene('grass', { head: '<p class="tag">Following</p><p class="hl mid">Fresh grass</p>', cam: (t) => W.lerpCam([1480, 1420, 1.6], [1460, 1420, 1.85], eio(seg(t, 0, 2.5))) }));
//@scene roll
const { seg, eio } = kit;
kit.scene('roll', W.zScene('roll', { head: '<p class="tag">Step 1</p><p class="hl mid">Felt rolls up</p>', cam: (t) => W.lerpCam([790, 1190, 2.6], [790, 1200, 2.85], eio(seg(t, 0, 1.83))) }));
//@scene fold
const { seg, eio } = kit;
kit.scene('fold', W.zScene('fold', { head: '<p class="tag">Step 2</p><p class="hl mid">Lattice folds flat</p>', cam: (t) => W.lerpCam([790, 1210, 3.0], [790, 1215, 2.7], eio(seg(t, 0, 2.12))) }));
//@scene ride
kit.scene('ride', W.zScene('ride', { head: '<p class="tag">Step 3</p><p class="hl mid">Load the camels</p>', cam: (t, T) => { const [x, y] = W.carAt(T); return [x - 120, y - 110, 1.45]; } }));
//@scene evening
const { seg, eio } = kit;
kit.scene('evening', W.zScene('evening', { head: '<p class="tag">By evening</p><p class="hl mid">A new camp</p>', cam: (t) => W.lerpCam([2700, 1180, 1.05], [2700, 1170, 1.18], eio(seg(t, 0, 2.75))) }));
//@scene stove
const { seg, eio } = kit;
kit.scene('stove', W.zScene('stove', { head: '<p class="tag">Home again</p><p class="hl mid">Stove lit</p>', cam: (t) => W.lerpCam([2920, 1140, 2.4], [2920, 1110, 2.65], eio(seg(t, 0, 2.05))) }));
//@scene today
const { seg, eio } = kit;
kit.scene('today', W.zScene('today', { head: '<p class="tag">Even today</p><p class="hl mid">Many Mongolians live in gers</p>', cam: (t) => W.lerpCam([2900, 1140, 2.0], [1620, 1150, 0.335], eio(seg(t, 0, 2.6))) }));
