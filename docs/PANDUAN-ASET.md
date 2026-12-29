# Panduan bikin aset Bolt by Midnight

Jalurnya sama dengan YT-Perang: **standar alutsista kelas A** (`tools/forma/ALUTSISTA.md`, `tools/forma/PANDUAN-ASET.md`). Dua berkas itu disalin utuh dan tetap jadi rujukan detail. Berkas ini ringkasan untuk repo ini, plus yang berbeda.

## 1. Pasang alat (sekali per mesin, di luar repo)

Program kompilasi dan Blender **tidak boleh masuk repo**. Pasang di `/opt/alat`:

```bash
mkdir -p /opt/alat && cd /opt/alat && npm install sculta-3d@0.6.0
```

```bash
printf '#!/bin/sh\nexec node /opt/alat/node_modules/sculta-3d/bin/sculta.mjs "$@"\n' > /opt/alat/sculta && chmod +x /opt/alat/sculta
```

```bash
pip install bpy==5.3.1 numpy scipy pillow
```

```bash
npm install
```

`npm install` di akar repo memasang Playwright untuk potret dan pratinjau.

## 2. Benda dan kendaraan (`tools/forma/`)

Koordinat Sculta: x = lebar (kiri = −x), y = panjang dengan **depan di −y**, z = atas, meter, tapak di z = 0.

| Langkah | Perintah | Catatan |
|---|---|---|
| 1. Tulis generator | `tools/forma/kit-*.mjs` | Satu fungsi per aset. Mobil sipil: `kit-mobil-sipil.mjs` |
| 2. Hasilkan sumber | `node tools/forma/kit-mobil-sipil.mjs [kunci]` | → `assets/forma/src/<kunci>.forma`. Jangan edit `.forma` langsung |
| 3. Kompilasi | `FORMA=/opt/alat/sculta node tools/forma-build.mjs <kunci>` | → `assets/forma/<kunci>.glb` (belum bertekstur) |
| 4. Cek kedip | `node tools/forma/cek-kedip.mjs <kunci>` | Harus < 0,5%. Jalankan **sebelum** tekstur |
| 5. Tanam tekstur | `KELUAR=<folder sementara> python3 tools/forma/tanam-tekstur.py <kunci>` | Cat, aus, debu, normal map. ±15 detik per mobil |
| 6. Urutkan simpul | `python3 tools/forma/massal/urut.py assets/forma <folder sementara> <kunci>` | Lalu salin GLB dari folder sementara ke `assets/forma/` |
| 7. Cek melar | `python3 tools/forma/cek-melar.py <kunci>` | Harus < 1% |
| 8. Potret | `node tools/forma/potret.mjs out.jpg --lihat d34,b34,samping,depan,belakang,rendah --kotak 700 --lajur 3 <kunci>` | Tambah `--pose kap:x:-1.1,pintual:y:-1.2` untuk bagian terbuka |
| 9. Bersihkan | `rm -rf qa/forma` | Hasil sampingan build, jangan di-commit |

**Kompilasi ulang menghapus tekstur.** Setiap kali generator diubah, ulangi langkah 2 sampai 7.

### Syarat kelas A (sama dengan alutsista)

- Ukuran dari mobil nyata dan ditulis di kepala generator (panjang, lebar, tinggi, jarak sumbu, jejak roda, ukuran ban).
- Badan dari `Badan` (siluet samping ∩ penampang ∩ denah), bukan tumpukan kotak.
- **Mobil sipil: pakai `bulat`** (jari-jari pembulatan rusuk, meter; mobil Tony 0,13). Tanpa itu badan bersudut tajam seperti pelat baja alutsista. `bulat` memakai irisan halus Sculta (`smooth_intersect`) lalu `decimate`. Dua aturan:
  1. Bidang siluet, penampang, dan denah **tidak boleh hampir berimpit**. Kalau berimpit, permukaannya turun beberapa cm (atap Tony sempat turun 6,6 cm, lebarnya menyusut 14 cm). Ujung penampang dibuat melewati atap, denah dibuat jauh di luar sisi dan hanya memangkas sudut.
  2. Kalau kompilasi gagal (`SCULTA_BOOLEAN_APPROXIMATE` atau non-manifold), geser `bulat` 1 cm. Untuk mobil Tony 0,12 dan 0,13 lolos, 0,15 dan 0,16 gagal.
  Default `bulat = 0`, jadi alutsista lama tidak berubah (jip YT-Perang dibuat ulang: 0 baris beda).
