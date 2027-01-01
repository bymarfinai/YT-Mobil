/* ============ [kit] VAN BOLT: alat untuk van panjang acara Bolt by Midnight ============
   Asal: video 014 "Five Problems" (31 Des 2026). Semua titik memakai koordinat bodi van: x samping, y atas, z ke moncong.
     VB.POROS                       titik poros bagian bergerak van (pintu, roda, per, setir, rangka baru), meter
     VB.kunci(VAN, BODI)            kunci kontak dipisah dari dasbor jadi grup yang bisa diputar: k.rotation.z = -.8 (menyala). Panggil sekali, van harus sudah terpasang di BODI
     VB.buang(mesh, tes)            buang segitiga yang tes(x, y, z)-nya benar (mis. kaca satu jendela di mesh gabungan clearglass) tanpa mengubah aset */
(root => {
  const POROS = {pintual: [-.914, 1.1, 2.2], pintubelakangl: [-.705, 1.1, -2.575], pintuar: [.914, 1.1, 2.2], pintubelakangr: [.705, 1.1, -2.575], pintusamping: [.948, 1.1, .22], fl: [-.765, .32, 1.7], fr: [.765, .32, 1.7], rl: [-.765, .32, -1.15], rr: [.765, .32, -1.15], perlama: [0, .384, -1.15], perbaru: [0, .384, -1.15], mesin: [0, .55, 1.55], setir: [-.56, 1.12, 1.98], tutupmesin: [0, .55, 1.56], potonganatap: [.05, 2.05, -1.15], rangkabaru: [.12, .52, -1.15]}, PK = [-.39, 1.0, 2.11];
  /* pisah: segitiga mesh dibagi dua menurut titik tengahnya di ruang M */
  const pisah = (m, M, tes) => { const g = m.geometry, p = g.attributes.position, ix = g.index, n = ix ? ix.count : p.count, at = i => ix ? ix.getX(i) : i, v = new THREE.Vector3(), A = [], B = []; for (let i = 0; i < n; i += 3) { const c = [0, 0, 0]; for (let j = 0; j < 3; j++) { v.fromBufferAttribute(p, at(i + j)); if (M) v.applyMatrix4(M); c[0] += v.x / 3; c[1] += v.y / 3; c[2] += v.z / 3; } (tes(...c) ? A : B).push(at(i), at(i + 1), at(i + 2)); } return [A, B]; };
  const sisa = (g0, K) => { const g = g0.clone(); g.setIndex(K); return g; };
  function buang(m, tes) { const [A, B] = pisah(m, null, tes); m.geometry = sisa(m.geometry, B); return A.length / 3; }
  function kunci(VAN, BODI) { BODI.updateMatrixWorld(true); const inv = new THREE.Matrix4().copy(BODI.matrixWorld).invert(), G = new THREE.Group(), L = []; G.position.set(...PK); VAN.traverse(m => { if (m.isMesh) L.push(m); });
    for (const m of L) { const M = new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld), [A, B] = pisah(m, M, (x, y, z) => Math.abs(x + .386) < .019 && y > .895 && y < 1.004 && z > 2.09 && z < 2.1075); if (!A.length || A.length > 2700) continue; const g = sisa(m.geometry, A); g.applyMatrix4(new THREE.Matrix4().makeTranslation(-PK[0], -PK[1], -PK[2]).multiply(M)); G.add(new THREE.Mesh(g, m.material)); m.geometry = sisa(m.geometry, B); }
    BODI.add(G); return G; }
  root.VB = {POROS, buang, kunci};
})(typeof window !== 'undefined' ? window : globalThis);
