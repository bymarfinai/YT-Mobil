# VFX (salinan YT-Ronaldo)

79 efek dari kode, tanpa berkas gambar. Disalin dari YT-Ronaldo `vfx/` (f744c69) atas izin user 30 Des 2026; `jurus.js`, panggung, dan contoh lapangan bola tidak ikut. Semua hanya bergantung pada detik, jadi aman dirender per potongan. Lihat `pratinjau.jpg`. **Tampilan di acara ini belum dinilai user.**

Muat berurutan: `huruf.js`, `inti.js`, `layar.js`, `makhluk.js`, `dampak.js`, `efek.js`, `wajah.js`.
```js
const e = YTVfx.buat(THREE, 'konfeti', { p: [0, 0, 1], mulai: 0 }); scene.add(e.grup);
e.waktu(t, kamera);                       // tiap frame
scene.remove(e.grup); YTVfx.buang(e);     // selesai
```
Isian umum: `p` letak, `jalur(t)` letak benda bergerak, `mulai`/`akhir` detik, `w0 w1 w2` warna, `besar`. 1 satuan = 1 meter.

Paling cocok untuk bengkel: `konfeti`, `meriamKertas`, `kembangApi`, `semburApi`, `asapSuar`, `sorotLampu`, `kilatKamera`, `sinarPenting`, `ledakan`, `benturan`, `debuTanah`, `retakTanah`, `lampuIde`, `seru`, `marah`, `kilau`, `garisFokus`, `judul`, `jam`, dan 6 transisi.

Beda dari aslinya: warna hex dan bentuk kapsul disesuaikan (`V.sesuai`, `kapsul`) supaya hasilnya sama di three r128 (yang dipakai video) dan three di `engine/`.

Diperiksa: 74 efek tergambar di samping mobil sendiri di kedua versi three, tanpa galat.
Belum diperiksa: di dalam adegan episode; `YTVfx.layar` bersama pengolah gambar akhir motion-format; `rumput` (dampak.js).
Belum bisa dipakai: `keringat`, `airMata`, `napasDingin` (butuh mesh muka tokoh YT-Ronaldo). `bayangan` butuh cetakan tokoh, `jaringMeledak` butuh gawang.

Uji: `node motion/kit/vfx/potret.cjs keluar.jpg semua` (±20 detik). Huruf Barlow Condensed, lisensi SIL OFL 1.1 (tertulis di `huruf.js`).
