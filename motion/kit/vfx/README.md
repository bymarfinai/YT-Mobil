# VFX Bolt by Midnight

25 efek untuk acara modif mobil, semuanya dari kode tanpa berkas gambar. Asalnya YT-Ronaldo `vfx/` (f744c69, 79 efek); dipangkas atas permintaan user 30 Des 2026. Bentuk dan warna 25 efek ini tidak diubah. Butuh efek lain: ambil dari YT-Ronaldo. Lihat `pratinjau.jpg`. **Tampilan di acara ini belum dinilai user.**

| Kelompok | Kunci |
|---|---|
| Mobil jadi | `konfeti`, `meriamKertas`, `kembangApi`, `kilatKamera`, `asapSuar`, `semburApi`, `sorotLampu`, `kilau` |
| Kejadian bengkel | `ledakan`, `benturan`, `debuTanah`, `retakTanah` |
| Reaksi tokoh (pasang di kepala) | `seru`, `lampuIde`, `marah` |
| Sorotan | `sinarPenting`, `jam` |
| Layar | `garisFokus`, `judul`, `transisiBola`, `transisiSapuan`, `transisiTitik`, `transisiGaris`, `transisiCat`, `transisiTirai` |

Pakai 2–4 efek per Part, di momen puncak saja.

Muat berurutan: `huruf.js`, `inti.js`, `layar.js`, `benda.js`, `efek.js`.
```js
const e = YTVfx.buat(THREE, 'konfeti', { p: [0, 0, 1], mulai: 0 }); scene.add(e.grup);
e.waktu(t, kamera);                       // tiap frame
scene.remove(e.grup); YTVfx.buang(e);     // selesai
```
- Isian umum: `p` letak, `mulai`/`akhir` detik, `w0 w1 w2` warna, `besar`. 1 satuan = 1 meter.
- Kelompok Layar tidak punya benda: `YTVfx.buat(THREE, 'judul', { teks: 'DONE' }).post(t)` menjadi isian `YTVfx.layar(THREE, renderer).gambar(scene, kamera, isian)`.

Uji: `node motion/kit/vfx/potret.cjs keluar.jpg semua`. Hasilnya sama di three r128 (yang dipakai video) dan three di `engine/`.
Belum diperiksa: di dalam adegan episode, dan `YTVfx.layar` bersama pengolah gambar akhir motion-format.
Huruf Barlow Condensed, lisensi SIL OFL 1.1 (tertulis di `huruf.js`).
