/* ============ [kit] HENTAK: tahan sekejap waktu benturan (hit stop) ============
   Dunia berhenti 2–4 gambar tepat di detik benturan, lalu mengejar, jadi suara dan adegan berikutnya tidak bergeser. Untuk semua video; tidak perlu tokoh baru.
     const HT = hentak([4.2, [7.5, 4, 1.5]], {n: 3, kejar: .3});     detik benturan, atau [detik, jumlah gambar 2–4, kuat guncangan]
     const w = HT(t);                          jam dunia: tokoh, benda, percikan memakai w. Kamera, tulisan, dan narator tetap memakai t
     HT.guncang(t)  → [x, y] meter             guncangan pendek untuk ditambahkan ke posisi kamera (0 kalau tidak ada benturan)
     HT.kena(t)     → 0..1                     1 tepat waktu benturan lalu padam 0,12 dtk: untuk kilat atau percik
   Digabung dengan gerak lambat: HT(JW(t)) atau JW(HT(t)). Jarak dua benturan sedikitnya n/fps + kejar detik. */
function hentak(D, {n = 3, kejar = .3, fps = 30} = {}) { const L = D.map(d => Array.isArray(d) ? [d[0], Math.max(2, Math.min(4, d[1] || n)) / fps, d[2] ?? 1] : [d, n / fps, 1]).sort((a, b) => a[0] - b[0]);
  L.forEach(([a, h], i) => { if (i && a < L[i - 1][0] + L[i - 1][1] + kejar - 1e-9) throw new Error('hentak: benturan ' + a + ' terlalu dekat dengan yang sebelumnya'); if (kejar < h * 2) throw new Error('hentak: kejar terlalu pendek'); });
  /* mengejar: cepat di awal lalu melandai ke laju 1, luas tambahannya tepat sama dengan waktu yang ditahan */
  const J = t => { for (const [a, h] of L) { if (t < a) return t; if (t < a + h) return a; const u = (t - a - h) / kejar; if (u < 1) return a + (t - a - h) + h * (1 - (1 - u) ** 2); } return t; };
  J.kena = t => { let k = 0; for (const [a] of L) { const u = t - a; if (u >= 0 && u < .12) k = Math.max(k, 1 - u / .12); } return k; };
  J.guncang = t => { let x = 0, y = 0; for (const [a, h, k] of L) { const u = t - a; if (u < 0 || u > .35) continue; const e = .035 * k * Math.exp(-u * 11), f = u * 2 * Math.PI * 13; x += e * Math.cos(f + a * 7); y += e * Math.sin(f * 1.3 + a * 3 + 1.2); } return [x, y]; };
  return J; }
