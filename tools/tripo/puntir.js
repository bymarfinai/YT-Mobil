/* Luruskan puntiran lengan di atas rekaman tulang dunia (dipakai waktu memanggang, opsi klip {puntir: 1}); klip aslinya tidak berubah.
   Telapak yang dipaksa menghadap jauh dari posisi enaknya membuat kulit lengan bawah terperas. Di sini puntiran hasta (0 = telapak ke depan dengan lengan turun, 90 = jempol ke depan, 180 = habis) dibatasi halus:
     1. separuh kelebihannya dipindah ke bahu: siku diayun keluar atau ke dalam mengelilingi garis bahu–pergelangan (pergelangan tetap di tempatnya);
     2. sisanya dikurangi dengan memutar telapak; lengan bawah mengikuti separuhnya supaya kulitnya membagi rata;
     3. tekukan samping pergelangan dibatasi 36 derajat.
   Batasnya lengkung (bukan dipotong), jadi tidak ada sentakan. YTPuntir(THREE, {tl, inv}, {n, p, q, nb}, {atas, sisa, ayun, tekuk}) → ubah p, q di tempat */
(function (root) {
  const DR = Math.PI / 180, sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  root.YTPuntir = function (THREE, D, K, o = {}) {
    const { tl, inv } = D, nb = K.nb, N = K.n, atas = o.atas ?? 92, sisa = o.sisa ?? 26, maksAyun = (o.ayun ?? 26) * DR, V = (...a) => new THREE.Vector3(...a), Q = () => new THREE.Quaternion(), ix = n => tl.indexOf(n), P = (i, j) => V().fromArray(K.p, (i * nb + j) * 3), G = (i, j) => Q().fromArray(K.q, (i * nb + j) * 4);
    const bind = j => { const m = new THREE.Matrix4().copy(inv[j]).invert(), p = V(), q = Q(), s = V(); m.decompose(p, q, s); return { p, qi: q.invert() }; }, putar = (i, js, c, q) => { for (const j of js) { P(i, j).sub(c).applyQuaternion(q).add(c).toArray(K.p, (i * nb + j) * 3); q.clone().multiply(G(i, j)).toArray(K.q, (i * nb + j) * 4); } };
    const pj = (v, ax) => v.clone().addScaledVector(ax, -v.dot(ax)).normalize(), sudut = (x, y, ax) => Math.atan2(x.clone().cross(y).dot(ax), x.dot(y)), lunak = (h, b, s) => h > b ? b + s * (1 - Math.exp(-(h - b) / s)) : h, hasil = {};
    const dp = bind(ix('LeftToeBase')).p.sub(bind(ix('LeftFoot')).p).setY(0).normalize();
    for (const s of ['Left', 'Right']) { const g = s === 'Left' ? 1 : -1, [A, F, H, X1, P1, M1] = ['Arm', 'ForeArm', 'Hand', 'HandIndex1', 'HandPinky1', 'HandMiddle1'].map(n => ix(s + n)), b = [A, F, H, X1, P1, M1].map(bind), jt = tl.map((n, j) => n.startsWith(s + 'Hand') ? j : -1).filter(j => j >= 0);
      const sa = b[1].p.clone().sub(b[0].p).normalize(), sf = b[2].p.clone().sub(b[1].p).normalize(), h0 = sa.clone().cross(dp).normalize(), hf0 = pj(h0, sf), Dq = (i, j, k) => G(i, j).multiply(b[k].qi);
      /* puntiran hasta: dari engsel siku ke telapak. Siku hampir lurus: engselnya diambil dari gulungan lengan atas */
      const hasta = i => { const S = P(i, A), E = P(i, F), W = P(i, H), a = E.clone().sub(S).normalize(), d = W.clone().sub(E).normalize(), hT = pj(h0.clone().applyQuaternion(Dq(i, A, 0)), a), c = a.clone().cross(d), sn = c.length(), w = sst(8, 25, Math.atan2(sn, a.dot(d)) / DR); c.divideScalar(sn || 1);
        const hN = hT.applyAxisAngle(a, w ? sudut(hT, c, a) * w : 0), hb = pj(hN, d), qh = Dq(i, H, 2), ut = sf.clone().applyQuaternion(qh), lurus = Q().setFromUnitVectors(ut, d), hh = pj(hf0.clone().applyQuaternion(qh).applyQuaternion(lurus), d); let T = sudut(hb, hh, d) * g / DR; if (T < -90) T += 360; return { T, S, E, W, d }; };
      const ayun = (i, f) => { const h = hasta(i), u = h.W.clone().sub(h.S).normalize(), q = Q().setFromAxisAngle(u, f); putar(i, [A, F], h.S, q); };
      if (o.tekuk) for (let i = 0; i < N; i++) { const S = P(i, A), E = P(i, F), W = P(i, H), a = E.clone().sub(S).normalize(), d = W.sub(E).normalize(), c = a.clone().cross(d), th = Math.atan2(c.length(), a.dot(d)) / DR, r = th - lunak(th, o.tekuk - 12, 12); if (r > .01) putar(i, [F, ...jt], E, Q().setFromAxisAngle(c.normalize(), -r * DR)); }   /* tekuk: siku paling menekuk sekian derajat (lengan tebal, baju ikut terjepit) */
      /* arah ayun siku: dipilih sekali per klip, di frame yang paling terpuntir */
      let im = 0, hm = -999; const awal = []; for (let i = 0; i < N; i++) { const h = hasta(i).T; awal.push(h); if (h > hm) { hm = h; im = i; } } 
      const sp = K.p.slice(im * nb * 3, (im + 1) * nb * 3), sq = K.q.slice(im * nb * 4, (im + 1) * nb * 4), coba = [1, -1].map(x => { ayun(im, x * .2); const h = hasta(im).T; K.p.set(sp, im * nb * 3); K.q.set(sq, im * nb * 4); return h; }), arah = coba[0] < coba[1] ? 1 : -1; let akhir = -999;
      for (let i = 0; i < N; i++) { const e = awal[i] - lunak(awal[i], atas, sisa); if (e > .01) { ayun(i, arah * maksAyun * Math.tanh(e * .5 * DR / maksAyun)); const h = hasta(i), r = h.T - lunak(awal[i], atas, sisa); if (r > 0) { const q = Q().setFromAxisAngle(h.d, -g * r * DR); putar(i, [F], h.E, Q().setFromAxisAngle(h.d, -g * r * DR * .5)); putar(i, jt, h.W, q); } }
        /* tekukan samping pergelangan */
        const f = P(i, M1).sub(P(i, H)).normalize(), jp = pj(P(i, X1).sub(P(i, P1)), f), d = P(i, H).sub(P(i, F)).normalize(), sm = Math.asin(Math.max(-1, Math.min(1, -d.dot(jp)))) / DR, t = Math.sign(sm) * lunak(Math.abs(sm), 28, 10); if (Math.abs(sm - t) > .01) { const n = jp.clone().cross(f).normalize(); const q = Q().setFromAxisAngle(n, (sm - t) * DR), cek = jp.clone().applyQuaternion(q), s2 = Math.asin(Math.max(-1, Math.min(1, -d.dot(cek)))) / DR; putar(i, jt, P(i, H), Math.abs(s2) < Math.abs(sm) ? q : q.invert()); }
        akhir = Math.max(akhir, hasta(i).T); }
      hasil[s] = [Math.round(hm), Math.round(akhir)]; }
    return hasil; };
})(typeof globalThis !== 'undefined' ? globalThis : window);
