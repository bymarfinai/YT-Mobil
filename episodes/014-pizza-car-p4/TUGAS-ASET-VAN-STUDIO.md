# Tugas chat aset: van pizza dan studio baru

30 Des 2026. Dikerjakan di chat aset, branch `claude/014-aset`. Pemilik repo menilai di chat itu.

## Kata pemilik repo
- "iya ganti jadi van semua, bikin vannya dulu"
- "Menurut gua lu bikin aset nya di chat aset aja. Dan harus detil sih sampai interior nya. Gua jg kurang suka studio nya design Exterior dan interior nya gak detil, design studio nya jg cuma kotak doang gitu"

## Batas
- Tanpa kredit Tripo atau ElevenLabs. Tanpa logo, simbol, bendera, atau merek nyata; tulisan dan angka = lapisan hias di engine.
- Van bergaya van panjang jadul, tapi **jangan menjiplak muka mobil merek nyata** (tanpa lambang bundar di muka, tanpa lekuk "V" besar di muka).
- Aset lama tidak diubah. Semua yang baru memakai kunci baru. Cara kerja dan cek tetap `docs/PANDUAN-ASET.md`.
- Naskah acuan: `episodes/001-pizza-car/naskah-p4-pulse.md`.

## Urutan
1. **Van, bentuk dulu.** Potret polos luar dan dalam → tunjukkan ke pemilik repo → baru tekstur.
2. **Studio, rancangan dulu.** Dua atau tiga pilihan bentuk gedung, digambar kasar luar dan dalam → pemilik repo memilih → baru dibuat detail.
3. Lembar gambar akhir keduanya, lalu tunggu persetujuan.

## A. Van panjang
Contoh kasar ukuran dan idenya (bukan mutu akhirnya): `qa/eps001/konsep/van-kasar.jpg`.

| Kunci (usulan) | Isi |
|---|---|
| `van-panjang-butut` | Van kurir pizza warisan kakek: cat dua warna pudar, terkelupas, karat, penyok, satu panel beda warna, tas antar dan kotak pizza di dalam |
| `van-panjang-bongkar` | Bodi sama. Atap berlubang bekas potongan (tepi logam mentah), kabin belakang kosong, lantai bolong karatan sampai kolongnya kelihatan, roda dan per bisa dilepas |
| `van-panjang-jadi` | Van pizza jadi: cat baru, jendela saji dengan tenda dan meja, cerobong di atap, dapur lengkap di dalam |

**Ukuran awal** (perkiraan, cek dengan acuan nyata): 5,2 × 1,9 × 2,07 m, lantai dalam ±0,53 m.

**Rantai ukuran cerita, wajib dibuktikan dengan dirakit di engine:**
- Dasar `oven-batu-gas` turun dari 1,45 m ke 0,56 m = 0,889 m = **35 inci**. Rangka besi di lantai harus berakhir di 0,56 m.
- Kait `gantungan-oven` 1,80 m di atas dasar oven: 3,25 m → 2,36 m. Menurut hitungan `derek-mesin` sampai (jangkauan ±1,84 m di awal), tapi belum dirakit.
- Lubang atap ±1,72 × 1,24 m. Oven dan gantungannya harus lewat tanpa menyentuh tepi.
- Derek datang dari samping, sisi yang berlawanan dengan jendela saji, kakinya masuk ke kolong. **Kemungkinan bentrok:** dengan roda belakang di 1,62 m dan oven di 0,74 m dari tengah, kaki derek mengenai roda belakang. Geser oven atau gandar.
- Orang harus muat: Lou dan Dex bekerja di dalam, Tony menjulurkan tangan ke bawah oven lewat pintu samping.

**Luar:** bodi membulat (`bulat`), celah panel, engsel dan gagang, talang atap, lis, karet kaca, bingkai lampu, bemper, spion, wiper, kisi udara, tutup bensin, dop, bekas pakai.

**Dalam, sampai detail (permintaan khusus):**
- Kabin depan: dasbor logam, setir palang lebar (bukan tiga jari), jarum-jarum polos, tuas, pedal, jok sobek, radio, laci, pelindung matahari, panel pintu, karpet karet, barang Tony.
- Ruang belakang: rusuk dinding dan atap, lantai berusuk, papan pelapis, kabel, lampu, sekat kabin. Tidak ada dinding polos.
- Dapur versi jadi: meja baja, rak bumbu dan loyang, kotak pizza, talenan, tabung gas, pipa, penyedot asap, lampu hangat, lantai anti selip.
- Kolong: rangka, gandar, per, knalpot, tangki, jalur rem. Mesinnya bisa dilihat dan dilepas (dipakai Part 5).

**Bagian bergerak:** roda, dua pintu depan, pintu samping, pintu belakang, daun jendela saji, tenda, tutup mesin, potongan atap, per lama dan per tebal, setir. Nama simpul sama di ketiga versi supaya bisa ditukar.

**Titik kamera penting:** dari lantai van ke atas lewat lubang atap (gambar pertama video), dari kabin ke belakang, dari pintu samping ke bawah oven, dan jendela saji dari luar.

## B. Studio baru
Yang sekarang: `qa/eps001/konsep/studio-lama.jpg`. Masalahnya: dari luar cuma balok dengan satu pintu; di dalam satu ruangan persegi, dinding polos, lantai kosong, tidak ada sudut yang menarik untuk latar.

**Kunci usulan:** `studio-bolt-2` (dalam) dan `studio-bolt-2-luar` (gedung dan halaman), dipisah supaya video hanya memuat yang dipakai.

**Tetap:** satu ruangan besar yang tersambung, area mobil di titik 0, warna tema bisa diganti lewat bidang `tema_a` dan `tema_b`, dinding/atap/lampu/rel bisa disembunyikan, pintu besar yang bisa dilewati van, tempat untuk gerai Marv, panggung roda, jam besar, ruang cat, dan wawancara.

**Luar, bukan balok lagi:** bentuk gedung bertingkat-tingkat atau beratap khas, muka gedung yang gampang diingat, bingkai papan nama besar kosong dengan lampu, kanopi, pintu garasi kaca, bahan campuran (bata, seng, beton, kaca), tangga luar, pipa, cerobong, kotak AC. Halamannya: aspal retak, garis parkir, drum, ban, palet, pagar, tiang lampu, rongsokan. Harus bagus siang dan malam.

**Dalam, setiap arah kamera ada isinya:**
- Bentuk ruangan tidak persegi polos: lantai atas dengan pagar dan ruang kendali berkaca, tangga besi, ceruk, beda tinggi lantai, tiang dan balok yang kelihatan sambungannya.
- Dinding alat, rak suku cadang, meja kerja penuh, lift mobil, kompresor, gulungan selang, lemari alat, papan jadwal kosong, tumpukan ban.
- Sudut santai kru, kopi, sofa; area kamera dan monitor; peti alat syuting, kabel di lantai.
- Lantai bekas pakai: noda oli, jejak ban, retak, selokan, garis area.
- Tiga lapis kedalaman di tiap arah utama: depan, tengah, latar. Wawancara harus punya latar yang sibuk.

**Ringan:** studio lama 62 ribu segitiga, 1,5 MB. Barang berulang memakai satu jaring. Laporkan jumlah segitiga dan ukuran; kalau studio dalam lewat 200 ribu segitiga atau 6 MB, kabari Chat Video dulu.

## Lapor
Setelah disetujui: catat di `qa/eps001/ASET-014.md` dan tabel status `AGENTS.md`, push ke `claude/014-aset`, lalu kabari Chat Video.
