# Panduan bikin aset Bolt by Midnight

Jalurnya sama dengan YT-Perang: **standar alutsista kelas A** (`tools/forma/ALUTSISTA.md`, `tools/forma/PANDUAN-ASET.md`) dan alur aset per episode (`AGENTS.md` §3). Dua berkas YT-Perang itu disalin utuh dan tetap jadi rujukan detail. Berkas ini ringkasan untuk repo ini, plus yang berbeda.

## 1. Pasang alat (sekali per mesin, di luar repo)

Program kompilasi dan Blender **tidak boleh masuk repo**. Pasang di `~/alat-aset`, versi sama dengan YT-Perang (0.5.1; dicoba 29 Des 2026: 0.6.0 memberi geometri yang sama persis, hanya label versinya beda):

```bash
mkdir -p ~/alat-aset && cd ~/alat-aset && npm init -y && npm install sculta-3d@0.5.1
```

```bash
printf '#!/bin/sh\nexec node %s/node_modules/sculta-3d/bin/sculta.mjs "$@"\n' ~/alat-aset > ~/alat-aset/forma && chmod +x ~/alat-aset/forma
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
| 1. Tulis generator | `tools/forma/kit-*.mjs` | Satu kit per episode, `pabrikCerita()` + `tulisCerita()` (`alat-cerita.mjs`), daftarkan di `KIT` pada `stok-cerita.mjs`. Mobil: `kit-mobil-sipil.mjs` (jalur kendaraan `buat()` dari `kit-alut-roda.mjs`) |
| 2. Hasilkan sumber | `node tools/forma/kit-<nama>.mjs` | → `assets/forma/src/<kunci>.forma`. Jangan edit `.forma` langsung. Jalankan tanpa kunci supaya nomor bentuk sementara selalu sama |
| 3. Kompilasi satu kunci | `~/alat-aset/forma eval --strict --scene --out assets/forma/<k>.glb --render qa/forma/<k>.png assets/forma/src/<k>.forma` | **Jangan pakai `tools/forma-build.mjs`**: ia mencocokkan sepotong nama, aset lain bisa ikut terkompilasi dan kehilangan tekstur |
| 4. Cek kedip | `node tools/forma/cek-kedip.mjs <k>` (`--siapa 8` = bagian mana) | Wajib < 0,5%, target ≤ 0,1%. Jalankan **sebelum** tekstur |
| 5. Potret polos | `node tools/forma/potret.mjs out.jpg --orang 0 --lihat d34,b34,samping,atas <k>` | Plus kamera adegan (`--kamera`) dan bagian terbuka (`--pose`). Betulkan bentuk dulu |
| 6. Tanam tekstur | `KELUAR=<folder sementara> INTI=1 python3 tools/forma/tanam-tekstur.py <k>` | Satu kunci per proses, paling banyak 3 bersamaan, di latar belakang |
| 7. Urutkan simpul | `python3 tools/forma/massal/urut.py assets/forma <folder sementara> <k…>` | Lalu salin GLB dari folder sementara ke `assets/forma/` |
| 8. Cek melar | `python3 tools/forma/cek-melar.py <k>` | Harus < 1% |
| 9. Lembar episode | `python3 tools/forma/lembar-episode.py qa/eps<nnn>/lembar.json qa/eps<nnn>/lembar.jpg` | Tanda BARU/STOK; lihat tiap gambar. Catatan di `qa/eps<nnn>/ASET-<nnn>.md` |
| 10. Bersihkan | `rm -rf qa/forma` | Hasil sampingan kompilasi, jangan di-commit |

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
- **Bagian bergerak masuk `lepas`** di baris `# lukis` (`1` = semua `r_`, atau regex id seperti `'pintu|dinding|atap'`). Tanpa itu bayangan posisi tertutup tercetak di tekstur dan kelihatan saat dibuka.
- Titik adegan di `K.titik` (sumbu engine): `duduk`, `berdiri`, `pegang`, `kamera` (`[x, y, z, sasaran x, y, z]`), dan titik lain yang perlu (mis. `mobil`, `lift`).
- Bingkai yang menempel di lubang badan (kaca, lampu) jangan berbagi dinding lubang yang sama persis: buat lubang bingkai sedikit lebih sempit (mobil Tony: 4 mm). Dinding lubang yang berimpit berkedip.

### Mobil Tony (EP001)

| Kunci | Isi |
|---|---|
| `mobil-sedan-87-butut` | Versi rongsok (Part 1–2): cat merah terbakar matahari dan terkelupas sampai dempul, karat di bawah, pintu belakang kiri dempul abu, penyok, kaca depan retak, lampu depan kanan pecah, lampu belakang dilakban, gril patah, antena bengkok, dop belakang kiri hilang, bemper belakang melorot, kotak pizza di jok |
| `mobil-sedan-87-merah` | Bentuk sama, cat merah baru mengilap (Part 3) |

