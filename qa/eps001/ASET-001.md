# Aset 001: The Pizza Car (29 Des 2026)

Generator: `tools/forma/kit-mobil-bengkel.mjs` (set tetap, dipakai semua episode) dan `tools/forma/kit-mobil-sipil.mjs` (mobil Tony), `tools/forma/kit-pizza-p1.mjs` (10 benda Part 1). Lembar gambar: `lembar.jpg` (susunannya di `lembar.json`); khusus benda Part 1: `lembar-p1.jpg`. **Semua aset baru di berkas ini disetujui user 29 Des 2026: garasi, roda undian, roda bonus, mobil rongsok, mobil merah, dan 10 benda Part 1 (`kit-pizza-p1.mjs`).**

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Semua bagian · garasi | `garasi-bengkel` | `pintua`, `pintub` (pintu angkat), `pintuorang`; `atap` dan empat dinding bisa disembunyikan; `neon_*_tabung` dinyalakan untuk malam |
| P1 #1, P2 semua · sedan butut | `mobil-sedan-87-butut` | roda `fl`, `fr`, `rl`, `rr`; `kap`, `bagasi`, `pintual`, `pintuar`, `pintubl`, `pintubr` |
| P3 #7 · sedan merah | `mobil-sedan-87-merah` | sama dengan versi butut (nama bagian sama, bisa ditukar) |
| P1 #2 · roda berhenti di $3,000 | `roda-undian` | `putar`, `penunjuk` |
| P3 #1 · roda bonus, "LOSE 2 HOURS" | `roda-bonus` | `putar`, `penunjuk`; juring hitam = jebakan |
| P1 #2, semua · jam besar | `jam-dinding-selam-43` (stok) | jarum jam, menit, detik |
| P1 #4, P2 #2, P3 #2 · papan rencana | `perabot-papan-tulis` (stok) | - (tulisan dan blur = lapisan hias) |
| P1 #1 · kunci pas jatuh | `genggam-kunci-pas` | - |
| P1 #3 · surat peringatan bercap merah | `genggam-surat-peringatan` | - (tulisan dan cap = lapisan hias, `FORMA_HIAS` di `motion/kit/forma.js`; `hias: {cap: false}` = belum dicap) |
| P1 #5 · karpet jamuran dibuang | `karpet-jamuran` | - (tergulung separuh, ada potongan pizza tua) |
| P1 #5, P2 #6, P3 #5 dan #7 · struk kuning "Sal's Pizza" | `genggam-struk-kuning` | - (tulisan = lapisan hias; goresan `SALS_PIZZA` bisa dipakai lagi untuk pintu mobil di Part 3) |
| P1 #5 · lantai disedot | `penyedot-debu` | roda `fl`, `fr`, `rl`, `rr` |
| P1 #6 · jok balap dipasang | `jok-balap` | `rel`, `baut`, `jok`, `sabuk` (ikut `jok`); sembunyikan `sabuk` kalau Tony duduk |
| P1 #7–#9 · oven batu gas | `oven-batu-gas` | `kipas`, `kenop`, `tombol` (pemantik); titik api dan kutub kabel di `DATA.titik` |
| P1 #7 · oven didorong ke bagasi | `troli-oven` | roda `fl`, `fr`, `rl`, `rr` |
| P1 #8 · kabel ke aki | `genggam-jepit-aki-merah`, `genggam-jepit-aki-hitam` | `rahang` (kabelnya digambar di engine) |
| P1 #5 · jok lama dicopot | `kursi-van` (stok) | - |
| P1 #8 · aki | `isi-aki` (stok) | - |
| P2 #1 · katrol, mesin lama rontok | `barang-derek-gantri-industri`, `isi-mesin-bensin4` (stok) | - |
| P2 #3 · V8 rongsokan | `isi-mesin-datar` (stok) | - |
| P3 #5 · cat merah | `kaleng-cat-42`, `genggam-kuas-lukis` (stok) | - |
| Isi bengkel | meja, rak, drum, kardus (stok; tata letak `tools/forma/susun-garasi.json`) | - |

Tulisan, angka di roda, label harga, dan kartu A/B = lapisan hias di engine. Api, percikan, debu, dan asap tidak dibuat di sini.

