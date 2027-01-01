# Daftar pusat bahan Bolt by Midnight

Dibuat otomatis oleh `katalog/katalog.cjs` (isi sampai 2027-01-01), dari 11 cabang. **Jangan diedit tangan**; kalau bentrok saat digabung, jalankan ulang programnya.

**Cari dulu sebelum membuat sudut kamera, suasana, gerak, atau benda** (Indonesia atau Inggris, ikut mencari di semua cabang):
```
node katalog/katalog.cjs cari kapal selam
node katalog/katalog.cjs cari --jenis kamera torpedo
node katalog/katalog.cjs cari --jenis suasana malam laut
node katalog/katalog.cjs cek          # usul perapihan
```

Nilai resep: dari `motion/resep/asal.json` (adegan 039–053 yang memakai resep itu) dan `skor.json` juri (S = sudut, E = baru, 0–2). Penilaian user (0–2: 2 = adegan yang dipilih user atau episode contoh 039/041/042) dihitung dua kali lebih berat: gabungan = (2 × user + S) / 3.

| Jenis | Di main | Hanya di cabang |
|---|---|---|
| [Resep kamera (sudut khas)](#resep-kamera-sudut-khas) | 27 | 0 |
| [Resep suasana (cahaya, cuaca, warna, bunyi latar)](#resep-suasana-cahaya-cuaca-warna-bunyi-latar) | 25 | 0 |
| [Benda 3D (GLB)](#benda-3d-glb) | 72 | 5 |
| [Komponen interior (isi-*)](#komponen-interior-isi) | 3 | 0 |
| [Tokoh dan karakter stok](#tokoh-dan-karakter-stok) | 51 | 0 |
| [Pasukan perang](#pasukan-perang) | 28 | 0 |
| [Tentara racikan episode](#tentara-racikan-episode) | 23 | 0 |
| [Barang di tangan](#barang-di-tangan) | 58 | 0 |
| [Gerak (PUSTAKA-GERAK.md)](#gerak-pustaka-gerak-md) | 299 | 112 |
| [Kit dunia dan efek (motion/kit)](#kit-dunia-dan-efek-motion-kit) | 98 | 8 |
| [Efek suara (suara.py)](#efek-suara-suara-py) | 216 | 3 |
| [Tekstur hasil hitungan sendiri](#tekstur-hasil-hitungan-sendiri) | 8 | 0 |
| [Alat](#alat) | 67 | 3 |

## Baru di cabang, belum di main

Sudah dibuat sesi lain tapi belum digabung. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.

| Jenis | Nama | Kunci | Letak | Cabang |
|---|---|---|---|---|
| alat | Gerak kru py | `motion/tools/gerak-kru.py` | `motion/tools/gerak-kru.py` | claude/014-gerak-lou-dex |
| alat | Alat bangunan besar (studio, gudang): menulis bagian dengan sumbu ENGINE (x kan… | `tools/forma/alat-ruang.mjs` | `tools/forma/alat-ruang.mjs` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| alat | Potret studio-bolt-2 (dalam + luar) bersama aset acara, dengan titik lampu ruan… | `tools/forma/potret-studio.mjs` | `tools/forma/potret-studio.mjs` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Dex berkacak pinggang | `dex_pinggang` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex kaget mundur | `dex_kaget` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex melompat dua kali menguji lantai (mendarat di 1,41 dan 2,11 dtk) | `dex_lompat_uji` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex memasang selang gas | `dex_selang` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex memberi aba-aba turun lalu kaget (tersentak di 1,95 dtk) | `dex_aba` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex memutar kenop lewat jendela (kenop diputar di 0,82–1,03 dtk, tangan kiri) | `dex_kenop` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex menaruh lembar atap dari bangku (pasangannya lou_tutup_atap) | `dex_tutup_atap` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex mendongak melihat ke atas | `dex_atas` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex mengelas lantai sambil berlutut (pakai genggam-stang-las dan genggam-topeng… | `dex_las` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex mengencangkan baut setengah berlutut (satu tarikan 0,6 dtk; pakai genggam-k… | `dex_baut` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex mengganti per roda (pakai genggam-per-lama dan genggam-per-tebal) | `dex_ganti_per` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dex menggerinda atap dari bangku (pakai genggam-gerinda) | `dex_gerinda` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou berlutut menyemprot air sabun (semprot di 0,12 dan 0,40 dtk; pakai genggam-… | `lou_sabun` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou berpikir, tangan di dagu | `lou_pikir` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou bertepuk tangan mantap (telapak bertemu di 0,30 lalu tiap 0,42 dtk) | `lou_tepuk` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou cemas, tangan di dada | `lou_takut` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou duduk di tepi lantai van sampai van ambles (menyentuh tepi di 2,55 dtk) | `lou_duduk_tepi` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou duduk di tepi van yang sudah kuat (menyentuh tepi di 2,55 dtk) | `lou_duduk_ringan` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou kaget sampai mundur | `lou_kaget` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou menaruh lembar atap dari bangku (pasangannya dex_tutup_atap, di sisi sebera… | `lou_tutup_atap` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou mendongak melihat ke atas | `lou_atas` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou menggeleng biasa | `lou_geleng_lurus` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou menghela napas lalu menggeleng | `lou_geleng` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Lou terperosok, kaki menembus lantai (butuh lubang di lantai) | `lou_terperosok` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Marv berpikir, tangan di dagu | `marv_pikir` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Marv mendongak melihat ke atas | `marv_atas` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Marv mengangkat tangan | `marv_angkat` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Rico berkacak pinggang | `rico_pinggang` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Rico berpikir, tangan di dagu | `rico_pikir` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Rico bicara dengan tangan (berulang 4 dtk) | `rico_bicara` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Rico mendongak melihat ke atas | `rico_atas` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Rico menunjuk (loncatan satu frame di klip stok (2,42 dtk) sudah disambung) | `rico_tunjuk` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Rico takut, tangan di dada | `rico_takut` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Rico tertawa | `rico_tawa` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Tony berpikir, tangan di dagu | `tony_pikir` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Tony bersorak, tangan ke atas (bahu kanan sedikit lewat batas orang (+24°), di … | `tony_sorak` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Tony di belakang setir, kunci tidak menyala (kunci diputar di 2,85 dan 3,55 dtk) | `tony_setir` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Tony kaget mundur | `tony_kaget` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Tony mengangkat tangan | `tony_angkat` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Tony merayakan kemenangan | `tony_menang` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Tony takut, tangan di dada | `tony_takut` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Bertepuk tangan mantap (Lou) | `tripo:lou_tepuk` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Di belakang setir van (Tony) | `tripo:tony_setir` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Dua lompatan menguji lantai (Dex) | `tripo:dex_lompat_uji` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Duduk di tepi lantai van (Lou) | `tripo:lou_duduk_tepi` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Duduk di tepi lantai van, siku halus (Lou) | `tripo:lou_duduk_tepi_halus` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Duduk di tepi van yang sudah kuat (Lou) | `tripo:lou_duduk_ringan` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Kaget sampai mundur (Lou) | `tripo:lou_kaget` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Memasang selang gas (Dex) | `tripo:dex_selang` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Memberi aba-aba turun lalu kaget (Dex) | `tripo:dex_aba` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Memutar kenop lewat jendela (Dex) | `tripo:dex_kenop` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Menaruh lembar atap (Dex) | `tripo:dex_tutup_atap` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Menaruh lembar atap (Lou) | `tripo:lou_tutup_atap` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Mengelas lantai sambil berlutut (Dex) | `tripo:dex_las` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Mengencangkan baut setengah berlutut (Dex) | `tripo:dex_baut` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Mengganti per roda (Dex) | `tripo:dex_ganti_per` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Menggerinda atap dari bangku (Dex) | `tripo:dex_gerinda` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Menghela napas lalu menggeleng (Lou) | `tripo:lou_geleng` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Menyemprot air sabun (Lou) | `tripo:lou_sabun` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Terperosok ke lantai van (Lou) | `tripo:lou_terperosok` | `motion/PUSTAKA-GERAK.md` | claude/014-gerak-lou-dex |
| gerak | Aki (racikan tripo:jepit_aki, belum dinamai) | `uji:aki` | `motion/episodes/uji-tony-014/tentara.json` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Berlutut mengelas | `014:mengelas` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Dex berkacak pinggang | `014:dex_pinggang` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex kaget mundur | `014:dex_kaget` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex melompat dua kali menguji lantai | `014:lompat_uji` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex memasang selang gas | `014:dex_selang` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex memberi aba-aba turun lalu kaget | `014:dex_aba` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex memutar kenop lewat jendela | `014:dex_kenop` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex menaruh lembar atap dari bangku | `014:dex_tutup_atap` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex mendongak melihat ke atas | `014:dex_atas` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex mengelas lantai sambil berlutut | `014:dex_las` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex mengencangkan baut setengah berlutut | `014:dex_baut` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex mengganti per roda | `014:dex_ganti_per` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Dex menggerinda atap dari bangku | `014:dex_gerinda` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Duduk di jok memegang setir | `014:duduk` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Duduk di tepi lantai van, pose tetap | `014:tepi` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Lou berlutut menyemprot air sabun | `014:lou_sabun` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou berpikir, tangan di dagu | `014:lou_pikir` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou bertepuk tangan mantap | `014:lou_tepuk` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou cemas, tangan di dada | `014:lou_takut` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou duduk di tepi lantai van sampai van ambles | `014:duduk_tepi` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou duduk di tepi van yang sudah kuat | `014:lou_duduk_ringan` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou kaget sampai mundur | `014:lou_kaget` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou menaruh lembar atap dari bangku | `014:lou_tutup_atap` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou mendongak melihat ke atas | `014:lou_atas` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou menggeleng biasa | `014:lou_geleng_lurus` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou menghela napas lalu menggeleng | `014:lou_geleng` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Lou terperosok, kaki menembus lantai | `014:lou_terperosok` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Marv berpikir, tangan di dagu | `014:marv_pikir` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Marv mendongak melihat ke atas | `014:marv_atas` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Marv mengangkat tangan | `014:marv_angkat` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Rico berkacak pinggang | `014:rico_pinggang` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Rico berpikir, tangan di dagu | `014:rico_pikir` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Rico bicara dengan tangan | `014:rico_bicara` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Rico mendongak melihat ke atas | `014:rico_atas` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Rico menunjuk | `014:rico_tunjuk` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Rico takut, tangan di dada | `014:rico_takut` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Rico tertawa | `014:rico_tawa` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Semburan (racikan tripo:kaget_semburan, belum dinamai) | `uji:semburan` | `motion/episodes/uji-tony-014/tentara.json` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Tarik_a (racikan tripo:tarik_teman_a, belum dinamai) | `uji:tarik_a` | `motion/episodes/uji-tony-014/tentara.json` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Tarik_b (racikan tripo:tarik_teman_b, belum dinamai) | `uji:tarik_b` | `motion/episodes/uji-tony-014/tentara.json` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Tombol (racikan tripo:tekan_tombol, belum dinamai) | `uji:tombol` | `motion/episodes/uji-tony-014/tentara.json` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Tony berpikir, tangan di dagu | `014:tony_pikir` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Tony bersorak, tangan ke atas | `014:tony_sorak` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Tony di belakang setir, kunci tidak menyala | `014:di_setir` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Tony kaget mundur | `014:tony_kaget` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Tony mengangkat tangan | `014:tony_angkat` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Tony merayakan kemenangan | `014:tony_menang` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Tony takut, tangan di dada | `014:tony_takut` | `motion/episodes/014-lima-masalah/tentara.json` | claude/014-gerak-lou-dex |
| gerak | Tunggu (racikan tripo:lari_tunggu, belum dinamai) | `uji:tunggu` | `motion/episodes/uji-tony-014/tentara.json` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Turun_oven (racikan tripo:turunkan_oven, belum dinamai) | `uji:turun_oven` | `motion/episodes/uji-tony-014/tentara.json` | claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| gerak | Ulur (racikan tripo:tekan_bemper, belum dinamai) | `uji:ulur` | `motion/episodes/uji-van-studio/tentara.json` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| kit | kamera dipanggul gaya reality show mulai detik a dari p melihat s; o = {ke, k, … | `kru.js:panggul` | `motion/kit/kru.js` | claude/014-gerak-lou-dex |
| kit | rekam pose tokoh sekarang sebagai bahan sambungan halus | `kru.js:tulangLokal` | `motion/kit/kru.js` | claude/014-gerak-lou-dex |
| kit | sambungan halus antar gerak: const B = tulangLokal(A); A.pose(klipBaru, …); pud… | `kru.js:pudar` | `motion/kit/kru.js` | claude/014-gerak-lou-dex |
| kit | KRU: alat gaya reality show Bolt by Midnight. Asalnya 014 "Five Problems", dipa… | `kru.js` | `motion/kit/kru.js` | claude/014-gerak-lou-dex |
| kit | TWIST + CORRECTIVE (1 Jan 2027). Rig Tripo cuma punya bahu, lengan atas, lengan… | `sendi.js` | `motion/kit/sendi.js` | claude/014-gerak-lou-dex |
| kit | VAN BOLT: alat untuk van panjang acara Bolt by Midnight | `van-bolt.js` | `motion/kit/van-bolt.js` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| kit | buang segitiga yang tes(x, y, z)-nya benar (mis. kaca satu jendela di mesh gabu… | `van-bolt.js:buang` | `motion/kit/van-bolt.js` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| kit | kunci kontak dipisah dari dasbor jadi grup yang bisa diputar: k.rotation.z = -.… | `van-bolt.js:kunci` | `motion/kit/van-bolt.js` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| suara | masalah ke-i muncul, dentum pendek yang makin tinggi (asal 014 Five Problems) | `nada_masalah` | `motion/kit/racikan.py` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| suara | musik dari motion/musik muncul dan hilang halus di antara dua detik (asal 014 F… | `musik_potong` | `motion/kit/racikan.py` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| suara | satu masalah di daftar layar dicoret, goresan lalu denting kecil (asal 014 Five… | `coret_daftar` | `motion/kit/racikan.py` | claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |

Benda 3D yang hanya ada di cabang: 5 (claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1); lihat `katalog.json`.

## Resep kamera (sudut khas)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Benda melayang lewat dekat lensa | `bendaKeLensa` | dipakai 3 adegan (046, 051, 052), belum dinilai juri, user 1,3, gabungan 1,3 · Kamera diam di samping lintasan; roda, bom, topi, atau selongsong terbang mendekat dan lewat persis di depan lensa · RK.bendaKeLensa({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Dari atas ekor ke pengejar | `atasEkor` | dipakai 1 adegan (052), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera di atas badan belakang menghadap ke belakang; ekor dan sirip di depan lensa, pengejar membesar di belakangnya · RK.atasEkor({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Dari dalam tabung atau laras | `dalamTabung` | dipakai 4 adegan (043, 046, 047, 050), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera di dalam tabung torpedo atau laras beralur, mulutnya bulat terang, lalu dunia di luar atau benda keluar lewat lensa · RK.dalamTabung({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Dari hidung kaca pengebom | `hidungKaca` | dipakai 5 adegan (042), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera di dalam hidung kaca, rangka kaca membingkai layar, laut atau sasaran di bawah dan di depan · RK.hidungKaca({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Dari mata pelakunya | `mataPelaku` | dipakai 11 adegan (039, 043, 046, 049, 051, 053), belum dinilai juri, user 1,3, gabungan 1,3 · Kamera di mata orang yang berbuat, tangannya sendiri masuk layar (menulis, turun tangga, memutar katup) · RK.mataPelaku({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Dari mata pilot | `mataPilot` | dipakai 7 adegan (042, 051, 052), belum dinilai juri, user 1,7, gabungan 1,7 · Kamera di mata pilot menghadap kaca depan, panel dan bingkai kanopi di layar, cakrawala ikut miring saat pesawat berbelok · RK.mataPilot({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Di bawah perut yang menyapu lewat | `bawahPerut` | dipakai 10 adegan (041, 046, 048, 051, 052, 053), belum dinilai juri, user 1,1, gabungan 1,1 · Kamera rendah di bawah jalur pesawat atau kapal; perut, roda, ruang bom menutup layar saat lewat di atas · RK.bawahPerut({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Di depan benda sambil menoleh ke belakang | `depanMenoleh` | dipakai 1 adegan (048), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera terbang di depan peluru atau pesawat, melihat ke belakang: benda itu dan penembaknya di belakang · RK.depanMenoleh({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Dipanggul lalu zoom mendadak ke muka | `panggulZoom` | belum dipakai adegan mana pun · Kamera panggul melihat kejadian, lalu lensa zoom mendadak ke muka orang: kelewatan sedikit, bingkai meleset, lalu dibetulkan bersama fokusnya · RK.panggulZoom({…}) | `motion/kit/resep-kamera.js` | main +5 cabang · disetujui user (27 Des) |
| Dipanggul mengikuti orang jalan | `panggulIkut` | belum dipakai adegan mana pun · Kamera panggul mengikuti orang yang jalan: goyang halus, badan kamera naik turun ikut langkah, bingkainya terlambat sedikit lalu menyusul · RK.panggulIkut({…}) | `motion/kit/resep-kamera.js` | main +5 cabang · disetujui user (27 Des) |
| Drone masuk pintu atau naik ke atap | `drone` | belum dipakai adegan mana pun · Terbang halus sepanjang jalur: laju naik pelan, rata di tengah, mengerem panjang lalu melayang; letak, arah pandang, dan miringnya diratakan supaya tidak ada sentakan · RK.drone({…}) | `motion/kit/resep-kamera.js` | main +5 cabang · disetujui user (27 Des) |
| Kamera pengawas di pojok atas | `cctv` | belum dipakai adegan mana pun · Diam di pojok atas, lensa lebar melengkung, gambar buram berbintik dan tersendat, jam kecil di sudut. Lengkung, bintik, dan jamnya dari kit layar-acara (LA) · RK.cctv({…}) | `motion/kit/resep-kamera.js` | main +5 cabang · disetujui user (27 Des) |
| Lawan di cermin kokpit | `cerminKokpit` | dipakai 1 adegan (052), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera dekat sekali ke cermin di bingkai kanopi; yang terlihat di cermin adalah pengejar di belakang. Cermin pantul dipasang di episode · RK.cerminKokpit({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Lensa di tanah, benda lewat di atasnya | `lensaTanah` | dipakai 10 adegan (044, 045, 047, 053), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera ditanam di tanah, salju, air, atau landasan, menengadah: rantai tank, kolong truk, sepatu bot, atau roda pesawat lewat di atas lensa · RK.lensaTanah({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Lewat celah atau lubang | `lewatCelah` | dipakai 15 adegan (041, 044, 045, 046, 047, 048, 049, 050, 051), belum dinilai juri, user 1,1, gabungan 1,1 · Kamera tepat di balik celah intip, jari-jari roda, lubang pintu, palka, atau laci: bingkai gelap di tepi, yang dilihat di tengah · RK.lewatCelah({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Lewat lingkaran bidikan lawan | `lewatBidikan` | dipakai 2 adegan (052), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera di mata penembak lawan, sasaran bergoyang di dalam lingkaran bidik lalu masuk ke tengah. Cincin bidik dipasang di episode · RK.lewatBidikan({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Menempel di alat yang bergerak | `aksiMenempel` | belum dipakai adegan mana pun · Kamera kecil dijepit di kait derek, gagang kunci, atau dongkrak: alatnya diam di layar, dunianya yang berayun dan berputar · RK.aksiMenempel({…}) | `motion/kit/resep-kamera.js` | main +5 cabang · disetujui user (27 Des) |
| Menempel di belakang benda yang melaju | `ikutBelakang` | dipakai 9 adegan (039, 041, 042, 046, 047, 048, 051, 052), belum dinilai juri, user 1,4, gabungan 1,4 · Kamera menempel tepat di belakang torpedo, peluru, bom, atau burung; dunia lewat, benda itu tetap di tengah sampai kena · RK.ikutBelakang({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Menunggang laras, melihat balik ke awak | `tungganLaras` | dipakai 4 adegan (043, 044, 046, 048), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera di atas ujung laras atau ujung benda, menghadap ke belakang: laras memanjang ke awaknya yang membidik · RK.tungganLaras({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Menyusuri laras dari moncong ke muka penembak | `susurLaras` | dipakai 2 adegan (044, 047), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera mulai di depan moncong, bergeser menyusuri laras sampai muka penembak di ujungnya · RK.susurLaras({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Muka di balik kaca jarum | `balikKaca` | dipakai 3 adegan (043, 046, 053), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera di balik kaca alat ukur: jarum dan angka besar di depan, muka orang yang membacanya di belakang · RK.balikKaca({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Mundur dari detail sampai semuanya terlihat | `mundurUngkap` | dipakai 7 adegan (041, 044, 045, 052, 053), belum dinilai juri, user 1,1, gabungan 1,1 · Mulai dari detail kecil memenuhi layar (kabel bom, muka di jendela), mundur terus sampai keadaan besarnya terungkap · RK.mundurUngkap({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Naik lurus dari bawah | `naikLurus` | dipakai 3 adegan (039, 044), belum dinilai juri, user 1,3, gabungan 1,3 · Kamera naik tegak dari satu titik (lubang, menara), terus menatap titik itu sampai keadaan di sekelilingnya terlihat · RK.naikLurus({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Potongan: dalam dan luar sekaligus | `potongan` | dipakai 4 adegan (041, 045, 047, 050), belum dinilai juri, user 1,3, gabungan 1,3 · Kamera tegak lurus ke bidang potong (dinding tank, tangki kapal): luar kena tembak, dalam orangnya selamat · RK.potongan({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Tegak lurus dari atas | `tegakLurus` | dipakai 8 adegan (043, 045, 046, 048, 049, 050, 053), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera tepat di atas, menghadap lurus ke bawah: bentuk dan bayangan benda masuk pas ke tempatnya (dok, geladak, lingkaran jejak) · RK.tegakLurus({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Turun menembus geladak | `turunMenembus` | dipakai 1 adegan (041), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera turun lurus menembus geladak atau atap ke ruang di bawahnya (tangki, palka, ruang mesin), lalu mendatar · RK.turunMenembus({…}) | `motion/kit/resep-kamera.js` | main +10 cabang · disetujui user (27 Des) |
| Wawancara menghadap kamera | `wawancara` | belum dipakai adegan mana pun · Kaki tiga setinggi mata, orangnya di sepertiga layar, latar buram, kamera merapat pelan sekali · RK.wawancara({…}) | `motion/kit/resep-kamera.js` | main +5 cabang · disetujui user (27 Des) |

## Resep suasana (cahaya, cuaca, warna, bunyi latar)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Di bawah laut | `bawah-laut` | dipakai 10 adegan (046, 050), belum dinilai juri, user 1,0, gabungan 1,0 · Biru hijau pekat, sinar dari permukaan, salju laut melayang. Kapal selam berburu, torpedo di air · RS.pakai('bawah-laut') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Di dalam badan pesawat | `kabin-pesawat` | dipakai 8 adegan (042, 053), belum dinilai juri, user 1,4, gabungan 1,4 · Ruang rusuk logam, sinar matahari masuk dari jendela samping. Penembak, juru foto, penumpang · RS.pakai('kabin-pesawat') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Fajar di laut | `fajar-laut` | dipakai 1 adegan (045), belum dinilai juri, user 1,0, gabungan 1,0 · Langit biru pucat ke jingga di cakrawala, cahaya rendah dari depan. Pagi sesudah malam yang panjang · RS.pakai('fajar-laut') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Fajar di padang | `padang-fajar` | dipakai 1 adegan (047), belum dinilai juri, user 1,0, gabungan 1,0 · Cakrawala jingga, kabut pagi tebal, matahari rendah di belakang benda. Sebelum serangan · RS.pakai('padang-fajar') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Geladak terbakar | `geladak-terbakar` | dipakai 7 adegan (043), belum dinilai juri, user 1,0, gabungan 1,0 · Siang kelabu tembaga, asap hitam mengepul, api di geladak. Kapal kena tembak · RS.pakai('geladak-terbakar') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Kabut hutan tempur | `kabut-hutan` | dipakai 6 adegan (039), belum dinilai juri, user 2,0, gabungan 2,0 · Kelabu cokelat, kabut tebal rendah di antara pohon, matahari pucat. Hutan Argonne, terkepung · RS.pakai('kabut-hutan') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Kokpit di udara | `kokpit` | dipakai 7 adegan (052), belum dinilai juri, user 2,0, gabungan 2,0 · Langit tinggi, cahaya dari depan atas masuk kaca, isi lembut di panel. Mata pilot, cermin, bidikan · RS.pakai('kokpit') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Lampu darurat merah | `darurat-merah` | dipakai 2 adegan (050), belum dinilai juri, user 1,0, gabungan 1,0 · Hampir hitam, satu lampu merah redup, kabut tebal. Kapal selam karam, ruang gelap tanpa listrik · RS.pakai('darurat-merah') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Landasan siang | `landasan` | dipakai 3 adegan (042, 048), belum dinilai juri, user 1,3, gabungan 1,3 · Biru muda, cahaya keras, kabut tipis di landasan. Pesawat lepas landas, pangkalan pulau · RS.pakai('landasan') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Langit tinggi | `langit-tinggi` | dipakai 21 adegan (042, 051, 052), belum dinilai juri, user 1,7, gabungan 1,7 · Biru dalam di atas awan, cahaya keras, kabut nyaris tidak ada. Pesawat di ketinggian 7.000 m · RS.pakai('langit-tinggi') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Laut kelabu, langit mendung | `kelabu-laut` | dipakai 18 adegan (043, 053), belum dinilai juri, user 1,0, gabungan 1,0 · Awan rendah, cahaya datar dingin, laut gelap. Pertempuran laut yang berat, hujan badai · RS.pakai('kelabu-laut') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Lorong batu terang | `ruang-batu` | dipakai 7 adegan (051), belum dinilai juri, user 1,0, gabungan 1,0 · Dinding kelabu pucat, cahaya dari atas, kabut nyaris tidak ada. Penjara, lorong benteng · RS.pakai('ruang-batu') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Malam di laut | `malam-laut` | dipakai 23 adegan (045, 049, 050), belum dinilai juri, user 1,0, gabungan 1,0 · Hampir hitam biru, bulan dingin dari samping, laut memantul samar. Menyusup malam, kapal selam di permukaan · RS.pakai('malam-laut') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Malam di padang | `malam-padang` | dipakai 2 adegan (047), belum dinilai juri, user 1,0, gabungan 1,0 · Biru gelap, bulan pucat dari samping rendah. Zeni menyelinap, ledakan malam terlihat terang · RS.pakai('malam-padang') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Padang siang terang | `padang-siang` | dipakai 19 adegan (047), belum dinilai juri, user 1,0, gabungan 1,0 · Langit biru, ladang hijau, kabut tipis di kejauhan. Tank di jalan, pertempuran terbuka · RS.pakai('padang-siang') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Pantai tropis siang | `pantai-tropis` | dipakai 9 adegan (048), belum dinilai juri, user 1,0, gabungan 1,0 · Biru tajam, cakrawala putih, matahari tinggi. Pulau, pantai pendaratan · RS.pakai('pantai-tropis') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Ruang kantor lampu kuning | `kantor-lampu` | dipakai 2 adegan (049), belum dinilai juri, user 1,0, gabungan 1,0 · Cokelat gelap, lampu meja hangat, kabut tipis. Membaca dokumen, ruang komandan · RS.pakai('kantor-lampu') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Ruang kapal kemasukan air | `ruang-banjir` | dipakai 12 adegan (041, 049), belum dinilai juri, user 1,1, gabungan 1,1 · Gelap hijau kehitaman, senter dan cahaya dari palka, air naik. Mengambil buku sandi sebelum tenggelam · RS.pakai('ruang-banjir') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Ruang kendali kapal selam | `ruang-kapal-selam` | dipakai 11 adegan (046, 050), belum dinilai juri, user 1,0, gabungan 1,0 · Gelap kelabu dingin, cahaya putih dari lampu atas, kabut rapat. Periskop, jarum, juru torpedo · RS.pakai('ruang-kapal-selam') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Salju siang kelabu | `salju-siang` | dipakai 13 adegan (044), belum dinilai juri, user 1,0, gabungan 1,0 · Langit putih kelabu, salju turun, cahaya datar. Ladang salju, hutan cemara musim dingin · RS.pakai('salju-siang') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Salju terang tinggi | `salju-terang` | dipakai 8 adegan (051), belum dinilai juri, user 1,0, gabungan 1,0 · Biru jernih, salju berkilau, matahari rendah keemasan. Terbang rendah di atas desa salju · RS.pakai('salju-terang') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Senja di salju | `salju-senja` | dipakai 5 adegan (044), belum dinilai juri, user 1,0, gabungan 1,0 · Biru tua ke jingga merah di cakrawala, matahari hampir tenggelam. Pertahanan terakhir sebelum gelap · RS.pakai('salju-senja') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Siang cerah di laut | `siang-laut` | dipakai 19 adegan (041, 048, 052), belum dinilai juri, user 1,6, gabungan 1,6 · Langit biru tua, cakrawala terang, laut bergelombang. Konvoi, kapal berlayar, serangan udara siang · RS.pakai('siang-laut') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Sore keemasan | `sore-emas` | dipakai 4 adegan (041, 043, 053), belum dinilai juri, user 1,3, gabungan 1,3 · Matahari rendah jingga dari samping, bayangan panjang. Pulang, selamat, penutup yang lega · RS.pakai('sore-emas') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |
| Tabir asap keemasan | `tabir-asap` | dipakai 1 adegan (043), belum dinilai juri, user 1,0, gabungan 1,0 · Kabut kuning kecokelatan menelan kapal, matahari tembus samar. Kapal bersembunyi di asap · RS.pakai('tabir-asap') | `motion/kit/resep-suasana.js` | main +10 cabang · disetujui user (27 Des) |

## Benda 3D (GLB)

77 berkas di `assets/forma/<kunci>.glb`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): `katalog/katalog.json`, atau `node katalog/katalog.cjs cari <kata>`.

| Kelompok | Jumlah | Contoh kunci |
|---|---|---|
| Barang genggam | 8 | `genggam-cangkir`, `genggam-kuas-lukis`, `genggam-kunci-inggris`, `genggam-kunci-pas` |
| Barang kecil | 8 | `barang-bangku`, `barang-derek-gantri-industri`, `barang-drum`, `barang-drum-merah` |
| Pizza Car Part 4 | 8 | `genggam-botol-semprot`, `genggam-gerinda`, `genggam-kunci-momen`, `genggam-meteran` |
| Perabot | 7 | `perabot-kursi`, `perabot-meja-bengkel-kayu`, `perabot-meja-kantor`, `perabot-meja-kerja-kayu` |
| Tokoh dan senapan pahatan | 7 | `dex-baru`, `lou-baru`, `marv-baru`, `rico-baru` |
| Van | 4 | `van`, `van-panjang-butut`, `van-panjang-bongkar`, `van-panjang-jadi` |
| Mobil | 3 | `mobil-sedan-87-bongkar`, `mobil-sedan-87-merah`, `mobil-sedan-87-butut` |
| Set tetap acara | 3 | `studio-bolt`, `studio-bolt-2-luar`, `studio-bolt-2` |
| Pizza Car Part 1 | 2 | `genggam-jepit-aki-hitam`, `genggam-jepit-aki-merah` |
| Roda | 2 | `roda-bonus`, `roda-undian` |
| Derek | 1 | `derek-mesin` |
| Dongkrak | 1 | `dongkrak-lantai` |
| Gantungan | 1 | `gantungan-oven` |
| Garasi | 1 | `garasi-bengkel` |
| Gedung | 1 | `gedung-bengkel-kereta-klasik` |
| Gerai | 1 | `gerai-marv` |
| Jackstand | 1 | `jackstand` |
| Jam | 1 | `jam-dinding-selam-43` |
| Jok | 1 | `jok-balap` |
| Kaleng | 1 | `kaleng-cat-42` |
| Kamera | 1 | `kamera-cctv` |
| Karpet | 1 | `karpet-jamuran` |
| Kendaraan | 1 | `kendaraan-taksi` |
| Kursi | 1 | `kursi-van` |
| Lampu | 1 | `lampu-sorot-studio` |
| Mesin | 1 | `mesin-las` |
| Oven | 1 | `oven-batu-gas` |
| Panggung | 1 | `panggung-roda` |
| Penyedot | 1 | `penyedot-debu` |
| Pikap | 1 | `pikap` |
| Pojok | 1 | `pojok-wawancara` |
| Rangka | 1 | `rangka-bagasi` |
| Ruang | 1 | `ruang-cat` |
| Suspensi | 1 | `suspensi-belakang` |
| Troli | 1 | `troli-oven` |

## Komponen interior (isi-*)

3 berkas di `assets/forma/<kunci>.glb`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): `katalog/katalog.json`, atau `node katalog/katalog.cjs cari <kata>`.

| Kelompok | Jumlah | Contoh kunci |
|---|---|---|
| Komponen interior | 3 | `isi-aki`, `isi-mesin-bensin4`, `isi-mesin-datar` |

## Tokoh dan karakter stok

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| 20 tokoh siap pakai (YTOrangTripo) | Bapak kampung | `bapak` | YTOrangTripo tokoh 'bapak' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Baret | `baret` | YTOrangTripo tokoh 'baret' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Buruh pabrik | `buruh` | YTOrangTripo tokoh 'buruh' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Infantri | `infantri` | YTOrangTripo tokoh 'infantri' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Inggris | `inggris` | YTOrangTripo tokoh 'inggris' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Insinyur | `insinyur` | YTOrangTripo tokoh 'insinyur' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Laksamana | `laksamana` | YTOrangTripo tokoh 'laksamana' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Mekanik perempuan | `mekanik` | YTOrangTripo tokoh 'mekanik' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Nelayan | `nelayan` | YTOrangTripo tokoh 'nelayan' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Nona kota | `nona` | YTOrangTripo tokoh 'nona' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejabat berjas | `pejabat` | YTOrangTripo tokoh 'pejabat' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejuang | `pejuang` | YTOrangTripo tokoh 'pejuang' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Pejuang perempuan | `pejuangwati` | YTOrangTripo tokoh 'pejuangwati' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Penerbang | `penerbang` | YTOrangTripo tokoh 'penerbang' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Penyandi | `penyandi` | YTOrangTripo tokoh 'penyandi' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Perwira | `perwira` | YTOrangTripo tokoh 'perwira' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Perwira Blok Timur | `soviet` | YTOrangTripo tokoh 'soviet' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Petani ladang | `petani` | YTOrangTripo tokoh 'petani' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Petani padi | `capingan` | YTOrangTripo tokoh 'capingan' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Profesor | `profesor` | YTOrangTripo tokoh 'profesor' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Seniman | `seniman` | YTOrangTripo tokoh 'seniman' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Sultan | `sultan` | YTOrangTripo tokoh 'sultan' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Turis | `turis` | YTOrangTripo tokoh 'turis' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 20 tokoh siap pakai (YTOrangTripo) | Wartawan | `wartawan` | YTOrangTripo tokoh 'wartawan' | `engine/orang-tripo.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Anak kecil | `anak` | YTOrangTambahan.TOKOH['anak'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Astronot | `astronot` | YTOrangTambahan.TOKOH['astronot'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Awak tank | `awakTank` | YTOrangTambahan.TOKOH['awakTank'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Dokter gigi | `dokterGigi` | YTOrangTambahan.TOKOH['dokterGigi'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Fotografer | `fotografer` | YTOrangTambahan.TOKOH['fotografer'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Nakhoda kapal | `nakhoda` | YTOrangTambahan.TOKOH['nakhoda'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Nenek | `nenek` | YTOrangTambahan.TOKOH['nenek'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pasukan khusus | `pasukanKhusus` | YTOrangTambahan.TOKOH['pasukanKhusus'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pedagang Inggris abad ke-17 | `saudagar` | YTOrangTambahan.TOKOH['saudagar'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pejuang Amerika 1775 | `milisi` | YTOrangTambahan.TOKOH['milisi'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut asing | `pelautAsing` | YTOrangTambahan.TOKOH['pelautAsing'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut Belanda abad ke-17 | `pelautVoc` | YTOrangTambahan.TOKOH['pelautVoc'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut Indonesia | `pelautIndonesia` | YTOrangTambahan.TOKOH['pelautIndonesia'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Penjaga penjara Jerman | `penjaga` | YTOrangTambahan.TOKOH['penjaga'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Raja Swedia | `raja` | YTOrangTambahan.TOKOH['raja'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Teknisi radio | `teknisi` | YTOrangTambahan.TOKOH['teknisi'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Australia | `australia` | YTOrangTambahan.TOKOH['australia'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Belanda 1949 | `belanda49` | YTOrangTambahan.TOKOH['belanda49'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Vietnam 1960-an | `vietnam` | YTOrangTambahan.TOKOH['vietnam'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| 62 karakter tambahan (YTOrangTambahan) | Warga Banda | `wargaBanda` | YTOrangTambahan.TOKOH['wargaBanda'] | `engine/orang-tambahan.js` | main +10 cabang · stok karakter, disetujui user |
| peran di pasukan perang | Peran pasukan: juru radio | `peran-radio` |  | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pemimpin regu | `peran-pemimpin` |  | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pengangkut | `peran-pengangkut` |  | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: pengintai | `peran-pengintai` |  | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: penjaga malam | `peran-lentera` |  | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: petugas medis | `peran-medis` |  | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| peran di pasukan perang | Peran pasukan: terluka | `peran-terluka` |  | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |

## Pasukan perang

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Gerilyawan rimba (1960-an) | `gerilyaRimba` | pasukanPerang('gerilyaRimba') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri abu 1918 (1918) | `jerman18` | pasukanPerang('jerman18') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri Amerika (1944) | `amerika44` | pasukanPerang('amerika44') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri Amerika 1918 (1918) | `amerika18` | pasukanPerang('amerika18') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri Amerika Vietnam (1968) | `amerika68` | pasukanPerang('amerika68') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri helm berduri (1914) | `jerman14` | pasukanPerang('jerman14') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri helm piring (1916 / 1940) | `inggris16` | pasukanPerang('inggris16') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri jas hijau (1812) | `grenadierHijau` | pasukanPerang('grenadierHijau') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri Jepang (1942) | `jepang42` | pasukanPerang('jepang42') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri Jerman (1944) | `jerman44` | pasukanPerang('jerman44') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri mantel biru (1916) | `prancis16` | pasukanPerang('prancis16') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Infanteri topi tabung (1812) | `grenadier` | pasukanPerang('grenadier') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Laskar Nusantara (abad ke-19) | `laskarNusantara` | pasukanPerang('laskarNusantara') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Laskar rakyat (1945–1949) | `laskar45` | pasukanPerang('laskar45') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Pasukan musim dingin (1942) | `sovietDingin` | pasukanPerang('sovietDingin') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Pejuang bawah tanah Eropa (1943) | `partisan` | pasukanPerang('partisan') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Pejuang pegunungan (1980-an) | `pejuangGunung` | pasukanPerang('pejuangGunung') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Pengawal istana Zanzibar (1896) | `pengawalIstana` | pasukanPerang('pengawalIstana') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Prajurit topi lebar (1915–1945) | `anzac` | pasukanPerang('anzac') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Serdadu Hindia Belanda (1900-an) | `kolonial` | pasukanPerang('kolonial') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Serdadu jas merah (1775) | `jasMerah` | pasukanPerang('jasMerah') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Serdadu kompeni (abad ke-17) | `kompeni` | pasukanPerang('kompeni') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Tentara Belanda (1947–1949) | `belandaKnil` | pasukanPerang('belandaKnil') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Tentara gurun modern (2000-an) | `gurunModern` | pasukanPerang('gurunModern') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Tentara hutan modern (1980–sekarang) | `rimbaModern` | pasukanPerang('rimbaModern') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Tentara jas biru (1776) | `kontinental` | pasukanPerang('kontinental') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Tentara Merah (1943) | `soviet43` | pasukanPerang('soviet43') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |
| Tentara republik (1947–1949) | `tentara45` | pasukanPerang('tentara45') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | main +10 cabang · belum disetujui user |

## Tentara racikan episode

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| 011-pizza-car-p1 | buruh montir2 (011-pizza-car-p1) | `011:montir2` | resep buruh, diubah: baju celana warnaTopi · salin dari motion/episodes/011-pizza-car-p1/tentara.json | `motion/episodes/011-pizza-car-p1/tentara.json` | main +7 cabang |
| 011-pizza-car-p1 | buruh montir3 (011-pizza-car-p1) | `011:montir3` | resep buruh, diubah: kulit rambut topi warnaTopi baju celana · salin dari motion/episodes/011-pizza-car-p1/te… | `motion/episodes/011-pizza-car-p1/tentara.json` | main +7 cabang |
| 011-pizza-car-p1 | dex dex (011-pizza-car-p1) | `011:dex` | resep dex · salin dari motion/episodes/011-pizza-car-p1/tentara.json | `motion/episodes/011-pizza-car-p1/tentara.json` | main +7 cabang |
| 011-pizza-car-p1 | lou lou (011-pizza-car-p1) | `011:lou` | resep lou · salin dari motion/episodes/011-pizza-car-p1/tentara.json | `motion/episodes/011-pizza-car-p1/tentara.json` | main +7 cabang |
| 011-pizza-car-p1 | mekanik montir1 (011-pizza-car-p1) | `011:montir1` | resep mekanik · salin dari motion/episodes/011-pizza-car-p1/tentara.json | `motion/episodes/011-pizza-car-p1/tentara.json` | main +7 cabang |
| 011-pizza-car-p1 | rico rico (011-pizza-car-p1) | `011:rico` | resep rico · salin dari motion/episodes/011-pizza-car-p1/tentara.json | `motion/episodes/011-pizza-car-p1/tentara.json` | main +7 cabang |
| 011-pizza-car-p1 | tony tony (011-pizza-car-p1) | `011:tony` | resep tony · salin dari motion/episodes/011-pizza-car-p1/tentara.json | `motion/episodes/011-pizza-car-p1/tentara.json` | main +7 cabang |
| 014-pizza-car-p4 | buruh montir2 (014-pizza-car-p4) | `014:montir2` | resep buruh, diubah: baju celana warnaTopi · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| 014-pizza-car-p4 | buruh montir3 (014-pizza-car-p4) | `014:montir3` | resep buruh, diubah: kulit rambut topi warnaTopi baju celana · salin dari motion/episodes/014-pizza-car-p4/te… | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| 014-pizza-car-p4 | dex dex (014-pizza-car-p4) | `014:dex` | resep dex · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| 014-pizza-car-p4 | lou lou (014-pizza-car-p4) | `014:lou` | resep lou · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| 014-pizza-car-p4 | marv marv (014-pizza-car-p4) | `014:marv` | resep marv · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| 014-pizza-car-p4 | mekanik montir1 (014-pizza-car-p4) | `014:montir1` | resep mekanik · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| 014-pizza-car-p4 | rico rico (014-pizza-car-p4) | `014:rico` | resep rico · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| 014-pizza-car-p4 | tony tony (014-pizza-car-p4) | `014:tony` | resep tony · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| uji-empat-baru | marv-baru marv (uji-empat-baru) | `uji:marv` | resep marv-baru · salin dari motion/episodes/uji-empat-baru/tentara.json | `motion/episodes/uji-empat-baru/tentara.json` | main +4 cabang |
| uji-kamera | buruh montir2 (uji-kamera) | `uji:montir2` | resep buruh, diubah: baju celana warnaTopi · salin dari motion/episodes/uji-kamera/tentara.json | `motion/episodes/uji-kamera/tentara.json` | main +5 cabang |
| uji-kamera | buruh montir3 (uji-kamera) | `uji:montir3` | resep buruh, diubah: kulit rambut topi warnaTopi baju celana · salin dari motion/episodes/uji-kamera/tentara.… | `motion/episodes/uji-kamera/tentara.json` | main +5 cabang |
| uji-kamera | dex dex (uji-kamera) | `uji:dex` | resep dex · salin dari motion/episodes/uji-kamera/tentara.json | `motion/episodes/uji-kamera/tentara.json` | main +10 cabang |
| uji-kamera | lou lou (uji-kamera) | `uji:lou` | resep lou · salin dari motion/episodes/uji-kamera/tentara.json | `motion/episodes/uji-kamera/tentara.json` | main +10 cabang |
| uji-kamera | mekanik montir1 (uji-kamera) | `uji:montir1` | resep mekanik · salin dari motion/episodes/uji-kamera/tentara.json | `motion/episodes/uji-kamera/tentara.json` | main +5 cabang |
| uji-kamera | rico rico (uji-kamera) | `uji:rico` | resep rico · salin dari motion/episodes/uji-kamera/tentara.json | `motion/episodes/uji-kamera/tentara.json` | main +10 cabang |
| uji-tony-kerja | tony-baru tony (uji-tony-kerja) | `uji:tony` | resep tony-baru · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +10 cabang |

## Barang di tangan

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
|  | Bambu runcing | `bambu-runcing` | barang: [['bambu-runcing']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Bendera polos | `bendera-polos` | barang: [['bendera-polos']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Bola | `bola` | barang: [['bola']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Boneka beruang | `boneka` | barang: [['boneka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Bor gigi | `bor-gigi` | barang: [['bor-gigi']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Botol semprot sabun | `botol-semprot` | barang: [['botol-semprot']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +5 cabang · disetujui user |
|  | Buku | `buku-tutup` | barang: [['buku-tutup']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Buku catatan | `buku-terbuka` | barang: [['buku-terbuka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Cangkir | `cangkir` | barang: [['cangkir']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Cangkul | `cangkul` | barang: [['cangkul']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Ember | `ember` | barang: [['ember']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Gerinda tangan | `gerinda` | barang: [['gerinda']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +5 cabang · disetujui user |
|  | Gulungan peta | `peta-gulung` | barang: [['peta-gulung']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Gulungan tambang | `tambang` | barang: [['tambang']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Jepit aki hitam | `jepit-aki-hitam` | barang: [['jepit-aki-hitam']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +9 cabang · disetujui user |
|  | Jepit aki merah | `jepit-aki-merah` | barang: [['jepit-aki-merah']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +9 cabang · disetujui user |
|  | Jeriken | `jeriken` | barang: [['jeriken']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Kaca mulut | `kaca-mulut` | barang: [['kaca-mulut']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Kamera | `kamera` | barang: [['kamera']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Kantong koin | `kantong-koin` | barang: [['kantong-koin']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Keranjang pala | `keranjang-pala` | barang: [['keranjang-pala']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Keris | `keris` | barang: [['keris']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Kuas | `kuas-lukis` | barang: [['kuas-lukis']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Kunci inggris | `kunci-inggris` | barang: [['kunci-inggris']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Kunci momen | `kunci-momen` | barang: [['kunci-momen']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +5 cabang · disetujui user |
|  | Kunci pas | `kunci-pas` | barang: [['kunci-pas']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +9 cabang · disetujui user |
|  | Layang-layang | `layangan` | barang: [['layangan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Lentera | `lentera` | barang: [['lentera']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Meteran gulung | `meteran` | barang: [['meteran']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +5 cabang · disetujui user |
|  | Palet cat | `palet` | barang: [['palet']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Palu | `palu` | barang: [['palu']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Pancing | `pancing` | barang: [['pancing']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Papan jepit | `papan-jepit` | barang: [['papan-jepit']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Pedang pelaut | `pedang-pelaut` | barang: [['pedang-pelaut']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Pena bulu | `pena-bulu` | barang: [['pena-bulu']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Per lama | `per-lama` | barang: [['per-lama']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +5 cabang · disetujui user |
|  | Per tebal | `per-tebal` | barang: [['per-tebal']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +5 cabang · disetujui user |
|  | Permen lolipop | `lolipop` | barang: [['lolipop']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Peta terbuka | `peta-terbuka` | barang: [['peta-terbuka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Radio genggam | `radio-genggam` | barang: [['radio-genggam']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Seikat padi | `ikat-padi` | barang: [['ikat-padi']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Stang las | `stang-las` | barang: [['stang-las']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +5 cabang · disetujui user |
|  | Surat peringatan | `surat-peringatan` | barang: [['surat-peringatan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +9 cabang · disetujui user |
|  | Tampah pala | `tampah-pala` | barang: [['tampah-pala']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Tas belanja | `tas-belanja` | barang: [['tas-belanja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Tas kerja | `tas-kerja` | barang: [['tas-kerja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Tas tangan | `tas-tangan` | barang: [['tas-tangan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Teropong | `teropong-dua` | barang: [['teropong-dua']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Teropong panjang | `teropong-panjang` | barang: [['teropong-panjang']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Tombak | `tombak` | barang: [['tombak']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Tongkat jalan | `tongkat-jalan` | barang: [['tongkat-jalan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Tongkat kayu | `tongkat-tua` | barang: [['tongkat-tua']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Tongkat kerajaan | `tongkat-raja` | barang: [['tongkat-raja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Tongkat komando | `tongkat-komando` | barang: [['tongkat-komando']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
|  | Topeng las bergagang | `topeng-las` | barang: [['topeng-las']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +5 cabang · disetujui user |
| laras | Senapan | `senapan` | barang: [['senapan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
| laras | Senapan lontak | `senapan-lontak` | barang: [['senapan-lontak']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |
| laras | Senapan pendek | `karabin` | barang: [['karabin']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | main +10 cabang · disetujui user |

## Gerak (PUSTAKA-GERAK.md)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Gerak bersenjata | Baris-berbaris bersenjata | `⚔baris-sandang` | klip "⚔baris-sandang" · ruang 0,8 / 0,4 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berbalik, laras ke bawah | `⚔tripo-balik-siaga` | klip "⚔tripo-balik-siaga" · ruang 1,0 / 1,3 / 1,1 / 1,7 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri diam, laras ke bawah | `⚔tripo-diam-siaga` | klip "⚔tripo-diam-siaga" · ruang 1,1 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri jaga, laras ke bawah | `⚔berdiri-siaga` | klip "⚔berdiri-siaga" · ruang 1,1 / 0,2 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri membidik | `⚔berdiri-bidik` | klip "⚔berdiri-bidik" · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri menembak satu-satu | `⚔berdiri-tembak` | klip "⚔berdiri-tembak" · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Berdiri, senapan menyilang di dada | `⚔berdiri-sandang` | klip "⚔berdiri-sandang" · ruang 1,0 / 0,3 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Celingak-celinguk, laras ke bawah | `⚔tripo-celingukan-siaga` | klip "⚔tripo-celingukan-siaga" · ruang 1,1 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Dari diam langsung lari, senapan diangkat ke dada | `⚔mulai-lari-sandang` | klip "⚔mulai-lari-sandang" · ruang 3,8 / 0,2 / 0,7 / 1,8 · berpindah 3,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Dari siaga: angkat, bidik, tembak, turun lagi | `⚔angkat-bidik-tembak` | klip "⚔angkat-bidik-tembak" · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Jalan patroli, laras ke bawah | `⚔patroli` | klip "⚔patroli" · ruang 1,0 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Jalan tegap, senapan di dada | `⚔jalan-sandang` | klip "⚔jalan-sandang" · ruang 0,8 / 0,3 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Jalan, laras ke bawah | `⚔tripo-patroli` | klip "⚔tripo-patroli" · ruang 1,0 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Jalan, senapan di dada | `⚔tripo-jalan-sandang` | klip "⚔tripo-jalan-sandang" · ruang 0,8 / 0,3 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Kaget, merunduk, membawa senapan | `⚔tripo-kaget-merunduk` | klip "⚔tripo-kaget-merunduk" · ruang 1,2 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Kaget, mundur selangkah, membawa senapan | `⚔tripo-kaget-mundur` | klip "⚔tripo-kaget-mundur" · ruang 1,1 / 0,2 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Ketakutan, senapan didekap | `⚔tripo-takut-sandang` | klip "⚔tripo-takut-sandang" · ruang 0,8 / 0,2 / 0,9 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Kuda-kuda tempur, membidik | `⚔kuda-kuda-bidik` | klip "⚔kuda-kuda-bidik" · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Kuda-kuda tempur, menembak | `⚔kuda-kuda-tembak` | klip "⚔kuda-kuda-tembak" · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari kecil, laras ke bawah | `⚔lari-siaga` | klip "⚔lari-siaga" · ruang 1,1 / 0,4 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari kecil, senapan di dada | `⚔lari-sandang` | klip "⚔lari-sandang" · ruang 0,8 / 0,4 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari kencang membawa senapan | `⚔sprint-sandang` | klip "⚔sprint-sandang" · ruang 0,9 / 0,6 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari, berhenti, langsung membidik | `⚔lari-berhenti-bidik` | klip "⚔lari-berhenti-bidik" · ruang 4,0 / 0,4 / 2,8 / 1,8 · berpindah 3,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Lari, senapan di dada | `⚔tripo-lari-sandang` | klip "⚔tripo-lari-sandang" · ruang 0,9 / 0,6 / 0,9 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Maju cepat menembak dari pinggul | `⚔serbu-tembak-pinggul` | klip "⚔serbu-tembak-pinggul" · ruang 1,2 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Maju pelan sambil membidik | `⚔patroli-bidik` | klip "⚔patroli-bidik" · ruang 1,3 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Maju ragu-ragu, senapan dipeluk | `⚔takut-siaga` | klip "⚔takut-siaga" · ruang 1,1 / 0,3 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Maju sambil menembak | `⚔maju-tembak` | klip "⚔maju-tembak" · ruang 1,3 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Melangkah ke samping sambil membidik | `⚔geser-bidik` | klip "⚔geser-bidik" · ruang 1,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Melompati rintangan sambil membawa senapan | `⚔lompat-rintangan-sandang` | klip "⚔lompat-rintangan-sandang" · ruang 5,0 / 0,6 / 0,8 / 2,1 · berpindah 4,4 m (depan/belakang/samping/ting… | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Menembak dari pinggul | `⚔tembak-pinggul` | klip "⚔tembak-pinggul" · ruang 1,3 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Mengendap merunduk, senapan siap | `⚔mengendap-siaga` | klip "⚔mengendap-siaga" · ruang 1,2 / 0,3 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Mengendap sambil membidik | `⚔mengendap-bidik` | klip "⚔mengendap-bidik" · ruang 1,5 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Menjatuhkan diri tiarap lalu membidik | `⚔tiarap-bidik` | klip "⚔tiarap-bidik" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Menoleh waspada sambil siaga | `⚔awas-sekeliling` | klip "⚔awas-sekeliling" · ruang 1,2 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Menunggu, senapan di dada | `⚔tripo-menunggu-sandang` | klip "⚔tripo-menunggu-sandang" · ruang 0,8 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Merunduk berlindung, senapan siap | `⚔merunduk-siaga` | klip "⚔merunduk-siaga" · ruang 1,4 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Merunduk lalu membidik | `⚔merunduk-bidik` | klip "⚔merunduk-bidik" · ruang 1,6 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Mundur sambil menembak (tembakan perlindungan) | `⚔mundur-tembak` | klip "⚔mundur-tembak" · ruang 1,4 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Prajurit terluka tetap membawa senapan | `⚔pincang-siaga` | klip "⚔pincang-siaga" · ruang 1,3 / 0,2 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Tembakan beruntun cepat | `⚔tembak-cepat` | klip "⚔tembak-cepat" · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Tiarap lalu menembak | `⚔tiarap-tembak` | klip "⚔tiarap-tembak" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Turun jongkok lalu membidik | `⚔jongkok-bidik` | klip "⚔jongkok-bidik" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak bersenjata | Turun jongkok lalu menembak | `⚔jongkok-tembak` | klip "⚔jongkok-tembak" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex berkacak pinggang | `dex_pinggang` | klip "dex_pinggang" · ruang 0,3 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex kaget mundur | `dex_kaget` | klip "dex_kaget" · ruang 0,3 / 0,5 / 0,4 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex melompat dua kali menguji lantai (mendarat di 1,41 dan 2,11 dtk) | `dex_lompat_uji` | klip "dex_lompat_uji" · ruang 0,5 / 0,6 / 0,7 / 2,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex memasang selang gas | `dex_selang` | klip "dex_selang" · ruang 0,3 / 0,2 / 0,6 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex memberi aba-aba turun lalu kaget (tersentak di 1,95 dtk) | `dex_aba` | klip "dex_aba" · ruang 0,4 / 0,4 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex memutar kenop lewat jendela (kenop diputar di 0,82–1,03 dtk, tangan kiri) | `dex_kenop` | klip "dex_kenop" · ruang 0,5 / 0,3 / 0,8 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex menaruh lembar atap dari bangku (pasangannya lou_tutup_atap) | `dex_tutup_atap` | klip "dex_tutup_atap" · ruang 0,5 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex mendongak melihat ke atas | `dex_atas` | klip "dex_atas" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex mengelas lantai sambil berlutut (pakai genggam-stang-las dan genggam-topeng-las; leta… | `dex_las` | klip "dex_las" · ruang 0,2 / 0,2 / 0,7 / 1,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex mengencangkan baut setengah berlutut (satu tarikan 0,6 dtk; pakai genggam-kunci-momen) | `dex_baut` | klip "dex_baut" · ruang 0,3 / 0,2 / 0,6 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex mengganti per roda (pakai genggam-per-lama dan genggam-per-tebal) | `dex_ganti_per` | klip "dex_ganti_per" · ruang 0,6 / 0,2 / 0,7 / 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Dex menggerinda atap dari bangku (pakai genggam-gerinda) | `dex_gerinda` | klip "dex_gerinda" · ruang 0,7 / 0,3 / 0,6 / 1,5 · berpindah 0,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou berlutut menyemprot air sabun (semprot di 0,12 dan 0,40 dtk; pakai genggam-botol-semp… | `lou_sabun` | klip "lou_sabun" · ruang 0,4 / 0,2 / 0,6 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou berpikir, tangan di dagu | `lou_pikir` | klip "lou_pikir" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou bertepuk tangan mantap (telapak bertemu di 0,30 lalu tiap 0,42 dtk) | `lou_tepuk` | klip "lou_tepuk" · ruang 0,5 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou cemas, tangan di dada | `lou_takut` | klip "lou_takut" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou duduk di tepi lantai van sampai van ambles (menyentuh tepi di 2,55 dtk) | `lou_duduk_tepi` | klip "lou_duduk_tepi" · ruang 0,4 / 0,3 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou duduk di tepi van yang sudah kuat (menyentuh tepi di 2,55 dtk) | `lou_duduk_ringan` | klip "lou_duduk_ringan" · ruang 0,4 / 0,3 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou kaget sampai mundur | `lou_kaget` | klip "lou_kaget" · ruang 0,4 / 0,5 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou menaruh lembar atap dari bangku (pasangannya dex_tutup_atap, di sisi seberang) | `lou_tutup_atap` | klip "lou_tutup_atap" · ruang 0,5 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou mendongak melihat ke atas | `lou_atas` | klip "lou_atas" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou menggeleng biasa | `lou_geleng_lurus` | klip "lou_geleng_lurus" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou menghela napas lalu menggeleng | `lou_geleng` | klip "lou_geleng" · ruang 0,3 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Lou terperosok, kaki menembus lantai (butuh lubang di lantai) | `lou_terperosok` | klip "lou_terperosok" · ruang 0,5 / 0,5 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Marv berpikir, tangan di dagu | `marv_pikir` | klip "marv_pikir" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Marv mendongak melihat ke atas | `marv_atas` | klip "marv_atas" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Marv mengangkat tangan | `marv_angkat` | klip "marv_angkat" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Rico berkacak pinggang | `rico_pinggang` | klip "rico_pinggang" · ruang 0,3 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Rico berpikir, tangan di dagu | `rico_pikir` | klip "rico_pikir" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Rico bicara dengan tangan (berulang 4 dtk) | `rico_bicara` | klip "rico_bicara" · ruang 0,6 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Rico mendongak melihat ke atas | `rico_atas` | klip "rico_atas" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Rico menunjuk (loncatan satu frame di klip stok (2,42 dtk) sudah disambung) | `rico_tunjuk` | klip "rico_tunjuk" · ruang 0,4 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Rico takut, tangan di dada | `rico_takut` | klip "rico_takut" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Rico tertawa | `rico_tawa` | klip "rico_tawa" · ruang 0,9 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Tony berpikir, tangan di dagu | `tony_pikir` | klip "tony_pikir" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Tony bersorak, tangan ke atas (bahu kanan sedikit lewat batas orang (+24°), di gambar waj… | `tony_sorak` | klip "tony_sorak" · ruang 0,6 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Tony di belakang setir, kunci tidak menyala (kunci diputar di 2,85 dan 3,55 dtk) | `tony_setir` | klip "tony_setir" · ruang 0,6 / 0,3 / 0,8 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Tony kaget mundur | `tony_kaget` | klip "tony_kaget" · ruang 0,3 / 0,5 / 0,4 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Tony mengangkat tangan | `tony_angkat` | klip "tony_angkat" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Tony merayakan kemenangan | `tony_menang` | klip "tony_menang" · ruang 0,4 / 0,4 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak kru Bolt by Midnight (tulis namanya saja) | Tony takut, tangan di dada | `tony_takut` | klip "tony_takut" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Angkat beban berat | `tripo:lift_heavy` | klip "tripo:lift_heavy" · ruang 3,5 / 0,4 / 0,9 / 1,8 · berpindah 3,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Balik badan 180° | `tripo:balik_badan` | klip "tripo:balik_badan" · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bangun dari berbaring | `tripo:bangun_berbaring` | klip "tripo:bangun_berbaring" · ruang 0,9 / 1,0 / 0,5 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Belok kanan 90° | `tripo:belok_kanan` | klip "tripo:belok_kanan" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Belok kiri 90° | `tripo:belok_kiri` | klip "tripo:belok_kiri" · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bengong | `tripo:bengong` | klip "tripo:bengong" · dipakai 1 · ruang 0,3 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berbalik | `tripo:turn` | klip "tripo:turn" · ruang 0,6 / 0,9 / 0,7 / 1,7 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berbaring dari berdiri | `tripo:berbaring` | klip "tripo:berbaring" · ruang 0,5 / 1,4 / 0,4 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berbisik | `tripo:berbisik` | klip "tripo:berbisik" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bercukur | `tripo:bercukur` | klip "tripo:bercukur" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berdebat | `tripo:berdebat` | klip "tripo:berdebat" · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berdiri diam | `tripo:idle` | klip "tripo:idle" · dipakai 4 · ruang 0,2 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berdiri mengangkat tangan | `tripo:angkat_tangan` | klip "tripo:angkat_tangan" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berdiri santai | `tripo:standing_relax` | klip "tripo:standing_relax" · ruang 0,2 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berenang | `tripo:swim` | klip "tripo:swim" · ruang 1,0 / 0,8 / 0,7 / 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berhenti jalan | `tripo:berhenti_jalan` | klip "tripo:berhenti_jalan" · ruang 2,4 / 0,2 / 0,4 / 1,8 · berpindah 2,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berjalan membawa per | `tripo:bawa_per` | klip "tripo:bawa_per" · dipakai 1 · ruang 0,5 / 0,4 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berjalan membawa roda | `tripo:bawa_roda` | klip "tripo:bawa_roda" · dipakai 1 · ruang 0,4 / 0,3 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berkuda (jalan) | `tripo:berkuda` | klip "tripo:berkuda" · ruang 0,4 / 0,2 / 0,4 / 2,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berlutut satu kaki lalu berdiri | `tripo:berlutut` | klip "tripo:berlutut" · ruang 0,3 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berpelukan | `tripo:hug` | klip "tripo:hug" · ruang 0,5 / 0,5 / 1,2 / 1,8 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berpikir | `tripo:berpikir` | klip "tripo:berpikir" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bersalaman (pasangan) | `tripo:salaman_b` | klip "tripo:salaman_b" · ruang 0,2 / 0,5 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bersalaman (tokoh utama) | `tripo:salaman_a` | klip "tripo:salaman_a" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Berselancar | `tripo:surf` | klip "tripo:surf" · ruang 0,8 / 0,5 / 0,7 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bersorak | `tripo:cheer` | klip "tripo:cheer" · dipakai 1 · ruang 0,6 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Bertepuk tangan mantap (Lou) | `tripo:lou_tepuk` | klip "tripo:lou_tepuk" · dipakai 2 · ruang 0,5 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Bicara sambil berisyarat | `tripo:bicara_tangan` | klip "tripo:bicara_tangan" · dipakai 3 · ruang 0,6 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Celingak-celinguk | `tripo:look_around` | klip "tripo:look_around" · dipakai 1 · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Dadah 1 (duduk) | `tripo:wave_goodbye_01` | klip "tripo:wave_goodbye_01" · ruang 0,7 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Dadah 2 | `tripo:wave_goodbye_02` | klip "tripo:wave_goodbye_02" · ruang 1,9 / 0,3 / 0,8 / 1,8 · berpindah 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Di belakang setir van (Tony) | `tripo:tony_setir` | klip "tripo:tony_setir" · dipakai 2 · ruang 0,6 / 0,3 / 0,8 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Dibalut (pasangan) | `tripo:balut_b` | klip "tripo:balut_b" · ruang 0,2 / 0,6 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Dibopong (pasangan) | `tripo:bopong_b` | klip "tripo:bopong_b" · ruang 0,2 / 0,7 / 0,9 / 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Digendong (pasangan) | `tripo:gendong_b` | klip "tripo:gendong_b" · ruang 0,7 / 0,2 / 0,4 / 2,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ditarik dari air (pasangan) | `tripo:tarik_air_b` | klip "tripo:tarik_air_b" · ruang 0,3 / 0,5 / 0,4 / 1,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ditarik mundur (pasangan) | `tripo:tarik_teman_b` | klip "tripo:tarik_teman_b" · dipakai 1 · ruang 0,2 / 1,2 / 0,5 / 1,8 · berpindah 1,1 m (depan/belakang/sampin… | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Dua lompatan menguji lantai (Dex) | `tripo:dex_lompat_uji` | klip "tripo:dex_lompat_uji" · dipakai 2 · ruang 0,5 / 0,6 / 0,7 / 2,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Duduk | `tripo:sit` | klip "tripo:sit" · dipakai 1 · ruang 0,8 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Duduk bersila lalu berdiri | `tripo:bersila` | klip "tripo:bersila" · ruang 0,6 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Duduk bicara ke kamera | `tripo:wawancara` | klip "tripo:wawancara" · dipakai 1 · ruang 0,5 / 0,2 / 0,4 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Duduk di kursi lalu berdiri | `tripo:duduk_kursi` | klip "tripo:duduk_kursi" · ruang 0,4 / 0,3 / 0,4 / 1,8 · berpindah 0,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Duduk di tepi lantai van (Lou) | `tripo:lou_duduk_tepi` | klip "tripo:lou_duduk_tepi" · ruang 0,4 / 0,3 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Duduk di tepi lantai van, siku halus (Lou) | `tripo:lou_duduk_tepi_halus` | klip "tripo:lou_duduk_tepi_halus" · dipakai 2 · ruang 0,4 / 0,3 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Duduk di tepi van yang sudah kuat (Lou) | `tripo:lou_duduk_ringan` | klip "tripo:lou_duduk_ringan" · dipakai 2 · ruang 0,4 / 0,3 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Frustrasi 1 | `tripo:frustrated_01` | klip "tripo:frustrated_01" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Frustrasi 2 | `tripo:frustrated_02` | klip "tripo:frustrated_02" · ruang 0,5 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Gemetar aneh | `tripo:freaky` | klip "tripo:freaky" · ruang 0,7 / 0,2 / 0,4 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Giring silang basket | `tripo:crossover_dribble` | klip "tripo:crossover_dribble" · ruang 0,8 / 0,3 / 0,8 / 1,7 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Golf | `tripo:golf` | klip "tripo:golf" · ruang 0,5 / 0,5 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ikut menarik kemudi (penolong kanan) | `tripo:kemudi_b` | klip "tripo:kemudi_b" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ikut menarik kemudi (penolong kiri) | `tripo:kemudi_c` | klip "tripo:kemudi_c" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan | `tripo:walk` | klip "tripo:walk" · dipakai 2 · ruang 0,5 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan lesu | `tripo:depressed` | klip "tripo:depressed" · ruang 0,9 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan mundur | `tripo:jalan_mundur` | klip "tripo:jalan_mundur" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan petantang-petenteng | `tripo:swagger` | klip "tripo:swagger" · ruang 0,5 / 0,4 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jalan terseok (kaki kanan sakit) | `tripo:jalan_terseok` | klip "tripo:jalan_terseok" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Jatuh roboh | `tripo:fall` | klip "tripo:fall" · ruang 0,8 / 0,5 / 2,2 / 2,1 · berpindah 1,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 1 | `tripo:dance_01` | klip "tripo:dance_01" · ruang 1,2 / 0,9 / 1,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 2 | `tripo:dance_02` | klip "tripo:dance_02" · ruang 0,5 / 0,8 / 0,8 / 1,8 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 3 | `tripo:dance_03` | klip "tripo:dance_03" · ruang 0,8 / 0,6 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 4 | `tripo:dance_04` | klip "tripo:dance_04" · ruang 0,6 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 5 | `tripo:dance_05` | klip "tripo:dance_05" · ruang 0,6 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Joget 6 | `tripo:dance_06` | klip "tripo:dance_06" · ruang 0,5 / 0,4 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kabur 1 | `tripo:flee_01` | klip "tripo:flee_01" · ruang 1,6 / 1,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kabur 2 | `tripo:flee_02` | klip "tripo:flee_02" · ruang 10,8 / 0,6 / 0,9 / 2,9 · berpindah 10,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kaget ketakutan | `tripo:frightened` | klip "tripo:frightened" · ruang 0,6 / 0,4 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kaget sampai mundur (Lou) | `tripo:lou_kaget` | klip "tripo:lou_kaget" · dipakai 2 · ruang 0,4 / 0,5 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Kalah 1 | `tripo:defeat_02` | klip "tripo:defeat_02" · ruang 0,5 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kalah 2 (ambruk) | `tripo:defeat_03` | klip "tripo:defeat_03" · ruang 1,2 / 1,1 / 1,8 / 2,0 · berpindah 0,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul badan 1 | `tripo:hit_to_body_01` | klip "tripo:hit_to_body_01" · ruang 0,9 / 0,2 / 0,9 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul badan 2 | `tripo:hit_to_body_02` | klip "tripo:hit_to_body_02" · ruang 0,9 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul kepala | `tripo:hit_to_head` | klip "tripo:hit_to_head" · ruang 0,9 / 0,7 / 1,0 / 1,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul perut | `tripo:hit_to_stomach` | klip "tripo:hit_to_stomach" · ruang 0,8 / 0,2 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kena pukul samping | `tripo:hit_to_side` | klip "tripo:hit_to_side" · ruang 1,1 / 0,3 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kesakitan (duduk di tanah) | `tripo:hurt` | klip "tripo:hurt" · ruang 0,7 / 0,4 / 0,6 / 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kiper menangkap bola | `tripo:football_catch` | klip "tripo:football_catch" · ruang 0,8 / 0,2 / 0,8 / 2,1 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Kiper menyelamatkan bola | `tripo:football_save` | klip "tripo:football_save" · ruang 3,4 / 0,2 / 0,9 / 1,8 · berpindah 3,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lari | `tripo:run` | klip "tripo:run" · dipakai 2 · ruang 0,8 / 0,6 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lari masuk, tangan maju "Tunggu!" | `tripo:lari_tunggu` | klip "tripo:lari_tunggu" · dipakai 1 · ruang 3,2 / 0,2 / 0,4 / 1,8 · berpindah 2,7 m (depan/belakang/samping/… | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lari naik tangga | `tripo:run_upstairs` | klip "tripo:run_upstairs" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lempar bisbol | `tripo:pitch_baseball` | klip "tripo:pitch_baseball" · ruang 1,1 / 0,6 / 0,6 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lipat tangan | `tripo:fold_arms` | klip "tripo:fold_arms" · ruang 0,4 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat | `tripo:jump` | klip "tripo:jump" · ruang 0,4 / 0,3 / 0,4 / 2,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat parit | `tripo:lompat_parit` | klip "tripo:lompat_parit" · ruang 3,9 / 0,2 / 0,5 / 1,8 · berpindah 3,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat tali 1 | `tripo:jump_rope_01` | klip "tripo:jump_rope_01" · ruang 0,5 / 0,5 / 1,0 / 1,9 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat tali 2 | `tripo:jump_rope_02` | klip "tripo:jump_rope_02" · ruang 0,5 / 0,7 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Lompat turun | `tripo:jump_down` | klip "tripo:jump_down" · ruang 2,3 / 0,5 / 0,5 / 2,6 · berpindah 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Main gim (duduk) | `tripo:play_video_game` | klip "tripo:play_video_game" · ruang 0,7 / 0,2 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Main HP (duduk) | `tripo:play_mobile_game` | klip "tripo:play_mobile_game" · ruang 0,7 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Maju lalu menembak jongkok | `tripo:shoot` | klip "tripo:shoot" · ruang 5,0 / 0,5 / 1,0 / 1,6 · berpindah 3,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Makan dari mangkuk | `tripo:makan` | klip "tripo:makan" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Marah 1 | `tripo:angry_01` | klip "tripo:angry_01" · ruang 0,7 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Marah 2 (sambil jalan) | `tripo:angry_02` | klip "tripo:angry_02" · ruang 0,7 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Marah 3 | `tripo:angry_03` | klip "tripo:angry_03" · ruang 0,9 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Melangkah ke samping kanan | `tripo:geser_kanan` | klip "tripo:geser_kanan" · ruang 0,2 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Melangkah ke samping kiri | `tripo:geser_kiri` | klip "tripo:geser_kiri" · ruang 0,2 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Melangkahi ambang pintu lalu ditarik balik (tokoh utama) | `tripo:ambang_a` | klip "tripo:ambang_a" · ruang 1,0 / 0,2 / 0,5 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memalu paku | `tripo:memalu` | klip "tripo:memalu" · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memamerkan per | `tripo:pamer_per` | klip "tripo:pamer_per" · dipakai 1 · ruang 0,5 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memancing | `tripo:memancing` | klip "tripo:memancing" · ruang 0,6 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memanjat naik | `tripo:climb` | klip "tripo:climb" · ruang 3,0 / 0,5 / 0,9 / 3,2 · berpindah 2,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memapah (tokoh utama) | `tripo:memapah_a` | klip "tripo:memapah_a" · ruang 0,4 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memapah (yang dipapah) | `tripo:memapah_b` | klip "tripo:memapah_b" · ruang 0,4 / 0,3 / 0,7 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memasang per suspensi | `tripo:pasang_per` | klip "tripo:pasang_per" · dipakai 1 · ruang 0,6 / 0,2 / 0,3 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memasang selang gas (Dex) | `tripo:dex_selang` | klip "tripo:dex_selang" · dipakai 2 · ruang 0,3 / 0,2 / 0,6 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Membaca surat | `tripo:baca_surat` | klip "tripo:baca_surat" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membacok / menebang | `tripo:chop` | klip "tripo:chop" · ruang 0,9 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membalut luka (tokoh utama) | `tripo:balut_a` | klip "tripo:balut_a" · ruang 0,7 / 0,2 / 0,3 / 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memberi aba-aba turun lalu kaget (Dex) | `tripo:dex_aba` | klip "tripo:dex_aba" · dipakai 2 · ruang 0,4 / 0,4 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Membopong teman luka (tokoh utama) | `tripo:bopong_a` | klip "tripo:bopong_a" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membungkuk hormat | `tripo:bow` | klip "tripo:bow" · ruang 0,9 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Membungkuk melihat buntut mobil | `tripo:lihat_buntut` | klip "tripo:lihat_buntut" · dipakai 1 · ruang 0,5 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memompa tuas derek | `tripo:pompa_derek` | klip "tripo:pompa_derek" · dipakai 1 · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memompa tuas dongkrak | `tripo:pompa_dongkrak` | klip "tripo:pompa_dongkrak" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Memutar kenop lewat jendela (Dex) | `tripo:dex_kenop` | klip "tripo:dex_kenop" · dipakai 2 · ruang 0,5 / 0,3 / 0,8 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Menahan dahan | `tripo:menahan_dahan` | klip "tripo:menahan_dahan" · ruang 0,4 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menangis | `tripo:cry` | klip "tripo:cry" · ruang 0,4 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik balik (pasangan) | `tripo:ambang_b` | klip "tripo:ambang_b" · ruang 0,7 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik gerobak | `tripo:tarik_gerobak` | klip "tripo:tarik_gerobak" · ruang 0,4 / 0,3 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik kemudi bersama (pilot) | `tripo:kemudi_a` | klip "tripo:kemudi_a" · ruang 0,6 / 0,2 / 0,2 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik meteran di bibir bagasi | `tripo:ukur_meteran` | klip "tripo:ukur_meteran" · dipakai 1 · ruang 0,7 / 0,2 / 0,6 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik orang dari air (tokoh utama) | `tripo:tarik_air_a` | klip "tripo:tarik_air_a" · ruang 0,8 / 0,2 / 0,4 / 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik pintu | `tripo:tarik_pintu` | klip "tripo:tarik_pintu" · ruang 0,6 / 0,7 / 0,6 / 1,8 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menarik teman mundur (tokoh utama) | `tripo:tarik_teman_a` | klip "tripo:tarik_teman_a" · dipakai 1 · ruang 0,7 / 1,2 / 0,4 / 1,8 · berpindah 1,1 m (depan/belakang/sampin… | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menaruh benda di meja | `tripo:taruh_meja` | klip "tripo:taruh_meja" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menaruh lembar atap (Dex) | `tripo:dex_tutup_atap` | klip "tripo:dex_tutup_atap" · dipakai 2 · ruang 0,5 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Menaruh lembar atap (Lou) | `tripo:lou_tutup_atap` | klip "tripo:lou_tutup_atap" · dipakai 2 · ruang 0,5 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Mencopot roda | `tripo:copot_roda` | klip "tripo:copot_roda" · dipakai 1 · ruang 0,6 / 0,2 / 0,5 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mendaki lereng | `tripo:naik_lereng` | klip "tripo:naik_lereng" · ruang 3,0 / 0,2 / 0,4 / 2,2 · berpindah 2,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mendayung sampan | `tripo:mendayung` | klip "tripo:mendayung" · ruang 0,8 / 0,2 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mendorong gerobak | `tripo:dorong_gerobak` | klip "tripo:dorong_gerobak" · dipakai 1 · ruang 0,6 / 0,3 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mendorong pintu | `tripo:dorong_pintu` | klip "tripo:dorong_pintu" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menebas | `tripo:slash` | klip "tripo:slash" · ruang 0,9 / 0,2 / 1,1 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menekan bemper satu tangan | `tripo:tekan_bemper` | klip "tripo:tekan_bemper" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menekan tombol pemantik | `tripo:tekan_tombol` | klip "tripo:tekan_tombol" · dipakai 1 · ruang 0,6 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menelepon 1 (duduk) | `tripo:make_a_call_01` | klip "tripo:make_a_call_01" · ruang 0,5 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menelepon 2 | `tripo:make_a_call_02` | klip "tripo:make_a_call_02" · ruang 0,5 / 0,3 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menengadah melongo | `tripo:lihat_atas` | klip "tripo:lihat_atas" · dipakai 1 · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengambil benda dari lantai | `tripo:ambil_lantai` | klip "tripo:ambil_lantai" · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangguk | `tripo:mengangguk` | klip "tripo:mengangguk" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangguk setuju | `tripo:agree` | klip "tripo:agree" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat peti berdua (pasangan) | `tripo:angkat_peti_b` | klip "tripo:angkat_peti_b" · ruang 0,2 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat peti berdua (tokoh utama) | `tripo:angkat_peti_a` | klip "tripo:angkat_peti_a" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat roda dari lantai | `tripo:angkat_roda` | klip "tripo:angkat_roda" · dipakai 1 · ruang 0,6 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat tutup bagasi berdua (pasangan) | `tripo:angkat_tutup_b` | klip "tripo:angkat_tutup_b" · dipakai 1 · ruang 0,2 / 0,5 / 1,1 / 1,8 · berpindah 0,9 m (depan/belakang/sampi… | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengangkat tutup bagasi berdua (tokoh utama) | `tripo:angkat_tutup_a` | klip "tripo:angkat_tutup_a" · dipakai 1 · ruang 0,6 / 0,2 / 1,1 / 1,8 · berpindah 0,9 m (depan/belakang/sampi… | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengarahkan beban turun | `tripo:turunkan_oven` | klip "tripo:turunkan_oven" · dipakai 1 · ruang 0,6 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengecat | `tripo:mengecat` | klip "tripo:mengecat" · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengelas jongkok | `tripo:mengelas` | klip "tripo:mengelas" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengelas lantai sambil berlutut (Dex) | `tripo:dex_las` | klip "tripo:dex_las" · dipakai 2 · ruang 0,2 / 0,2 / 0,7 / 1,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Mengeluh 1 | `tripo:complain_01` | klip "tripo:complain_01" · ruang 0,8 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengeluh 2 | `tripo:complain_02` | klip "tripo:complain_02" · ruang 0,7 / 0,5 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengencangkan baut dengan kunci momen | `tripo:kencang_momen` | klip "tripo:kencang_momen" · dipakai 1 · ruang 0,7 / 0,2 / 0,4 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengencangkan baut setengah berlutut (Dex) | `tripo:dex_baut` | klip "tripo:dex_baut" · dipakai 2 · ruang 0,3 / 0,2 / 0,6 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Mengetuk pintu | `tripo:ketuk_pintu` | klip "tripo:ketuk_pintu" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggali | `tripo:dig` | klip "tripo:dig" · ruang 0,9 / 0,3 / 0,4 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mengganti per roda (Dex) | `tripo:dex_ganti_per` | klip "tripo:dex_ganti_per" · dipakai 2 · ruang 0,6 / 0,2 / 0,7 / 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Menggeleng | `tripo:menggeleng` | klip "tripo:menggeleng" · dipakai 2 · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggendong di punggung (tokoh utama) | `tripo:gendong_a` | klip "tripo:gendong_a" · ruang 0,6 / 0,3 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggergaji | `tripo:menggergaji` | klip "tripo:menggergaji" · ruang 0,6 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggerinda atap dari bangku (Dex) | `tripo:dex_gerinda` | klip "tripo:dex_gerinda" · dipakai 2 · ruang 0,7 / 0,3 / 0,6 / 1,5 · berpindah 0,3 m (depan/belakang/samping/… | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Menggerinda baut engsel bagasi | `tripo:gerinda` | klip "tripo:gerinda" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menggiring bola basket | `tripo:dribble` | klip "tripo:dribble" · ruang 1,8 / 0,9 / 1,7 / 1,7 · berpindah 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menghela napas lalu menggeleng (Lou) | `tripo:lou_geleng` | klip "tripo:lou_geleng" · dipakai 2 · ruang 0,3 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Menimba air | `tripo:menimba` | klip "tripo:menimba" · ruang 0,6 / 0,2 / 0,2 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menjepit kabel aki | `tripo:jepit_aki` | klip "tripo:jepit_aki" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menunggu | `tripo:wait` | klip "tripo:wait" · ruang 0,3 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menunjuk arah | `tripo:menunjuk_arah` | klip "tripo:menunjuk_arah" · dipakai 1 · ruang 0,4 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menunjuk peta di meja | `tripo:tunjuk_peta` | klip "tripo:tunjuk_peta" · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menuntun (pasangan) | `tripo:menuntun_b` | klip "tripo:menuntun_b" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menuntun (tokoh utama) | `tripo:menuntun_a` | klip "tripo:menuntun_a" · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menuntun beban tergantung | `tripo:tuntun_oven` | klip "tripo:tuntun_oven" · dipakai 1 · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menuruni lereng | `tripo:turun_lereng` | klip "tripo:turun_lereng" · ruang 3,1 / 0,2 / 0,4 / 2,7 · berpindah 2,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyanyi 1 | `tripo:sing_01` | klip "tripo:sing_01" · ruang 0,6 / 0,6 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyanyi 2 | `tripo:sing_02` | klip "tripo:sing_02" · ruang 1,1 / 0,6 / 1,0 / 1,8 · berpindah 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyanyi 3 | `tripo:sing_03` | klip "tripo:sing_03" · ruang 1,6 / 0,6 / 1,0 / 1,8 · berpindah 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyanyi 4 | `tripo:sing_04` | klip "tripo:sing_04" · ruang 0,7 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyapa 1 (sambil jalan) | `tripo:greet_01` | klip "tripo:greet_01" · ruang 0,6 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyapa 2 | `tripo:greet_02` | klip "tripo:greet_02" · ruang 0,6 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyapa 3 | `tripo:greet_03` | klip "tripo:greet_03" · ruang 0,7 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyapa 4 (sambil jalan) | `tripo:greet_04` | klip "tripo:greet_04" · ruang 0,6 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyekop | `tripo:shovel` | klip "tripo:shovel" · ruang 1,2 / 0,3 / 0,7 / 1,7 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyemprot air sabun (Lou) | `tripo:lou_sabun` | klip "tripo:lou_sabun" · dipakai 2 · ruang 0,4 / 0,2 / 0,6 / 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Menyemprot sabun ke sambungan gas | `tripo:semprot_sabun` | klip "tripo:semprot_sabun" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Menyetir jip | `tripo:menyetir` | klip "tripo:menyetir" · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Merangkak (tangan dan lutut) | `tripo:merangkak` | klip "tripo:merangkak" · ruang 0,9 / 0,8 / 0,2 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Merapal mantra | `tripo:cast_a_spell` | klip "tripo:cast_a_spell" · ruang 0,9 / 0,6 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Merayap tiarap (tanpa senjata) | `tripo:merayap` | klip "tripo:merayap" · ruang 0,9 / 0,7 / 0,2 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Minum dari botol | `tripo:minum` | klip "tripo:minum" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Mulai jalan | `tripo:mulai_jalan` | klip "tripo:mulai_jalan" · ruang 2,9 / 0,2 / 0,4 / 1,8 · berpindah 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Naik jip (sisi sopir) | `tripo:naik_jip` | klip "tripo:naik_jip" · ruang 0,7 / 0,2 / 1,2 / 2,1 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Naik tangga (jalan) | `tripo:naik_tangga` | klip "tripo:naik_tangga" · ruang 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Naik tangga tegak | `tripo:naik_tangga_tegak` | klip "tripo:naik_tangga_tegak" · ruang 0,5 / 0,2 / 0,3 / 2,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Naik unta (jalan) | `tripo:berunta` | klip "tripo:berunta" · ruang 0,4 / 0,2 / 0,5 / 3,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ngeri 1 | `tripo:scared_01` | klip "tripo:scared_01" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Ngeri 2 | `tripo:scared_02` | klip "tripo:scared_02" · ruang 0,4 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Pemanasan | `tripo:warm_up` | klip "tripo:warm_up" · ruang 0,9 / 0,6 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Peregangan | `tripo:scratch` | klip "tripo:scratch" · ruang 0,9 / 0,5 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Pose hati | `tripo:heart_pose` | klip "tripo:heart_pose" · ruang 0,5 / 0,2 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Push-up | `tripo:press-up` | klip "tripo:press-up" · ruang 1,0 / 0,8 / 0,4 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Rayakan menang | `tripo:victory_celebration` | klip "tripo:victory_celebration" · dipakai 1 · ruang 0,4 / 0,4 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Salto | `tripo:flip` | klip "tripo:flip" · ruang 2,8 / 0,2 / 0,7 / 1,8 · berpindah 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Serah-terima (pasangan) | `tripo:serah_terima_b` | klip "tripo:serah_terima_b" · ruang 0,2 / 0,5 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Serah-terima (tokoh utama) | `tripo:serah_terima_a` | klip "tripo:serah_terima_a" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Sit-up silang | `tripo:cross_body_crunch` | klip "tripo:cross_body_crunch" · ruang 0,9 / 0,7 / 0,5 / 1,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Takut | `tripo:afraid` | klip "tripo:afraid" · dipakai 1 · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tembak (diam) | `tripo:fire` | klip "tripo:fire" · ruang 1,3 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tembakan basket | `tripo:basketball_shot` | klip "tripo:basketball_shot" · ruang 2,6 / 0,2 / 0,5 / 1,9 · berpindah 2,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tendang depan 1 | `tripo:front_kick_01` | klip "tripo:front_kick_01" · ruang 0,5 / 0,6 / 1,6 / 1,9 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tendang depan 2 | `tripo:front_kick_02` | klip "tripo:front_kick_02" · ruang 0,9 / 0,9 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tepuk tangan | `tripo:clap` | klip "tripo:clap" · dipakai 1 · ruang 0,5 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Terbaring luka | `tripo:terbaring_luka` | klip "tripo:terbaring_luka" · ruang 0,8 / 1,0 / 0,4 / 0,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Terjun berguling | `tripo:dive` | klip "tripo:dive" · ruang 4,8 / 0,3 / 1,1 / 1,5 · berpindah 4,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Terkejut kena semburan | `tripo:kaget_semburan` | klip "tripo:kaget_semburan" · dipakai 1 · ruang 0,3 / 0,5 / 0,4 / 1,8 · berpindah 0,4 m (depan/belakang/sampi… | `motion/PUSTAKA-GERAK.md` | main +5 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Terperosok ke lantai van (Lou) | `tripo:lou_terperosok` | klip "tripo:lou_terperosok" · dipakai 2 · ruang 0,5 / 0,5 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/014-gerak-lou-dex |
| Gerak tanpa senjata | Tersedu | `tripo:sob` | klip "tripo:sob" · ruang 0,5 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tertawa 1 | `tripo:laugh_01` | klip "tripo:laugh_01" · ruang 0,9 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tertawa 2 | `tripo:laugh_02` | klip "tripo:laugh_02" · ruang 0,8 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tidur miring | `tripo:tidur` | klip "tripo:tidur" · ruang 0,5 / 0,2 / 1,0 / 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tinju 1 | `tripo:box_01` | klip "tripo:box_01" · ruang 1,0 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tinju 2 | `tripo:box_02` | klip "tripo:box_02" · ruang 1,0 / 0,6 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Tinju 3 | `tripo:box_03` | klip "tripo:box_03" · ruang 0,8 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Turun dari jip (sisi sopir) | `tripo:turun_jip` | klip "tripo:turun_jip" · ruang 0,7 / 0,2 / 1,4 / 2,1 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Turun tangga (jalan) | `tripo:turun_tangga` | klip "tripo:turun_tangga" · ruang 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Turun tangga tegak | `tripo:turun_tangga_tegak` | klip "tripo:turun_tangga_tegak" · ruang 0,5 / 0,2 / 0,3 / 2,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Umpan bola | `tripo:football_pass` | klip "tripo:football_pass" · ruang 0,9 / 0,2 / 1,9 / 1,8 · berpindah 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| Gerak tanpa senjata | Voli | `tripo:volleyball` | klip "tripo:volleyball" · ruang 1,9 / 1,0 / 0,6 / 2,0 · berpindah 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | main +10 cabang · pustaka gerak tentara stok |
| racikan episode | Aki (racikan tripo:jepit_aki, belum dinamai) | `uji:aki` | ["tripo:jepit_aki", 0, 0, "happy", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-014/tentara.json | `motion/episodes/uji-tony-014/tentara.json` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Angkat_roda (racikan tripo:angkat_roda, belum dinamai) | `uji:angkat_roda` | ["tripo:angkat_roda", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Angkat_tutup_a (racikan tripo:angkat_tutup_a, belum dinamai) | `uji:angkat_tutup_a` | ["tripo:angkat_tutup_a", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.js… | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Angkat_tutup_b (racikan tripo:angkat_tutup_b, belum dinamai) | `uji:angkat_tutup_b` | ["tripo:angkat_tutup_b", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.js… | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Bawa_per (racikan tripo:bawa_per, belum dinamai) | `uji:bawa_per` | ["tripo:bawa_per", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Bawa_roda (racikan tripo:bawa_roda, belum dinamai) | `uji:bawa_roda` | ["tripo:bawa_roda", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Bengong (racikan tripo:bengong, belum dinamai) | `uji:bengong` | ["tripo:bengong", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Berlari lalu mengerem, tangan ke depan | `014:tunggu` | ["tripo:lari_tunggu", 0, 0, "shock", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Berlutut memasang per suspensi | `014:pasang_per` | ["tripo:pasang_per", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Berlutut mencopot roda dari porosnya | `014:copot_roda` | ["tripo:copot_roda", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Berlutut mengelas | `014:mengelas` | ["tripo:mengelas", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Copot_roda (racikan tripo:copot_roda, belum dinamai) | `uji:copot_roda` | ["tripo:copot_roda", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Dex berkacak pinggang | `014:dex_pinggang` | ["tripo:wait", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex kaget mundur | `014:dex_kaget` | ["tripo:kaget_semburan", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tenta… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex melompat dua kali menguji lantai | `014:lompat_uji` | ["tripo:dex_lompat_uji", 0, 0, "grin", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.j… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex memasang selang gas | `014:dex_selang` | ["tripo:dex_selang", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.js… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex memberi aba-aba turun lalu kaget | `014:dex_aba` | ["tripo:dex_aba", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex memutar kenop lewat jendela | `014:dex_kenop` | ["tripo:dex_kenop", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex menaruh lembar atap dari bangku | `014:dex_tutup_atap` | ["tripo:dex_tutup_atap", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentar… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex mendongak melihat ke atas | `014:dex_atas` | ["tripo:lihat_atas", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.j… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex mengelas lantai sambil berlutut | `014:dex_las` | ["tripo:dex_las", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex mengencangkan baut setengah berlutut | `014:dex_baut` | ["tripo:dex_baut", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex mengganti per roda | `014:dex_ganti_per` | ["tripo:dex_ganti_per", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Dex menggerinda atap dari bangku | `014:dex_gerinda` | ["tripo:dex_gerinda", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.j… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Ditarik teman menjauh dari bahaya | `014:tarik_b` | ["tripo:tarik_teman_b", 0, 0, "shock", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.j… | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Duduk (racikan duduk, belum dinamai) | `uji:duduk` | ["tripo:sit", 0, 1.9, "happy", 0, {duduk: …}] · salin dari motion/episodes/uji-tony-baru/tentara.json | `motion/episodes/uji-tony-baru/tentara.json` | main +5 cabang |
| racikan episode | Duduk di jok memegang setir | `014:duduk` | ["tripo:sit", 0, 1.9, "happy", 0, {duduk: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Duduk di jok mobil memegang setir | `011:duduk` | ["tripo:sit", 0, 1.9, "happy", 0, {duduk: …}] · salin dari motion/episodes/011-pizza-car-p1/tentara.json | `motion/episodes/011-pizza-car-p1/tentara.json` | main +7 cabang |
| racikan episode | Duduk di tepi lantai van, pose tetap | `014:tepi` | ["tripo:sit", 0, 1.9, "stern", 0, {duduk: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Gerinda (racikan tripo:gerinda, belum dinamai) | `uji:gerinda` | ["tripo:gerinda", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Jepit_aki (racikan tripo:jepit_aki, belum dinamai) | `uji:jepit_aki` | ["tripo:jepit_aki", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Kaget_semburan (racikan tripo:kaget_semburan, belum dinamai) | `uji:kaget_semburan` | ["tripo:kaget_semburan", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.js… | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Kencang_momen (racikan tripo:kencang_momen, belum dinamai) | `uji:kencang_momen` | ["tripo:kencang_momen", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Lari_tunggu (racikan tripo:lari_tunggu, belum dinamai) | `uji:lari_tunggu` | ["tripo:lari_tunggu", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Lihat_atas (racikan tripo:lihat_atas, belum dinamai) | `uji:lihat_atas` | ["tripo:lihat_atas", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Lihat_buntut (racikan tripo:lihat_buntut, belum dinamai) | `uji:lihat_buntut` | ["tripo:lihat_buntut", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Lompat (racikan tripo:jump, belum dinamai) | `uji:lompat` | ["tripo:jump", 0, 0, "grin", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-baru/tentara.json | `motion/episodes/uji-tony-baru/tentara.json` | main +4 cabang |
| racikan episode | Lou berlutut menyemprot air sabun | `014:lou_sabun` | ["tripo:lou_sabun", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou berpikir, tangan di dagu | `014:lou_pikir` | ["tripo:berpikir", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou bertepuk tangan mantap | `014:lou_tepuk` | ["tripo:lou_tepuk", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou cemas, tangan di dada | `014:lou_takut` | ["tripo:scared_01", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.js… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou duduk di tepi lantai van sampai van ambles | `014:duduk_tepi` | ["tripo:lou_duduk_tepi_halus", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/te… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou duduk di tepi van yang sudah kuat | `014:lou_duduk_ringan` | ["tripo:lou_duduk_ringan", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tent… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou kaget sampai mundur | `014:lou_kaget` | ["tripo:lou_kaget", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou menaruh lembar atap dari bangku | `014:lou_tutup_atap` | ["tripo:lou_tutup_atap", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentar… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou mendongak melihat ke atas | `014:lou_atas` | ["tripo:lihat_atas", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.j… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou menggeleng biasa | `014:lou_geleng_lurus` | ["tripo:menggeleng", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.j… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou menghela napas lalu menggeleng | `014:lou_geleng` | ["tripo:lou_geleng", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.js… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Lou terperosok, kaki menembus lantai | `014:lou_terperosok` | ["tripo:lou_terperosok", 0, 0, "neutral", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentar… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Marv berpikir, tangan di dagu | `014:marv_pikir` | ["tripo:berpikir", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Marv mendongak melihat ke atas | `014:marv_atas` | ["tripo:lihat_atas", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.j… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Marv mengangkat tangan | `014:marv_angkat` | ["tripo:angkat_tangan", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentar… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Memalu (racikan tripo:memalu, belum dinamai) | `uji:memalu` | ["tripo:memalu", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Membungkuk melihat buntut mobil yang amblas | `014:lihat_buntut` | ["tripo:lihat_buntut", 0, 0, "worried", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.… | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Menarik teman menjauh dari bahaya | `014:tarik_a` | ["tripo:tarik_teman_a", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.j… | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Menekan tombol dengan telunjuk | `014:tombol` | ["tripo:tekan_tombol", 0, 0, "grin", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Mengangkat roda mobil ke depan badan | `014:angkat_roda` | ["tripo:angkat_roda", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Mengangkat tutup bagasi berdua, sisi kanan | `014:angkat_tutup_b` | ["tripo:angkat_tutup_b", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.… | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Mengangkat tutup bagasi berdua, sisi kiri | `014:angkat_tutup_a` | ["tripo:angkat_tutup_a", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.… | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Mengelas (racikan tripo:mengelas, belum dinamai) | `uji:mengelas` | ["tripo:mengelas", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Menjepit kabel ke kutub aki | `014:aki` | ["tripo:jepit_aki", 0, 0, "happy", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.json | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Menuntun beban di kait derek turun ke tempatnya | `014:turun_oven` | ["tripo:turunkan_oven", 0, 0, "worried", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara… | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Motor (racikan duduk, belum dinamai) | `uji:motor` | ["tripo:sit", 0, 1.9, "stern", 0, {duduk: …}] · salin dari motion/episodes/uji-tony-baru/tentara.json | `motion/episodes/uji-tony-baru/tentara.json` | main +4 cabang |
| racikan episode | Mundur kaget kena semburan api | `014:semburan` | ["tripo:kaget_semburan", 0, 0, "shock", 0, {tahan: …}] · salin dari motion/episodes/014-pizza-car-p4/tentara.… | `motion/episodes/014-pizza-car-p4/tentara.json` | main +5 cabang |
| racikan episode | Pamer_per (racikan tripo:pamer_per, belum dinamai) | `uji:pamer_per` | ["tripo:pamer_per", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Pasang_per (racikan tripo:pasang_per, belum dinamai) | `uji:pasang_per` | ["tripo:pasang_per", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Pompa_derek (racikan tripo:pompa_derek, belum dinamai) | `uji:pompa_derek` | ["tripo:pompa_derek", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Pompa_dongkrak (racikan tripo:pompa_dongkrak, belum dinamai) | `uji:pompa_dongkrak` | ["tripo:pompa_dongkrak", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.js… | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Rico berkacak pinggang | `014:rico_pinggang` | ["tripo:wait", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Rico berpikir, tangan di dagu | `014:rico_pikir` | ["tripo:berpikir", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Rico bicara dengan tangan | `014:rico_bicara` | ["tripo:bicara_tangan", 0, 4, "happy", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Rico mendongak melihat ke atas | `014:rico_atas` | ["tripo:lihat_atas", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.j… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Rico menunjuk | `014:rico_tunjuk` | ["tripo:menunjuk_arah", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentar… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Rico takut, tangan di dada | `014:rico_takut` | ["tripo:scared_01", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.js… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Rico tertawa | `014:rico_tawa` | ["tripo:laugh_01", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Semburan (racikan tripo:kaget_semburan, belum dinamai) | `uji:semburan` | ["tripo:kaget_semburan", 0, 0, "shock", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-014/tentara.json | `motion/episodes/uji-tony-014/tentara.json` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Semprot_sabun (racikan tripo:semprot_sabun, belum dinamai) | `uji:semprot_sabun` | ["tripo:semprot_sabun", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Tarik_a (racikan tripo:tarik_teman_a, belum dinamai) | `uji:tarik_a` | ["tripo:tarik_teman_a", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-014/tentara.json | `motion/episodes/uji-tony-014/tentara.json` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Tarik_b (racikan tripo:tarik_teman_b, belum dinamai) | `uji:tarik_b` | ["tripo:tarik_teman_b", 0, 0, "shock", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-014/tentara.json | `motion/episodes/uji-tony-014/tentara.json` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Tarik_teman_a (racikan tripo:tarik_teman_a, belum dinamai) | `uji:tarik_teman_a` | ["tripo:tarik_teman_a", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Tarik_teman_b (racikan tripo:tarik_teman_b, belum dinamai) | `uji:tarik_teman_b` | ["tripo:tarik_teman_b", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Tekan_bemper (racikan tripo:tekan_bemper, belum dinamai) | `uji:tekan_bemper` | ["tripo:tekan_bemper", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Tekan_tombol (racikan tripo:tekan_tombol, belum dinamai) | `uji:tekan_tombol` | ["tripo:tekan_tombol", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Tombol (racikan tripo:tekan_tombol, belum dinamai) | `uji:tombol` | ["tripo:tekan_tombol", 0, 0, "grin", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-014/tentara.json | `motion/episodes/uji-tony-014/tentara.json` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Tony berpikir, tangan di dagu | `014:tony_pikir` | ["tripo:berpikir", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Tony bersorak, tangan ke atas | `014:tony_sorak` | ["tripo:cheer", 0, 0, "happy", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Tony di belakang setir, kunci tidak menyala | `014:di_setir` | ["tripo:tony_setir", 0, 0, "happy", 0, {tahan: …}] · salin dari motion/episodes/014-lima-masalah/tentara.json | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Tony kaget mundur | `014:tony_kaget` | ["tripo:kaget_semburan", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tenta… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Tony mengangkat tangan | `014:tony_angkat` | ["tripo:angkat_tangan", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentar… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Tony merayakan kemenangan | `014:tony_menang` | ["tripo:victory_celebration", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Tony takut, tangan di dada | `014:tony_takut` | ["tripo:scared_01", 0, 0, "neutral", 0, {puntir: …}] · salin dari motion/episodes/014-lima-masalah/tentara.js… | `motion/episodes/014-lima-masalah/tentara.json` | cabang claude/014-gerak-lou-dex |
| racikan episode | Tunggu (racikan tripo:lari_tunggu, belum dinamai) | `uji:tunggu` | ["tripo:lari_tunggu", 0, 0, "shock", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-014/tentara.json | `motion/episodes/uji-tony-014/tentara.json` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Tuntun_oven (racikan tripo:tuntun_oven, belum dinamai) | `uji:tuntun_oven` | ["tripo:tuntun_oven", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Turun_oven (racikan tripo:turunkan_oven, belum dinamai) | `uji:turun_oven` | ["tripo:turunkan_oven", 0, 0, "worried", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-014/tentara.json | `motion/episodes/uji-tony-014/tentara.json` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Turunkan_oven (racikan tripo:turunkan_oven, belum dinamai) | `uji:turunkan_oven` | ["tripo:turunkan_oven", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Ukur_meteran (racikan tripo:ukur_meteran, belum dinamai) | `uji:ukur_meteran` | ["tripo:ukur_meteran", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |
| racikan episode | Ulur (racikan tripo:tekan_bemper, belum dinamai) | `uji:ulur` | ["tripo:tekan_bemper", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-van-studio/tentara.json | `motion/episodes/uji-van-studio/tentara.json` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan episode | Wawancara (racikan tripo:wawancara, belum dinamai) | `uji:wawancara` | ["tripo:wawancara", 0, 0, "stern", 0, {tahan: …}] · salin dari motion/episodes/uji-tony-kerja/tentara.json | `motion/episodes/uji-tony-kerja/tentara.json` | main +4 cabang |

## Kit dunia dan efek (motion/kit)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam.js | alur roda/rantai yang muncul tepat waktu dilewati · AL.pijak(aktor, .07) sesudah L.pose(t… | `alam.js:jejakKendaraan` | jejakKendaraan(L, {mulai: detik, dalam: .07, lapis: 0/1}) | `motion/kit/alam.js` | main +10 cabang · disetujui user (26 Des) |
| alam.js | kawah bom yang baru ada sesudah detik itu (pasangan kit efek) · AL.siap() sekali, sesudah… | `alam.js:kawah` | kawah(x, z, jari, detik) | `motion/kit/alam.js` | main +10 cabang · disetujui user (26 Des) |
| alam.js | tinggi tanah termasuk perbukitan di luar peta | `alam.js:tinggi` | tinggi(x, z) | `motion/kit/alam.js` | main +10 cabang · disetujui user (26 Des) |
| bawahlaut.js | jejak gelembung di belakang benda yang lewat (torpedo, baling-baling) | `bawahlaut.js:jejak` | jejak(w, tb => V3 / null, {laju, umur, benih}) | `motion/kit/bawahlaut.js` | main +10 cabang |
| bawahlaut.js | semburan gelembung sekali, u = detik sejak mulai (torpedo lepas, ledakan) | `bawahlaut.js:gelembungAwal` | gelembungAwal(x, y, z, u, n, benih, s) | `motion/kit/bawahlaut.js` | main +10 cabang |
| bengkel.js | api gas menyembur ke arah -z dari mulut oven; u = detik sejak menyala, jauh = panjang sem… | `bengkel.js:apiSembur` | apiSembur(u, [x, y, z], jauh, N) | `motion/kit/bengkel.js` | main +7 cabang |
| bengkel.js | api kecil yang terus menyala di mulut oven | `bengkel.js:apiOven` | apiOven(t, [x, y, z]) | `motion/kit/bengkel.js` | main +7 cabang |
| bengkel.js | buang semua yang lebih tinggi dari y (mobil tanpa atap, untuk bidikan dari atas atau dari… | `bengkel.js:belahG` | belahG(geometri, matriks, y) | `motion/kit/bengkel.js` | main +7 cabang |
| bengkel.js | lidah = gambar lidah api, asap = tidak menyala | `bengkel.js:push` | push([x, y, z], lebar, tinggi, warna, alfa, kuat, {putar, asap: 1) | `motion/kit/bengkel.js` | main +7 cabang |
| bongkar.js | bagian yang disentuh → {id, nama, info}; BK.sorot(id) menyalakannya, BK.sorot(null) memad… | `bongkar.js:kena` | kena(raycaster) | `motion/kit/bongkar.js` | main +10 cabang |
| bongkar.js | kotak batas saat itu, untuk mengatur kamera | `bongkar.js:kotak` | kotak(t, k) | `motion/kit/bongkar.js` | main +10 cabang |
| bongkar.js | sembunyikan separuh kiri yang sudah bergeser (potongan bersih dari samping) | `bongkar.js:kiri` | kiri(false) | `motion/kit/bongkar.js` | main +10 cabang |
| darurat.js | dua kepalan rapat di bawah dagu tanpa lengan menyilang (klip ketakutan `scared_02` asliny… | `darurat.js:kepal` | kepal(A, k, depan, turun) | `motion/kit/darurat.js` | main +5 cabang |
| darurat.js | kubah parasut bertali, jari-jari 3,7 m, orangnya di y −5,4; DARURAT.buka(g, u) = mengemba… | `darurat.js:parasut` | parasut({warna, sinar}) | `motion/kit/darurat.js` | main +5 cabang |
| darurat.js | perban melilit lengan lapis demi lapis; .lilit(siku, pergelangan, k) tiap frame, k 0..1 | `darurat.js:perban` | perban({n, warna}) | `motion/kit/darurat.js` | main +5 cabang |
| darurat.js | semburan serbuk pemadam putih; k 0..1 kuatnya (0 = habis); didorong ke PUF | `darurat.js:semprot` | semprot(t, asal, arah, k, benih) | `motion/kit/darurat.js` | main +5 cabang |
| drama.js | angka besar di atas layar (jam, jarak, peluru); <small> untuk satuannya. hitung(t, [[t, n… | `drama.js:tampil` | tampil(html, alfa, skala) | `motion/kit/drama.js` | main +10 cabang · rumus 042, disetujui user |
| drama.js | jam dunia: melambat mulus mulai detik a, normal lagi tepat di detik b. Semua benda memaka… | `drama.js:jamLambat` | jamLambat({a, b, v: .17}) | `motion/kit/drama.js` | main +10 cabang · rumus 042, disetujui user |
| drama.js | ledakan benda yang kena tembak: kilat, percikan, lidah api tertiup ke arah e; untuk dentu… | `drama.js:kenaMesin` | kenaMesin(d, [x,y,z], [ex,ey,ez], {s}) | `motion/kit/drama.js` | main +10 cabang · rumus 042, disetujui user |
| drama.js | letakkan pesawat di p, hidung ke q (letaknya sesaat lagi); garisnya harus terus maju | `drama.js:terbang` | terbang(g, p, q, miring, {rpm, w, naik}) | `motion/kit/drama.js` | main +10 cabang · rumus 042, disetujui user |
| drama.js | rel kamera mulus (Catmull-Rom) → fungsi t untuk BIDIKAN. guncangan: pulsa(t - detik, kuat) | `drama.js:rel` | rel([[t, [p], [s], fov], …]) | `motion/kit/drama.js` | main +10 cabang · rumus 042, disetujui user |
| drama.js | satu garis cahaya; warna 0 = jingga, 1 = hijau | `drama.js:push` | push(p, arah, panjang, tebal, warna) | `motion/kit/drama.js` | main +10 cabang · rumus 042, disetujui user |
| efek.js | → [dx, dy, dz, miring] untuk kamera; makin jauh makin kecil, datang sedikit terlambat (ge… | `efek.js:guncang` | guncang(t, [[detik, x, z, s], …], cam) | `motion/kit/efek.js` | main +10 cabang · disetujui user (26 Des) |
| efek.js | cangkang udara mampat saja (sudah termasuk di bom/air) | `efek.js:kejut` | kejut(u, x, y, z, s) | `motion/kit/efek.js` | main +10 cabang · disetujui user (26 Des) |
| efek.js | meledak di AIR: kilat teredam, kejut di muka air, kolom air (kolomAir), cincin buih | `efek.js:air` | air(u, x, y, z, s, {benih}) | `motion/kit/efek.js` | main +10 cabang · disetujui user (26 Des) |
| efek.js | peluru/bom meledak di TANAH. u = detik sejak meledak (boleh minus), s = besar (1 = granat… | `efek.js:bom` | bom(u, x, y, z, s, {benih, tanah: 0..1}) | `motion/kit/efek.js` | main +10 cabang · disetujui user (26 Des) |
| efek.js | roda/kaki menghantam genangan (tirai air; butirnya AL.percik) | `efek.js:ciprat` | ciprat(t, tb => [x, y, z, yaw, kuat], benih, s) | `motion/kit/efek.js` | main +10 cabang · disetujui user (26 Des) |
| efek.js | satu peluru pelacak · EFEK.hujam(u, x, y, z, s, benih) peluru menghunjam tanah: semburan … | `efek.js:pelacak` | pelacak(u, dari, ke, laju) | `motion/kit/efek.js` | main +10 cabang · disetujui user (26 Des) |
| efek.js | tembakan meriam/senapan: lidah api, asap ke depan, debu terangkat dari tanah di bawah lar… | `efek.js:moncong` | moncong(u, [x,y,z], [arah], s, {tanah}) | `motion/kit/efek.js` | main +10 cabang · disetujui user (26 Des) |
| hentak.js | → [x, y] meter guncangan pendek untuk ditambahkan ke posisi kamera (0 kalau tidak ada ben… | `hentak.js:guncang` | guncang(t) | `motion/kit/hentak.js` | main +4 cabang |
| hentak.js | → 0..1 1 tepat waktu benturan lalu padam 0,12 dtk: untuk kilat atau percik | `hentak.js:kena` | kena(t) | `motion/kit/hentak.js` | main +4 cabang |
| kru.js | kamera dipanggul gaya reality show mulai detik a dari p melihat s; o = {ke, k, miring, zo… | `kru.js:panggul` | panggul(a, p, s, fov, o) | `motion/kit/kru.js` | cabang claude/014-gerak-lou-dex |
| kru.js | rekam pose tokoh sekarang sebagai bahan sambungan halus | `kru.js:tulangLokal` | tulangLokal(A) | `motion/kit/kru.js` | cabang claude/014-gerak-lou-dex |
| kru.js | sambungan halus antar gerak: const B = tulangLokal(A); A.pose(klipBaru, …); pudar(A, B, 1… | `kru.js:pudar` | pudar(A, B, w) | `motion/kit/kru.js` | cabang claude/014-gerak-lou-dex |
| laut.js | ledakan di darat/geladak: kilat, bola api, asap, pecahan | `laut.js:ledakan` | ledakan(u, x, y, z, s, o) | `motion/kit/laut.js` | main +10 cabang · dipakai 041 yang disetujui |
| laut.js | semburan ledakan di air, u = detik sejak meledak | `laut.js:kolomAir` | kolomAir(u, x, y, z, tinggi, jari, o) | `motion/kit/laut.js` | main +10 cabang · dipakai 041 yang disetujui |
| laut.js | tinggi air (sama dengan shader) | `laut.js:ombakH` | ombakH(x, z, t) | `motion/kit/laut.js` | main +10 cabang · dipakai 041 yang disetujui |
| layar-acara.js | jam dunia: di adegan cctv tersendat (fps rendah), di adegan lain = t. LA.gambar sudah mem… | `layar-acara.js:waktu` | waktu(t) | `motion/kit/layar-acara.js` | main +5 cabang |
| layar-acara.js | menggantikan gambar(t) dan hud(t) di SCENE.frame: menggambar adegan, lensa CCTV, buram fo… | `layar-acara.js:gambar` | gambar(t) | `motion/kit/layar-acara.js` | main +5 cabang |
| layar-acara.js | timelapse: {n: langkah ke berapa, u: 0..1 di langkah itu}; pose orang dipilih dari n supa… | `layar-acara.js:lompat` | lompat(t, a, jeda) | `motion/kit/layar-acara.js` | main +5 cabang |
| layar-acara.js | warna tulisan ikut tema episode | `layar-acara.js:tema` | tema({warna, aksen}) | `motion/kit/layar-acara.js` | main +5 cabang |
| medan.js | benda diam: ditaruh & dimiringkan mengikuti tanah (condong 0 = tetap tegak) | `medan.js:taruh` | taruh(aktor, x, z, ry, {condong: 1, benam: .02, alas: [lebar, panj) | `motion/kit/medan.js` | main +10 cabang |
| medan.js | tinggi tanah (persis permukaan segitiganya); MD.normal(x, z) | `medan.js:tinggi` | tinggi(x, z) | `motion/kit/medan.js` | main +10 cabang |
| motion/kit | ============ [10b] KARAKTER SERI (engine chars3d + aturan motion-shorts-3d) | `tokoh.js` | /*@KIT tokoh*/ | `motion/kit/tokoh.js` | main +10 cabang |
| motion/kit | ============ [8] MEJA PERANG (studio seri, dari 007) | `meja.js` | /*@KIT meja*/ | `motion/kit/meja.js` | main +10 cabang |
| motion/kit | ALAM (seri Opa Jenderal) | `alam.js` | /*@KIT alam*/ | `motion/kit/alam.js` | main +10 cabang · disetujui user (26 Des) |
| motion/kit | ALAT MEJA PERANG: gunting, pion bunker, peta kertas berlubang | `alat-meja.js` | /*@KIT alat-meja*/ | `motion/kit/alat-meja.js` | main +10 cabang |
| motion/kit | Bahan bunyi generasi kedua (27 Des 2026): dibuat sesudah user menilai 36 dari 158 bunyi "… | `bahan.py` | /*@KIT bahan*/ | `motion/kit/bahan.py` | main +10 cabang |
| motion/kit | BAWAH LAUT (dipanen dari 046 Venturer vs U-864, disetujui user 26 Des 2026) | `bawahlaut.js` | /*@KIT bawahlaut*/ | `motion/kit/bawahlaut.js` | main +10 cabang |
| motion/kit | Benda dan efek kecil yang dipanen dari 059 Cabanatuan (29 Des 2026, belum dinilai user). … | `kecil.js` | /*@KIT kecil*/ | `motion/kit/kecil.js` | main +5 cabang |
| motion/kit | BENGKEL: api oven, kolam sprite, dan mobil dibelah (acara Bolt by Midnight) | `bengkel.js` | /*@KIT bengkel*/ | `motion/kit/bengkel.js` | main +7 cabang |
| motion/kit | BONGKAR (seri Opa Jenderal) | `bongkar.js` | /*@KIT bongkar*/ | `motion/kit/bongkar.js` | main +10 cabang |
| motion/kit | BULDOSER RANTAI 1940-an (generik, baja dicat zaitun, tanpa lambang/nomor) | `buldoser.js` | /*@KIT buldoser*/ | `motion/kit/buldoser.js` | main +10 cabang |
| motion/kit | Bunyi latar resep suasana (motion/kit/resep-suasana.js) + bunyi yang dulu ditulis ulang d… | `suasana.py` | /*@KIT suasana*/ | `motion/kit/suasana.py` | main +10 cabang |
| motion/kit | DARURAT: benda dan gerak keadaan bahaya, dipanen dari 055 Snuffy Smith | `darurat.js` | /*@KIT darurat*/ | `motion/kit/darurat.js` | main +5 cabang |
| motion/kit | DEKOI KARET TIUP (seri Opa Jenderal; 002 Ghost Army) | `karet.js` | /*@KIT karet*/ | `motion/kit/karet.js` | main +10 cabang |
| motion/kit | DRAMA (rumus 042 Old 666 yang disetujui user, 26 Des 2026) | `drama.js` | /*@KIT drama*/ | `motion/kit/drama.js` | main +10 cabang · rumus 042, disetujui user |
| motion/kit | EFEK LEDAKAN & TEMBAKAN (seri Opa Jenderal) | `efek.js` | /*@KIT efek*/ | `motion/kit/efek.js` | main +10 cabang · disetujui user (26 Des) |
| motion/kit | FORMA GLB (pustaka aset seri Opa Jenderal) | `forma.js` | /*@KIT forma*/ | `motion/kit/forma.js` | main +10 cabang |
| motion/kit | GENANG: air yang naik di dalam ruangan tertutup, senter, dan cahaya darurat (seri Opa Jen… | `genang.js` | /*@KIT genang*/ | `motion/kit/genang.js` | main +10 cabang |
| motion/kit | HENTAK: tahan sekejap waktu benturan (hit stop) | `hentak.js` | /*@KIT hentak*/ | `motion/kit/hentak.js` | main +4 cabang |
| motion/kit | KENDARAAN HALUS (seri Opa Jenderal) | `kendaraan.js` | /*@KIT kendaraan*/ | `motion/kit/kendaraan.js` | main +10 cabang |
| motion/kit | Kit SUARA jalur B: efek berlapis buatan sendiri (tanpa rekaman, tanpa kredit). Butuh nump… | `suara.py` | /*@KIT suara*/ | `motion/kit/suara.py` | main +10 cabang |
| motion/kit | KRU: alat gaya reality show Bolt by Midnight. Asalnya 014 "Five Problems", dipanen 1 Jan … | `kru.js` | /*@KIT kru*/ | `motion/kit/kru.js` | cabang claude/014-gerak-lou-dex |
| motion/kit | LANGIT BERAWAN (seri Opa Jenderal) | `langit.js` | /*@KIT langit*/ | `motion/kit/langit.js` | main +10 cabang · dipakai 041 yang disetujui |
| motion/kit | LAUT, AIR, API, ASAP (seri Opa Jenderal) | `laut.js` | /*@KIT laut*/ | `motion/kit/laut.js` | main +10 cabang · dipakai 041 yang disetujui |
| motion/kit | LAYAR ACARA: jam, uang, nama orang, tampilan CCTV dan timelapse (acara Bolt by Midnight) | `layar-acara.js` | /*@KIT layar-acara*/ | `motion/kit/layar-acara.js` | main +5 cabang |
| motion/kit | LINGKUNGAN P7 (seri Opa Jenderal) | `lingkungan.js` | /*@KIT lingkungan*/ | `motion/kit/lingkungan.js` | main +10 cabang |
| motion/kit | MEDAN TEMPUR (seri Opa Jenderal) | `medan.js` | /*@KIT medan*/ | `motion/kit/medan.js` | main +10 cabang |
| motion/kit | Orkes kecil: memainkan not buatan kita dengan rekaman alat sungguhan (SoundFont), lalu me… | `orkes.py` | /*@KIT orkes*/ | `motion/kit/orkes.py` | main +5 cabang |
| motion/kit | Pustaka musik per suasana (tegang, menunggu, menang, kalah, haru, kilas balik, misteri, h… | `musik.py` | /*@KIT musik*/ | `motion/kit/musik.py` | main +5 cabang |
| motion/kit | Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (dulu terting… | `racikan.py` | /*@KIT racikan*/ | `motion/kit/racikan.py` | main +10 cabang |
| motion/kit | RAIH: tangan dan badan tentara stok mengikuti benda (seri Opa Jenderal) | `raih.js` | /*@KIT raih*/ | `motion/kit/raih.js` | main +10 cabang |
| motion/kit | REALITA: percik, asap, busa, hentakan kamera, dan senja dipercepat (acara Bolt by Midnigh… | `realita.js` | /*@KIT realita*/ | `motion/kit/realita.js` | main +4 cabang |
| motion/kit | SALJU (dipanen dari 044 Audie Murphy, disetujui user 26 Des 2026) | `salju.js` | /*@KIT salju*/ | `motion/kit/salju.js` | main +10 cabang |
| motion/kit | SAMARAN HIDUP (seri Opa Jenderal; 056 kapal pulau) | `samar.js` | /*@KIT samar*/ | `motion/kit/samar.js` | main +5 cabang |
| motion/kit | SERI — mesin episode Opa Jenderal (dari pola 003) | `seri.js` | /*@KIT seri*/ | `motion/kit/seri.js` | main +10 cabang |
| motion/kit | STUDIO UJI ASET (alur "aset dulu", motion/arsip/SERAH-TERIMA.md §5 tahap A) | `studio-uji.js` | /*@KIT studio-uji*/ | `motion/kit/studio-uji.js` | main +10 cabang |
| motion/kit | Tentara stok (Tripo, engine/pasukan-perang.js) di jalur motion. Paketnya dibuat tools/tri… | `tentara.js` | /*@KIT tentara*/ | `motion/kit/tentara.js` | main +10 cabang |
| motion/kit | TOKOH BARU: tokoh dengan muka berekspresi, bola mata, normal + roughness, rambut berayun | `tokoh-baru.js` | /*@KIT tokoh-baru*/ | `motion/kit/tokoh-baru.js` | main +4 cabang |
| motion/kit | TWIST + CORRECTIVE (1 Jan 2027). Rig Tripo cuma punya bahu, lengan atas, lengan bawah, ta… | `sendi.js` | /*@KIT sendi*/ | `motion/kit/sendi.js` | cabang claude/014-gerak-lou-dex |
| motion/kit | VAN BOLT: alat untuk van panjang acara Bolt by Midnight | `van-bolt.js` | /*@KIT van-bolt*/ | `motion/kit/van-bolt.js` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| motion/kit | VEGETASI HALUS (seri Opa Jenderal) | `vegetasi.js` | /*@KIT vegetasi*/ | `motion/kit/vegetasi.js` | main +10 cabang |
| raih.js | badan atas membungkuk (radian), dibagi ke tiga ruas punggung | `raih.js:tekuk` | tekuk(A, maju, miring, putar) | `motion/kit/raih.js` | main +10 cabang |
| raih.js | badan turun h meter, telapak tetap menapak, lutut menekuk. Dipanggil tepat sesudah A.pose… | `raih.js:turun` | turun(A, h) | `motion/kit/raih.js` | main +10 cabang |
| raih.js | kepala | `raih.js:nunduk` | nunduk(A, angguk, geleng) | `motion/kit/raih.js` | main +10 cabang |
| raih.js | MENGGENGGAM gagang: titik = tengah gagang, sumbu = arah gagang ke sisi IBU JARI, tebal = … | `raih.js:pegang` | pegang(A, 'Right' / 'Left', titik, sumbu, {tebal, jari, siku, k, ge) | `motion/kit/raih.js` | main +10 cabang |
| raih.js | merangkak dengan telapak dan lutut di tanah; klip = klip badan rebah (mis. 'tripo:swim' d… | `raih.js:rangkak` | rangkak(A, klip, {x, z, ry, d, fase, tanah}) | `motion/kit/raih.js` | main +10 cabang |
| raih.js | telapak kaki di titik (anak tangga, bibir perahu) | `raih.js:pijak` | pijak(A, 'Right' / 'Left', titik, {k, lutut}) | `motion/kit/raih.js` | main +10 cabang |
| raih.js | telapak tangan sampai di titik; k 0..1 campuran; siku = arah siku; jari = arah jari; tela… | `raih.js:raih` | raih(A, 'Right' / 'Left', titik, {k, siku, jari, telapak, genggam) | `motion/kit/raih.js` | main +10 cabang |
| resep-kamera.js | → nama resep; RK.R[nama].nama / .ket / .asal keterangan. Lembar pratinjau: motion/resep/l… | `resep-kamera.js:daftar` | daftar() | `motion/kit/resep-kamera.js` | main +10 cabang |
| resep-suasana.js | → {pal, laut, kit, bunyi, …}: pal = baris PALET; laut = {tampak, amp}; kit = kit yang har… | `resep-suasana.js:pakai` | pakai(nama) | `motion/kit/resep-suasana.js` | main +10 cabang |
| resep-suasana.js | semua resep masuk PALET dengan kuncinya sendiri ('malam-laut', 'kokpit', …), lalu EP.pal … | `resep-suasana.js:pasang` | pasang() | `motion/kit/resep-suasana.js` | main +10 cabang |
| resep-suasana.js | tiap frame (opsional): LAUT.visible dan LAUTU.uAmp.value menurut resep; UK.uAir kalau kit… | `resep-suasana.js:dunia` | dunia(nama, t) | `motion/kit/resep-suasana.js` | main +10 cabang |
| salju.js | jejak satu orang berjalan lurus, sudah ada di belakang, bertambah di depan | `salju.js:jejakOrang` | jejakOrang(A, klip, x, z, ry, w0, w1, blk) | `motion/kit/salju.js` | main +10 cabang |
| salju.js | satu lubang kaki di salju (pakai AL dan TENTARA_LAJU dari episode) | `salju.js:lubangKaki` | lubangKaki(x, z, ry, w, kiri) | `motion/kit/salju.js` | main +10 cabang |
| samar.js | .atur(w, [detik], [x, y, z]): serpihan kayu dari tebasan parang atau kapak | `samar.js:serpihanKayu` | serpihanKayu(induk) | `motion/kit/samar.js` | main +5 cabang |
| samar.js | .atur(w, jumlah, pusat, luas, laju, ukuran): daun beterbangan ditiup angin di dalam kotak | `samar.js:daunBeterbangan` | daunBeterbangan(induk, maks) | `motion/kit/samar.js` | main +5 cabang |
| samar.js | → f(k): daun segar mengering jadi cokelat, k 0..1 | `samar.js:daunKering` | daunKering([bagian]) | `motion/kit/samar.js` | main +5 cabang |
| samar.js | → f(luas): cat merambat di lambung kapal atau dinding dari titik kuas | `samar.js:catMerambat` | catMerambat(bagian, [z1, z2, z3], warnaDasar) | `motion/kit/samar.js` | main +5 cabang |
| samar.js | salinan bahan forma dengan tambahan shader sendiri | `samar.js:bahanTurunan` | bahanTurunan(m, kunci, ubah) | `motion/kit/samar.js` | main +5 cabang |
| samar.js | teropong dua tangan di mata lalu diturunkan ke dada, tangan ikut bendanya | `samar.js:teropongDua` | teropongDua(A, T, ry, k, w) | `motion/kit/samar.js` | main +5 cabang |
| tentara.js | → berjalan lurus dari (x, z), telapak tidak selip; A.maju('jalan', detik) → jarak tempuh … | `tentara.js:jalan` | jalan('jalan', detik, {x, z, ry, mulai: detikAwal}) | `motion/kit/tentara.js` | main +10 cabang |
| tokoh-baru.js | raut & lirik lama langsung jalan (1 = bicara, -1 = melirik) | `tokoh-baru.js:pose` | pose('bicara', t, {x, z, ry, raut: 'happy', lirik: 1}) | `motion/kit/tokoh-baru.js` | main +4 cabang |
| van-bolt.js | buang segitiga yang tes(x, y, z)-nya benar (mis. kaca satu jendela di mesh gabungan clear… | `van-bolt.js:buang` | buang(mesh, tes) | `motion/kit/van-bolt.js` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| van-bolt.js | kunci kontak dipisah dari dasbor jadi grup yang bisa diputar: k.rotation.z = -.8 (menyala… | `van-bolt.js:kunci` | kunci(VAN, BODI) | `motion/kit/van-bolt.js` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |

## Efek suara (suara.py)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| bahan bunyi generasi kedua (motion/kit/bahan.py) | baja besar mengerang dan berderit: lambung, menara, pelat yang ditekuk (pengganti erang) | `derit_baja` | derit_baja(d, b=1, f=34., berat=1.) | `motion/kit/bahan.py` | main +10 cabang · disetujui user (27 Des) |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | banyak orang bersorak menang (pengganti sorak) | `sorai` | sorai(d=3., b=1, n=26) | `motion/kit/bahan.py` | main +10 cabang · disetujui user (27 Des) |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | banyak sepatu bot berjalan bersama, tidak persis serempak; tanah: kerikil, keras | `langkah_regu` | langkah_regu(n=10, laju=.5, b=1, orang=6, tanah='kerikil') | `motion/kit/bahan.py` | main +10 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | beberapa tentara berteriak bersahutan, katanya tidak jelas | `teriakan` | teriakan(d=2., b=1, n=4) | `motion/kit/bahan.py` | main +10 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | benda berat diseret; bahan: logam, kayu, tanah | `seret` | seret(d, b=1, bahan='logam', kasar=.5) | `motion/kit/bahan.py` | main +10 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | engsel, roda katup, atau katrol kering yang mencicit | `derit_engsel` | derit_engsel(d, b=1, f=170.) | `motion/kit/bahan.py` | main +10 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | kayu berderit: papan geladak, roda gerobak, kursi | `derit_kayu` | derit_kayu(d, b=1, f=42.) | `motion/kit/bahan.py` | main +10 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | kerumunan bergumam, tidak ada kata yang jelas | `gumam_orang` | gumam_orang(d=3., b=1, n=12) | `motion/kit/bahan.py` | main +10 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | orang berbisik: bentuk mulut dari ucapan asli, pita suaranya diganti hembusan napas | `bisikan` | bisikan(d=2., b=1) | `motion/kit/bahan.py` | main +10 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | peluru menembus kulit pesawat: letup tajam, pelat tipis bergetar, serpih kecil jatuh | `tembus_pelat` | tembus_pelat(b=1, n=6, laju=.075) | `motion/kit/bahan.py` | main +10 cabang · disetujui user (27 Des) |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | satu tarikan lalu hembusan napas lewat mulut; berat = terengah | `tarik_napas` | tarik_napas(b=1, berat=.5) | `motion/kit/bahan.py` | main +10 cabang · belum dinilai user |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | suara orang di ujung telepon atau radio, kata tidak jelas (pengganti corong) | `telepon` | telepon(d=2., b=1) | `motion/kit/bahan.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | angin ladang + serangga, sunyi sebelum tembakan (asal 047) | `senyap` | senyap(d, b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | angin musim dingin (asal 044/051) | `dingin` | dingin(C, a, z, v=1., b=1, s=.35) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | api menyala terus (asal 044) | `bakar` | bakar(C, a, z, v=1., b=1, ramai=1.2) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | baling-baling di dalam air, syuh-syuh-syuh; hz boleh fungsi u 0..1 (asal 046) | `baling_air` | baling_air(d, b, hz, f=170., batuk=0.) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | baling-baling helikopter, tepukan rendah berulang (asal 053) | `bilah_heli` | bilah_heli(d, b, laju=11.) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | dayung sekoci (asal 049) | `dayung` | dayung(C, a, z, v=1., b=1, jeda=1.0) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | desis + siul baling-baling torpedo yang lewat; paling dekat di pas*lama (asal 046) | `torpedo_lewat` | torpedo_lewat(b, lama, v, dekat, pas=.5) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di dalam kapal selam yang kemasukan air: air tercurah, lambung mengerang, tetesan (asal 0… | `ruang_banjir` | ruang_banjir(C, a, z, v=1., b=1, deras=.5) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di dalam pesawat, teredam; bolong = angin masuk lubang (asal 042) | `kabin_pesawat` | kabin_pesawat(C, a, z, v=1., b=1, bolong=0, f=56, **k) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di luar pesawat bermesin bintang (asal 042) | `luar_pesawat` | luar_pesawat(C, a, z, v=1., b=1, f=56, **k) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | geladak terbuka (asal 053) | `dek_terbuka` | dek_terbuka(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gelembung naik di air (asal 050) | `gelembung` | gelembung(d, b, n=30) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gema ruang batu (penjara, lorong) (asal 051) | `ruang_batu` | ruang_batu(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gemuruh laut didengar dari dalam lambung (asal 046) | `dalamair` | dalamair(d, b) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | hujan deras di geladak (asal 043) | `hujan` | hujan(C, a, z, v=.3, b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | kapal selam karam, lambung mengerang dalam gelap (asal 050) | `lambung_erang` | lambung_erang(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | kokpit tertembak, mesin tersendat, angin masuk, panel bergetar (asal 052) | `kokpit_rusak` | kokpit_rusak(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | ladang sunyi sebelum tembakan, angin dan serangga (asal 047) | `ladang_sunyi` | ladang_sunyi(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | langkah banyak orang di tanah (asal 044/051) | `regu_jalan` | regu_jalan(C, a, z, v=1., b=1, laju=.27, pan=0., n=3) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut + angin di pantai atau geladak (asal 048) | `alas_laut` | alas_laut(C, a, z, v=.5, b=1, n=1.0) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut dalam, sunyi (asal 046) | `laut_dalam` | laut_dalam(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut malam (asal 049) | `malam_laut` | malam_laut(C, a, z, v=1., b=1, besar=1.) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | meriam raksasa di cakrawala, gemuruh tanpa ketajaman (asal 043) | `meriam_jauh` | meriam_jauh(b, besar=1.) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | mesin turbin + haluan membelah air + angin; f = saring (Hz) kalau di dalam (asal 043) | `mesin_kapal` | mesin_kapal(C, a, z, v=1., b=1, f=None) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | motor listrik kapal selam merayap (asal 046) | `motor_listrik` | motor_listrik(d, b, f=62.) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | motor listrik torpedo: dengung bernada + desis baling-baling (asal 050) | `dengung_torpedo` | dengung_torpedo(d, b, f=240., naik=0.) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | orang berbisik, katanya tidak jelas (asal 046) | `bisik` | bisik(d, b) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | panel bergetar (asal 042/053) | `geletar` | geletar(C, a, z, v=.3, b=1) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | peluru memantul dari baja tebal, badan tank berdengung (asal 047) | `lonceng_baja` | lonceng_baja(b, f=1.) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | ruang kendali kapal selam di bawah air (asal 046) | `ruang_selam` | ruang_selam(C, a, z, v=1., b=0) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tank berjalan: mesin diesel menggeram, rantai berderak di roda gigi, sesekali mencicit (a… | `tank_jalan` | tank_jalan(d, b, v=1.) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tank merayap, diesel berat + rantai berderak (asal 044) | `rantai_tank` | rantai_tank(C, a, z, v=1., b=1, pan=0., tutupi=900) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tarik dan buang napas (asal 050) | `napas` | napas(b) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | udara mampat menendang torpedo keluar tabung (asal 046) | `embus` | embus(b, d=.9) | `motion/kit/suasana.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | air mengalir, percikan, atau puing kecil jatuh; laju = rapatnya | `gemericik` | gemericik(d, b=1, laju=22) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | air menyembur deras dari selang, pipa, atau lubang | `selang` | selang(d, b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | alarm atau bel berdering | `dering` | dering(d, b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | angin; siulan = kerasnya lengking | `angin` | angin(d, b=1, siulan=.4) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | api menyala dan berderak; ramai = banyaknya letupan | `api` | api(d, b=1, ramai=1.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | ban atau rem berdecit | `decit` | decit(d, b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | banyak orang bersorak; n = jumlah orang (dinilai user kurang: episode baru pakai sorai, t… | `sorak` | sorak(d, b=1, n=54) | `motion/kit/suara.py` | main +10 cabang · dinilai user kurang, pakai sorai |
| efek suara tunggal (motion/kit/suara.py) | benda berat jatuh atau membentur; f kecil = makin berat | `gedebuk` | gedebuk(b=1, f=62., tau=.16) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | benda bergerak lewat (Doppler), dari jarak dan sumber bunyinya | `lewat` | lewat(jarak, sumber, acuan=20.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | bom jatuh | `siul` | siul(d, b=1, f0=2100., f1=820.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | bom/torpedo meledak di air: dentum teredam, semburan naik, air jatuh kembali | `plume` | plume(b=1, besar=1.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | haluan membelah air | `belah` | belah(d, b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | kaca pecah: hentakan lalu serpihan berjatuhan | `kaca` | kaca(b=1, besar=1.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | kertas digeser atau dibalik | `kertas` | kertas(b=1, d=.28) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | lambung kapal mengerang (stick-slip lewat resonansi pelat) (dinilai user kurang: episode … | `erang` | erang(d, b=1, f=70., kuat=1.) | `motion/kit/suara.py` | main +10 cabang · dinilai user kurang, pakai derit_baja |
| efek suara tunggal (motion/kit/suara.py) | langkah sepatu; n = jumlah, laju = jeda | `langkah` | langkah(n, laju=.5, b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | ledakan; besar = ukuran, jauh 0..1 = makin teredam | `ledak` | ledak(b=1, besar=1., jauh=0.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | logam berdenting; F = nada, tau = panjang gaung (kunci, gelas, lonceng) | `denting` | denting(b=1, F=(410, 933, 1480, 2210, 3070), tau=.35) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | meriam antipesawat meletus di udara | `flak` | flak(b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | mesin bintang: letupan silinder + baling-baling; f0 = letupan/dtk; rpm(u) pengali nada | `radial` | radial(d, b=1, f0=56., rpm=lambda u: 1. + 0 * u, kasar=.5) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | mesin kapal: hentak + dengung; rpm(u) 0..1 | `mesin` | mesin(d, b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | mesin pesawat pemburu, sumber untuk lewat() | `pemburu` | pemburu(b=1, f0=104.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | ombak dan laut lepas; besar = tinggi ombaknya | `laut` | laut(d, b=1, besar=1.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | pelat besi sobek | `sobek` | sobek(d, b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | peluru menembus kulit aluminium: tok tajam + dengung pelat (dinilai user kurang: episode … | `kena` | kena(b=1, n=6, laju=.055) | `motion/kit/suara.py` | main +10 cabang · dinilai user kurang, pakai tembus_pelat |
| efek suara tunggal (motion/kit/suara.py) | pesawat lewat; titik terdekat di pas*lama | `lintas` | lintas(b=1, lama=1.6, dekat=9., v=130., f0=104., pas=.5) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | pompa kapal bekerja berulang | `pompa` | pompa(d, b=1, laju=2.2) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | rana + film digulung | `jepret` | jepret(b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | rentetan meriam otomatis 20 mm | `meriam` | meriam(b=1, n=4, laju=.12) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | satu detak jantung (lub-dub) | `jantung` | jantung(b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | satu teriakan burung camar | `camar` | camar(b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | senapan mesin berat 12,7 mm: ledakan pendek, tiap peluru sedikit beda, gema badan | `senapan` | senapan(d, b=1, laju=12.5, berat=1.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | suara orang di ujung telepon, tanpa kata (dinilai user kurang: episode baru pakai telepon… | `corong` | corong(d, b=1) | `motion/kit/suara.py` | main +10 cabang · dinilai user kurang, pakai telepon |
| efek suara tunggal (motion/kit/suara.py) | terompet Jericho + baling-baling mesin | `sirene` | sirene(b=1, f0=520., f1=760.) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| efek suara tunggal (motion/kit/suara.py) | uap atau udara bocor mendesis | `desis` | desis(d, b=1) | `motion/kit/suara.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | air menetes di ruang besi (asal 050) | `tetes` | tetes(C, t, v=.3, b=1, n=6, jeda=.62) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | alas bengkel: kipas besar, dengung lampu neon, kompresor jauh; malam 0..1 = lebih sepi, n… | `alas_bengkel` | alas_bengkel(C, a, z, v=1., b=1, malam=0.) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | angka uang di layar berkurang (asal 011) | `angka_uang` | angka_uang(C, t, v=.3, p=-.3, b=1) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | api menyambar atau membesar tiba-tiba (gelombang, dipanggil lewat C) (asal 055) | `api_sambar` | api_sambar(b=1, d=.7) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | badan atau kamera menembus daun (asal 056) | `gesek_daun` | gesek_daun(C, t, d=.5, v=.6, p=0., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | badan pesawat patah dua di landasan (asal 055) | `pesawat_patah` | pesawat_patah(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | banyak orang mendorong benda besi berat sambil berteriak (asal 053) | `seret_besi` | seret_besi(C, a, z, v=.62, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bata atau batu berjatuhan (asal 051) | `bata_jatuh` | bata_jatuh(C, t, v=.4, b=1, n=14) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | baut karatan dipaksa: berderit tersangkut-sangkut, KRAK, lalu berputar lepas dan jatuh be… | `baut_karatan` | baut_karatan(C, t, v=.6, p=0., b=1, n=3) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang berteriak, katanya tidak jelas (asal 051) | `teriak` | teriak(C, t, v=.28, p=0., b=1, d=1.8) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang mendorong meriam atau benda beroda berat (asal 047) | `dorong_meriam` | dorong_meriam(C, a, z, v=.42, p=-.2, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | berjalan di ruangan yang tergenang (asal 049) | `langkah_air` | langkah_air(C, t, v=.55, p=-.2, b=1, n=4, jeda=.9) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bom atau peluru meriam jatuh: siulan, ledakan, puing berjatuhan (asal 048) | `bom_jatuh` | bom_jatuh(C, t, v=1., p=0., b=1, besar=1.3) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bom kena tembok: dentuman, bata berjatuhan satu-satu, debu puing (asal 051) | `tembok_runtuh` | tembok_runtuh(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | botol semprot: pelatuk plastik, kabut air, pelatuk kembali (asal 014) | `semprot_botol` | semprot_botol(C, t, v=.35, p=0., b=1, n=3, jeda=.42) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | cangkir digeser lalu beradu (asal 049) | `cangkir` | cangkir(C, t, v=.3, p=-.2, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | daun lebat berdesir kena angin, alas adegan (asal 056) | `desir_daun` | desir_daun(C, a, z, v=.4, b=1, hz=2.2) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | deret balok kayu didorong di peta lalu berhenti (asal 044) | `geser_kayu` | geser_kayu(C, t, v=.5, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | deret peluru menyapu air (asal 054) | `ciprat_rentet` | ciprat_rentet(C, t, v=.5, p=0., b=1, n=20, jeda=.07) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | dermaga tenang: riak, angin, camar (asal 054) | `dermaga` | dermaga(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | desing peluru meriam mendekat, berhenti tepat saat kena (asal 043) | `peluru_datang` | peluru_datang(C, t, v=.3, p=0., b=1, d=.75) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | detak jantung selama gerak lambat, makin keras (asal 042–053) | `jantung_lambat` | jantung_lambat(C, a, z, v=.66, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | di atas menara kayu, angin dan tiang yang berderit pelan (asal 059) | `menara_angin` | menara_angin(C, a, z, v=.75, b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | dongkrak buaya dipompa: tuas berdecit turun, klek katup, minyak terdorong, beban naik sed… | `dongkrak_pompa` | dongkrak_pompa(C, t, v=.5, p=0., b=1, n=4, jeda=.46) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | gambar CCTV: dengung listrik dan desis tipis, klik pindah gambar di awal; geser = motor k… | `kamera_cctv` | kamera_cctv(C, a, z, v=.16, p=0., b=1, geser=True) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | gas menyala sekaligus (WHOOMP): udara tersedot, dentum lembut, lalu gemuruh api (asal 011) | `semburan_api` | semburan_api(C, t, v=1., b=1, d=2.) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | gerinda tangan memotong besi: motor melengking, piringan menggigit, percikan berhamburan;… | `gerinda` | gerinda(C, a, z, v=.45, p=0., b=1, tekan=None) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | granat meledak di dalam tank, teredam baja (asal 047) | `meledak_dari_dalam` | meledak_dari_dalam(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | gudang peledak atau dok meledak, ledakan terbesar di episode (asal 045) | `ledakan_raksasa` | ledakan_raksasa(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | halaman buku dibalik: diangkat, menyapu udara, lalu jatuh (asal 049) | `halaman` | halaman(C, t, v=.34, p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | haluan kapal putus lalu jatuh ke laut, ledakan susul-menyusul (asal 043) | `haluan_patah` | haluan_patah(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | helikopter dibuang ke laut, menghantam air (asal 053) | `heli_jatuh` | heli_jatuh(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jam berdetak; bisa makin keras untuk hitung mundur (asal 051) | `detak` | detak(C, a, z, v=.12, v1=None, dt=.5) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jangkrik malam (asal 047) | `jangkrik` | jangkrik(C, a, z, v=.045, p=.3) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jarak satu ketuk (detik) dan daftar detik tiap ketuk musik_montase, untuk memotong gambar… | `ketukan_montase` | ketukan_montase(a, z, laju=150.) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jari mengetuk kaca jarum bensin (asal 053) | `ketuk_kaca` | ketuk_kaca(C, t, v=.42, p=.1, b=1, n=4) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jarum roda undian memukul paku; L = daftar detik tiap paku lewat (asal 011) | `klik_roda` | klik_roda(C, L, v=.5, p=0., b=1) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jeruji atau palang besi penjara beradu (asal 051) | `jeruji` | jeruji(C, t, v=.5, p=-.1, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kabel baja atau rantai diseret di geladak (asal 053) | `kabel_seret` | kabel_seret(C, t, v=.55, p=.3, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kain parasut keluar berkibar, mengembang dengan hentakan, lalu talinya menegang (asal 055) | `parasut` | parasut(C, t, v=.5, p=-.4, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kanopi pesawat ditarik paksa lalu tangannya terlepas (asal 052) | `kanopi_macet` | kanopi_macet(C, t, v=.7, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal kecil berjalan: mesin, haluan membelah air, laut (asal 054) | `perahu` | perahu(C, a, z, v=1., b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal menabrak gerbang baja: dentuman, gerbang berdentang, haluan remuk, air tersibak (as… | `benturan_baja` | benturan_baja(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapur mencoret papan tulis (asal 052) | `kapur` | kapur(C, t, v=.22, b=1, n=4) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kerumunan bergumam rendah (asal 054) | `gumam` | gumam(C, a, z, v=.22, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kicau burung pendek, tanda aman kembali (asal 052) | `burung` | burung(C, t, v=.12, p=.3, b=1, n=4) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kuas cat menyapu pelat atau dinding, beberapa orang bergantian (asal 056) | `sapuan_kuas` | sapuan_kuas(C, a, z, v=.48, b=1, jeda=.41) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kunci angin mengencangkan baut: desing udara dan pukulan rapat (asal 011) | `kunci_angin` | kunci_angin(C, t, v=.6, p=0., b=1, d=.32) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kunci momen: gigi berderik sebentar, seret mengencang, KLIK tegas; t = detik KLIK-nya, de… | `kunci_momen` | kunci_momen(C, t, v=.6, p=0., b=1, n=7, d=.62) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kunci pas jatuh memantul di lantai beton (asal 011) | `kunci_jatuh` | kunci_jatuh(C, t, v=.7, p=0., b=1) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | laci besi ditarik sampai mentok (asal 049) | `laci` | laci(C, t, v=.7, p=.15, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | lampu putus satu-satu, dengung listrik turun lalu mati (asal 043) | `lampu_padam` | lampu_padam(C, t, v=.4, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | las menyala: derak listrik rapat dan dengung trafo, berhenti dengan letup kecil (asal 011) | `las_listrik` | las_listrik(C, a, z, v=.4, p=0., b=1) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ledakan di dalam air, didengar dari kapal selam lain (asal 046) | `dentuman_bawah_air` | dentuman_bawah_air(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | lonceng tanda menyelam atau bahaya, cepat (asal 050) | `lonceng_selam` | lonceng_selam(C, t, v=.5, p=.2, b=1, n=4) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | masalah ke-i muncul, dentum pendek yang makin tinggi (asal 014 Five Problems) | `nada_masalah` | nada_masalah(C, t, i=0) | `motion/kit/racikan.py` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | menara atau tabung berputar lalu terkunci (asal 047/043) | `putar_menara` | putar_menara(C, a, z, v=.55, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | menara rusak dipaksa berputar, cincinnya menggesek (asal 047) | `menara_macet` | menara_macet(C, a, z, v=.9, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | meniup kantong udara, makin kencang tiap tiupan (asal 050) | `kantong_napas` | kantong_napas(C, t, v=.75, b=1, n=4) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin dimatikan, baling-baling melambat lalu berhenti (asal 053) | `mesin_mati` | mesin_mati(C, a, z, v=1.35, b=1, f=56) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin kapal didengar dari ruang dalam (asal 045) | `mesin_dari_dalam` | mesin_dari_dalam(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin pesawat meletup-letup lalu lemah (asal 052) | `mesin_batuk` | mesin_batuk(C, t, v=.28, p=.2, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | motor listrik melambat lalu mati, baterai habis (asal 046) | `motor_padam` | motor_padam(C, t, v=.8, d=2.1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | musik dari motion/musik muncul dan hilang halus di antara dua detik (asal 014 Five Proble… | `musik_potong` | musik_potong(C, nama, a, z, v=.10) | `motion/kit/racikan.py` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | musik montase: tendangan drum, bas kasar, gitar bertumpuk, dan besi bengkel sebagai ketuk… | `musik_montase` | musik_montase(C, a, z, v=.5, b=1, laju=150.) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | NGIIK: per tua ditekan (nada naik), ditahan sebentar, lalu kembali (nada turun dan lebih … | `ngiik_per` | ngiik_per(C, t, v=.6, p=0., b=1, d=.75, lepas=.55) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | oli panas menyembur ke kaca (asal 052) | `oli_menyembur` | oli_menyembur(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang merayap di rumput (asal 047) | `merayap` | merayap(C, a, z, v=.22, p=.2, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang muncul ke permukaan (asal 049) | `kepala_muncul` | kepala_muncul(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang terjun ke air (asal 049) | `masuk_air` | masuk_air(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | oven 270 kilo turun ke rangka: besi bertemu besi, buntut mobil amblas, per tebal mengeran… | `oven_mendarat` | oven_mendarat(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | oven bata jatuh ke bagasi, buntut mobil turun (asal 011) | `mobil_amblas` | mobil_amblas(C, t, v=.9, p=0., b=1) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | papan kapal atau roda kemudi kayu berderit (asal 054) | `kayu_derit` | kayu_derit(C, t, v=.7, p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | parang atau kapak menghantam batang kayu (asal 056) | `tebasan` | tebasan(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pelatuk ditarik, pelurunya habis (asal 044) | `klik_kosong` | klik_kosong(C, t, v=1., p=.05, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluit atau klakson kapal di kejauhan (asal 053) | `peluit_kapal` | peluit_kapal(C, t, v=.35, p=.1, d=1.3) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluit penjaga atau perwira (asal 051) | `peluit` | peluit(C, t, v=.10, p=.3) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru besar menembus kapal: ledakan, pelat sobek, serpihan (asal 043) | `kena_besar` | kena_besar(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru di peti meletus sendiri karena api, tidak beraturan (asal 055) | `peluru_meletus` | peluru_meletus(C, t, v=.55, b=1, n=9) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru didorong masuk laras, lalu kuncinya menutup (asal 047) | `isi_meriam` | isi_meriam(C, t, v=.5, p=.2, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru kena, didengar dari dalam tank (asal 047) | `pantul_dari_dalam` | pantul_dari_dalam(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru mental dari baja tank: dentang, ledakan kecil, desing pantulan (asal 047) | `pantul_tank` | pantul_tank(C, t, v=1., p=0., b=1, f=1.) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru meriam meleset, tiang air naik lalu jatuh (asal 043) | `tiang_air` | tiang_air(C, t, v=.9, p=0., b=1, besar=1.5) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pemburu lawan menembak dari dekat, meriam dan senapan bersamaan (asal 052) | `pesawat_menembak` | pesawat_menembak(C, a, z, v=.7, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pensil menggores kertas atau peta, goresan demi goresan; f = goresan per 2 detik (asal 05… | `pensil` | pensil(C, a, z, v=.3, b=1, f=9) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | penyedot debu, kerikil berdetak di pipanya (asal 011) | `sedot_debu` | sedot_debu(C, a, z, v=.3, p=0., b=1) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | periskop muncul, air menetes dari lensanya (asal 046) | `periskop` | periskop(C, t, v=.8, p=.1, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat kita ditembaki, pelatnya kena bertubi-tubi (asal 052) | `tertembak` | tertembak(C, a, z, v=.7, b=1, n=8) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat melintas dekat, dari jauh lalu menjauh (asal 048/051) | `pesawat_lewat` | pesawat_lewat(C, t, v=.8, p=0., b=1, lama=1.6, laju=150, f=104, dekat=8) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat menukik, raungnya naik (asal 052) | `menukik` | menukik(C, a, z, v=1.25, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat rusak menyentuh landasan, ban berdecit, badan bergesek (asal 055) | `mendarat_darurat` | mendarat_darurat(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ping sonar pemburu kapal selam (asal 049) | `asdic` | asdic(C, t, v=.13, p=.4, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu baja jebol, engsel sobek, daun pintu jatuh (asal 051) | `pintu_jebol` | pintu_jebol(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu kayu atau bambu didobrak dari luar, engselnya mencicit (asal 059) | `pintu_didobrak` | pintu_didobrak(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu palka bom terbuka, terkunci, angin masuk (asal 051) | `palka_bom` | palka_bom(C, t, v=.7, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu sekat atau palka baja ditutup lalu dikunci (asal 050) | `tutup_palka` | tutup_palka(C, t, v=.55, p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pipa pecah lalu air menyembur di ruangan (asal 049) | `pipa_pecah` | pipa_pecah(C, a, z, v=.8, p=-.35, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pita peluru ditarik dari peti lalu dipasang (asal 044) | `pita_peluru` | pita_peluru(C, t, v=.5, p=.1, b=1, n=16) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pohon retak, rebah selama `lama` detik, lalu menghantam pasir (asal 056) | `pohon_rebah` | pohon_rebah(C, t, v=1., b=1, lama=1.32) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | potong awal musik dari motion/musik/<nama>.mp3 jadi gelombang satu jalur, siap ditaruh le… | `rekaman_musik` | rekaman_musik(nama, detik) | `motion/kit/racikan.py` | main +4 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | radio berdesis lalu suara operator tanpa kata (asal 053) | `radio` | radio(C, a, z, v=.34, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | rantai derek menegang: mata rantai bergemerincing makin rapat, KLANG kencang, lalu menger… | `rantai_tegang` | rantai_tegang(C, t, v=.6, p=0., b=1, d=1.5) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda dicopot: pelek bergeser dari tromol, ban jatuh berat dan memantul dua kali, dop berg… | `roda_lepas` | roda_lepas(C, t, v=.7, p=0., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda katup diputar, berderit tiap putaran (asal 049) | `roda_katup` | roda_katup(C, t, v=.36, p=-.35, b=1, n=3) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda pesawat menghantam geladak, ban berdecit, lalu memantul sekali (asal 053) | `roda_pantul` | roda_pantul(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roket besar menyala lalu naik menjauh (asal 057) | `roket_naik` | roket_naik(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sakelar besar, lampu sorot menyala (asal 045) | `sakelar` | sakelar(C, t, v=.8, p=-.1, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu dentang lonceng, panjang; untuk penutup atau kabar duka (asal 049) | `lonceng_kapal` | lonceng_kapal(C, t, v=.42, p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu masalah di daftar layar dicoret, goresan lalu denting kecil (asal 014 Five Problems) | `coret_daftar` | coret_daftar(C, t, b=1) | `motion/kit/racikan.py` | cabang claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu peluru masuk air (asal 054) | `ciprat` | ciprat(C, t, v=.5, p=0., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu sapuan sikat di piring atau baki logam (asal 055) | `sikat` | sikat(C, t, v=.30, p=-.1, b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu sekop salju: daun masuk, lalu saljunya jatuh setengah detik kemudian (asal 057) | `sekop_salju` | sekop_salju(C, t, v=.9, b=1, p=0.) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu selongsong meriam besar jatuh berdentang (asal 048) | `selongsong_meriam` | selongsong_meriam(C, t, v=.30, p=.2, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu tembakan senapan di tempat terbuka, letupan tajam lalu gema (asal 059) | `tembakan` | tembakan(C, t, v=1., p=0., b=1, jauh=0.) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sekat kapal jebol, baut putus satu-satu, lampu pecah (asal 049) | `sekat_jebol` | sekat_jebol(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sekop diayun lalu menghantam helm, helmnya jatuh dan memantul tiga kali di salju (asal 05… | `helm_kena` | helm_kena(C, t, v=1., b=1, p=0.) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | selongsong kuningan berjatuhan dan memantul di geladak atau baja (asal 044) | `selongsong` | selongsong(C, t, v=.22, b=1, n=8, jeda=.12) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | seluruh barisan menembak bersamaan, senapan tunggal tidak beraturan ditambah dua senapan … | `baku_tembak` | baku_tembak(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | semprotan tersendat lalu habis (gelombang) (asal 055) | `semprot_habis` | semprot_habis(d=.3, b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin di kejauhan, teredam (asal 045) | `senapan_jauh` | senapan_jauh(C, a, z, v=.4, p=0., b=1, laju=11, jauh=2200) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin dikokang: baut ditarik, mentok, lalu menghantam maju (asal 044) | `kokang` | kokang(C, t, v=.55, p=.1, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sendok menyentuh piring, untuk ruang makan (asal 057) | `sendok_piring` | sendok_piring(C, t, v=.34, b=1, p=0.) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | serbuk tabung pemadam bertekanan (gelombang) (asal 055) | `semprot_pemadam` | semprot_pemadam(d, b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | suar parasut menyala di atas laut: hening sekejap, sambaran, dentum, lalu mendesis (asal … | `suar_menyala` | suar_menyala(C, t, v=1., p=0., b=1, lama=1.2) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tabung besi kosong jatuh ke lantai papan lalu menggelinding (asal 055) | `tabung_jatuh` | tabung_jatuh(C, t, v=.9, p=0., b=1, guling=.32) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tanda masuk gerak lambat (asal 047/044) | `waktu_melambat` | waktu_melambat(C, t, v=1.1, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangan memukul kaca kanopi berulang (asal 052) | `pukul_kaca` | pukul_kaca(C, t, v=.75, b=1, n=5, jeda=.57) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangki bensin meletup, tutupnya terbang lalu jatuh di baja (asal 044) | `tutup_tangki` | tutup_tangki(C, t, v=1., p=.1, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | telapak tangan memukul api: tepukan tumpul, udara tersapu, desis pendek (asal 055) | `tepuk_api` | tepuk_api(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tembakan meriam tank atau meriam antitank (asal 047) | `meriam_tank` | meriam_tank(C, t, v=1., p=0., b=1, besar=1.4) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tombol pemantik gas: per ditekan, KLIK, percik listrik kecil; n kali (asal 014) | `pemantik` | pemantik(C, t, v=.55, p=0., b=1, n=1, jeda=.34) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tong bom laut bergulir, masuk air, lalu meledak di bawah (asal 049) | `bom_laut` | bom_laut(C, t, v=1., p=-.2, b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | torpedo ditendang udara mampat dari tabung geladak (asal 043) | `torpedo_lepas` | torpedo_lepas(C, t, v=1., p=0., b=1, k=1.) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | torpedo menghantam lambung: dentuman, tiang air, pelat sobek, kapal mengerang (asal 050) | `torpedo_kena` | torpedo_kena(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |
| racikan bunyi per kejadian (motion/kit/racikan.py) | troli besi bermuatan berat: roda bergemuruh di beton, rangkanya berderit (asal 011) | `troli_berat` | troli_berat(C, a, z, v=.5, p0=.5, p1=0., b=1) | `motion/kit/racikan.py` | main +7 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tutup bagasi terangkat utuh: seal lengket lepas, engsel berderit sebentar, pelat lebar be… | `bagasi_lepas` | bagasi_lepas(C, t, v=.75, p=0., b=1) | `motion/kit/racikan.py` | main +5 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | udara tersapu waktu kamera meluncur cepat atau gambar berpindah (asal 014) | `desir_kamera` | desir_kamera(C, t, v=.3, p=0., b=1, d=.4) | `motion/kit/racikan.py` | main +4 cabang · belum dinilai user |
| racikan bunyi per kejadian (motion/kit/racikan.py) | waktu kembali normal: sunyi sekejap lalu dentuman (asal 042–050) | `dentuman_puncak` | dentuman_puncak(C, t, v=1., b=1) | `motion/kit/racikan.py` | main +10 cabang · disetujui user (27 Des) |

## Tekstur hasil hitungan sendiri

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam | Tekstur Daun | `daun` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/daun.webp` | main +10 cabang |
| alam | Tekstur Kerikil | `kerikil` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/kerikil.webp` | main +10 cabang |
| alam | Tekstur Kulit | `kulit` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/kulit.webp` | main +10 cabang |
| alam | Tekstur Serasah | `serasah` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/serasah.webp` | main +10 cabang |
| alam | Tekstur Tanah | `tanah` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/tanah.webp` | main +10 cabang |
| langit | Tekstur Awan cumulus | `awan-cumulus` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/awan-cumulus.webp` | main +10 cabang |
| langit | Tekstur Buih | `buih` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/buih.webp` | main +10 cabang |
| langit | Tekstur Ombak | `ombak` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/ombak.webp` | main +10 cabang |

## Alat

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| motion/kit | RESEP KAMERA: sudut khas 039–053 jadi fungsi siap pakai (seri Opa Jenderal) | `resep-kamera.js` | /*@KIT resep-kamera*/ | `motion/kit/resep-kamera.js` | main +10 cabang |
| motion/kit | RESEP SUASANA: satu nama untuk cahaya, langit, kabut, laut, cuaca, dan bunyi latar (seri … | `resep-suasana.js` | /*@KIT resep-suasana*/ | `motion/kit/resep-suasana.js` | main +10 cabang |
| motion/tools | Angkanya petunjuk mencari masalah, BUKAN target: yang menentukan motion/PANDUAN.md §12. | `motion/tools/cek-bidikan.cjs` |  | `motion/tools/cek-bidikan.cjs` | main +10 cabang |
| motion/tools | Apakah episode ini dibuat sebelum aturan sekarang? Daftarnya cuma di motion/episode-lama.… | `motion/tools/aturan.py` |  | `motion/tools/aturan.py` | main +10 cabang |
| motion/tools | Bank suara py | `motion/tools/bank-suara.py` |  | `motion/tools/bank-suara.py` | main +10 cabang |
| motion/tools | Batas lemah py | `motion/tools/batas-lemah.py` |  | `motion/tools/batas-lemah.py` | main +10 cabang |
| motion/tools | Bundel GLB Forma untuk satu folder kerja motion-format (badan statis aset seri, lihat mot… | `motion/tools/glb-data.py` |  | `motion/tools/glb-data.py` | main +10 cabang |
| motion/tools | Cek alur py | `motion/tools/cek-alur.py` |  | `motion/tools/cek-alur.py` | main +10 cabang |
| motion/tools | Cek campur py | `motion/tools/cek-campur.py` |  | `motion/tools/cek-campur.py` | main +10 cabang |
| motion/tools | Cek GERAK satu episode motion (bukan potret diam): benda yang berhenti mendadak, muncul/h… | `motion/tools/cek-gerak.cjs` |  | `motion/tools/cek-gerak.cjs` | main +10 cabang |
| motion/tools | Cek lemah cjs | `motion/tools/cek-lemah.cjs` |  | `motion/tools/cek-lemah.cjs` | main +10 cabang |
| motion/tools | Cek orang cjs | `motion/tools/cek-orang.cjs` |  | `motion/tools/cek-orang.cjs` | main +10 cabang |
| motion/tools | Cek ORANG satu episode motion: badan nembus benda, dua orang bertumpuk, orang kaku sepert… | `motion/tools/cek-tembus.cjs` |  | `motion/tools/cek-tembus.cjs` | main +10 cabang |
| motion/tools | Cek panen py | `motion/tools/cek-panen.py` |  | `motion/tools/cek-panen.py` | main +10 cabang |
| motion/tools | Cek pub cjs | `motion/tools/cek-pub.cjs` |  | `motion/tools/cek-pub.cjs` | main +10 cabang |
| motion/tools | Cek resep py | `motion/tools/cek-resep.py` |  | `motion/tools/cek-resep.py` | main +10 cabang |
| motion/tools | Cek titik cjs | `motion/tools/cek-titik.cjs` |  | `motion/tools/cek-titik.cjs` | main +10 cabang |
| motion/tools | Cocokkan waktu tiap kata dari VO yang naskahnya sudah pasti → episodes/<EP>/words.json (g… | `motion/tools/sejajar-vo.py` |  | `motion/tools/sejajar-vo.py` | main +10 cabang |
| motion/tools | Data ep py | `motion/tools/data-ep.py` |  | `motion/tools/data-ep.py` | main +10 cabang |
| motion/tools | Dialog gratis py | `motion/tools/dialog-gratis.py` |  | `motion/tools/dialog-gratis.py` | main +10 cabang |
| motion/tools | Gerak kru py | `motion/tools/gerak-kru.py` |  | `motion/tools/gerak-kru.py` | cabang claude/014-gerak-lou-dex |
| motion/tools | Gerbang py | `motion/tools/gerbang.py` |  | `motion/tools/gerbang.py` | main +10 cabang |
| motion/tools | Gerbang sebelum pratinjau ditunjukkan ke user: semua cek dijalankan, hasilnya dua daftar,… | `motion/tools/gerbang.sh` |  | `motion/tools/gerbang.sh` | main +10 cabang |
| motion/tools | Hitung tekstur alam untuk motion/kit/alam.js → assets/alam/ (ubin berulang, semua hitunga… | `motion/tools/panggang-alam.py` |  | `motion/tools/panggang-alam.py` | main +10 cabang |
| motion/tools | Juri py | `motion/tools/juri.py` |  | `motion/tools/juri.py` | main +10 cabang |
| motion/tools | Kebalikan ep-rakit.py: ambil lagi ep.src dari scene.html (dipakai saat merevisi episode d… | `motion/tools/ep-urai.py` |  | `motion/tools/ep-urai.py` | main +10 cabang |
| motion/tools | Kit bersama di dalam scene.html tanpa menyalinnya ke resep episode. | `motion/tools/kit-sisip.py` |  | `motion/tools/kit-sisip.py` | main +10 cabang |
| motion/tools | Kuatkan SFX hasil motion/tools/sfx.mjs supaya bom dan tembakan terdengar heboh di speaker… | `motion/tools/sfx-heboh.sh` |  | `motion/tools/sfx-heboh.sh` | main +10 cabang |
| motion/tools | Lembar untuk JURI (tes bisu, motion/PANDUAN.md §12): tiap adegan 3 gambar (awal, tengah, … | `motion/tools/lembar-juri.cjs` |  | `motion/tools/lembar-juri.cjs` | main +10 cabang |
| motion/tools | Mulai adegan episode baru: kerangka jalan (laut, kapal, jam, gerak lambat, ledakan) + wak… | `motion/tools/mulai.sh` |  | `motion/tools/mulai.sh` | main +10 cabang |
| motion/tools | Narator, subtitle, dan gambar harus mulai bersamaan: python3 motion/tools/cek-vo.py <EP> | `motion/tools/cek-vo.py` |  | `motion/tools/cek-vo.py` | main +10 cabang |
| motion/tools | Panggang awan 3D dan ubin laut jadi gambar, supaya pratinjau ringan (kit motion/kit/langi… | `motion/tools/panggang-langit.py` |  | `motion/tools/panggang-langit.py` | main +10 cabang |
| motion/tools | Pasang alat suara dialog di luar repo (tidak butuh skill motion-format). Aman diulang. Pa… | `motion/tools/siap-suara.sh` |  | `motion/tools/siap-suara.sh` | main +9 cabang |
| motion/tools | Pasang pustaka gerak CozyClay (assets/gerak/*.json, data hasil panggang) ke folder kerja … | `motion/tools/gerak-lib.py` |  | `motion/tools/gerak-lib.py` | main +10 cabang |
| motion/tools | Pasang semua kebutuhan jalur B di container baru (sekitar 1–2 menit), di luar repo. Aman … | `motion/tools/siap-alat.sh` |  | `motion/tools/siap-alat.sh` | main +10 cabang |
| motion/tools | Pembungkus Chromium untuk container cloud Claude Code (tanpa GPU, root): dipakai mf.py po… | `motion/tools/chrome-cloud.sh` |  | `motion/tools/chrome-cloud.sh` | main +10 cabang |
| motion/tools | Pola 9 py | `motion/tools/pola-9.py` |  | `motion/tools/pola-9.py` | main +10 cabang |
| motion/tools | Potret cepat beberapa detik sekaligus. Dipanggil intip.sh; argumen: <EP> <folder> <detik,… | `motion/tools/intip.cjs` |  | `motion/tools/intip.cjs` | main +10 cabang |
| motion/tools | Pustaka gerak py | `motion/tools/pustaka-gerak.py` |  | `motion/tools/pustaka-gerak.py` | main +10 cabang |
| motion/tools | Rakit adegan uji aset (motion/arsip/SERAH-TERIMA.md §5 tahap A) dari adegan episode yang … | `motion/tools/uji-aset.sh` |  | `motion/tools/uji-aset.sh` | main +10 cabang |
| motion/tools | Rakit lalu potret banyak detik sekaligus jadi SATU lembar (sekitar setengah menit). Pakai… | `motion/tools/intip.sh` |  | `motion/tools/intip.sh` | main +10 cabang |
| motion/tools | Rakit pratinjau mandiri satu file (untuk artefak claude.ai) dari folder kerja motion-form… | `motion/tools/bangun-pub.py` |  | `motion/tools/bangun-pub.py` | main +10 cabang |
| motion/tools | Rakit scene.html episode baru dari sumber episode (ep.src) + kerangka seri. | `motion/tools/ep-rakit.py` |  | `motion/tools/ep-rakit.py` | main +10 cabang |
| motion/tools | Rakit ulang folder kerja motion-format satu episode dari repo ini + skill yang terpasang. | `motion/tools/siapkan.sh` |  | `motion/tools/siapkan.sh` | main +10 cabang |
| motion/tools | Render mp4 py | `motion/tools/render-mp4.py` |  | `motion/tools/render-mp4.py` | main +10 cabang |
| motion/tools | Render SFX + ambience satu episode (synth seri engine/sfx.js) ke WAV. | `motion/tools/sfx.mjs` |  | `motion/tools/sfx.mjs` | main +10 cabang |
| motion/tools | Seluruh rantai suara sekali jalan: sfx.py → heboh → naik → cek narator (volume patokan 04… | `motion/tools/suara.sh` |  | `motion/tools/suara.sh` | main +10 cabang |
| motion/tools | Sfx naik py | `motion/tools/sfx-naik.py` |  | `motion/tools/sfx-naik.py` | main +10 cabang |
| motion/tools | Simpan hasil kerja satu episode dari output/mf/<EP> ke motion/episodes/<EP> (scene jadi r… | `motion/tools/simpan.sh` |  | `motion/tools/simpan.sh` | main +10 cabang |
| motion/tools | Terapkan / buat resep perubahan (format `diff -e`) terhadap template resep skill motion-f… | `motion/tools/edpatch.py` |  | `motion/tools/edpatch.py` | main +10 cabang |
| motion/tools | Titik mjs | `motion/tools/titik.mjs` |  | `motion/tools/titik.mjs` | main +10 cabang |
| motion/tools | Uji medan cjs | `motion/tools/uji-medan.cjs` |  | `motion/tools/uji-medan.cjs` | main +10 cabang |
| motion/tools | Ukur gerak cjs | `motion/tools/ukur-gerak.cjs` |  | `motion/tools/ukur-gerak.cjs` | main +10 cabang |
| motion/tools | Ukur ruang cjs | `motion/tools/ukur-ruang.cjs` |  | `motion/tools/ukur-ruang.cjs` | main +10 cabang |
| motion/tools | Vo gratis py | `motion/tools/vo-gratis.py` |  | `motion/tools/vo-gratis.py` | main +10 cabang |
| motion/tools | words.json (VO asli ElevenLabs) → kata.js untuk subtitle motion-format. | `motion/tools/kata-ep.py` |  | `motion/tools/kata-ep.py` | main +10 cabang |
| tools/forma | Alat bangunan besar (studio, gudang): menulis bagian dengan sumbu ENGINE (x kanan, y atas… | `tools/forma/alat-ruang.mjs` |  | `tools/forma/alat-ruang.mjs` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| tools/forma | Alat bersama kit episode 042–059: penulis .forma dengan baris `# lukis:`, senapan mesin 1… | `tools/forma/alat-cerita.mjs` |  | `tools/forma/alat-cerita.mjs` | main +10 cabang |
| tools/forma | Alat bersama semua kit alutsista (udara, laut, lapis baja, artileri, senjata, helikopter)… | `tools/forma/alat-perang.mjs` |  | `tools/forma/alat-perang.mjs` | main +10 cabang |
| tools/forma | Aset per episode YT-Mobil (bukan stok alutsista): gabungan DATA dari kit per episode, ben… | `tools/forma/stok-cerita.mjs` |  | `tools/forma/stok-cerita.mjs` | main +10 cabang |
| tools/forma | Cek balik py | `tools/forma/cek-balik.py` |  | `tools/forma/cek-balik.py` | main +10 cabang |
| tools/forma | Cek berkedip: mencari permukaan beda warna yang menempel di bidang yang sama dan TAMPAK d… | `tools/forma/cek-kedip.mjs` |  | `tools/forma/cek-kedip.mjs` | main +10 cabang |
| tools/forma | Cek melar py | `tools/forma/cek-melar.py` |  | `tools/forma/cek-melar.py` | main +10 cabang |
| tools/forma | Daftar stok alutsista: gabungan DATA dari semua kit-alut-*.mjs, bentuknya sama dengan STO… | `tools/forma/stok-alutsista.mjs` |  | `tools/forma/stok-alutsista.mjs` | main +10 cabang |
| tools/forma | Lembar gambar aset satu episode: potret.mjs per benda, lalu disusun jadi satu JPG berjudu… | `tools/forma/lembar-episode.py` |  | `tools/forma/lembar-episode.py` | main +10 cabang |
| tools/forma | Lembar potret aset: material asli seri (motion/kit/forma.js) + tentara 1,75 m sebagai pem… | `tools/forma/potret.mjs` |  | `tools/forma/potret.mjs` | main +10 cabang |
| tools/forma | Mengecilkan GLB aset perang sesudah forma-build: catatan penyunting Sculta dibuang, bentu… | `tools/forma/ringkas-glb.mjs` |  | `tools/forma/ringkas-glb.mjs` | main +10 cabang |
| tools/forma | Potret studio-bolt-2 (dalam + luar) bersama aset acara, dengan titik lampu ruangan: siang… | `tools/forma/potret-studio.mjs` |  | `tools/forma/potret-studio.mjs` | cabang claude/014-aset, claude/014-gerak-lou-dex, claude/video-011-pizza-p1 |
| tools/forma | Tanam tekstur + UV ke dalam .glb hasil Sculta (langkah kedua sesudah tools/forma-build.mj… | `tools/forma/tanam-tekstur.py` |  | `tools/forma/tanam-tekstur.py` | main +10 cabang |
| tools/forma | YT-Mobil: stok aset perang YT-Perang (kit-kendaraan/medan/kamp-perang) tidak disalin ke r… | `tools/forma/stok-perang.mjs` |  | `tools/forma/stok-perang.mjs` | main +10 cabang |
