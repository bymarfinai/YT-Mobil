# Pustaka aset (salinan dari YT-Perang)

Bahan siap pakai yang disalin dari repo **YT-Perang** (`main`, commit `5882bf6`, 29 Des 2026), supaya Bolt by Midnight tidak mulai dari nol. Isinya benda 3D, tokoh ber-rig dengan muka dan gerak, serta pustaka bunyi.

**Susunan foldernya sengaja sama persis dengan YT-Perang** (`assets/`, `engine/`, `motion/kit/`). Kode tokoh dan bunyi menyebut jalur seperti `assets/tokoh/...` dan `../../assets/bunyi/...`, jadi semuanya jalan tanpa diubah.

Gambar semua benda: [`qa/pustaka/benda.jpg`](../qa/pustaka/benda.jpg). Uji tokoh stok: [`qa/pustaka/tokoh-uji.png`](../qa/pustaka/tokoh-uji.png). Mobil Tony: [`qa/pustaka/mobil-tony.jpg`](../qa/pustaka/mobil-tony.jpg). Tokoh acara: [`qa/pustaka/tokoh-acara.jpg`](../qa/pustaka/tokoh-acara.jpg).

**Cara membuat aset baru** (mobil, benda, tokoh): [`docs/PANDUAN-ASET.md`](PANDUAN-ASET.md). Alat pembuatnya sudah ikut disalin ke `tools/`.

## Yang sudah diuji di repo ini (29 Des 2026)

- **Tokoh:** lima tokoh stok (mekanik, buruh, insinyur, turis, bapak) dirakit hanya dari salinan di sini, lengkap dengan muka, baju, dan gerak. Berhasil.
- **Mobil Tony:** dibuat baru dengan standar alutsista kelas A (`tools/forma/kit-mobil-sipil.mjs`): sedan besar 1987, badan membulat, kaca bening, kabin berisi, kolong berisi, kap/bagasi/pintu bisa dibuka, bertekstur. Dua versi: `mobil-sedan-87-butut` (rongsok: cat terkelupas, karat, penyok, pintu dempul, kaca retak, lampu pecah) dan `mobil-sedan-87-merah` (jadi). Gambar: `qa/pustaka/mobil-tony-rongsok.jpg`.
- **Set garasi:** garasi bengkel dua lajur, roda undian, dan roda bonus dibuat baru (`tools/forma/kit-mobil-bengkel.mjs`), bertekstur, lolos cek kedip dan cek melar. Contoh tata letak isi bengkel: `tools/forma/susun-garasi.json`.
- **Alat pembuat aset:** generator → kompilasi → tanam tekstur → potret dijalankan ulang di repo ini (jip YT-Perang dibuat ulang, hasilnya sama dengan aslinya).
- **Tokoh acara:** Rico, Big Lou, Dex, dan Tony diracik di `engine/tokoh-acara.js`.
- **Bunyi:** kunci jatuh, jam berdetak, api menyala, dan decit dirender jadi WAV. Berhasil (butuh `pip install numpy scipy`).

## Benda 3D (`assets/forma/`)

Setiap `.glb` punya sumber `.forma` di `assets/forma/src/`. Generator benda salinan ada di YT-Perang; generator mobil sipil dan set acara ada di sini (`tools/forma/kit-mobil-sipil.mjs`, `tools/forma/kit-mobil-bengkel.mjs`, `tools/forma/kit-pizza-p1.mjs`). Program kompilasinya (Sculta) dipasang di luar repo, lihat `docs/PANDUAN-ASET.md`.