**Cek (29 Des 2026, Sculta 0.5.1, satu kunci per kompilasi):**
- Kedip sebelum tekstur: garasi 0,03%, roda 0,00%, mobil 0,01% (dulu 0,23% dan 0,11–0,14%; sebabnya dinding lubang bingkai kaca berimpit dengan lubang badan, sekarang lubang bingkai 4 mm lebih sempit).
- Kedip sesudah tekstur: 0,01–0,03%. Melar 0,0% semua. Urutan simpul (`urut.py`) 5/5.
- Benda Part 1: kedip sebelum tekstur 0,00–0,03%, sesudah tekstur 0,00–0,05%; melar 0,0% (10 dari 10); urutan simpul 10/10. Bagian bergerak jok, oven, dan jepit aki dipotret di posisi lain: bersih.
- Benda Part 1 dipotret di tempat pakainya: jok di dalam mobil (`susun-jok.json`), oven di bagasi dan di atas troli, struk dan surat di tangan Tony, kunci pas dan jepit aki di tangan Dex (`pakai-*.jpg`).
- Bagian bergerak memakai `lepas`; dipotret terbuka (kap, bagasi, pintu, pintu garasi): tidak ada bayangan posisi tertutup.

**Fakta yang perlu dicek di naskah (naskah tidak diubah)**
- P1 #7 oven didorong ke bagasi: lubang bagasi 0,77 m, tapi lantai yang bisa dipakai cuma 0,58 m, dan bibir belakangnya 0,94 m dari tanah. Jadi troli dibuat setinggi 0,97 m, dan oven "jatuh" ± 0,5 m ke lantai bagasi (cocok dengan BOING). Waktu turun, oven sedikit ke belakang supaya tidak kena tutup bagasi. Tutup bagasi tidak bisa ditutup selama oven ada di dalam.
- P1 #7 dan #8 berat: oven batu asli sebesar ini ratusan kilogram; mobil dan tiga montir hanya kuat secara kartun.
- P1 #8 kabel ke aki: aki mobil ada di ruang mesin depan, oven di belakang. Kabelnya ± 4,5 m, atau `isi-aki` ditaruh dekat bagasi.
- P1 #5 jok lama: stok `kursi-van` bangku hitam tiga dudukan, tidak sama dengan jok sofa merah marun di mobil. Untuk jarak dekat lebih cocok memakai jok mobilnya sendiri.
- P1 #4 papan rencana: stoknya papan kapur, bunyinya di naskah spidol.
- P3 #7 versi jadi "ceper, velg hitam, sayap raksasa": `mobil-sedan-87-merah` sekarang baru catnya; velg hitam, sayap, dan posisi ceper belum ada.

**Belum pasti**
- Ukuran benda Part 1 perkiraan (L × P × T, meter): jok balap 0,66 × 0,80 × 0,91; oven 1,34 × 0,74 × 1,37; troli 1,18 × 0,95 × 0,97; karpet 1,04 × 0,82 × 0,41; penyedot debu 0,47 × 1,26 × 0,95; struk 0,105 × 0,26; surat 0,23 × 0,31 (kertas dibesarkan supaya terbaca).
- Isi tulisan struk dan surat masih usulan; naskah hanya menyebut "Sal's Pizza" dan cap merah.
- Belum dicoba: Tony duduk di jok balap, montir memeluk karpet dan mendorong troli, dan semua benda di adegan video. Puncak jok hanya ± 4 cm di bawah plafon.
- Ukuran garasi dan roda acara perkiraan (tidak ada acuan nyata).
- Titik berdiri dan kamera garasi mengikuti `susun-garasi.json`; kalau tata letak berubah, titiknya ikut diubah.

**Belum ada (harus dibuat)**
- Part 1: kartu A/B (lapisan layar). Tidak dibuat, tunggu keputusan: bor, alat las, gerinda, spidol, dan barang pilihan kartu yang kalah.
- Part 2: pipa panas mesin → oven, kantong suspensi angin, versi V8 dicat, busi dan kabel.
- Part 3: velg hitam, sayap raksasa, pistol semprot, kain penutup, versi ceper.
- Tokoh yang mungkin belum ada: montir latar (yang mengelas, "tiga montir", pengecat). Tokoh tetap Rico, Lou, Dex, Tony sudah ada; tidak dibuat atau diubah di sini.

## Titik untuk adegan

Meter, sumbu engine (x kanan, y atas, z depan; untuk garasi z+ = ke pintu garasi), benda di posisi nol.

