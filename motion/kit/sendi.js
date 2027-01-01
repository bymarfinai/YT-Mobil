/* TWIST + CORRECTIVE (1 Jan 2027). Rig Tripo cuma punya bahu, lengan atas, lengan bawah, tangan: putaran lengan jatuh di satu garis bahu, dan kulit siku dan bahu mengempis waktu ditekuk.
   Sesudah ruas pergelangan: (1) 8 ruas twist per lengan atas (putarannya tumbuh dari bahu 0 sampai siku penuh), (2) satu ruas pangkal lengan bawah tanpa puntiran, (3) satu sendi tengah per bahu dan siku yang berputar separuh. Lutut dan pangkal paha sengaja tidak: sudah dicoba, betisnya jadi menonjol.
   Sendi tengah = rata-rata dua tulangnya di pose diam, jadi bentuk istirahat tidak berubah. Tulang yang dibaca kode tetap sama.
   PILIHAN PER EPISODE: tulis penanda kit "sendi" tepat sesudah penanda kit "tentara" di scene. Tanpa baris itu kit tentara.js memakai kulit lama, tidak berubah sama sekali.
   Disetujui user 1 Jan 2027, dipakai pertama di 014-lima-masalah. Rencana user: nanti jadi bawaan pustaka. */
const _SD = {n: 8, per: 11};
function _kulitSendi(d, inv, G, K) { const aw = d.tl.length + K.lengan.length * _PG.n, out = [], P = n => new THREE.Vector3().setFromMatrixPosition(new THREE.Matrix4().copy(inv[n]).invert()), v = new THREE.Vector3(), T = (s, n) => d.tl.indexOf(s + n);
  const dp = P(T('Left', 'ToeBase')).sub(P(T('Left', 'Foot'))); dp.y = 0; dp.normalize();   /* depan badan di pose diam */
  for (const s of ['Left', 'Right']) { const S = T(s, 'Shoulder'), A = T(s, 'Arm'), F = T(s, 'ForeArm'), ki = K.lengan.findIndex(r => r.f === F); if ([S, A, F, ki].some(x => x < 0)) continue;
    const pA = P(A), pF = P(F), sb = pF.clone().sub(pA), pj = sb.length(), o = aw + out.length * _SD.per; sb.divideScalar(pj); const R = {S, A, F, ki, o, pA, pF, sb, sf: K.lengan[ki].sb, h0: sb.clone().cross(dp).normalize(), g: s === 'Left' ? 1 : -1, H: T(s, 'Hand'), W: K.lengan[ki].W, F0: o + _SD.n, tS: o + _SD.n + 1, tE: o + _SD.n + 2}; out.push(R);
    for (let i = 0; i < _SD.n; i++) K.asal.push(A); K.asal.push(F, A, F); const ruasF = x => x === R.F0 || (x >= d.tl.length + ki * _PG.n && x < d.tl.length + (ki + 1) * _PG.n), ruasA = x => x >= o && x < o + _SD.n;
    for (const g of G) { const J = g.attributes.skinIndex.array, B = g.attributes.skinWeight.array, X = g.attributes.position; for (let i = 0; i < X.count; i++) { let w = new Map(), kena = 0; for (let c = 0; c < 4; c++) { const j = J[i * 4 + c], b = B[i * 4 + c]; if (!b) continue; w.set(j, (w.get(j) || 0) + b); if (j === A || j === F) kena = 1; } if (!kena) continue;
      if (w.has(F)) { w.set(R.F0, w.get(F)); w.delete(F); }
      if (w.has(A)) { const b = w.get(A), u = Math.max(0, Math.min(_SD.n - 1, v.fromBufferAttribute(X, i).sub(pA).dot(sb) / pj * (_SD.n - 1))), i0 = Math.min(_SD.n - 2, Math.floor(u)); w.delete(A); if (b * (1 - u + i0)) w.set(o + i0, b * (1 - u + i0)); if (b * (u - i0)) w.set(o + i0 + 1, b * (u - i0)); }
      const tengah = (p, q, t) => { let a = 0, b = 0; w.forEach((x, j) => { if (p(j)) a += x; else if (q(j)) b += x; }); const m = Math.min(a, b); if (!m) return; w.forEach((x, j) => { if (p(j)) w.set(j, x * (1 - m / a)); else if (q(j)) w.set(j, x * (1 - m / b)); }); w.set(t, 2 * m); };
      tengah(ruasA, ruasF, R.tE); tengah(j => j === S, ruasA, R.tS);
      const z = [...w].filter(x => x[1] > .5).sort((x, y) => y[1] - x[1]).slice(0, 4), t = z.reduce((x, y) => x + y[1], 0), q = z.map(x => Math.round(x[1] / t * 255)); q[0] += 255 - q.reduce((x, y) => x + y, 0); for (let c = 0; c < 4; c++) { J[i * 4 + c] = z[c] ? z[c][0] : 0; B[i * 4 + c] = z[c] ? q[c] : 0; } } } }
  K.sendi = out; return K; }