| Untuk | Kunci | Catatan |
|---|---|---|
| **Mobil Tony** | `mobil-sedan-87-butut` (Part 1–2, rongsok), `mobil-sedan-87-merah` (Part 3) | Kelas A. Bentuk dan nama bagian kedua versi sama. Bagian bergerak: roda `r_fl/fr/rl/rr`, `r_kap`, `r_bagasi`, `r_pintual/ar/bl/br`. Bagian yang ditukar: `jok_sopir_*` (jok balap; lepas dengan `formaAktor(…, {tanpa: ['jok_sopir']})`), `mesin_*` (V8), `r_*_dop` (velg) |
| **Garasi (set tetap)** | `garasi-bengkel` | Dalam 12 × 10 m, atap 5 m. Dinding bata + cat, 4 jendela tinggi di kiri (sumber cahaya pagi→malam), rangka atap baja, 8 lampu neon (`neon_*_tabung`, nyalakan untuk malam), lift dua tiang di lajur kanan. Part: `r_pintua`, `r_pintub` (pintu angkat, sumbu x 0..1,57), `r_pintuorang` (sumbu y 0..1,4). Dinding dan atap = part `r_dindingdepan/belakang/kiri/kanan`, `r_atap` supaya bisa disembunyikan kamera (`formaBuka`, daftar bawaan di `buka`). Tempat penting di `DATA.tempat` |
| **Roda undian** | `roda-undian` | Roda acara TV Ø 2,2 m, 16 juring, kaki A. Part `r_putar` (sumbu z), `r_penunjuk` (±0,35). Angka anggaran = lapisan hias |
| **Roda bonus** | `roda-bonus` | Ø 1,6 m, 12 juring, juring ke-8 hitam = jebakan ("LOSE 2 HOURS"). Part sama dengan roda undian |
| **Jok balap** (EP001 P1) | `jok-balap` | Disetujui user (29 Des 2026). Pas di titik sopir mobil Tony. Part `rel`, `baut`, `jok`, `sabuk` |
| **Oven batu gas dan troli** (EP001 P1) | `oven-batu-gas`, `troli-oven` | Disetujui user (29 Des 2026). Oven muat di bagasi mobil Tony. Part `kipas`, `kenop`, `tombol`; titik api dan kabel di `DATA.titik`. Troli: roda `fl/fr/rl/rr` |
| **Bersih-bersih mobil** (EP001 P1) | `karpet-jamuran`, `penyedot-debu` | Disetujui user (29 Des 2026) |
| **Kertas** (EP001) | `genggam-struk-kuning`, `genggam-surat-peringatan` | Disetujui user (29 Des 2026). Tulisan dan cap merah otomatis dari `FORMA_HIAS`; isi bisa diganti lewat `hias` |
| **Alat genggam** (EP001 P1) | `genggam-kunci-pas`, `genggam-jepit-aki-merah`, `genggam-jepit-aki-hitam` | Disetujui user (29 Des 2026). Jepit: part `rahang` |
| **Studio besar (set tetap)** | `studio-bolt`, `panggung-roda`, `gerai-marv`, `pojok-wawancara`, `ruang-cat`, `lampu-sorot-studio`, `kamera-cctv` | Disetujui user (30 Des 2026). 30 × 20 × 8 m; dinding, atap, lampu, rel bisa disembunyikan; warna tema: `qa/eps001/ASET-014.md` |
| **Mobil Tony versi bongkar** (EP001 P4) | `mobil-sedan-87-bongkar`, `suspensi-belakang` | Disetujui user (30 Des 2026). Selalu dipasang bersama; sembunyikan `perlama` atau `perbaru` |
| **Alat bongkar pasang** (EP001 P4) | `derek-mesin`, `gantungan-oven`, `rangka-bagasi`, `dongkrak-lantai`, `jackstand`, `mesin-las` | Disetujui user (30 Des 2026). Pose derek dan dongkrak: `poseDerek()`, `poseDongkrak()` di `tools/forma/kit-pizza-p4.mjs` |
| **Alat genggam** (EP001 P4) | `genggam-gerinda`, `genggam-stang-las`, `genggam-topeng-las`, `genggam-kunci-momen`, `genggam-botol-semprot`, `genggam-meteran`, `genggam-per-lama`, `genggam-per-tebal` | Disetujui user (30 Des 2026). Titik pegang di `DATA` kit |
| **Van panjang** (pengganti sedan) | `van-panjang-butut`, `van-panjang-bongkar`, `van-panjang-jadi` | Disetujui user (31 Des 2026). Kemudi di sisi kanan. Kode bantu: `motion/kit/van-bolt.js` |
| **Studio baru (set tetap, bentuk C)** | `studio-bolt-2` (dalam), `studio-bolt-2-luar` (gedung dan halaman) | Disetujui user (31 Des 2026) |
| Taksi (cadangan) | `kendaraan-taksi` | Bentuk sederhana tanpa tekstur dan kabin; dipakai sebelum mobil kelas A dibuat |
| Mobil episode lain | `pikap`, `van` | Pikap: bak bisa dibuka; van: dua pintu bergerak |
| Jam besar dinding | `jam-dinding-selam-43` | Jarum bergerak: `r_jarumjam_batang`, `r_jarummenit_batang`, `r_jarumdetik_batang` |
| Papan rencana | `perabot-papan-tulis` | Tulisan dan blur ditempel sebagai tekstur |
| Katrol mesin (Part 2) | `barang-derek-gantri-industri` | |
| Mesin lama yang rontok | `isi-mesin-bensin4` | |
| V8 rongsokan | `isi-mesin-datar` | Delapan silinder |
| Aki | `isi-aki` | |
| Jok lama (Part 1) | `kursi-van` | |
| Cat merah dan kuas (Part 3) | `kaleng-cat-42`, `genggam-kuas-lukis` | |
| Isi bengkel | `perabot-meja-bengkel-kayu` (ada ragum), `perabot-meja-kerja-kayu`, `perabot-rak-besi`, `barang-rak`, `barang-drum`, `barang-drum-merah`, `barang-kardus`, `barang-kardus-buka`, `barang-tangga`, `barang-bangku` | |
| Pojok Lou dan tamu | `perabot-meja-kantor`, `perabot-kursi`, `perabot-sofa` | |
| Bengkel dari luar | `gedung-bengkel-kereta-klasik` | Hanya tampak luar, tanpa isi |
| Barang di tangan | `genggam-kunci-inggris` (jatuh di Part 1), `genggam-palu`, `genggam-cangkir` (kopi Rico), `genggam-papan-jepit` (Lou), `genggam-kuas-lukis` | Dipasang lewat `engine/barang-tangan.js`. Barang lain di daftar itu belum disalin |