- `garasi-bengkel`: mobil: (-3, 0, -0.3 mobil tamu di lajur kiri, moncong ke pintu); lift: (3, 0, -0.2 tengah lift (lajur kanan)); roda: (0.1, 0, -2.2 letak roda undian (sama dengan susun-garasi.json)); meja: (4.5, 0, -2.2 meja Lou); jam: (0, 3.6, -4.95 jam dinding (menghitung ke MIDNIGHT)); berdiri: (-3, 0, 3.2 depan mobil (pembuka)) (-4.6, 0, -0.3 samping kiri mobil) (-1.4, 0, -0.3 samping kanan mobil) (-4.6, 0, -3.5 depan papan rencana) (1.4, 0, -2 pemutar roda undian) (3.7, 0, -2.2 depan meja Lou) (3, 0, 1.2 di bawah lift); kamera: 3 kamera (lihat DATA)
- `roda-undian`: berdiri: (1.55, 0, 0.45 pemutar roda (di kanan roda)); pegang: (1.08, 1.75, 0.09 pasak jam 3 untuk memutar); kamera: 2 kamera (lihat DATA)
- `roda-bonus`: berdiri: (1.25, 0, 0.45 pemutar roda (di kanan roda)); pegang: (0.79, 1.55, 0.09 pasak jam 3 untuk memutar); kamera: 2 kamera (lihat DATA)
- `mobil-sedan-87-butut`: duduk: (-0.41, 0.63, -0.1 sopir) (0.41, 0.63, -0.1 penumpang depan) (-0.3, 0.63, -1.18 penumpang belakang kiri) (0.3, 0.63, -1.18 penumpang belakang kanan); berdiri: (-1.35, 0, 0.1 samping pintu sopir) (1.35, 0, 0.1 samping pintu penumpang) (0, 0, 3.25 depan kap (montir)) (0, 0, -3.35 belakang bagasi); kamera: 3 kamera (lihat DATA)
- `mobil-sedan-87-merah`: duduk: (-0.41, 0.63, -0.1 sopir) (0.41, 0.63, -0.1 penumpang depan) (-0.3, 0.63, -1.18 penumpang belakang kiri) (0.3, 0.63, -1.18 penumpang belakang kanan); berdiri: (-1.35, 0, 0.1 samping pintu sopir) (1.35, 0, 0.1 samping pintu penumpang) (0, 0, 3.25 depan kap (montir)) (0, 0, -3.35 belakang bagasi); kamera: 3 kamera (lihat DATA)
- `jok-balap`: taruh di (-0.41, 0.42, -0.1) mobil; jok lama dilepas dengan opsi `tanpa: ['jok_sopir']` di `formaAktor`; duduk: (0, 0.21, 0) = titik sopir mobil; pegang: (±0.3, 0.3, 0.1) sayap, (0, 0.9, -0.41) puncak sandaran
- `oven-batu-gas`: taruh di (0, 0.467, -2.28) mobil, putar 180° (mulut ke belakang); api: enam nosel, (0, 0.72, 0.37) tengah mulut untuk semburan, (0.15, 0.642, 0.19) percikan pemantik, (0, 1.31, 0.265) cerobong; kabel: (0.6, 0.632, 0.088) merah, (0.6, 0.632, 0.032) hitam; pegang: (±0.35, 0.52, 0.43) dorong, (-0.525, 0.62, 0.418) tombol
- `troli-oven`: rapat ke bemper di (0, 0, -3.06), putar 180°; muatan: (0, 0.97, 0) letak oven; pegang: (±0.24, 0.855, 0.58); berdiri: (±0.35, 0, 1)
- `karpet-jamuran`: pegang: (±0.42, 0.17, 0) ujung gulungan
- `penyedot-debu`: pegang: (0, 0.839, 0.516) gagang pipa, (0, 0.715, 0) pegangan tong; berdiri: (0.35, 0, 0.45)
- `genggam-*`: titik 0 = genggaman; sikap bawaan di `engine/barang-tangan.js` (`struk-kuning`, `surat-peringatan`, `kunci-pas`, `jepit-aki-merah`, `jepit-aki-hitam`). Coba di tangan: `node tools/tokoh/pratinjau.cjs out.png '[["tony","idle","struk-kuning"]]'`