- Kaca bening (`Kaca` … `.pasang`), kabin berisi: jok, setir, dasbor, karpet, plafon.
- Kolong berisi: rangka, gandar, knalpot, tangki, suspensi.
- Bagian bergerak bernama `r_<id>_*` dengan `K.poros(...)`: roda `r_fl/fr/rl/rr`, pintu, kap, bagasi.
- Bagian yang akan ditukar di episode diberi nama awalan tetap, supaya bisa disembunyikan dan diganti saat render: `jok_sopir_*`, `mesin_*`, `r_<roda>_dop`.
- Tanpa merek, lambang, angka, atau tulisan di geometri. Tulisan (misalnya di pintu) dipasang sebagai lapisan hias di engine.
- Tekstur lewat `# lukis: {...}` di baris kedua `.forma` (`keluarga`, `lumpur`, `bagian`: `aus`, `belang`).

### Mobil Tony (EP001)

| Kunci | Isi |
|---|---|
| `mobil-sedan-87-butut` | Versi rongsok (Part 1–2): cat merah terbakar matahari dan terkelupas sampai dempul, karat di bawah, pintu belakang kiri dempul abu, penyok, kaca depan retak, lampu depan kanan pecah, lampu belakang dilakban, gril patah, antena bengkok, dop belakang kiri hilang, bemper belakang melorot, kotak pizza di jok |
| `mobil-sedan-87-merah` | Bentuk sama, cat merah baru mengilap (Part 3) |

Acuan: sedan besar Amerika 1986–1990, tanpa merek. 5,38 × 1,92 × 1,43 m, jarak sumbu 2,95 m, ban 205/75 R15. Kap, bagasi, dan empat pintu bisa dibuka; mesin enam silinder sebaris; jok sofa depan terbelah dua. Gambar: [`qa/pustaka/mobil-tony.jpg`](../qa/pustaka/mobil-tony.jpg).

Badan membulat (`bulat: .13`). Hasil uji: cek kedip 0,11% dan 0,14%, cek melar 0,0%, 36.210 segitiga, ±1,7 MB setelah tekstur (jip YT-Perang: 1,1 MB). Ukuran badan terukur: atap 1,428 m, lebar 1,901 m, panjang 5,22 m tanpa bemper (rancangan 1,437 / 1,924 / 5,235).

Versi rongsok dibuat oleh `rongsokkan(K, H)` sesudah `sedan()`: bentuk badan dan nama simpul sama dengan versi merah, jadi adegan bisa menukar keduanya. Penyok sengaja di tekstur (`penyok` di baris `# lukis`), karena `smooth_cut` pada kulit badan membulat merobek kulitnya. Lakban jangan menyilang (bisa terbaca huruf). Gambar: [`qa/pustaka/mobil-tony-rongsok.jpg`](../qa/pustaka/mobil-tony-rongsok.jpg). Cek kedip 0,23%, cek melar 0,0%, 36.770 segitiga, 1,85 MB.

### Set garasi (`tools/forma/kit-mobil-bengkel.mjs`)

| Kunci | Isi |
|---|---|
| `garasi-bengkel` | Ruang bengkel dua lajur, 12 × 10 m, dinding 4,6 m, atap 5 m. Pintu (−y) = sisi kamera |
| `roda-undian`, `roda-bonus` | Roda acara TV; juring berwarna, sekat krom, pasak, bola lampu keliling, lidah penunjuk |

Aturan yang dipakai:
- Bagian yang perlu disembunyikan kamera dibuat sebagai part (`r_dindingdepan_*`, `r_atap_*`), karena `formaBuka` hanya bisa menyembunyikan part.
- Jangan memakai `bubutY` untuk cincin: profil putar mengisi piringan sampai ke tengah. Pakai silinder dikurangi silinder.
- Plester dan beton bawaan tanam-tekstur bergaya bangunan perang (luntur, berpori). Untuk set acara pakai `"pola": "cat"` per bagian di baris `# lukis`.
- Properti studio diberi `"lumpur": 0` supaya tidak kena debu jalan.
- Isi bengkel memakai benda stok yang ditata di engine. Contoh tata letak untuk potret: `node tools/forma/potret.mjs out.jpg --susun tools/forma/susun-garasi.json --buka 1 garasi-bengkel`.

