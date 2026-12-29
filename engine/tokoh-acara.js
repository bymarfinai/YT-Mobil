/* Bolt by Midnight · resep tokoh tetap acara di atas cetakan infantri Tripo (assets/tokoh/infantri-tripo.glb).
   Cara isi resep: lihat kepala engine/orang-tripo.js (LACI: gaya rambut, topi, kumis, kacamata, atasan, lengan, pola, bentuk kepala, wajah, raut).
   Muat SESUDAH ragam-tripo.js, orang-tripo.js, dan orang-tambahan.js; berkas ini menambah resep ke YTRagamTripo.RESEP.
     const M = YTGerakLapis.tokoh(THREE, gltf.scene), V = YTRagamTripo.terap(THREE, M, 'rico');
   Rico, Lou, Dex, Tony: DISETUJUI pemilik repo 29 Des 2026. Jangan ubah tampilannya tanpa izin; variasi per adegan diatur saat render.
   Tanpa logo, lambang, atau tulisan di baju. Wajah lewat engine/muka-tripo.js (gaya 'bulat'). */
(function (root) {
  const TOKOH = {
    // Pembawa acara: heboh, selalu bawa kopi, memutar roda undian. Kemeja bowling dua warna, rambut disisir ke belakang mengilap, kacamata hitam di wajah.
    rico: { nama: 'Rico (pembawa acara)', kulit: '#c98d62', rambut: '#140f0d', gaya: 'sisirFade', baju: '#6b2f8f', warnaPola: '#f0c43a', pola: 'separuh', atasan: 'kemeja', lengan: 'pendek', kaos: '#161214',
      celana: '#1d1d22', sabuk: false, kantong: false, celanaPanjang: true, sepatu: '#f2eee6', kacamata: 'hitam', warnaKacamata: '#d8b24a', kumis: '#140f0d', bentukKumis: 'tipis',
      wajah: { alis: 1.25, hidung: [1.15, 1.05, 1.2], pipi: .5, mata: 1.05 }, kepala: { rahang: .25, dagu: .15, lebar: .98 }, raut: 'grin', gemuk: .02, skala: 1.0 },
    // Kepala montir: besar, pelit, pusing soal uang, pegang papan jepit. Kemeja flanel kotak-kotak digulung, botak tengah beruban, kumis tebal, kacamata baca.
    lou: { nama: 'Big Lou (kepala montir)', kulit: '#e3b08c', rambut: '#8c8680', gaya: 'pinggir', baju: '#7a2224', warnaPola: '#1c1a1a', pola: 'kotak', atasan: 'kemeja', lengan: 'gulung', kaos: '#d9d4c8',
      celana: '#3c4a5c', celanaPanjang: true, sabuk: false, kantong: false, sepatu: '#3a2a20', kumis: '#7d7770', bentukKumis: 'tebal', janggut: 'pendek', kacamata: 'kotak', warnaKacamata: '#2a2422',
      wajah: { alis: 1.5, hidung: [1.6, 1.15, 1.25], mata: .9, mataY: .95, kerut: .6, pipi: .4 }, kepala: { lebar: 1.03, rahang: .35, tinggi: .98 }, raut: 'stern', gemuk: .26, pinggang: .1, skala: 1.06 },
    // Montir muda: idenya gila, kurus, gesit. Overall oranye lengan pendek, kaos hitam, mohawk dengan ikat kepala biru.
    dex: { nama: 'Dex (montir muda)', kulit: '#8a5a3c', rambut: '#1a1210', gaya: 'mohawk', topi: 'ikat', warnaTopi: '#2f7fd0', baju: '#e0762a', atasan: 'overall', lengan: 'pendek', kaos: '#1a1a1c',
      celana: '#c8641f', masuk: true, sabuk: false, kantong: false, sepatu: '#2a2624',
      wajah: { alis: 1.1, hidung: [1.2, 1.0, 1.05], mata: 1.1, jarak: .15, bintik: .3 }, kepala: { rahang: .05, lancip: .2, tinggi: 1.02 }, raut: 'grin', gemuk: -.1, skala: .97 },
    // Tamu EP001: pengantar pizza, kemeja merah lengan pendek, celana hitam.
    tony: { nama: 'Tony (tamu EP001)', kulit: '#e6b893', rambut: '#3a2418', gaya: 'acak', baju: '#c42326', atasan: 'kemeja', lengan: 'pendek', kaos: '#f2efe8',
      celana: '#1c1c20', celanaPanjang: true, sabuk: false, kantong: false, sepatu: '#2a2a2e', wajah: { alis: 1.1, hidung: [1.25, 1.05, 1.15], mata: 1.0, pipi: .4 }, kepala: { rahang: .2, lebar: 1.0 }, raut: 'neutral', gemuk: .05 },
  };
  root.YTTokohAcara = TOKOH;
  if (root.YTRagamTripo) Object.assign(root.YTRagamTripo.RESEP, TOKOH);
})(typeof window !== 'undefined' ? window : globalThis);
