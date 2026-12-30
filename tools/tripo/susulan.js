/* Follow through (gerak susulan) di atas rekaman tulang dunia: rambut berayun seperti pegas, kepala dan tangan yang bebas sedikit terlambat dari badan.
   Dihitung waktu memanggang, jadi pemutarannya tetap cuma bergantung pada t. Klip berulang dihitung tiga putaran dan putaran terakhir yang dipakai: sambungannya mulus.
     YTSusulan(THREE, {tl, inv, k?}, {n, fps, siklus, p: Float64 n×nb×3 (meter), q: n×nb×4, bebas: (sisi, i) => 0..1}) → ubah p, q di tempat; kembalikan ayunan terbesar (derajat) */
(function (root) {
  const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  root.YTSusulan = function (THREE, D, K, o = {}) {
    const { tl, inv } = D, nb = K.nb, N = K.n, V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), ix = n => tl.indexOf(n), P = (i, j) => V().fromArray(K.p, (i * nb + j) * 3), G = (i, j) => Q().fromArray(K.q, (i * nb + j) * 4), SUB = 8, dt = 1 / K.fps / SUB, hasil = {};
    const simpan = (i, j, p, q) => { p.toArray(K.p, (i * nb + j) * 3); q.toArray(K.q, (i * nb + j) * 4); };
    const asal = j => V().setFromMatrixPosition(new THREE.Matrix4().copy(inv[j]).invert()), putaran = K.siklus ? 3 : 1, L = N * putaran;
    // putar serombongan tulang di frame i mengelilingi titik c
    const putar = (i, js, c, q) => { for (const j of js) simpan(i, j, P(i, j).sub(c).applyQuaternion(q).add(c), q.clone().multiply(G(i, j))); };
    // pegas putaran: vektor sudut e tertinggal dari target, kaku w (rad/dtk), redam z
    const pegasPutar = (tuju, w, z) => { const e = V(), v = V(), out = Array.from({ length: N }, V), lalu = Q().copy(tuju(0)), a = V();
      for (let f = 0; f < L; f++) { const i = f % N, q = tuju(i); if (f) { const d = lalu.clone().multiply(q.clone().invert()); if (d.w < 0) d.set(-d.x, -d.y, -d.z, -d.w); const s = Math.hypot(d.x, d.y, d.z), an = 2 * Math.atan2(s, d.w); a.set(d.x, d.y, d.z).multiplyScalar(s > 1e-9 ? an / s : 0);
          for (let k = 0; k < SUB; k++) { e.addScaledVector(a, 1 / SUB); v.addScaledVector(e, -w * w * dt).multiplyScalar(Math.exp(-2 * z * w * dt)); e.addScaledVector(v, dt); } } lalu.copy(q); if (f >= L - N) out[i].copy(e); } return out; };
    const kep = ix('Head'), RB = tl.map((n, j) => /^Rambut/.test(n) ? j : -1).filter(j => j >= 0), dada = ix('Spine2') >= 0 ? ix('Spine2') : ix('Spine1'), halus = (e, maks) => { const l = e.length(); return l > 1e-6 ? e.multiplyScalar(maks * Math.tanh(l / maks) / l) : e; }, qv = e => { const l = e.length(); return l > 1e-7 ? Q().setFromAxisAngle(e.clone().divideScalar(l), l) : Q(); };
    const jepitUjung = i => K.siklus ? 1 : sst(0, .12, i / K.fps);
    if (o.kepala !== 0) { const E = pegasPutar(i => G(i, dada), 2 * Math.PI * 3.2, .55), ikut = [kep, ix('HeadTop_End'), ...RB].filter(j => j >= 0); let mk = 0;
      for (let i = 0; i < N; i++) { const c = P(i, kep), dekat = Math.min(...['Left', 'Right'].map(s => P(i, ix(s + 'Hand')).distanceTo(c))), e = halus(E[i].multiplyScalar(.55 * (o.kepala || 1) * sst(.24, .4, dekat) * jepitUjung(i)), .075); mk = Math.max(mk, e.length()); putar(i, ikut, c, qv(e)); } hasil.kepala = mk; }
    for (const s of ['Left', 'Right']) { const h = ix(s + 'Hand'), f = ix(s + 'ForeArm'), l = ix((s === 'Left' ? 'Right' : 'Left') + 'Hand'), js = tl.map((n, j) => n.startsWith(s + 'Hand') ? j : -1).filter(j => j >= 0), E = pegasPutar(i => G(i, f), 2 * Math.PI * 4.2, .5); let mk = 0;
      for (let i = 0; i < N; i++) { const c = P(i, h), w = (K.bebas ? K.bebas(s, i) : 1) * sst(.16, .3, c.distanceTo(P(i, l))) * sst(.22, .36, c.distanceTo(P(i, kep))) * sst(.12, .25, c.y) * jepitUjung(i), e = halus(E[i].multiplyScalar(.6 * w), .2); mk = Math.max(mk, e.length()); if (e.length() > 1e-4) putar(i, js, c, qv(e)); } hasil['tangan' + s] = mk; }
    // rambut: ujungnya titik bermassa di pegas; kelembaman dari gerak kepala di dunia
    if (RB.length) { const pk = asal(kep), arah = { RambutDepan: [.02, -.04, .11], RambutAtas: [0, .08, .02], RambutKiri: [.10, -.05, 0], RambutKanan: [-.10, -.05, 0], RambutBelakang: [0, -.08, -.08] }; let mk = 0;
      for (const j of RB) { const a = V().fromArray((D.arahRambut || arah)[tl[j]]), qi = Q().setFromRotationMatrix(new THREE.Matrix4().copy(inv[kep]).invert()).invert(), W = 2 * Math.PI * (/Atas|Depan/.test(tl[j]) ? 3 : 3.5), z = .22, x = V(), v = V(), T0 = i => a.clone().applyQuaternion(qi).applyQuaternion(G(i, kep)).add(P(i, j)), maju = V(), F = V(); let lalu = T0(0); x.copy(lalu);
        const out = []; for (let f = 0; f < L; f++) { const i = f % N, t = T0(i); if (f && !i) { maju.copy(t).sub(lalu); x.add(maju); lalu = t.clone(); } /* klip berulang yang maju: loncatan sambungan dibuang */
          for (let k = 1; k <= SUB && f; k++) { F.lerpVectors(lalu, t, k / SUB).sub(x).multiplyScalar(W * W * dt); v.add(F).multiplyScalar(Math.exp(-2 * z * W * dt)); x.addScaledVector(v, dt); if (x.distanceTo(t) > .25) { x.copy(t); v.set(0, 0, 0); } } lalu = t; if (f >= L - N) out[i] = x.clone(); }
        for (let i = 0; i < N; i++) { const c = P(i, j), d0 = T0(i).sub(c).normalize(), d1 = out[i].sub(c).normalize(), e = V().crossVectors(d0, d1), an = Math.atan2(e.length(), d0.dot(d1)); if (an < 1e-4) continue; const w = .21 * Math.tanh(an * .65 / .21) * jepitUjung(i); mk = Math.max(mk, w); putar(i, [j], c, Q().setFromAxisAngle(e.normalize(), w)); } } hasil.rambut = mk; }
    for (const n in hasil) hasil[n] = +(hasil[n] * 180 / Math.PI).toFixed(1); return hasil; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