Acuan: sedan besar Amerika 1986–1990, tanpa merek. 5,38 × 1,92 × 1,43 m, jarak sumbu 2,95 m, ban 205/75 R15. Kap, bagasi, dan empat pintu bisa dibuka; mesin enam silinder sebaris; jok sofa depan terbelah dua. Gambar: [`qa/pustaka/mobil-tony.jpg`](../qa/pustaka/mobil-tony.jpg).

Badan membulat (`bulat: .13`). Hasil uji awal: cek kedip 0,11% dan 0,14% (29 Des 2026 turun ke 0,01% sesudah lubang bingkai kaca disempitkan 4 mm), cek melar 0,0%, 36.210 segitiga, ±1,7 MB setelah tekstur (jip YT-Perang: 1,1 MB). Ukuran badan terukur: atap 1,428 m, lebar 1,901 m, panjang 5,22 m tanpa bemper (rancangan 1,437 / 1,924 / 5,235).

Versi rongsok dibuat oleh `rongsokkan(K, H)` sesudah `sedan()`: bentuk badan dan nama simpul sama dengan versi merah, jadi adegan bisa menukar keduanya. Penyok sengaja di tekstur (`penyok` di baris `# lukis`), karena `smooth_cut` pada kulit badan membulat merobek kulitnya. Lakban jangan menyilang (bisa terbaca huruf). Gambar: [`qa/pustaka/mobil-tony-rongsok.jpg`](../qa/pustaka/mobil-tony-rongsok.jpg). Cek kedip awal 0,23%, sekarang 0,01%; cek melar 0,0%, 36.770 segitiga, 1,85 MB.

### Set garasi (`tools/forma/kit-mobil-bengkel.mjs`)

| Kunci | Isi |
|---|---|
| `garasi-bengkel` | Ruang bengkel dua lajur, 12 × 10 m, dinding 4,6 m, atap 5 m. Pintu (−y) = sisi kamera |
| `roda-undian`, `roda-bonus` | Roda acara TV; juring berwarna, sekat krom, pasak, bola lampu keliling, lidah penunjuk |

Aturan yang dipakai:
- Kit ini memakai `pabrikCerita()`; poros lewat `poros(K, id, x, y, z, gerak)` (koordinat Sculta → engine). Titik adegan (`mobil`, `lift`, `roda`, `meja`, `jam`, `berdiri`, `kamera`) di `DATA.titik`, sama dengan `susun-garasi.json`.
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
| `tools/forma/stok-alutsista.mjs` | Sama persis dengan YT-Perang lagi (29 Des 2026). Mobil sipil dan set acara terdaftar di `stok-cerita.mjs` |
| `tools/forma/stok-cerita.mjs` | Daftar `KIT` diganti dengan kit YT-Mobil (`000` set tetap, `001` Pizza Car) |
| `tools/forma/alat-cerita.mjs` | `kit-alut-baling.mjs` (pesawat) tidak disalin; kelas bawaan `Pesawat` ditulis di berkas ini, isinya sama persis. Kepala `.forma` bertulisan "Kit cerita YT-Mobil" |
| `tools/forma/kit-alut-roda.mjs` | `Badan` dapat pilihan `bulat` (default 0 = sama persis dengan YT-Perang) |
| `tools/forma/tanam-tekstur.py` | Pola baru `rongsok` (cat mobil tua: kusam, terkelupas sampai dempul, karat bawah, penyok di peta normal). Pola lain tidak berubah |
| `tools/forma/stok-perang.mjs` | Bukan salinan: berkas kosong (`STOK = []`) supaya `motion/tools/titik.mjs` dan katalog jalan tanpa kit perang |
| `tools/tripo/galeri-tripo.mjs` | Memuat `engine/tokoh-acara.js` (di Node dan di halaman galeri), jadi `panggang-tokoh.cjs` mengenal resep `rico`, `lou`, `dex`, `tony`. Barang genggam yang tidak disalin dari YT-Perang dilewati |
| `katalog/katalog.cjs` | Hanya label: "Bolt by Midnight (YT-Mobil)" |
| `motion/` (alat video) | Disalin utuh dari YT-Perang 29 Des 2026. Bedanya: `PANDUAN.md` ditulis ulang untuk acara ini, `episode-lama.txt` hanya `003`, `003-great-panjandrum/glb.txt` diganti satu benda lokal, alat baru `tools/dialog-gratis.py` (suara dialog per tokoh) |
