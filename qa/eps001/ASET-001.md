# Aset 001: The Pizza Car (29 Des 2026)

Generator: `tools/forma/kit-mobil-bengkel.mjs` (set tetap, dipakai semua episode) dan `tools/forma/kit-mobil-sipil.mjs` (mobil Tony). Lembar gambar: `lembar.jpg` (susunannya di `lembar.json`). **Menunggu penilaian user.**

| Baris naskah | Kunci | Bagian bergerak dan yang bisa disembunyikan |
|---|---|---|
| Semua bagian · garasi | `garasi-bengkel` | `pintua`, `pintub` (pintu angkat), `pintuorang`; `atap` dan empat dinding bisa disembunyikan; `neon_*_tabung` dinyalakan untuk malam |
| P1 #1, P2 semua · sedan butut | `mobil-sedan-87-butut` | roda `fl`, `fr`, `rl`, `rr`; `kap`, `bagasi`, `pintual`, `pintuar`, `pintubl`, `pintubr` |
| P3 #7 · sedan merah | `mobil-sedan-87-merah` | sama dengan versi butut (nama bagian sama, bisa ditukar) |
| P1 #2 · roda berhenti di $3,000 | `roda-undian` | `putar`, `penunjuk` |
| P3 #1 · roda bonus, "LOSE 2 HOURS" | `roda-bonus` | `putar`, `penunjuk`; juring hitam = jebakan |
| P1 #2, semua · jam besar | `jam-dinding-selam-43` (stok) | jarum jam, menit, detik |
| P1 #4, P2 #2, P3 #2 · papan rencana | `perabot-papan-tulis` (stok) | - (tulisan dan blur = lapisan hias) |
| P1 #5 · jok lama dicopot | `kursi-van` (stok) | - |
| P1 #8 · aki | `isi-aki` (stok) | - |
| P2 #1 · katrol, mesin lama rontok | `barang-derek-gantri-industri`, `isi-mesin-bensin4` (stok) | - |
| P2 #3 · V8 rongsokan | `isi-mesin-datar` (stok) | - |
| P3 #5 · cat merah | `kaleng-cat-42`, `genggam-kuas-lukis` (stok) | - |
| P1 #1 · kunci jatuh | `genggam-kunci-inggris` (stok) | - |
| Isi bengkel | meja, rak, drum, kardus (stok; tata letak `tools/forma/susun-garasi.json`) | - |

Tulisan, angka di roda, label harga, dan kartu A/B = lapisan hias di engine. Api, percikan, debu, dan asap tidak dibuat di sini.

**Cek (29 Des 2026, Sculta 0.5.1, satu kunci per kompilasi):**
- Kedip sebelum tekstur: garasi 0,03%, roda 0,00%, mobil 0,01% (dulu 0,23% dan 0,11–0,14%; sebabnya dinding lubang bingkai kaca berimpit dengan lubang badan, sekarang lubang bingkai 4 mm lebih sempit).
- Kedip sesudah tekstur: 0,01–0,03%. Melar 0,0% semua. Urutan simpul (`urut.py`) 5/5.
- Bagian bergerak memakai `lepas`; dipotret terbuka (kap, bagasi, pintu, pintu garasi): tidak ada bayangan posisi tertutup.

**Fakta yang perlu dicek di naskah (naskah tidak diubah)**
- P1 #1 "kunci pas jatuh": stok yang ada kunci inggris (bisa distel), bukan kunci pas. Cukup untuk dari jauh; kalau dekat, perlu kunci pas baru.
- P1 #7 tiga montir mendorong oven batu ke bagasi: lubang bagasi sedan ± 1,56 × 0,77 m. Ukuran oven batu belum ada, harus disesuaikan supaya muat.
- P3 #7 versi jadi "ceper, velg hitam, sayap raksasa": `mobil-sedan-87-merah` sekarang baru catnya; velg hitam, sayap, dan posisi ceper belum ada.

**Belum pasti**
- Ukuran garasi dan roda acara perkiraan (tidak ada acuan nyata).
- Titik berdiri dan kamera garasi mengikuti `susun-garasi.json`; kalau tata letak berubah, titiknya ikut diubah.

**Belum ada (harus dibuat)**
- Part 1: jok balap, oven batu gas (dengan pemantik dan kipas), karpet jamuran, struk kuning, surat peringatan, kartu A/B.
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