/* dipanggil sesudah matriks ruas pergelangan jadi */
const _sdM = Array.from({length: 7}, () => new THREE.Matrix4()), _sdQ = Array.from({length: 6}, () => new THREE.Quaternion()), _sdV = Array.from({length: 6}, () => new THREE.Vector3());
const _sdE = Array.from({length: 6}, () => new THREE.Vector3());
function _matriksSendi(B, K, nt) { const [Ma, Mb, Mh, Mr, M0, Mx, Mi] = _sdM, [qa, qb, qt, qh] = _sdQ, [pa, pb, sa, sb, c, g] = _sdV;
  const puntir = (X, Y, ax) => { X.decompose(pa, qa, sa); Y.decompose(pb, qb, sb); qt.copy(qa).invert().multiply(qb); if (qt.w < 0) qt.set(-qt.x, -qt.y, -qt.z, -qt.w); return 2 * Math.atan2(qt.x * ax.x + qt.y * ax.y + qt.z * ax.z, qt.w); };
  const putar = (M, ax, p, w, hasil) => { Mr.makeRotationAxis(ax, w); c.copy(p).applyMatrix4(Mr); Mr.setPosition(p.x - c.x, p.y - c.y, p.z - c.z); return hasil.multiplyMatrices(M, Mr); };
  const tengah = (X, Y, p, i) => { X.decompose(pa, qa, sa); Y.decompose(pb, qb, sb); qa.slerp(qb, .5); sa.lerp(sb, .5); pa.copy(p).applyMatrix4(X); pb.copy(p).applyMatrix4(Y); g.lerpVectors(pa, pb, .5); Mh.compose(g, qa, sa); c.copy(p).negate(); Mh.multiply(Mr.makeTranslation(c.x, c.y, c.z)); Mh.toArray(B, i * 16); };
  for (const R of K.sendi) { const S = new THREE.Matrix4().fromArray(B, R.S * 16); Ma.fromArray(B, R.A * 16); Mb.fromArray(B, R.F * 16); const E = _sdE; let wa = 0, wf = 0, kT = 0;
    { /* SIKU = ENGSEL: lengan atas digulung sampai engselnya tegak lurus bidang bahu-siku-pergelangan, pangkal lengan bawah mengikuti engsel itu, sisanya jadi putaran hasta. Siku hampir lurus (< 8-25°): bidangnya tidak jelas, gulungan asli dipakai */
      const a = E[0].copy(R.pF).applyMatrix4(Ma).sub(E[1].copy(R.pA).applyMatrix4(Ma)).normalize(), b = E[1].copy(R.W).applyMatrix4(Mb).sub(E[2].copy(R.pF).applyMatrix4(Mb)).normalize(), hT = E[2].copy(R.h0).transformDirection(Ma), hN = E[3].crossVectors(a, b), sn = hN.length(), u = Math.max(0, Math.min(1, ((Math.atan2(sn, a.dot(b)) * 57.3) - 8) / 17)), w = u * u * (3 - 2 * u);
      const sudut = (x, y, ax) => Math.atan2(E[4].crossVectors(x, y).dot(ax), x.dot(y)); if (w) { hN.divideScalar(sn); putar(Ma, R.sb, R.pA, sudut(hT, hN, a) * w, Mx); Ma.copy(Mx); hT.copy(R.h0).transformDirection(Ma); }
      const hb = E[3].copy(hT).addScaledVector(b, -hT.dot(b)).normalize(), hF = E[5].copy(R.h0).addScaledVector(R.sf, -R.h0.dot(R.sf)).normalize().transformDirection(Mb); wf = sudut(hb, hF, b); Mi.fromArray(B, R.H * 16); const tw = puntir(Mb, Mi, R.sf), c0 = R.g * Math.PI / 2; let T = wf + tw; while (T - c0 > Math.PI) T -= 2 * Math.PI; while (T - c0 < -Math.PI) T += 2 * Math.PI; kT = T - tw; wa = puntir(S, Ma, R.sb); }
    for (let i = 0; i < _SD.n; i++) { putar(Ma, R.sb, R.pA, -wa * (1 - i / (_SD.n - 1)), Mx); if (!i) M0.copy(Mx); Mx.toArray(B, (R.o + i) * 16); } tengah(S, M0, R.pA, R.tS);
    putar(Mb, R.sf, R.pF, -wf, Mx); Mx.toArray(B, R.F0 * 16); tengah(Ma, Mx, R.pF, R.tE);
    { Mi.copy(Mb).invert(); for (let i = 0; i < _PG.n; i++) { const k = kT * _PG.puntir(_PG.a(i)) - wf; putar(Mb, R.sf, R.pF, k, Mx).multiply(Mi); const o = (nt + R.ki * _PG.n + i) * 16; Mh.fromArray(B, o).premultiply(Mx).toArray(B, o); } }
  } }
