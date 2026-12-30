/* Genggaman rapat untuk tokoh berjari lima: tiap ruas jari menekuk sampai kulitnya menyentuh barang, ibu jari mencari titik kunci.
   const K = YTGenggamRapat.pasang(THREE, R, P);  // P = hasil YTBarangTangan.pasang
   P.terap(t); K.terap();                          // tiap frame; hitungan sentuh cuma sekali per barang */
(function (root) {
  const JARI = ['Index', 'Middle', 'Ring', 'Pinky'], DEG = Math.PI / 180, MAKS = [88, 105, 75];
  function pasang(THREE, R, P) {
    const { A, B, model, sm } = R, V = () => new THREE.Vector3(), simpanan = new Map(), laporan = [];
    // sumbu tekuk tiap ruas (lokal) + tebal daging ruas, dari pose istirahat
    const TG = {};
    (() => { const s0 = {}; for (const n in R.rest) if (B[n]) { s0[n] = B[n].quaternion.clone(); B[n].quaternion.copy(R.rest[n].l); } model.updateMatrixWorld(true); sm.skeleton.update();
      const g = sm.geometry.attributes, nb = sm.skeleton.bones.map(b => b.name), v = V(), tt = {};
      for (let i = 0; i < g.position.count; i++) { let w = 0, j = 0; for (let c = 0; c < 4; c++) if (g.skinWeight.getComponent(i, c) > w) { w = g.skinWeight.getComponent(i, c); j = g.skinIndex.getComponent(i, c); } if (!/Hand/.test(nb[j])) continue; sm.getVertexPosition(i, v); (tt[nb[j]] = tt[nb[j]] || []).push(v.clone().applyMatrix4(sm.matrixWorld)); }
      for (const s of ['Left', 'Right']) { const h = A.P(B[s + 'Hand']), f = A.P(B[s + 'HandMiddle1']).sub(h).normalize(), n = root.YTGerakLapis.normalTelapak(R, s), sb = f.clone().cross(n).normalize(), a = V().crossVectors(f, n).multiplyScalar(s === 'Right' ? 1 : -1).normalize(), D = TG[s] = { j: {} };
        for (const j of [...JARI, 'Thumb']) for (let k = 1; k < 4; k++) { const b = B[s + 'Hand' + j + k], e = B[s + 'Hand' + j + (k + 1)]; if (!b) return; const qi = A.wq(b).invert(), p0 = A.P(b), p1 = e ? A.P(e) : p0.clone(), d = p1.clone().sub(p0), L = d.length(); d.divideScalar(L || 1);
          const arah = j === 'Thumb' ? V().crossVectors(d, n.clone().multiplyScalar(.75).addScaledVector(a, -.65)).normalize() : sb;
          const r = (tt[b.name] || []).map(q => { const w = q.clone().sub(p0), u = w.dot(d); return u < 0 || u > L ? null : w.addScaledVector(d, -u).length(); }).filter(x => x !== null).sort((x, y) => x - y);
          D.j[j + k] = { b, e, rest: b.quaternion.clone(), sb: arah.clone().applyQuaternion(qi).normalize(), op: f.clone().applyQuaternion(qi).normalize(), ar: j === 'Thumb' ? [[.75, -.65, 0], [.8, -.2, .45], [.5, -.1, .85]].map(([x, y, z]) => V().crossVectors(d, n.clone().multiplyScalar(x).addScaledVector(a, y).addScaledVector(f, z)).normalize().applyQuaternion(qi).normalize()) : null, r: (r[r.length * .45 | 0] || .008 / R.k) }; } }
      for (const s of ['Left', 'Right']) { if (!B[s + 'HandMiddle1']) continue; const h = A.P(B[s + 'Hand']), f0 = A.P(B[s + 'HandMiddle1']).sub(h), Lf = f0.length(), f = f0.normalize(), n = root.YTGerakLapis.normalTelapak(R, s), S = model.matrixWorld.getMaxScaleOnAxis(), kM = R.k / S, q = [];
        for (const nm in tt) if (nm.includes(s + 'Hand') && /(Hand|(Index|Middle|Ring|Pinky)1)$/.test(nm)) for (const p of tt[nm]) q.push(p.clone().sub(h)); const sisi = V().crossVectors(f, n);
        const muka = x => { const z = q.filter(p => Math.abs(p.dot(f) - x) < .012 / kM && Math.abs(p.dot(sisi)) < .022 / kM).map(p => p.dot(n)).sort((a, b) => b - a); return (z[z.length * .06 | 0] || 0) * kM; };
        TG[s].Lf = Lf * kM; TG[s].pangkal = Object.fromEntries(JARI.map(j => { const w = A.P(B[s + 'Hand' + j + '1']).sub(h); return [j, [w.dot(f) * kM, w.dot(sisi) * (s === 'Right' ? 1 : -1) * kM]]; })); TG[s].muka = x => muka(x / kM); }
      for (const n in s0) B[n].quaternion.copy(s0[n]); model.updateMatrixWorld(true); })();
    // letak barang di tangan ini: gagang di pangkal jari, menempel telapak
    const SESUAI = { cangkir: a => { const b = new THREE.Box3().setFromObject(a), r = (b.max.x - b.min.x) / 2; return { r, pusat: [0, (b.max.y + b.min.y) / 2 + .012, b.max.z - r], putar: 90 }; } };
    for (const it of P ? P.isi : []) { if (it.jenis === 'laras') continue; const s = it.tangan || 'Right', D = TG[s]; if (!D || !D.muka) continue; let r = it.tebal || .02; const a = it.g.children[0];
      if (SESUAI[it.barang]) { const sk = it.g.scale.x; it.g.scale.setScalar(1); it.g.position.set(0, 0, 0); it.g.quaternion.identity(); it.g.updateMatrixWorld(true); const i0 = it.g.parent.matrixWorld.clone(); const o = a.clone(); o.position.set(0, 0, 0); o.updateMatrixWorld(true); const u = SESUAI[it.barang](o); r = u.r; it.g.scale.setScalar(sk); const e = u.putar * DEG * (s === 'Right' ? 1 : -1); a.rotation.y += e; a.position.copy(V().fromArray(u.pusat).applyAxisAngle(new THREE.Vector3(0, 1, 0), e).negate()); it.badan = true; }
      // garis pangkal jari (telunjuk → kelingking): gagang tepat di bawahnya, miring mengikutinya
      const pg = D.pangkal, mr = Math.atan2(pg.Index[0] - pg.Pinky[0], pg.Index[1] - pg.Pinky[1]), tg = (pg.Index[0] + pg.Middle[0] + pg.Ring[0] + pg.Pinky[0]) / 4 - (pg.Index[1] + pg.Middle[1] + pg.Ring[1] + pg.Pinky[1]) / 4 * Math.tan(mr);
      const mundur = Math.min(r + .009, .029 + Math.max(0, r - .02) * .25), x = tg - mundur, sd = /jinjing|tegak|acung|tulis|panggul/.test(it.sikap) && !it.badan ? mr * .85 : 0;
      if (sd) { const w = new THREE.Group(); it.g.add(w); w.add(a); w.rotation.x = sd; it.miring = w; }
      it.gf = x; it.gn = D.muka(x) + r - .0015; it.rG = r; laporan.push({ barang: it.barang, Lf: +D.Lf.toFixed(3), gf: +it.gf.toFixed(3), gn: +it.gn.toFixed(3), r, miring: +(mr / DEG).toFixed(1), pangkal: Object.values(pg).map(v => v.map(z => +z.toFixed(3)).join('/')).join(' ') }); }
    // titik permukaan barang (dunia), rapat 2,5 mm
    function awan(g) { const out = [], a = V(), b = V(), c = V(), j = .0025; g.updateMatrixWorld(true); const S = g.matrixWorld.getMaxScaleOnAxis();
      g.traverse(o => { if (!o.isMesh) return; const p = o.geometry.attributes.position, ix = o.geometry.index, n = (ix || p).count; for (let i = 0; i < n; i += 3) { const q = k => ix ? ix.getX(i + k) : i + k; a.fromBufferAttribute(p, q(0)).applyMatrix4(o.matrixWorld); b.fromBufferAttribute(p, q(1)).applyMatrix4(o.matrixWorld); c.fromBufferAttribute(p, q(2)).applyMatrix4(o.matrixWorld);
        const m = Math.min(60, Math.ceil(Math.max(a.distanceTo(b), b.distanceTo(c), a.distanceTo(c)) / S / j)) || 1; for (let u = 0; u <= m; u++) for (let v = 0; v <= m - u; v++) out.push(a.clone().multiplyScalar(1 - (u + v) / m).addScaledVector(b, u / m).addScaledVector(c, v / m)); } });
      return out; }
    function hitung(it, s) {
      const D = TG[s], h = A.P(B[s + 'Hand']), jk = .17 / R.k * model.matrixWorld.getMaxScaleOnAxis(), kotak = {}, ub = 4e-3 / R.k * model.matrixWorld.getMaxScaleOnAxis(), S = model.matrixWorld.getMaxScaleOnAxis();
      const T = awan(it.g).filter(p => { if (p.distanceTo(h) > jk) return false; const k = [p.x, p.y, p.z].map(x => Math.round(x / ub * 1.6)).join(); return kotak[k] ? false : (kotak[k] = 1); });
      const jarak = (x, y, r) => { let m = 9; const d = y.clone().sub(x), L = d.lengthSq() || 1e-12, w = V(); for (const p of T) { w.copy(p).sub(x); const t = Math.max(0, Math.min(1, w.dot(d) / L)), q = w.addScaledVector(d, -t).length(); if (q < m) m = q; } return m - r; };
      const ruas = (j, k) => { const q = D.j[j + k], x = A.P(q.b), y = q.e ? A.P(q.e) : x; return [x, y, q.r]; };
      const set = (j, k, d, o = 0) => { const q = D.j[j + k]; q.b.quaternion.copy(q.rest).multiply(new THREE.Quaternion().setFromAxisAngle(q.sb, d * DEG)); if (o) q.b.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(q.op, o * DEG)); q.b.updateMatrixWorld(true); };
      const kena = (j, dari) => { let m = 9; for (let k = dari; k < 4; k++) m = Math.min(m, jarak(...ruas(j, k))); return m; }, tekan = .0016 / R.k * S, out = {}, sudut = {}, celah = {};
      for (const j of JARI) { const a = [0, 0, 0]; for (let k = 1; k < 4; k++) set(j, k, 0);
        // membungkus: pangkal menutup sampai menyentuh, lalu ruas tengah, lalu ujung
        for (let k = 0; k < 3; k++) { if (k === 0) while (a[0] > -15 && kena(j, 1) < -tekan) set(j, 1, a[0] -= 3); while (a[k] < MAKS[k]) { set(j, k + 1, a[k] + 2); if (kena(j, k + 1) < -tekan) { set(j, k + 1, a[k]); break; } a[k] += 2; } }
        sudut[j] = a.map(Math.round); celah[j] = kena(j, 1) * R.k / S * 1000; }
      // ibu jari: coba beberapa bukaan, tekuk sampai menyentuh, pilih yang paling rapat dan paling dekat telunjuk
      const uj = A.P(D.j.Index3.b).add(A.P(D.j.Middle3.b)).multiplyScalar(.5), jl = (x, y) => { let m = 9; for (let k = 2; k < 4; k++) for (const j of JARI) for (let q = 1; q < 4; q++) { const [a, b, r] = ruas(j, q), [c, d, r2] = ruas('Thumb', k); for (let u = 0; u <= 3; u++) { const p = c.clone().lerp(d, u / 3), e = b.clone().sub(a), t = Math.max(0, Math.min(1, p.clone().sub(a).dot(e) / (e.lengthSq() || 1e-12))); m = Math.min(m, p.distanceTo(a.clone().addScaledVector(e, t)) - r - r2); } } return m; };
      const pakaiAr = i => { for (let k = 1; k < 4; k++) D.j['Thumb' + k].sb = D.j['Thumb' + k].ar[i]; };
      let baik = null; for (let ai = 0; ai < 3; ai++) for (let o = (pakaiAr(ai), -30); o <= 70; o += 10) for (let d1 = -10; d1 <= 40; d1 += 10) { const x = o * (s === 'Right' ? 1 : -1); set('Thumb', 1, d1, x); set('Thumb', 2, 0); set('Thumb', 3, 0); if (kena('Thumb', 1) < -tekan * 1.5) continue; let a = 0, b = 0; for (; a < 60; a += 4) { set('Thumb', 2, a + 4); if (kena('Thumb', 2) < -tekan || jl() < -tekan) { set('Thumb', 2, a); break; } } for (; b < 60; b += 4) { set('Thumb', 3, b + 4); if (kena('Thumb', 3) < -tekan || jl() < -tekan) { set('Thumb', 3, b); break; } }
        const c = Math.max(0, kena('Thumb', 3)), n = c * 3 + A.P(D.j.Thumb3.b).distanceTo(uj) * .8 + Math.max(0, -jl()) * 4 + (Math.abs(o) + Math.abs(d1) + a * .4 + b * .4) * 1.2e-4 / R.k * S; if (!baik || n < baik.n) baik = { n, d1, x, a, b, c, ai }; }
      if (baik) { pakaiAr(baik.ai); set('Thumb', 1, baik.d1, baik.x); set('Thumb', 2, baik.a); set('Thumb', 3, baik.b); sudut.Thumb = ['ar' + baik.ai, baik.d1, baik.x, baik.a, baik.b]; celah.Thumb = baik.c * R.k / S * 1000; }
      for (const j in D.j) out[j] = [D.j[j].b, D.j[j].b.quaternion.clone()];
      laporan.push({ barang: it.barang, tangan: s, titik: T.length, sudut, celah: Object.fromEntries(Object.entries(celah).map(([k, v]) => [k, +v.toFixed(1)])) }); return out; }
    // benda bebas: benda = Object3D yang sudah di tempatnya; tangan sudah diarahkan. Dihitung sekali per kunci.
    const genggam = (s, benda, kunci) => { if (!TG[s].j.Index1) return; const k = kunci + s; model.updateMatrixWorld(true); if (!simpanan.has(k)) simpanan.set(k, hitung({ g: benda, barang: kunci }, s)); const o = simpanan.get(k); for (const j in o) o[j][0].quaternion.copy(o[j][1]); model.updateMatrixWorld(true); };
    // puntir pergelangan terhadap lengan bawah (radian) dibanding pose istirahat, diputar di sumbu lengan bawah
    const puntir = s => { const f = B[s + 'ForeArm'], h = B[s + 'Hand'], sb = h.position.clone().normalize(), q = h.quaternion.clone().multiply(R.rest[s + 'Hand'].l.clone().invert()), d = q.x * sb.x + q.y * sb.y + q.z * sb.z; let a = 2 * Math.atan2(d, q.w); if (a > Math.PI) a -= 2 * Math.PI; if (a < -Math.PI) a += 2 * Math.PI; return { a, sb }; };
    // puntiran dibagi: sebagian dipikul lengan bawah (seperti tulang hasta), tangan tetap di tempatnya
    const bagiPuntir = (s, w = .6) => { const f = B[s + 'ForeArm'], h = B[s + 'Hand'], { a, sb } = puntir(s), q = A.wq(h); f.quaternion.multiply(new THREE.Quaternion().setFromAxisAngle(sb, a * w)); model.updateMatrixWorld(true); A.setW(h, q); model.updateMatrixWorld(true); return a / DEG; };
    /* pegang pelek setir: benda = Object3D berpusat di sumbu setir, sumbu Y lokal = poros; r = jari-jari pelek, t = tebal pelek (satuan lokal benda).
       letak tangan di pelek mengikuti pose sekarang; putaran tangan mengelilingi pelek dicari yang pergelangannya paling lurus */
    const pegangPelek = (s, benda, r, t, kunci) => { const D = TG[s], kk = R.k / model.matrixWorld.getMaxScaleOnAxis(), sg = s === 'Right' ? 1 : -1, pj = D.pangkal, mr = Math.atan2(pj.Index[0] - pj.Pinky[0], pj.Index[1] - pj.Pinky[1]), xf = D.Lf - .022, xn = D.muka(xf) + t - .001, h = B[s + 'Hand'];
      model.updateMatrixWorld(true); const h0 = A.P(h), n0 = root.YTGerakLapis.normalTelapak(R, s), f0 = A.P(B[s + 'HandMiddle1']).sub(h0).normalize(), l0 = benda.worldToLocal(h0.clone().addScaledVector(f0, xf / kk).addScaledVector(n0, xn / kk)), sud = Math.atan2(l0.x, l0.z), titik = benda.localToWorld(new THREE.Vector3(Math.sin(sud) * r, 0, Math.cos(sud) * r)), tg = new THREE.Vector3(Math.cos(sud), 0, -Math.sin(sud)).transformDirection(benda.matrixWorld);
      const Q0 = A.wq(h), gp = V().crossVectors(f0, n0).multiplyScalar(sg * Math.cos(mr)).addScaledVector(f0, Math.sin(mr)).normalize(); const tUp = tg.clone(); if (tUp.y < 0) tUp.negate();   // ibu jari ke arah puncak setir
      const Q1 = new THREE.Quaternion().setFromUnitVectors(gp, tUp).multiply(Q0), qi = Q0.clone().invert(), fL = f0.clone().applyQuaternion(qi), nL = n0.clone().applyQuaternion(qi), e0 = A.P(B[s + 'ForeArm']), b0 = A.P(B[s + 'Arm']), kutub = e0.sub(b0.clone().add(h0).multiplyScalar(.5)), poros = new THREE.Vector3(0, 1, 0).transformDirection(benda.matrixWorld);
      const simpanA = ['Arm', 'ForeArm', 'Hand'].map(n => [B[s + n], B[s + n].quaternion.clone()]); let baik = null;
      const pasangTangan = u => { for (const [b, q] of simpanA) b.quaternion.copy(q); const q = new THREE.Quaternion().setFromAxisAngle(tUp, u).multiply(Q1), f = fL.clone().applyQuaternion(q), n = nL.clone().applyQuaternion(q), w = titik.clone().addScaledVector(f, -xf / kk).addScaledVector(n, -xn / kk); model.updateMatrixWorld(true); root.YTGerakLapis.ik(R, s, w, kutub); model.updateMatrixWorld(true); A.setW(h, q); model.updateMatrixWorld(true); const la = A.P(h).sub(A.P(B[s + 'ForeArm'])).normalize(); return { tekuk: Math.acos(Math.max(-1, Math.min(1, la.dot(f)))), puntir: Math.abs(puntir(s).a), jauh: A.P(h).distanceTo(w) * kk, arah: n.dot(poros) }; };
      for (let u = -180; u < 180; u += 6) { const z = pasangTangan(u * DEG), n = z.tekuk ** 2 + (z.puntir * .7) ** 2 + z.jauh * 40 + Math.max(0, z.arah + .1) * 3; if (!baik || n < baik.n) baik = { u, n, ...z }; }
      pasangTangan(baik.u * DEG); bagiPuntir(s); genggam(s, benda, kunci || 'pelek'); laporan.push({ pelek: s, u: baik.u, tekuk: Math.round(baik.tekuk / DEG), puntir: Math.round(baik.puntir / DEG), melesetMm: +(baik.jauh * 1000).toFixed(1) }); };
    return { laporan, genggam, pegangPelek, bagiPuntir, ukuran: s => TG[s], terap() { for (const it of P.isi) { if (it.jenis === 'laras' || !it.g.visible) continue; const sisi = P.bebas.length === 0 ? ['Left', 'Right'] : ['Left', 'Right'].filter(s => !P.bebas.includes(s) && (P.isi.length === 1 || it.tangan === s));
      for (const s of sisi) { const k = it.barang + s; if (!TG[s].j.Index1) continue; if (!simpanan.has(k)) simpanan.set(k, hitung(it, s)); const o = simpanan.get(k); for (const j in o) o[j][0].quaternion.copy(o[j][1]); } } model.updateMatrixWorld(true); } };
  }
  /* duduk pas: pantat diturunkan/dinaikkan sampai menempel jok, kaki ditata ulang, lalu tangan yang masuk paha diangkat ke atas paha */
  function duduk(THREE, R, o, jok) {
    const GL = root.YTGerakLapis, { A, B, model, sm } = R, S = model.matrixWorld.getMaxScaleOnAxis(), kk = R.k / S, nb = sm.skeleton.bones.map(b => b.name), g = sm.geometry.attributes, v = new THREE.Vector3(); let pas, celah = 0;
    const pantat = [], paha = { Left: [], Right: [] }; for (let i = 0; i < g.position.count; i++) { const n = nb[g.skinIndex.getX(i)]; if (/Hips|UpLeg/.test(n)) { pantat.push(i); for (const s of ['Left', 'Right']) if (n.includes(s + 'UpLeg')) paha[s].push(i); } }
    const titik = i => sm.getVertexPosition(i, v).applyMatrix4(sm.matrixWorld);
    for (let u = 0; u < 4; u++) { pas = GL.duduk(R, o, jok); sm.skeleton.update(); const h = A.P(B.Hips), y = []; for (const i of pantat) { titik(i); if (Math.hypot(v.x - h.x, v.z - h.z) < .13 / kk) y.push(v.y); } y.sort((a, b) => a - b); celah = (y[y.length * .02 | 0] - jok) * kk; if (Math.abs(celah + .004) < .002) break; GL.turunkan(R, (celah + .004) / R.k); }
    const lantai = R.lantaiDunia; R.lantaiDunia = -9; const angkat = {};
    // tangan bebas: telapak rebah di atas paha sendiri
    const opsi = typeof o === 'string' ? GL.DUDUK[o] : o; if (!opsi.tangan) for (const s of ['Left', 'Right']) { model.updateMatrixWorld(true); sm.skeleton.update(); const a = A.P(B[s + 'UpLeg']), b = A.P(B[s + 'Leg']), d = b.clone().sub(a), L = d.length(); d.divideScalar(L); const q0 = a.clone().addScaledVector(d, L * .62); let atas = -9, tw = -9; for (const i of paha[s]) { titik(i); const u = v.clone().sub(a).dot(d) / L; if (u > .35 && u < .7) atas = Math.max(atas, v.y - (a.y + (b.y - a.y) * u)); }
      const naik = new THREE.Vector3(0, 1, 0).addScaledVector(d, -d.y).normalize(), kn = GL.bingkai(R).kanan, luar = kn.clone().multiplyScalar(s === 'Right' ? 1 : -1), D = .012 / kk, w = a.clone().addScaledVector(d, L * .40).addScaledVector(naik, atas + .036 / kk).addScaledVector(luar, .018 / kk);
      const e = A.P(B[s + 'ForeArm']), S0 = A.P(B[s + 'Arm']); GL.ik(R, s, w, luar.clone().multiplyScalar(.9).add(new THREE.Vector3(0, -.6, 0)).addScaledVector(GL.bingkai(R).maju, -.7)); model.updateMatrixWorld(true);
      // jari searah paha sedikit ke dalam, telapak ke bawah
      const h = A.P(B[s + 'Hand']), f = A.P(B[s + 'HandMiddle1']).sub(h).normalize(), n = GL.normalTelapak(R, s), f1 = d.clone().addScaledVector(luar, -.18).normalize(), n1 = naik.clone().negate().addScaledVector(f1, naik.dot(f1)).normalize(), bs = (f, n) => new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(f, n, new THREE.Vector3().crossVectors(f, n))), n0 = n.clone().addScaledVector(f, -n.dot(f)).normalize();
      A.setW(B[s + 'Hand'], bs(f1, n1).multiply(bs(f, n0).invert()).multiply(A.wq(B[s + 'Hand']))); model.updateMatrixWorld(true); angkat[s] = +(A.P(B[s + 'Hand']).distanceTo(w) * kk * 1000).toFixed(1); }
    R.lantaiDunia = lantai; model.updateMatrixWorld(true); return { ...pas, celahMm: +(celah * 1000).toFixed(1), tanganMelesetMm: angkat };
  }
  root.YTGenggamRapat = { pasang, duduk };
})(typeof self !== 'undefined' ? self : this);