## Tokoh (`engine/`, `assets/tokoh/`)

Satu cetakan ber-rig (`assets/tokoh/infantri-tripo.glb`), lalu pakaian, rambut, topi, kumis, kacamata, dan bentuk badan diracik lewat kode. Semua tokoh memakai gerak yang sama.

| Berkas | Isi |
|---|---|
| `engine/three.iife.min.js`, `three-gltf.iife.min.js` | Three.js dan pemuat GLB |
| `engine/gerak-lapis.js` | rig, pemindah gerak, kaki tetap menapak |
| `engine/chars.js` | 14 ekspresi muka (`YTChars.MUKA`), wajib dimuat sebelum `muka-tripo.js` |
| `engine/muka-tripo.js` | muka bermata bulat: kedip, lirik, mulut bicara |
| `engine/ragam-tripo.js`, `orang-tripo.js`, `orang-tambahan.js` | resep tokoh: 20 tokoh + 62 tokoh tambahan + laci komponen |
| `engine/barang-tangan.js` | barang yang dipegang tokoh |
| `assets/tokoh/infantri-tripo.glb`, `.muka.json` | cetakan tokoh dan peta mukanya |
| `assets/gerak/rangka-tripo.json`, `rangka-opa.json` | rangka acuan gerak |

| `engine/tokoh-acara.js` | resep Rico, Lou, Dex, Tony, Marv |

**Urutan memuat:** `three` → `three-gltf` → `gerak-lapis` → `chars` → `muka-tripo` → `ragam-tripo` → `orang-tripo` → `orang-tambahan` → `tokoh-acara` → `barang-tangan`.

**Tokoh acara** (`engine/tokoh-acara.js`, dipanggil dengan `YTRagamTripo.terap(THREE, M, 'rico')`). Disetujui pemilik repo 29 Des 2026; jangan ubah tampilannya tanpa izin:

| Kunci | Tokoh | Ciri |
|---|---|---|
| `rico` | Rico, pembawa acara | Kemeja bowling ungu-kuning, kacamata hitam, kumis tipis |
| `lou` | Big Lou, kepala montir | Badan besar, botak tengah beruban, kacamata baca, flanel kotak-kotak |
| `dex` | Dex, montir muda | Mohawk, ikat kepala biru, overall oranye |
| `tony` | Tony, tamu EP001 | Kemeja merah lengan pendek, celana hitam |
| `marv` | Marv, vendor suku cadang | Setelan hijau toska bergaris, topi fedora jerami, kumis perak |

**Versi berwajah hidup, dipakai untuk semua video baru** (`engine/tokoh-baru.js`): `rico-baru`, `lou-baru`, `dex-baru`, `marv-baru` (disetujui 31 Des 2026), `tony-baru` (disetujui 30 Des 2026). Cara pakai: `motion/PANDUAN.md` §7.