Hasil uji: cek kedip 0,00–0,03%, cek melar 0,0%. Garasi 10.568 segitiga, 2,9 MB bertekstur (2048 px); roda undian 1,0 MB, roda bonus 0,85 MB. Gambar: [`qa/pustaka/garasi-bengkel.jpg`](../qa/pustaka/garasi-bengkel.jpg).

## 3. Tokoh (`engine/`)

Semua tokoh dibangun dari satu cetakan Tripo ber-rig (`assets/tokoh/infantri-tripo.glb`), jadi semua 181 gerak bisa dipakai siapa saja.

1. Tulis resep di `engine/tokoh-acara.js`. Isi resep: lihat kepala `engine/orang-tripo.js` (rambut, topi, kumis, kacamata, atasan, pola, bentuk kepala, wajah, raut).
2. Pratinjau: `node tools/tokoh/pratinjau.cjs out.png '[["rico","bicara_tangan"],["lou","fold_arms"]]' 0` (angka ketiga = sudut kamera, `-0.6` = ¾).
3. Untuk tokoh sipil, tulis `sabuk: false, kantong: false` (kalau tidak, sabuk dan kantong peluru tentara ikut muncul) dan `celanaPanjang: true` (menutup sepatu bot).

| Kunci | Tokoh | Ciri |
|---|---|---|
| `rico` | Rico, pembawa acara | Kemeja bowling ungu-kuning, kacamata hitam, rambut disisir ke belakang, kumis tipis, sepatu putih |
| `lou` | Big Lou, kepala montir | Badan besar, botak tengah beruban, janggut pendek, kacamata baca, kemeja flanel kotak-kotak |
| `dex` | Dex, montir muda | Kurus, mohawk dengan ikat kepala biru, overall oranye |
| `tony` | Tony, tamu EP001 | Kemeja merah lengan pendek, celana hitam |

Gambar: [`qa/pustaka/tokoh-acara.jpg`](../qa/pustaka/tokoh-acara.jpg).

**Status: disetujui pemilik repo (29 Des 2026).** Jangan ubah tampilan keempat tokoh ini tanpa izin. Variasi untuk satu adegan (misalnya baju kotor atau barang di tangan) diatur saat render, resepnya tetap.

Tokoh baru di luar cetakan (model Tripo baru) memakai kredit Tripo: **tanya pemilik repo dulu**. Alatnya ada di `tools/tripo/` (`cek-tokoh.mjs`, `galeri-tripo.mjs`, `uji-gerak.cjs`).

## 4. Gerak (`assets/gerak/`)

- `tripo/`: semua 181 gerak Tripo (sama dengan YT-Perang).
- `v3/`: 17 gerak dasar (jalan, lari, lihat sekeliling) untuk galeri.
- `senjata.json`: 62 gerak bersenjata; tidak dipakai acara ini, disalin supaya galeri lengkap.

Galeri semua gerak: `node tools/tripo/galeri-tripo.mjs`, lalu buka `dist/gerak-tripo.html`.

## 5. Perubahan pada alat salinan

| Berkas | Perubahan |
|---|---|
| `tools/forma/ringkas-glb.mjs` | `stok-perang.mjs` tidak disalin, jadi impornya dibuat opsional |
| `tools/forma/stok-alutsista.mjs` | Ikut mendaftarkan `kit-mobil-*.mjs`, supaya `potret.mjs` mengenali mobil sipil |
| `tools/forma/kit-alut-roda.mjs` | `Badan` dapat pilihan `bulat` (default 0 = sama persis dengan YT-Perang) |
| `tools/forma/tanam-tekstur.py` | Pola baru `rongsok` (cat mobil tua: kusam, terkelupas sampai dempul, karat bawah, penyok di peta normal). Pola lain tidak berubah |

Pesan "stok-perang dilewati" saat menjalankan `potret.mjs` itu wajar.
