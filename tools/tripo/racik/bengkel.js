/* Resep gerak racikan kelompok 9 "bengkel" (Bolt by Midnight 014, tanpa kredit Tripo): kerja modif mobil, vendor, wawancara, dan reaksi.
   Benda diletakkan dulu (meta 'benda', meter), tangan menyusul ke gagangnya. Badan atas dari tripo:idle, telapak diletakkan sendiri.
   Kepalan di sini memakai tekukan jari engine/barang-tangan.js (jari menekuk ke TELAPAK), bukan K.genggam lama yang menekuk ke samping.
   Benda bernama 'genggam-<x>' = titik dan arah barang genggam menurut kontrak kit-genggam: titik 0 = tengah gagang, +y = gagang ke sisi
   ibu jari, +z = depan barang. Jadi di adegan, GLB aslinya cukup ditaruh di bingkai itu (episodes/014-pizza-car-p4/GERAK.md). Letak titik kerja mengikuti model
   tools/forma/kit-pizza-p4.mjs (chat Aset). ganti:1 = bagian pengganti yang tidak perlu kalau GLB aslinya dipasang. */
window.__racik = window.__racik || {};
(() => {
  const RK = window.__racik, PI = Math.PI, T3 = THREE;
  const siap = () => {
    if (!__RK._penuh) { __RK._penuh = 1; __RK.siap(); __RK.terap(__RK.diam); for (const k of ['tripo:idle', 'tripo:walk', 'tripo:sit']) if (typeof __K === 'undefined' || __K[k]) { const d = __RK.dur(k); for (let i = 0; i <= Math.ceil(d * 60); i++) __RK.pose(k, i / 60); } }   // semua pose bahan direkam SEBELUM tulang diutak-atik: pemutar klip tidak menulis ulang tulang yang nilainya tidak berubah, jadi sisa IK resep lain bisa ikut terekam
    __RK.B.Hips.position.copy(__RK.pose('tripo:idle', 0)._h);   // terap() tidak mengembalikan letak pinggul (sisa duduk atau jongkok dari resep sebelumnya)
    const K = __RK.siap(); K._hz0 = K.P('Hips').z; K._kr = [0, 0]; K._jr = {}; return K; };
  const q = Q => [Q.x, Q.y, Q.z, Q.w];
  const kotak = (u, p, w, o = {}) => ({ bentuk: 'kotak', u, p, w, ...o }), sil = (u, w, o = {}) => ({ bentuk: 'silinder', u, w, ...o });
  const gk = (u, w, nama, o = {}) => ({ bentuk: 'kotak', u, w, gerak: true, nama, uji: false, ...o }), gs = (u, w, nama, o = {}) => ({ bentuk: 'silinder', u, w, gerak: true, nama, uji: false, ...o });
  const qArah = d => q(new T3.Quaternion().setFromUnitVectors(new T3.Vector3(0, 1, 0), d.clone().normalize()));
  // bingkai barang: +y = a, +z sedekat mungkin ke d
  const Qb = (a, d) => { const y = a.clone().normalize(), z = d.clone().addScaledVector(y, -d.dot(y)).normalize(), x = y.clone().cross(z); return new T3.Quaternion().setFromRotationMatrix(new T3.Matrix4().makeBasis(x, y, z)); };
  const taruh = (C, Q, o = [0, 0, 0], qo) => { const P = C.clone().add(new T3.Vector3(...o).applyQuaternion(Q)); return [P.x, P.y, P.z, ...q(qo ? Q.clone().multiply(qo) : Q)]; };   // bagian barang di titik lokal o
  const Zy = new T3.Quaternion().setFromAxisAngle(new T3.Vector3(1, 0, 0), PI / 2), Xy = new T3.Quaternion().setFromAxisAngle(new T3.Vector3(0, 0, 1), -PI / 2);   // silinder (sumbu y) direbahkan ke z / x lokal
  const kepala = (K, p = 0, y = 0, r = 0) => { K.putar('Neck', [1, 0, 0], p * .4); K.putar('Head', [1, 0, 0], p * .6); K.putar('Neck', [0, 1, 0], y * .45); K.putar('Head', [0, 1, 0], y * .55); if (r) K.putar('Head', [0, 0, 1], r); };
  const tegakkan = (K, c, f = [.25, .2, .25]) => { K.putar('Spine1', [1, 0, 0], -c * f[0]); K.putar('Neck', [1, 0, 0], -c * f[1]); K.putar('Head', [1, 0, 0], -c * f[2]); };
  const badan = (K, t, o = {}) => { const lb = K.lebarKaki * .95; K.terap(K.siklus('tripo:idle', t + (o.fase || 0)), n => K.ATAS.test(n));
    K.pinggul([o.x || 0, (o.y ?? K.pinggulDiam) - (o.turun || 0), (o.z || 0) + K._hz0], o.yaw || 0, o.condong || 0, o.guling || 0); let s = 0;
    for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, tp = (o.tapak && o.tapak[sd]) || [sg * lb, 0, 0], yw = tp[2] || 0, F = K.tapak(sd, tp[0], tp[1], yw);
      s = Math.max(s, K.kaki(sd, F.p, { yaw: yw, a: F.a, ...(o.lutut ? { lutut: K.V(sg * o.lutut[0], o.lutut[1], o.lutut[2]) } : {}) })); } return s; };
  const kuda = (l = .15, d = .07, y = .15) => ({ Left: [l, d, y], Right: [-l, -d, -y] });   // kuda-kuda: kaki kiri di depan
  /* ---- tangan: jari menekuk ke telapak (tabel engine/barang-tangan.js) ---- */
  const JR = [[.008, [55, 80, 65], [15, 30, -20, -40]], [.02, [40, 62, 60], [0, 30, -20, -40]], [.035, [10, 45, 55], [0, 22, 0, -10]], [.07, [0, 24, 34], [0, 5, 0, 0]]];
  const nTelapak = (s, f, a) => s === 'Right' ? a.clone().cross(f).normalize() : f.clone().cross(a).normalize();   // f = arah jari, a = arah ibu jari
  function jari(K, s, r, w = 1) { const B = K.B, R = K.R, kn = s + r.toFixed(3);
    if (!K._jr[kn]) { const i = Math.min(JR.length - 2, Math.max(0, JR.findIndex(x => x[0] >= r) - 1)), u = K.clamp((r - JR[i][0]) / (JR[i + 1][0] - JR[i][0]), 0, 1), cm = c => JR[i][c].map((x, j) => (x + (JR[i + 1][c][j] - x) * u) * PI / 180), sd = cm(1), jp = cm(2);
      const nm = Object.keys(B).filter(n => new RegExp('^' + s + 'Hand(Index|Middle|Ring|Pinky|Thumb)[1-4]$').test(n)); for (const n of nm) if (R.rest[n]) B[n].quaternion.copy(R.rest[n].l); K.segar();
      const h = K.P(s + 'Hand'), f = K.P(s + 'HandMiddle1').sub(h).normalize(), pk = K.P(s + 'HandPinky1').sub(K.P(s + 'HandIndex1')), n = (s === 'Right' ? f.clone().cross(pk) : pk.clone().cross(f)).normalize(), sb = f.clone().cross(n).normalize(), a = f.clone().cross(n).multiplyScalar(s === 'Right' ? 1 : -1);
      for (const j of ['Index', 'Middle', 'Ring', 'Pinky']) [1, 2, 3].forEach(c => { if (B[s + 'Hand' + j + c]) K.putar(s + 'Hand' + j + c, sb, sd[c - 1]); });
      if (B[s + 'HandThumb1']) { K.putar(s + 'HandThumb1', a, jp[0] * (s === 'Right' ? 1 : -1)); [1, 2, 3].forEach(c => K.putar(s + 'HandThumb' + c, sb, jp[c])); }
      const c = K.V(0, 0, 0); let m = 0; for (const j of ['Index', 'Middle', 'Ring', 'Pinky']) for (const e of [1, 2, 3, 4]) if (B[s + 'Hand' + j + e]) { c.add(K.P(s + 'Hand' + j + e)); m++; } c.multiplyScalar(1 / m).sub(h);
      const a1 = K.P(s + 'HandIndex1').sub(K.P(s + 'HandPinky1')); a1.addScaledVector(f, -a1.dot(f)).normalize();
      K._jr[kn] = { q: nm.map(n => [n, B[n].quaternion.clone()]), c: [c.dot(f), c.dot(n), c.dot(a1)] }; }
    for (const [n, qq] of K._jr[kn].q) { if (w >= 1) B[n].quaternion.copy(qq); else B[n].quaternion.copy(R.rest[n].l).slerp(qq, w); } K.segar(); return K._jr[kn].c; }
  const catat = (K, d, s, W) => { if (d > K._kr[0]) { const S = K.P(s + 'Arm'); K._kr = [d, K._t || 0, s + (W ? ' bahu ' + S.toArray().map(x => x.toFixed(2)) + ' → pergelangan ' + W.toArray().map(x => x.toFixed(2)) + ' = ' + S.distanceTo(W).toFixed(2) : '')]; } return d; };
  const SIKU = s => [s === 'Left' ? .8 : -.8, -1, -.25];
  // menggenggam batang: C = titik di sumbu, a = arah sumbu ke sisi ibu jari, f = perkiraan arah jari, r = jari-jari batang
  function pegang(K, s, C, a, f, r, { w = 1, siku, pg = w } = {}) { const A = a.clone().normalize(), F = f.clone().addScaledVector(A, -f.dot(A)).normalize(), n = nTelapak(s, F, A), [cf, cn, ca] = jari(K, s, r, 1), P = C.clone().addScaledVector(F, -cf).addScaledVector(n, -cn).addScaledVector(A, -ca);
    if (w < 1) jari(K, s, r, w); const d = K.tangan(s, P, { w, siku: siku || SIKU(s), q: K.arahTangan(s, F, n.clone().negate()) }); if (w > .98) catat(K, d, s, P); (K.pg = K.pg || {})[s] = pg; return d; }
  // telapak menempel di titik P: n = arah muka telapak (ke benda), f = arah jari; tekuk = jari-jari lengkung (besar = lurus)
  function telapak(K, s, P, n, f, { w = 1, siku, lekuk = 0, pg = w, tebal = .028, maju = .085, jempol = 0 } = {}) { const N = n.clone().normalize(), F = f.clone().addScaledVector(N, -f.dot(N)).normalize(), W = P.clone().addScaledVector(F, -maju).addScaledVector(N, -tebal);
    jari(K, s, .07, lekuk * w); const d = K.tangan(s, W, { w, siku: siku || SIKU(s), q: K.arahTangan(s, F, N.clone().negate()) }); if (jempol) K.putar(s + 'HandThumb1', F.clone().cross(N), -jempol * w);   // jempol dibuka sebidang telapak (menempel di permukaan rata)
    if (w > .98) catat(K, d, s, W); (K.pg = K.pg || {})[s] = pg; return d; }
  const jepitPaha = (K, s, u = .8, w = 1, g = 0) => { const a = K.P(s + 'UpLeg'), l = K.P(s + 'Leg'), sg = s === 'Left' ? 1 : -1, arah = l.clone().sub(a).normalize(), up = K.V(sg * .15, 1, .25).addScaledVector(arah, -K.V(sg * .15, 1, .25).dot(arah)).normalize(), P = a.clone().lerp(l, u).addScaledVector(up, .045).add(K.V(sg * g, 0, 0)); telapak(K, s, P, up.clone().negate(), arah.clone().add(K.V(-sg * .25, 0, 0)), { w, siku: [sg * .9, -.1, -.6], lekuk: 1, pg: 0 }); };
  const rekam = (K, DUR, f, meta, o) => { const r = K.rekam(DUR, (t, tr) => { K._t = t; return f(t, tr); }, meta, o); r.catat = (K._kr[0] > .004 ? 'LENGAN KURANG ' + (K._kr[0] * 100).toFixed(1) + ' cm @' + K._kr[1].toFixed(2) + ' ' + K._kr[2] : 'lengan sampai') + (r.catat ? ' · ' + r.catat : ''); return r; };
  const puls = (t, L, s) => L.reduce((m, p) => Math.max(m, Math.exp(-((t - p) ** 2) / (2 * s * s))), 0), sin = (t, T, f = 0) => Math.sin(2 * PI * (t / T + f));
  // berlutut dua kaki (dua) atau lutut kanan saja; pinggul dinaikkan sampai lutut tepat di lantai
  const lutut = (K, t, { c = .1, dz = 0, dua = false, yh = .48, kiri = .1, f = [.25, .2, .25], yaw = 0 } = {}) => { const lb = K.lebarKaki * 1.25; let ang = 0;
    for (let u = 0; u < 4; u++) { K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([0, yh + ang, -.22 + dz], yaw, c); tegakkan(K, c, f);
      const lt = sd => { const sg = sd === 'Left' ? 1 : -1, aR = 1.1, T0 = K.V(sg * lb, K.a0s[sd] + K.ujung[sd].y, -.42 + dz + K.ujung[sd].z), Pr = T0.sub(K.ujung[sd].clone().applyQuaternion(K.rotX(aR))); K.kaki(sd, Pr, { yaw: 0, a: aR, j: -.05, lutut: K.V(sg * .12, -.6, 1) }); };
      if (dua) lt('Left'); else { const fl = K.tapak('Left', lb + .03, kiri + dz); K.kaki('Left', fl.p, { yaw: 0, a: fl.a, lutut: [.25, .2, 1] }); }
      lt('Right'); const lo = K.terendah(dua ? /^(Left|Right)(Leg|UpLeg)$/ : /^Right(Leg|UpLeg)$/); if (Math.abs(lo - .004) < .002) break; ang += .004 - lo; } };
  // jongkok telapak rata: lutut terbuka, badan condong
  const jongkok = (K, t, { y = .4, z = -.13, c = .5, l = .15, yw = .35, turun = 0, f, x = 0, dz = 0 } = {}) => { const s = badan(K, t, { y, z: z + dz, x, condong: c, turun, tapak: { Left: [l, dz, yw], Right: [-l, dz, -yw] }, lutut: [.55, .5, 1] }); tegakkan(K, c, f); return s; };

  /* buntut mobil (sedan 87): bibir bagasi 0,94 m, tebal bibir 12 cm, bemper menonjol 5 cm. ZB = letak lambung belakang di depan tokoh */
  const sisi = (ZB, o = {}) => [kotak([1.7, .4, .17], [0, .73, ZB + .085], '#b9b2a2', { nama: 'sisi bak bagasi', ...o })];   // dari samping mobil: muka luar x ±0,95, bibir bukaan bagasi x ±0,78
  const buntut = (ZB, o = {}) => [kotak([1.7, .41, .12], [0, .735, ZB + .06], '#b9b2a2', { nama: 'lambung belakang', ...o }), kotak([1.7, .26, .3], [0, .4, ZB + .1], '#6d6a64', { nama: 'bemper', ...o })];

  // 1. Menggerinda baut engsel di dalam bagasi, membungkuk dari samping mobil: tangan kanan di badan gerinda, kiri di gagang samping, bibir piringan di baut (0; 0,897; ZB+0,35); digeser pelan ±2 cm. Berulang 2 dtk
  RK.gerinda = o => { const K = siap(), T = 2, ZB = .275, b = K.V(.32, -.3, .9).normalize(), PK = K.V(0, .897, ZB + .35);
    const B = [...sisi(ZB), gs([.012, .012], '#7a4a30', 'baut engsel'), gs([.031, .3], '#3d6a78', 'genggam-gerinda', { bingkai: 1 }), gs([.034, .08], '#8f9498', 'kepala gerinda', { ganti: 1 }), gs([.0625, .006], '#5b4a3c', 'piring', { ganti: 1 }), gs([.018, .11], '#222', 'gagang samping', { ganti: 1 })];
    return rekam(K, T, (t, tr) => { const g = .02 * sin(t, T), v = .0015 * Math.sin(t * 2 * PI * 13), s = badan(K, t, { turun: tr + .05, z: 0, x: g * .35, condong: .54 + .02 * sin(t, T, .25), yaw: -.06, tapak: kuda(.17, .06) }); tegakkan(K, .54, [0, .4, .4]); kepala(K, .12, .04 + g);
      const h = K.V(.62, .42, -.45); h.addScaledVector(b, -h.dot(b)).normalize(); const z = h.clone().cross(b), Q = Qb(b, z);   // h = arah gagang samping (x barang), z = muka piringan
      const C = PK.clone().add(K.V(g, v, 0)).addScaledVector(b, -.252).addScaledVector(z, -.057), Hd = C.clone().addScaledVector(b, .19), L = Hd.clone().addScaledVector(h, .1);
      pegang(K, 'Right', C, b, K.V(.35, -.75, .75), .031, { siku: [-1, -.35, -.35] }); pegang(K, 'Left', L, h.clone().negate(), K.V(.2, -.6, 1), .018, { siku: [1, .25, -.2] });
      const pr = Hd.clone().addScaledVector(z, .055); return { sisa: s, benda: [[], [PK.x, PK.y - .008, PK.z, 0, 0, 0, 1], taruh(C, Q), taruh(C, Q, [0, .18, 0]), [pr.x, pr.y, pr.z, ...qArah(z)], [L.x, L.y, L.z, ...qArah(h)]] }; }, { benda: B, jenis: 'siklus' }); };

  // 2. Mengangkat tutup bagasi berdua, satu orang di tiap sisi mobil: pegang ujungnya, angkat, geser tiga langkah ke belakang mobil. 4,4 dtk
  RK.angkatTutup = o => { const K = siap(), b = o.peran === 'b', J = 2.3, C = K.V(0, 0, J / 2), DUR = 4.4, lb = K.lebarKaki * 1.5, D = .3, dr = b ? 1 : -1, L = { Left: [], Right: [] };   // _a melangkah ke kanannya (belakang mobil), _b ke kirinya
    const awal = { Left: { x: lb, z: 0, yaw: 0 }, Right: { x: -lb, z: 0, yaw: 0 } }, duluan = b ? 'Left' : 'Right', susul = b ? 'Right' : 'Left';
    for (let i = 0; i < 3; i++) { const t0 = 1.75 + i * .74; L[duluan].push({ t0, t1: t0 + .36, ke: { x: awal[duluan].x + dr * D * (i + 1), z: 0, yaw: 0 }, jenis: 'samping', tinggi: .045 }); L[susul].push({ t0: t0 + .37, t1: t0 + .73, ke: { x: awal[susul].x + dr * D * (i + 1), z: 0, yaw: 0 }, jenis: 'samping', tinggi: .045 }); }
    const kaki = { Left: K.langkah('Left', awal.Left, L.Left), Right: K.langkah('Right', awal.Right, L.Right) }, tg = K.tengah(kaki, .74), y = t => 1.0 + .16 * K.sst(.7, 1.5, t) + .012 * Math.sin(2 * PI * (t - 1.75) / .37) * K.sst(1.75, 1.9, t) * (1 - K.sst(3.8, 4, t));
    const bodi = kotak([1.5, .55, J - .48], [.55, .62, J / 2], '#b9b2a2', { nama: 'badan mobil', abaikan: 'Hand' }), tutup = gk([.77, .035, 1.56], '#a89f8c', 'tutup bagasi', { uji: true, abaikan: 'Hand' });
    return rekam(K, DUR, (t, tr) => { const w = K.sst(0, .4, t), w2 = K.sst(.3, .65, t), c = tg(t), an = K.sst(.7, 1.5, t), X = c[0], yl = y(t), s0 = K.terap(K.siklus('tripo:idle', t + (b ? 1 : 0)), n => K.ATAS.test(n)); const cd = .42 * w - .34 * an;
      K.pinggul([X, K.pinggulDiam - tr - .02 - .05 * w + .03 * an, K._hz0 - .03 * an - .025 * w], 0, cd); kepala(K, .1 + .1 * w, b ? .12 : -.12); let s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.pijak(sd, kaki[sd](t)));
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1; telapak(K, sd, K.V(X + sg * K.mix(.21, .15, w2), yl - .018 + .03 * (1 - w2), K.mix(.23, .418, w2)), K.V(0, 1, 0), K.V(-sg * .12, 0, 1), { w, siku: [sg, -.25, -.35], lekuk: .6 }); }
      if (b) K.putarAsal(PI, C); return b ? s : { sisa: s, benda: [[], [X, yl, J / 2, 0, 0, 0, 1]] }; }, b ? {} : { benda: [bodi, tutup], pasangan: 'tripo:angkat_tutup_b', sentuh: '^$' }); };

  // 3. Tony lari masuk, dua tangan maju "Wait!", mengerem, lalu dua kali mendorong udara. 3,6 dtk
  RK.lariTunggu = o => { const K = siap(), Ts = .27, D = K.deret({ P: [.34, .46, .48, .48, .44, .34, .16, 0], Ts, A0: .15, ayun: .88, tinggi: .1, akhir: 1.15, lebar: K.lebarKaki * 1.05, opsi: { angkat: .35, dorong: .3, pra: .1 } }), DUR = D.DUR, tR = .15 + 6.5 * Ts;
    return rekam(K, DUR, (t, tr) => { const c = D.tengah(t), w = K.sst(.35, 1.1, t), rem = K.sst(tR - .75, tR, t) * (1 - K.sst(tR + .1, tR + .7, t)), lari = K.sst(.1, .5, t) * (1 - K.sst(tR - .4, tR + .1, t)), i = Math.floor((t - .15) / Ts), u = (t - .15) / Ts - i;
      K.terap(K.campur(K.diam, K.siklus('tripo:walk', K.tauWalk(i % 2 ? 'Left' : 'Right', K.clamp(u, 0, 1))), n => K.LENGAN.test(n) ? lari : lari * .7, n => K.ATAS.test(n)));
      K.pinggul([c[0], K.pinggulDiam - tr - .012 * lari - .04 * rem + .02 * lari * Math.sin(2 * PI * u), c[1] + .02 + .05 * lari - .05 * rem], 0, .13 * lari - .14 * rem); kepala(K, -.05 - .1 * lari, .14 * Math.sin(2 * PI * (t - tR) / .55) * K.sst(tR + .1, tR + .3, t)); let s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.pijak(sd, D.kaki[sd](t)));
      const dorong = .05 * puls(t, [tR + .15, tR + .6], .09); for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, S = K.P(sd + 'Arm'), P = K.V(S.x + sg * .03, S.y + .06 + .02 * lari * Math.sin(2 * PI * u + sg), S.z + .3 + dorong), M = K.V(S.x + sg * .03, S.y - .12, S.z + .26); const X = M.lerp(P, K.sst(.3, 1, w));
        if (w > 0) telapak(K, sd, X.add(K.V(0, .06, .03)), K.V(-sg * .05, .05, 1), K.V(-sg * .08, 1, -.12), { w, siku: [sg * .9, -.8, -.1], pg: 0 }); } K.pg = null;
      return s; }, {}); };

  // 4. Menarik meteran di bibir bagasi: ujung pita ditahan jari kiri, badan meteran (kanan) ditarik ke samping, dibaca, lalu kembali. 4 dtk
  RK.ukurMeteran = o => { const K = siap(), DUR = 4, ZB = .36, N = 9, tr1 = t => K.sst(.5, 1.5, t) * (1 - K.sst(3.2, 3.75, t)), Y = 1.0;
    const B = [...buntut(ZB), gk([.044, .08, .09], '#d8a520', 'genggam-meteran', { bingkai: 1 }), ...Array.from({ length: N }, () => gk([.06, .003, .022], '#efe2a0', 'pita', { ganti: 1 }))];
    return rekam(K, DUR, (t, tr) => { const u = tr1(t), xR = K.mix(-.09, -.34, u), Pl = K.V(.15, .943, .435), s = badan(K, t, { turun: tr + .06, z: -.02, x: -.08 * u, condong: .48, guling: 0, yaw: -.16 * u, tapak: kuda(.17, .05) }); const baca = K.sst(1.5, 1.9, t) * (1 - K.sst(3, 3.4, t));
      tegakkan(K, .48, [0, .35, .35]); kepala(K, .06 + .08 * baca, K.mix(0, -.38, u) , -.06 * baca);
      telapak(K, 'Left', Pl.clone().add(K.V(0, .016, -.06)), K.V(0, -1, .1), K.V(-.25, 0, 1), { siku: [1, -.3, -.3], lekuk: .2, jempol: .75 }); const C = K.V(xR, Y, .41); pegang(K, 'Right', C, K.V(0, 1, 0), K.V(1, 0, .12), .024, { siku: [-1, -.25, -.45] });   // rumah meteran tegak, pita keluar ke +x (depan barang)
      const Q = Qb(K.V(0, 1, 0), K.V(1, 0, 0)), a = K.V(xR + .045, Y - .028, .41), e = K.V(Pl.x - .03, .95, .41), ps = []; const L = Math.max(0, e.x - a.x - .06); for (let i = 0; i < N; i++) { const f = i / (N - 1), x = a.x + .03 + L * f; ps.push([x, K.mix(a.y, e.y, f), .41, 0, 0, 0, 1]); }
      return { sisa: s, benda: [[], [], taruh(C, Q), ...ps] }; }, { benda: B }); };

  // 5. Dex menekan bemper dengan satu tangan: badan turun-naik, bemper ikut amblas 3 cm. Berulang 1,2 dtk
  RK.tekanBemper = o => { const K = siap(), T = 1.2, ZB = .34, YB = .53;
    const B = [gk([1.7, .41, .12], '#b9b2a2', 'lambung belakang', { uji: true }), gk([1.8, .26, .3], '#6d6a64', 'bemper', { uji: true, abaikan: 'RightHand' })];
    return rekam(K, T, (t, tr) => { const d = .5 - .5 * Math.cos(2 * PI * t / T), a = .035 * d, s = badan(K, t, { y: .6, turun: tr + .035 * d, z: -.13, condong: .74 + .06 * d, yaw: .12, tapak: { Left: [.17, .02, .3], Right: [-.15, -.04, -.35] }, lutut: [.45, .3, 1] }); tegakkan(K, .75, [.12, .3, .3]); kepala(K, -.05 + .06 * d, .22, .1);
      telapak(K, 'Right', K.V(-.1, YB - a + .004, ZB - .085), K.V(0, -1, .2), K.V(1, 0, .12), { siku: [-1, .25, -.3], lekuk: .3, maju: .07 }); jepitPaha(K, 'Left', .66);
      return { sisa: s, benda: [[0, .735 - a, ZB + .06, 0, 0, 0, 1], [0, .4 - a, ZB + .1, 0, 0, 0, 1]] }; }, { benda: B, jenis: 'siklus' }); };

  const perB = (w = '#b8452f') => [gs([.06, .26], w, 'genggam-per-tebal', { bingkai: 1, uji: true, abaikan: 'Hand' })];
  // 6. Marv berjalan membawa per tebal seperti barang mahal: alasnya di telapak kanan, tangan kiri menjaga sisinya. Berulang
  // rata-rata letak pinggul satu putaran: klip jalan dipusatkan di titik 0, supaya letak alat di meta tetap cocok sesudah dipanggang (panggang-tokoh.cjs memusatkan klip yang meleset > 15 cm)
  const tengahJalan = (R0, T) => { let m = 0; for (let i = 0; i < 24; i++) { const t = T * i / 24; m += R0.pinggulDi(t).z - R0.v * t; } return m / 24; };
  RK.bawaPer = o => { const K = siap(), Ts = 17 / 30, R0 = K.rencanaJalan({ Ts, d: .4, tinggi: .06 }), Z0 = tengahJalan(R0, 2 * Ts);
    const r = K.jalan({ DUR: 2 * Ts, kaki: R0.kaki, meta: { jenis: 'siklus', laju: [0, 0, +(R0.v * 2 * Ts).toFixed(4)], benda: perB() }, geser: t => [0, R0.v * t + Z0], pinggul: t => { const h = R0.pinggulDi(t); return [h.x, h.y, h.z, .05 * sin(t, 2 * Ts), -.02]; },
      atas: t => { const u = t / Ts, k = Math.floor(u), s = k % 2 ? 'Left' : 'Right'; return { tau: K.tauWalk(s, u - k), w: .45, wl: 0 }; },
      sesudah: (t, G) => { const C = pusatPer(K, t, R0, G); kepala(K, .02, -.1 + .05 * sin(t, 2 * Ts), .06); tanganPer(K, C); }, benda: (t, G) => { const C = pusatPer(K, t, R0, G); return [[C.x, C.y, C.z, 0, 0, 0, 1]]; } });
    r.catat = 'lengan kurang ' + (K._kr[0] * 100).toFixed(1) + ' cm'; return r; };
  const pusatPer = (K, t, R0, G) => { const h = R0.pinggulDi(t).sub(G); return K.V(h.x - .03, h.y + .33, h.z + .33); };
  const tanganPer = (K, C) => { telapak(K, 'Right', C.clone().add(K.V(-.01, -.133, .005)), K.V(0, 1, 0), K.V(.55, 0, .85), { siku: [-.8, -1, -.3], lekuk: .35 }); telapak(K, 'Left', C.clone().add(K.V(.064, .03, .0)), K.V(-1, 0, -.1), K.V(-.1, .15, 1), { siku: [1, -.8, -.3], lekuk: .75 }); };

  // 7. Marv berdiri memamerkan per: ditimang naik-turun di telapak kanan, tangan kiri menyapu di sampingnya, kepala miring. Berulang 3 dtk
  RK.pamerPer = o => { const K = siap(), T = 3; return rekam(K, T, (t, tr) => { const u = t / T, tim = .03 * Math.sin(4 * PI * u) * (1 - K.sst(.45, .55, u)) , maju = K.sst(.42, .58, u) * (1 - K.sst(.88, 1, u)), s = badan(K, t, { turun: tr, condong: .02 + .09 * maju, yaw: .12 * maju, tapak: kuda(.1, .04, .2) }); kepala(K, .06 - .04 * maju, .1 * maju, .1 * maju - .04);
      const C = K.V(-.1, 1.12 + tim + .02 * maju, .33 + .06 * maju); telapak(K, 'Right', C.clone().add(K.V(-.01, -.133, .005)), K.V(0, 1, 0), K.V(.45, 0, .9), { siku: [-.8, -1, -.3], lekuk: .35 });
      const P = K.V(.2, .98, .27).lerp(K.V(.17, 1.12 + .05 * Math.sin(6 * PI * u), .36), maju); telapak(K, 'Left', P, K.V(-.5, .85, 0).lerp(K.V(-.75, .6, .1), maju), K.V(-.1, .1, 1), { siku: [1, -1, -.3], pg: 0 });
      return { sisa: s, benda: [[C.x, C.y, C.z, 0, 0, 0, 1]] }; }, { benda: perB(), jenis: 'siklus' }); };

  // 8. Memompa tuas dongkrak-lantai (panjang 1,14 m, poros 13,5 cm dari lantai): dua tangan bertumpuk di ujung tuas, badan ikut menekan. r_tuas.rotation.x = sudut − 0,838. Berulang 1,4 dtk
  const tuas = (K, th, Py, Pz, L) => { const u = K.V(0, Math.sin(th), -Math.cos(th)), P0 = K.V(0, Py, Pz); return { u, di: l => P0.clone().addScaledVector(u, l), c: P0.clone().addScaledVector(u, L / 2) }; };
  const turunNaik = (K, u) => u < .42 ? K.sst(0, .42, u) : 1 - K.sst(.5, 1, u);   // menekan cepat, balik pelan
  RK.pompaDongkrak = o => { const K = siap(), T = 1.4, L = 1.14, PZ = .925, B = [gs([.0195, L], '#8d1f1a', 'tuas dongkrak', { uji: true, abaikan: 'Hand' }), kotak([.24, .12, .5], [0, .08, PZ + .28], '#8d1f1a', { nama: 'badan dongkrak' })];
    return rekam(K, T, (t, tr) => { const d = turunNaik(K, (t % T) / T), th = K.mix(1.1, .9, d), S = tuas(K, th, .135, PZ, L), s = badan(K, t, { turun: tr + .02 + .14 * d, z: -.03 - .15 * d, condong: .24 + .24 * d, tapak: { Left: [.16, .1, .2], Right: [-.16, -.12, -.3] }, lutut: [.3, .25, 1] }); tegakkan(K, .5 * d, [0, .4, .4]); kepala(K, -.16, -.1);
      pegang(K, 'Right', S.di(L - .06), S.u, K.V(0, 0, 1), .0195, { siku: [-1, -.05, 0] }); pegang(K, 'Left', S.di(L - .17), S.u, K.V(0, 0, 1), .0195, { siku: [1, -.05, 0] });
      return { sisa: s, benda: [[S.c.x, S.c.y, S.c.z, ...qArah(S.u)], []] }; }, { benda: B, jenis: 'siklus' }); };

  // 9. Memompa tuas derek-mesin (poros 1,13 m, gagang 64 cm dari poros) dengan tangan kanan, tangan kiri di pinggang, mata ke beban di atas. r_tuas.rotation.x = sudut − 0,203. Berulang 1,6 dtk
  RK.pompaDerek = o => { const K = siap(), T = 1.6, L = .72, PY = 1.13, PZ = .89, B = [gs([.0185, L], '#2c2c2c', 'tuas pompa', { uji: true, abaikan: 'Hand' }), kotak([.1, 2.0, .1], [.088, 1.0, PZ + .06], '#c9a227', { nama: 'tiang derek' })];
    return rekam(K, T, (t, tr) => { const d = turunNaik(K, (t % T) / T), th = K.mix(.2, -.22, d), S = tuas(K, th, PY, PZ, L), s = badan(K, t, { x: .06, turun: tr + .02 + .07 * d, z: -.02 - .02 * d, condong: .06 + .22 * d, guling: -.04 * d, yaw: .14 + .1 * d, tapak: { Left: [.2, .08, .15], Right: [-.1, -.1, -.3] } }); tegakkan(K, .28 * d, [0, .4, .4]); kepala(K, -.32, .05);
      pegang(K, 'Right', S.di(.643), S.u, K.V(.15, -.75, .6), .0185, { siku: [-1, -.35, -.5] }); const h = K.P('Hips').add(K.V(.175, .075, .02)); telapak(K, 'Left', h, K.V(-1, 0, -.25), K.V(-.1, -.55, .8), { siku: [1, 0, -.55], lekuk: .5, pg: 0 });
      return { sisa: s, benda: [[S.c.x, S.c.y, S.c.z, ...qArah(S.u)], []] }; }, { benda: B, jenis: 'siklus' }); };

  const RODA = (o = {}) => [gs([.345, .19], '#2a2a2c', 'roda', { uji: true, abaikan: 'Hand', ...o }), gs([.21, .196], '#a9adb2', 'pelek')], Rz = q(Zy);
  const pegangRoda = (K, C, w = 1, gy = 0) => { for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1; telapak(K, sd, C.clone().add(K.V(sg * .347 * Math.cos(gy), .345 * Math.sin(gy), -.06)), K.V(-sg * Math.cos(gy), -Math.sin(gy), 0), K.V(-sg * .1, 0, 1), { w, siku: [sg, -.35, -.4], lekuk: .7, maju: .06 }); } };
  // 10. Mencopot roda belakang: berlutut dua kaki, dua tangan di sisi ban, digoyang kiri-kanan, lalu ditarik keluar 13 cm. 3,4 dtk
  RK.copotRoda = o => { const K = siap(), DUR = 3.4, Y = .46, B = RODA();
    return rekam(K, DUR, (t) => { const w = 1, k = K.sst(1.7, 2.5, t), g = .06 * Math.sin(2 * PI * (t - .6) / .5) * K.sst(.6, .75, t) * (1 - K.sst(1.6, 1.8, t)), Z = .405 - .115 * k; lutut(K, t, { dua: true, c: K.mix(.4, .14, k) + .3 * Math.abs(g), dz: .13 }); kepala(K, -.1, g * 2);
      const C = K.V(0, Y - .03 * k, Z); K.putar('Spine2', [0, 1, 0], g); pegangRoda(K, C, w, .2); const Q = K.rotY(g * .6).multiply(Zy); return { sisa: 0, benda: [[C.x, C.y, C.z, ...q(Q)], [C.x, C.y, C.z, ...q(Q)]] }; }, { benda: B, tanpaPijak: true }); };

  // 11. Mengangkat roda dari lantai ke depan perut: setengah jongkok, pegang dua sisi, berdiri. 2,8 dtk
  RK.angkatRoda = o => { const K = siap(), DUR = 2.8, B = RODA();
    return rekam(K, DUR, (t, tr) => { const w = K.sst(.02, .5, t), n = K.sst(.75, 1.9, t), jd = K.sst(.03, .58, t), C = K.V(0, K.mix(.345, .89, n), K.mix(.4, .285, n)), s = badan(K, t, { turun: tr, y: K.mix(K.mix(K.pinggulDiam, .47, jd), K.pinggulDiam - .03, n), z: K.mix(K.mix(0, -.13, jd), -.04, n), condong: K.mix(K.mix(0, .88, jd), -.1, n), tapak: { Left: [.18, 0, .35], Right: [-.18, 0, -.35] }, lutut: [.4, .3, 1] });
      tegakkan(K, K.mix(.8 * jd, 0, n), [.1, .3, .3]); kepala(K, .1, .06); pegangRoda(K, C, w, K.mix(.55, 0, n)); return { sisa: s, benda: [[C.x, C.y, C.z, ...Rz], [C.x, C.y, C.z, ...Rz]] }; }, { benda: B }); };

  // 12. Berjalan membawa roda di depan perut, badan condong ke belakang menahan berat. Berulang
  RK.bawaRoda = o => { const K = siap(), Ts = .6, R0 = K.rencanaJalan({ Ts, d: .3, tinggi: .05 }), Z0 = tengahJalan(R0, 2 * Ts), C = (t, G) => { const h = R0.pinggulDi(t).sub(G); return K.V(h.x, h.y + .155 + .006 * sin(t, Ts), h.z + .325); };
    const r = K.jalan({ DUR: 2 * Ts, kaki: R0.kaki, meta: { jenis: 'siklus', laju: [0, 0, +(R0.v * 2 * Ts).toFixed(4)], benda: RODA() }, geser: t => [0, R0.v * t + Z0], pinggul: t => { const h = R0.pinggulDi(t); return [h.x, h.y - .02, h.z, 0, -.12, .03 * sin(t, 2 * Ts)]; }, atas: t => { const u = t / Ts, k = Math.floor(u); return { tau: K.tauWalk(k % 2 ? 'Left' : 'Right', u - k), w: .3, wl: 0 }; },
      sesudah: (t, G) => { kepala(K, .12, .15); pegangRoda(K, C(t, G), 1, 0); }, benda: (t, G) => { const c = C(t, G); return [[c.x, c.y, c.z, ...Rz], [c.x, c.y, c.z, ...Rz]]; } }); r.catat = 'lengan kurang ' + (K._kr[0] * 100).toFixed(1) + ' cm'; return r; };

  // 13. Memasang per di dudukan suspensi: berlutut satu kaki, per diangkat tegak dari bawah, didorong masuk, lalu diputar mengunci. 3,6 dtk
  RK.pasangPer = o => { const K = siap(), DUR = 3.6; return rekam(K, DUR, (t) => { const n = K.sst(.3, 1.3, t), m = K.sst(1.2, 1.9, t), p = .35 * Math.sin(2 * PI * (t - 2) / .8) * K.sst(2, 2.2, t) * (1 - K.sst(3.2, 3.5, t)), tk = .02 * puls(t, [2.0], .1); lutut(K, t, { c: .22 + .14 * m, dz: .02, kiri: .14 }); kepala(K, .1, 0, .08 * m);
      const C = K.V(-.02, K.mix(.52, .6, n) + tk, K.mix(.3, .328, m)), pr = p - .4, pl = p + .4; telapak(K, 'Right', C.clone().add(K.V(-.063 * Math.cos(pr), -.06, .063 * Math.sin(pr))), K.V(1, 0, -Math.sin(pr)), K.V(.1, .1, 1), { siku: [-1, -.7, -.3], lekuk: .8 }); telapak(K, 'Left', C.clone().add(K.V(.063 * Math.cos(pl), .05, -.063 * Math.sin(pl))), K.V(-1, 0, Math.sin(pl)), K.V(-.1, .15, 1), { siku: [1, -.5, -.3], lekuk: .8 });
      return { sisa: 0, benda: [[C.x, C.y, C.z, ...q(K.rotY(p))]] }; }, { benda: perB(), tanpaPijak: true }); };

  // 14. Mengelas jongkok: topeng bergagang di tangan kiri menutup muka, stang las di tangan kanan, ujungnya merayap 8 cm di sambungan besi. Berulang 3 dtk
  RK.mengelas = o => { const K = siap(), T = 3, ZT = .5, B = [kotak([.7, .04, .04], [0, .4, ZT], '#6b6e72', { nama: 'besi siku' }), kotak([.04, .4, .04], [-.3, .2, ZT], '#6b6e72', { nama: 'kaki besi' }), kotak([.04, .4, .04], [.3, .2, ZT], '#6b6e72', { nama: 'kaki besi' }), gs([.018, .18], '#333', 'genggam-stang-las', { bingkai: 1 }), gs([.012, .2], '#b87a3a', 'moncong las', { ganti: 1 }), gs([.019, .15], '#333', 'genggam-topeng-las', { bingkai: 1 }), gk([.24, .33, .05], '#2a2d30', 'topeng', { ganti: 1 }), gk([.11, .056, .02], '#0c2a1c', 'kaca topeng', { ganti: 1 })];
    return rekam(K, T, (t, tr) => { const x = .04 * sin(t, T), an = .004 * Math.sin(2 * PI * t * 2), s = jongkok(K, t, { turun: tr, y: .41, z: -.12, c: .5, l: .17, f: [.1, .15, .15] }); kepala(K, .2, x);
      const uj = K.V(-.01 + x, .426, ZT - .01 + an), a = K.V(.3, -.12, .95).normalize(), z = K.V(0, -1, -.05); z.addScaledVector(a, -z.dot(a)).normalize(); const Q = Qb(a, z), C = uj.clone().addScaledVector(a, -.226).addScaledVector(z, -.16); pegang(K, 'Right', C, a, K.V(.35, -1, 0), .018, { siku: [-1, -.2, -.35] });   // stang las: ujung kawat di (0; 0,226; 0,16) barang
      const qk = K.wq('Head').multiply(K.R.rest.Head.w.clone().invert()), H = K.P('Head'), hd = K.V(0, 0, 1).applyQuaternion(qk), up = K.V(0, 1, 0).applyQuaternion(qk), mk = K.terjauh(/^Head$/, hd).d - H.dot(hd), G = H.clone().addScaledVector(hd, mk + .02).addScaledVector(up, .13 - .27), Qt = Qb(up, hd);   // topeng: kaca 27 cm di atas gagang, setinggi mata
      pegang(K, 'Left', G, up, K.V(-.75, 0, .5), .019, { siku: [1, -.8, .1] });
      const mc = C.clone().addScaledVector(a, .17).addScaledVector(z, .07); return { sisa: s, benda: [[], [], [], taruh(C, Q), [mc.x, mc.y, mc.z, ...qArah(a.clone().add(z.clone().multiplyScalar(.7)))], taruh(G, Qt), taruh(G, Qt, [0, .22, .03]), taruh(G, Qt, [0, .27, .05])] }; }, { benda: B, jenis: 'siklus' }); };

  const OVEN = (o = {}) => gk([1.24, 1.37, .53], '#b4583a', 'oven', { uji: true, abaikan: 'Hand', ...o });
  // 15. Menuntun oven yang tergantung (dasarnya 1 m di atas lantai): berjalan pelan, dua telapak menahan sisinya. Berulang
  RK.tuntunOven = o => { const K = siap(), Ts = .8, R0 = K.rencanaJalan({ Ts, d: .22, tinggi: .055 }), Z0 = tengahJalan(R0, 2 * Ts), ZF = R0.pinggulDi(.4).z - R0.v * .4 - Z0 + .4, ay = t => .012 * sin(t, 2 * Ts);
    const r = K.jalan({ DUR: 2 * Ts, kaki: R0.kaki, meta: { jenis: 'siklus', laju: [0, 0, +(R0.v * 2 * Ts).toFixed(4)], benda: [OVEN()] }, geser: t => [0, R0.v * t + Z0], pinggul: t => { const h = R0.pinggulDi(t); return [h.x, h.y, h.z, 0, .12]; }, atas: t => { const u = t / Ts, k = Math.floor(u); return { tau: K.tauWalk(k % 2 ? 'Left' : 'Right', u - k), w: .35, wl: 0 }; },
      sesudah: (t, G) => { kepala(K, -.28, .1 * sin(t, 2 * Ts)); for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1; telapak(K, sd, K.V(sg * .2, 1.13 + .01 * sg, ZF + ay(t)), K.V(0, 0, 1), K.V(-sg * .2, 1, 0), { siku: [sg, -.9, -.2], lekuk: .1 }); } }, benda: t => [[0, 1.0 + .685, ZF + .265 + ay(t), 0, 0, 0, 1]] }); r.catat = 'lengan kurang ' + (K._kr[0] * 100).toFixed(1) + ' cm'; return r; };

  // 16. Mengarahkan oven turun ke bagasi: dua telapak di sisinya mengikuti turun 40 cm, lalu tersentak waktu mendarat dan mobil amblas. 4 dtk
  RK.turunkanOven = o => { const K = siap(), DUR = 4, Y = t => 1.0 - .42 * K.hermite([[0, 0], [.3, .02], [2.7, 1], [4, 1]], 1, t), am = t => .07 * K.sst(2.62, 2.8, t) - .02 * Math.exp(-(t - 2.8) * 4) * Math.sin((t - 2.8) * 16) * (t > 2.8 ? 1 : 0);
    const B = [OVEN()]; return rekam(K, DUR, (t, tr) => { const n = K.sst(.3, 2.7, t), j = puls(t, [2.78], .09), s = badan(K, t, { turun: tr + .02 + .15 * n + .03 * j, z: -.02 - .012 * j + .03 * n, condong: .1 - .05 * n - .01 * j, tapak: kuda(.17, .1) }); kepala(K, -.25 + .02 * n, .4 * n + .05 * sin(t, 2)); const y = Y(t) - am(t);
      for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1; telapak(K, sd, K.V(sg * .2, y + K.mix(.18, .39, n), .39), K.V(0, 0, 1), K.V(-sg * .2, 1, 0), { siku: [sg, -.9, -.2], lekuk: .1 }); } return { sisa: s, benda: [[0, y + .685, .655, 0, 0, 0, 1]] }; }, { benda: B }); };

  // 17. Berdiri di bawah oven, menengadah melongo, tangan setengah terangkat menunjuk ke atas sebentar. Berulang 4 dtk
  RK.lihatAtas = o => { const K = siap(), T = 4; return rekam(K, T, (t, tr) => { const s = badan(K, t, { turun: tr, condong: -.07, tapak: kuda(.09, .02, .2) }); kepala(K, -.55 + .03 * sin(t, T), .16 * sin(t, T), .05 * sin(t, T, .2)); K.putar('Spine2', [1, 0, 0], -.06); return s; }, { jenis: 'siklus' }); };

  // 18. Menarik teman ke belakang: _a (Lou) memegang dua bahu _b dari belakang lalu menyeretnya mundur tiga langkah; _b terhuyung. 3 dtk
  RK.tarikTeman = o => { const K = siap(), b = o.peran === 'b', J = .62, DUR = 3.2, lb = K.lebarKaki * 1.15, D = .27, Ts = .33, A0 = b ? .72 : .66, L = { Left: [], Right: [] }, zo = b ? J : 0, awal = { Left: { x: lb, z: zo, yaw: 0 }, Right: { x: -lb, z: zo - (b ? 0 : .06), yaw: 0 } };
    const urut = ['Right', 'Left', 'Right', 'Left', 'Right']; urut.forEach((s, i) => { const z = i === 4 ? zo - D * 4 : zo - D * (i + 1); L[s].push({ t0: A0 + i * Ts, t1: A0 + i * Ts + .28, ke: { x: awal[s].x, z, yaw: 0 }, jenis: 'mundur', tinggi: b ? .06 : .045 }); });
    const kaki = { Left: K.langkah('Left', awal.Left, L.Left), Right: K.langkah('Right', awal.Right, L.Right) }, tg = K.tengah(kaki, 2 * Ts), tar = t => K.sst(.5, .8, t) * (1 - K.sst(2.1, 2.6, t));
    const zB = t => { const c = {}; return 0; };
    return rekam(K, DUR, (t, tr) => { const c = tg(t), w = K.sst(.1, .5, t) * (1 - K.sst(2.5, 2.95, t)), p = tar(t); K.terap(K.siklus('tripo:idle', t + (b ? 1.4 : 0)), n => K.ATAS.test(n));
      K.pinggul([c[0], K.pinggulDiam - tr - .02 - .03 * p, c[1] + K._hz0 - (b ? .05 : .02) * p], 0, b ? -.2 * p : -.08 * p + .22 * w * (1 - p)); let s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.pijak(sd, kaki[sd](t)));
      if (b) { const at = 1 - K.sst(.12, .4, t); kepala(K, -.5 * at + .18 * p, 0); for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, S = K.P(sd + 'Arm'); if (p > 0) telapak(K, sd, S.clone().add(K.V(sg * (.2 + .04 * Math.sin(t * 11 + sg)), .05 + .07 * Math.sin(t * 9 + sg), .22)), K.V(-sg * .2, -.4, 1), K.V(sg * .3, 1, .4), { w: p, siku: [sg, -.6, .1], pg: 0 }); } K.pg = null; }
      else { kepala(K, -.12 * w, .12 * w, .1 * w); // bahu _b: rencana kaki _b sama, digeser J dan sedikit terlambat
        const zb = c[1] + J - .09 * p; for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1; telapak(K, sd, K.V(sg * .155, 1.185 - .03 * p, zb - .1 - .04 * p), K.V(-sg * .15, -1, .25), K.V(-sg * .05, -.1, 1), { w, siku: [sg, -.7, -.3], lekuk: 1, pg: 0 }); } K.pg = null; }
      return s; }, b ? {} : { pasangan: 'tripo:tarik_teman_b', sentuh: 'Hand|ForeArm' }); };

  // 19. Mengencangkan baut klem rangka-bagasi dari belakang mobil: kunci momen di atas bibir bagasi, soketnya disambung batang 33 cm ke baut (0; 0,637; ZB+0,24) di sisi kanan mobil; tangan kanan menarik searah jarum jam sampai KLIK lalu balik, tangan kiri menekan kepala kunci. Berulang 1,8 dtk (KLIK di 0,95)
  RK.kencangMomen = o => { const K = siap(), T = 1.8, ZB = .34, BT = K.V(0, .637, ZB + .24), Y = 1.04, R = .372, B = [...buntut(ZB), kotak([.6, .49, .53], [.37, .752, ZB + .4], '#8a5a44', { nama: 'kaki oven' }), kotak([.65, .04, .73], [.345, 1.017, ZB + .4], '#a39a8c', { nama: 'meja oven' }), gs([.013, .3], '#b9bdc2', 'batang kunci', { ganti: 1 }), gs([.016, .14], '#c23b2a', 'genggam-kunci-momen', { bingkai: 1 }), gs([.0095, Y - .06 - .637], '#8a8d90', 'batang sambungan soket')];
    return rekam(K, T, (t, tr) => { const u = t / T, k = u < .53 ? K.sst(0, .53, u) * .97 + .03 * K.sst(.5, .53, u) : 1 - K.sst(.62, 1, u), ph = K.mix(1.05, .42, k), kl = puls(t, [.97], .03), a = K.V(Math.sin(ph), 0, Math.cos(ph)), H = K.V(BT.x, Y, BT.z), C = H.clone().addScaledVector(a, -R), s = badan(K, t, { turun: tr + .05, z: .01 - .02 * k, condong: .52 - .05 * k + .015 * kl, yaw: -.12 + .16 * k, tapak: kuda(.17, .07) }); tegakkan(K, .5, [0, .4, .4]); kepala(K, .1, -.05);
      pegang(K, 'Right', C, a, K.V(.6, -.75, 0), .016, { siku: [-1, -.2, -.45] }); telapak(K, 'Left', H.clone().addScaledVector(a, -.075).add(K.V(0, .016, 0)), K.V(0, -1, .05), K.V(-.2, -.08, 1), { siku: [1, .2, -.35], lekuk: .4, maju: .07 });
      const Q = Qb(a, K.V(0, -1, 0)), m = C.clone().addScaledVector(a, .21); return { sisa: s, benda: [[], [], [], [], [m.x, m.y, m.z, ...qArah(a)], taruh(C, Q), [BT.x, (Y - .06 + .637) / 2, BT.z, 0, 0, 0, 1]] }; }, { benda: B, jenis: 'siklus' }); };

  // 20. Rico membungkuk melihat buntut mobil yang amblas: dua tangan di lutut, kepala miring menengok ke kiri dan kanan. 4,5 dtk, berakhir ditahan
  RK.lihatBuntut = o => { const K = siap(), DUR = 4.5; return rekam(K, DUR, (t, tr) => { const w = K.sst(.2, 1.1, t), m = K.sst(1.3, 1.9, t) * (1 - K.sst(2.4, 3, t)), n = K.sst(2.4, 3, t), s = badan(K, t, { turun: tr, y: K.mix(K.pinggulDiam, .665, w), z: -.12 * w, condong: .78 * w, tapak: { Left: [.13, .02, .25], Right: [-.13, -.02, -.25] }, lutut: [.3, .2, 1] }); tegakkan(K, .8 * w, [.15, .35, .4]); kepala(K, .05, .25 * m - .25 * n, .22 * m - .2 * n);
      for (const sd of ['Left', 'Right']) if (w > .3) jepitPaha(K, sd, .66, K.sst(.3, 1, w)); K.pg = null; return s; }, {}); };

  // 21. Duduk di bangku (45 cm) bicara ke kamera: tangan kanan menekankan kata, tangan kiri di paha, badan condong sedikit. Berulang 4 dtk
  RK.wawancara = o => { const K = siap(), T = 4, SH = .45, ZS = -.27, lb = K.lebarKaki * 1.9, F = { Left: K.tapak('Left', lb, .03, .2), Right: K.tapak('Right', -lb, -.01, -.2) }; let ys = SH + .1;
    const pose = (t, c) => { K.terap(K.campur(K.siklus('tripo:idle', t), K.pose('tripo:sit', 0), n => K.LENGAN.test(n) ? 0 : .4, n => K.ATAS.test(n))); K.pinggul([0, ys, ZS], 0, .05); K.putar('Spine1', [1, 0, 0], c); for (const sd of ['Left', 'Right']) K.kaki(sd, F[sd].p, { yaw: F[sd].yaw, a: F[sd].a, lutut: [(sd === 'Left' ? 1 : -1) * .35, .3, 1] }); };
    for (let u = 0; u < 4; u++) { pose(0, .08); ys += SH + .004 - K.terendah(/^(Hips|Spine|LeftUpLeg|RightUpLeg|LeftLeg|RightLeg)$/, P => P.z < ZS + .15 && P.z > ZS - .25 && Math.abs(P.x) < .23); }
    const bangku = [kotak([.9, .05, .34], [0, SH - .025, ZS - .02], '#6b4a2b', { nama: 'bangku' }), kotak([.05, SH - .05, .3], [-.4, (SH - .05) / 2, ZS - .02], '#5a3d22', { nama: 'kaki bangku' }), kotak([.05, SH - .05, .3], [.4, (SH - .05) / 2, ZS - .02], '#5a3d22', { nama: 'kaki bangku' })];
    return rekam(K, T, t => { const e = puls(t, [.55, 1.15, 2.3], .13), buka = K.sst(2.5, 2.9, t) * (1 - K.sst(3.4, 3.95, t)); pose(t, .1 + .04 * e); kepala(K, -.08 + .09 * e, .07 * sin(t, T) , .06 * buka); jepitPaha(K, 'Left', .6, 1 - buka);
      const S = K.P('RightArm'); telapak(K, 'Right', K.V(S.x + .02 - .08 * buka, S.y - .1 - .07 * e - .02 * buka, S.z + .26 + .03 * e), K.V(.8, .55 + .3 * buka, 0), K.V(.15, .35 - .3 * buka, 1), { siku: [-.9, -1, -.2], lekuk: .35, pg: 0 });
      if (buka > 0) { const Sl = K.P('LeftArm'); telapak(K, 'Left', K.V(Sl.x + .06, Sl.y - .13, Sl.z + .26), K.V(-.55, .85, 0), K.V(-.05, .05, 1), { w: buka, siku: [.9, -1, -.2], lekuk: .3, pg: 0 }); } K.pg = null; return 0; }, { benda: bangku, jenis: 'siklus', tanpaPijak: true}); };

  const bagasi = ZB => [...buntut(ZB)];
  // 22. Menyemprot sabun ke selang gas di balik bibir bagasi (0,04; 0,93; ZB+0,065): botol di tangan kanan, pelatuk ditekan tiga kali, tangan kiri di bibir bagasi, kepala mendekat mencari gelembung. Berulang 2,4 dtk
  RK.semprotSabun = o => { const K = siap(), T = 2.4, ZB = .5, B = [...bagasi(ZB), gs([.019, .05], '#e8eef0', 'genggam-botol-semprot', { bingkai: 1 }), gs([.043, .18], '#9fd3e0', 'badan botol', { ganti: 1 }), gk([.028, .04, .1], '#d23a2e', 'kepala semprot', { ganti: 1 }), gs([.01, .16], '#1c1c1e', 'selang gas')];
    return rekam(K, T, (t, tr) => { const e = puls(t, [.3, .65, 1.0], .06), li = K.sst(1.2, 1.6, t) * (1 - K.sst(2.0, 2.35, t)), s = badan(K, t, { turun: tr + .05, z: -.02, condong: .4 + .1 * li, yaw: .08, tapak: kuda(.16, .1) }); tegakkan(K, .4, [0, .35, .35]); kepala(K, .08, .02, .1 * li);
      const C = K.V(-.08, .985 + .02 * li, .36 - .008 * e), a = K.V(0, 1, .42 - .06 * e).normalize(), d = K.V(.2, -.42, 1), Q = Qb(a, d); pegang(K, 'Right', C, a, d, .019 - .002 * e, { siku: [-1, -.7, -.3] }); telapak(K, 'Left', K.V(.22, .964, ZB + .03), K.V(0, -1, 0), K.V(.1, 0, 1), { siku: [1, -.4, -.4], lekuk: .2, jempol: .75 });
      return { sisa: s, benda: [[], [], taruh(C, Q), taruh(C, Q, [0, -.1, 0]), taruh(C, Q, [0, .048, .013]), [.04, .93, ZB + .15, 0, 0, Math.SQRT1_2, Math.SQRT1_2]] }; }, { benda: B, jenis: 'siklus' }); };

  // 23. Menjepit kabel aki ke terminal oven, dari samping mobil: jepit merah (kiri) dulu, lalu jepit hitam (kanan); tersentak kecil waktu tersambung. 3,2 dtk, berakhir ditahan
  RK.jepitAki = o => { const K = siap(), DUR = 3.2, ZB = .25, KT = { Left: K.V(.0275, 1.115, ZB + .35), Right: K.V(-.0275, 1.115, ZB + .35) }, B = [...sisi(ZB), kotak([.66, .035, .3], [0, 1.02, ZB + .43], '#9a8f80', { nama: 'meja oven' }), kotak([.1, .05, .06], [0, 1.065, ZB + .35], '#2a2a2c', { nama: 'dudukan terminal', uji: false }), gs([.02, .1], '#c2261d', 'genggam-jepit-aki-merah', { bingkai: 1 }), gs([.014, .06], '#d8a08a', 'moncong merah', { ganti: 1 }), gs([.02, .1], '#1c1c1e', 'genggam-jepit-aki-hitam', { bingkai: 1 }), gs([.014, .06], '#77787c', 'moncong hitam', { ganti: 1 })];
    return rekam(K, DUR, (t, tr) => { const m = { Left: K.sst(.4, 1.1, t), Right: K.sst(1.6, 2.3, t) }, kej = puls(t, [2.36], .06), s = badan(K, t, { turun: tr + .005, z: .01 - .02 * kej, condong: .54 + .03 * m.Right - .02 * kej, tapak: kuda(.15, .05) }); tegakkan(K, .5, [0, .4, .4]); kepala(K, .06 - .1 * kej, K.mix(.1, -.1, K.sst(1.2, 1.7, t))); const out = [];
      ['Left', 'Right'].forEach(sd => { const sg = sd === 'Left' ? 1 : -1, a = K.V(-sg * .3, .02, .95).normalize(), E = KT[sd].clone().addScaledVector(a, -.115), C = K.V(sg * .16, 1.12, .44).lerp(E, m[sd]), Q = Qb(a, K.V(0, 1, 0)); C.y += .03 * Math.sin(PI * m[sd]); pegang(K, sd, C, a, K.V(-sg * .8, -.5, 0), .02, { siku: [sg, .35, -.2] }); const mc = C.clone().addScaledVector(a, .085); out.push(taruh(C, Q), [mc.x, mc.y, mc.z, ...qArah(a)]); });
      return { sisa: s, benda: [[], [], [], ...out] }; }, { benda: B }); };

  // 24. Menekan tombol pemantik oven di bagasi: tangan maju ragu-ragu, berhenti sebentar, lalu ditekan. 2,2 dtk (tertekan di 1,55), berakhir ditahan
  RK.tekanTombol = o => { const K = siap(), DUR = 2.2, ZB = .6, ZT = ZB - .02, B = [...bagasi(ZB), gk([.05, .03, .05], '#c2261d', 'tombol'), kotak([.17, .22, .12], [-.05, 1.177, ZT + .09], '#8f9498', { nama: 'kotak kontrol', uji: false })];
    return rekam(K, DUR, (t, tr) => { const w = K.sst(.1, .7, t), m = K.sst(1.35, 1.55, t), s = badan(K, t, { turun: tr + .02, z: -.03 + .02 * m, condong: .1 + .1 * m, tapak: kuda(.13, .05) }); kepala(K, .04, -.12 + .1 * m, -.1 * w * (1 - m)); const P = K.V(-.05, 1.147 + .015 * (1 - m), K.mix(.5, ZT - .002, m)), w2 = K.sst(.35, .85, t), A = K.V(-.17, .95, .16).lerp(K.V(-.16, 1.13, .26), w).lerp(P, w2);
      telapak(K, 'Right', A, K.V(0, -1, .05), K.V(.12, .05, 1), { w, siku: [-1, -.35, -.3], maju: .2, tebal: .0, lekuk: 0, pg: w });
      const S = K.P('LeftArm'); telapak(K, 'Left', S.clone().add(K.V(.1, -.02, .22)), K.V(-.1, .1, 1), K.V(-.1, 1, .1), { w: w, siku: [1, -.9, -.1], pg: 0 });
      return { sisa: s, benda: [[], [], [-.05, 1.147, ZT + .02 + .008 * m, 0, 0, 0, 1], []] }; }, { benda: B }); };

  // 25. Terkejut kena semburan: badan tersentak, dua lengan menutup muka, mundur dua langkah, lengan turun lagi. 2,8 dtk
  RK.kagetSemburan = o => { const K = siap(), DUR = 2.8, lb = K.lebarKaki * 1.1, kaki = { Right: K.langkah('Right', { x: -lb, z: 0, yaw: 0 }, [{ t0: .22, t1: .5, ke: { x: -lb - .03, z: -.3, yaw: -.15 }, jenis: 'mundur', tinggi: .06 }]), Left: K.langkah('Left', { x: lb, z: 0, yaw: 0 }, [{ t0: .52, t1: .8, ke: { x: lb + .03, z: -.36, yaw: .15 }, jenis: 'mundur', tinggi: .06 }]) }, tg = K.tengah(kaki, .5);
    return rekam(K, DUR, (t, tr) => { const c = tg(t), a = K.sst(.03, .22, t), l = K.sst(1.5, 2.3, t), w = a * (1 - l); K.terap(K.siklus('tripo:idle', t), n => K.ATAS.test(n)); K.pinggul([c[0], K.pinggulDiam - tr - .02 - .06 * w, c[1] + K._hz0 - .03 * w], .12 * w, -.24 * a * (1 - K.sst(.8, 1.5, t))); kepala(K, .18 * w, .25 * w + .1 * l * Math.sin((t - 1.5) * 7) * (1 - K.sst(2.3, 2.7, t)), 0); let s = 0; for (const sd of ['Left', 'Right']) s = Math.max(s, K.pijak(sd, kaki[sd](t)));
      if (w > 0) { const H = K.P('Head'), hy = K.V(Math.sin(.35 * w), 0, Math.cos(.35 * w)); for (const sd of ['Left', 'Right']) { const sg = sd === 'Left' ? 1 : -1, sp = K.V(hy.z, 0, -hy.x), P = H.clone().addScaledVector(hy, .3).addScaledVector(sp, sg * .075).add(K.V(0, sg > 0 ? .1 : .02, 0)); telapak(K, sd, P, hy.clone().add(K.V(-sg * .1, 0, 0)), K.V(-sg * .35, 1, -.05), { w, siku: [sg * .9, -1, .3], pg: 0 }); } K.pg = null; } return s; }, {}); };

  // 26. Bengong menatap mobil mati: bahu jatuh, lengan menggantung, kepala maju dan miring pelan. Berulang 4 dtk
  RK.bengong = o => { const K = siap(), T = 4; return rekam(K, T, (t, tr) => { const s = badan(K, t, { turun: tr + .01, condong: .05, tapak: kuda(.09, .015, .18) }); K.putar('Spine1', [1, 0, 0], .07); K.putar('Spine2', [1, 0, 0], .1); K.putar('LeftShoulder', [0, 0, 1], -.1); K.putar('RightShoulder', [0, 0, 1], .1); kepala(K, -.12 + .02 * sin(t, T), .03 * sin(t, T, .3), .1 * sin(t, T)); return s; }, { jenis: 'siklus' }); };
})();