Montir latar bisa diambil dari stok `buruh` dan `mekanik` dengan warna lain. Pratinjau: `node tools/tokoh/pratinjau.cjs out.png '[["rico","cheer"]]'`.

## Gerak kru Bolt by Midnight (41 gerak, **pakai ini dulu**)

Semua disetujui user (1 Jan 2027). Gambar: [`qa/pustaka/gerak-kru.jpg`](../qa/pustaka/gerak-kru.jpg). Daftar: `python3 motion/tools/gerak-kru.py --daftar [tokoh]` atau `motion/PUSTAKA-GERAK.md`.

| Tokoh | Klip |
|---|---|
| Rico | `rico_atas`, `rico_bicara`, `rico_pinggang`, `rico_takut`, `rico_tawa`, `rico_pikir`, `rico_tunjuk` |
| Lou | `lou_kaget`, `lou_tepuk`, `lou_geleng`, `lou_geleng_lurus`, `lou_takut`, `lou_pikir`, `lou_atas`, `lou_duduk_tepi`, `lou_duduk_ringan`, `lou_terperosok`, `lou_sabun`, `lou_tutup_atap` |
| Dex | `dex_kaget`, `dex_pinggang`, `dex_atas`, `dex_lompat_uji`, `dex_baut`, `dex_gerinda`, `dex_las`, `dex_ganti_per`, `dex_selang`, `dex_kenop`, `dex_aba`, `dex_tutup_atap` |
| Tony | `tony_setir`, `tony_angkat`, `tony_kaget`, `tony_sorak`, `tony_takut`, `tony_pikir`, `tony_menang` |
| Marv | `marv_angkat`, `marv_pikir`, `marv_atas` |

- **Cara pakai:** di `tentara.json` tulis namanya saja, `"lou": {"resep": "lou-baru", "klip": ["diam", "lou_tepuk"]}`. Setelannya diisi sendiri dari `motion/pustaka/gerak-kru.json` waktu episode dirakit.
- **Sendi puntir** (`motion/kit/sendi.js`): kulit lengan yang tidak terperas. Wajib untuk tokoh `*-baru`: penanda kit `sendi` tepat sesudah kit `tentara`.
- **Kamera panggul dan sambungan gerak** (`motion/kit/kru.js`): `panggul()`, `tulangLokal()`, `pudar()`.
- Klip ini diluruskan untuk badan tokoh yang namanya disebut. Dipakai tokoh lain: salin setelannya dengan nama baru, lalu periksa dengan `tools/tripo/cek-sendi/`.

## Gerak (`assets/gerak/tripo/`)

Semua gerak Tripo dari YT-Perang sudah disalin, juga 17 gerak dasar (`assets/gerak/v3/`) dan 62 gerak bersenjata (`assets/gerak/senjata.json`). Galeri: `node tools/tripo/galeri-tripo.mjs`, lalu buka `dist/gerak-tripo.html`. Yang paling cocok untuk acara ini:

| Kelompok | Klip |
|---|---|
| Diam dan jalan | `idle`, `standing_relax`, `wait`, `walk`, `run`, `turn`, `mulai_jalan`, `berhenti_jalan`, `jalan_mundur`, `belok_kanan`, `belok_kiri`, `look_around`, `swagger`, `depressed`, `jump` |
| Host dan reaksi | `greet_01`–`03`, `wave_goodbye_01`, `clap`, `cheer`, `victory_celebration`, `dance_01`, `laugh_01`, `laugh_02`, `agree`, `mengangguk`, `menggeleng`, `fold_arms`, `berpikir`, `scratch`, `bicara_tangan`, `berdebat`, `complain_01`, `frustrated_01`, `angry_01`, `afraid`, `frightened`, `scared_01` |
| Berdua | `hug`, `salaman_a`/`_b`, `serah_terima_a`/`_b`, `angkat_peti_a`/`_b` |
| Kerja bengkel | `lift_heavy`, `dorong_gerobak`, `tarik_gerobak`, `dorong_pintu`, `tarik_pintu`, `memalu`, `mengecat`, `menggergaji`, `ambil_lantai`, `taruh_meja`, `menunjuk_arah` |
| Duduk dan menyetir | `sit`, `duduk_kursi`, `menyetir` |
| Lain-lain | `minum` (kopi), `makan` (pizza), `make_a_call_01`, `baca_surat` (surat peringatan Tony) |

## Bunyi (`motion/kit/*.py`, `assets/bunyi/orang.npz`)

Pustaka bunyi sintetis: semua suara dihitung, bukan rekaman, jadi bebas hak cipta. Contoh pemakaian:

```python
import sys; sys.path.insert(0, 'motion/kit')
from racikan import *
C = Campur(6.)                                   # campuran 6 detik
C(0.2, denting(1), .5, -.3, nama='kunci jatuh')  # waktu, bunyi, keras, kiri-kanan
detak(C, 1.0, 4.0, v=.10, v1=.25, dt=.5)         # jam berdetak, makin keras
C(4.2, api(1.6, 2, 1.2), .8, 0, nama='api')      # api oven menyembur
C.simpan('uji.wav')
```

| Adegan EP001 | Fungsi |
|---|---|
| Jam berdetak, makin rapat menjelang MIDNIGHT | `detak` |
| Kunci pas jatuh berdenting | `denting` |
| Api oven menyembur ("WHOOMP") | `api`, `dentuman_puncak` |
| Slow motion di detik MIDNIGHT | `waktu_melambat`, `jantung_lambat`, `dentuman_puncak` |
| Lampu mobil mati, aki habis | `lampu_padam` |
| Kompresor dan kantong angin "pssst" | `desis` |
| Per mobil memantul | `decit`, `gedebuk` |
| Mesin rontok, besi jatuh | `gedebuk`, `sobek` |
| Katrol berderak | `derit_engsel`, `kabel_seret` |
| Mendorong oven atau troli | `seret`, `dorong_meriam` |
| Spidol di papan rencana | `kapur`, `pensil` |
| Kopi Rico | `cangkir` |
| Bel "BRRRING" | `dering` |
| Kru bersorak | `sorai`, `gumam_orang` |
| Langkah kru | `langkah` |

**Belum ada:** bor listrik dan bor angin, mesin las, gerinda, mesin mobil V8 menyala dan meraung, starter "ngek-ngek", klik roda undian, dan "ding". Fungsi `mesin` dan `radial` dibuat untuk kapal dan pesawat. Bunyi-bunyi ini perlu dibuat baru di `motion/kit/`.

## Yang belum ada untuk EP001 (harus dibuat)

- **Adegan tetap acara:** kartu A/B dan kain penutup. Garasi, roda undian, dan roda bonus sudah ada; cahaya jendela yang berganti dan nyala neon diatur di engine.
- **Item Part 1:** sudah dibuat, disetujui user 29 Des 2026 (`qa/eps001/lembar-p1.jpg`).
- **Item Part 2:** pipa panas dari mesin ke oven, kantong suspensi angin, kompresor.
- **Item Part 3:** velg hitam (dan krom untuk kartu A), sayap raksasa (dan spoiler kecil), pistol semprot cat.
- **Alat bengkel:** bor, gerinda, alat las, dongkrak.
- **Mobil episode lain** dan item modifikasi dibuat dengan `tools/forma/kit-mobil-sipil.mjs` atau generator baru, mengikuti `docs/PANDUAN-ASET.md`.

## Aturan dan lisensi

- **Tokoh dan gerak Tripo** dibuat dengan Tripo AI dari akun pemilik repo (lihat `assets/tokoh/CREDITS.md`).
- **Benda `.forma`/`.glb`** buatan sendiri lewat generator YT-Perang. Tanpa logo atau merek asli; jangan ditambah.
- **Bunyi** sintetis buatan sendiri. `assets/bunyi/orang.npz` adalah ucapan dari Kokoro (narator gratis) yang dikaburkan sampai katanya tidak jelas.
- **Tidak disalin:** skill motion-format (berlisensi, tidak boleh masuk repo), program Sculta dan Blender (dipasang di luar repo), aset pihak ketiga Polyfork, arsip mocap lama, dan stok alutsista.
- Benda yang di YT-Perang berstatus "disetujui user" (`kaleng-cat-42`, `jam-dinding-selam-43`, barang genggam): ubah warna atau sembunyikan bagian saat dirender saja, file aslinya jangan diubah.
- Kalau butuh bahan lain dari YT-Perang, cari dulu di katalognya: `node katalog/katalog.cjs cari <kata>` (dijalankan di klon YT-Perang), lalu salin dengan jalur yang sama.
