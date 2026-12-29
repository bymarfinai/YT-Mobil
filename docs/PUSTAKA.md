# Pustaka aset (salinan dari YT-Perang)

Bahan siap pakai yang disalin dari repo **YT-Perang** (`main`, commit `5882bf6`, 29 Des 2026), supaya Bolt by Midnight tidak mulai dari nol. Isinya benda 3D, tokoh ber-rig dengan muka dan gerak, serta pustaka bunyi.

**Susunan foldernya sengaja sama persis dengan YT-Perang** (`assets/`, `engine/`, `motion/kit/`). Kode tokoh dan bunyi menyebut jalur seperti `assets/tokoh/...` dan `../../assets/bunyi/...`, jadi semuanya jalan tanpa diubah.

Gambar semua benda: [`qa/pustaka/benda.jpg`](../qa/pustaka/benda.jpg). Uji tokoh: [`qa/pustaka/tokoh-uji.png`](../qa/pustaka/tokoh-uji.png). Uji mobil Tony: [`qa/pustaka/mobil-tony-uji.png`](../qa/pustaka/mobil-tony-uji.png).

## Yang sudah diuji di repo ini (29 Des 2026)

- **Tokoh:** lima tokoh stok (mekanik, buruh, insinyur, turis, bapak) dirakit hanya dari salinan di sini, lengkap dengan muka, baju, dan gerak. Berhasil.
- **Mobil Tony:** taksi dengan lampu atap dan garis kotak disembunyikan, catnya diganti merah pudar (butut) dan merah mengkilap (jadi). Berhasil, file aslinya tidak diubah.
- **Bunyi:** kunci jatuh, jam berdetak, api menyala, dan decit dirender jadi WAV. Berhasil (butuh `pip install numpy scipy`).

## Benda 3D (`assets/forma/`, 30 berkas)

Setiap `.glb` punya sumber `.forma` di `assets/forma/src/`. Generatornya ada di YT-Perang (`tools/forma/kit-*.mjs`), dan program kompilasinya (Sculta) tidak ada di repo mana pun.

| Untuk | Kunci | Catatan |
|---|---|---|
| **Mobil Tony** | `kendaraan-taksi` | Sembunyikan `sign`, `signbase`, `signtext`, `checker`, `antenna`; ganti warna material `paint`. Roda: `r_fl/fr/rl/rr_tyre` dan `_hub`, bisa diganti velg |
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

**Urutan memuat:** `three` → `three-gltf` → `gerak-lapis` → `chars` → `muka-tripo` → `ragam-tripo` → `orang-tripo` → `orang-tambahan` → `barang-tangan`.

**Calon tokoh dari stok** (resep di `orang-tripo.js`, tinggal diganti warna atau aksesorinya):

| Tokoh acara | Mulai dari | Kenapa |
|---|---|---|
| Dex | `mekanik` | Overall, lengan digulung, bandana |
| Big Lou | `buruh` | Overall, topi pet, badan besar |
| Montir latar | `buruh`, `mekanik` dengan warna lain | |
| Rico | `turis` | Kemeja bermotif, kacamata hitam, gaya heboh |
| Tony | `bapak` atau `nona`, diganti seragam kurir | |

Untuk meracik tampilannya, pakai halaman **Pabrik karakter** yang sudah kamu terbitkan: <https://claude.ai/artifact/6VovJLXwvhoEXGSMB6kFSN>.

## Gerak (`assets/gerak/tripo/`, 64 klip)

Dipilih yang cocok untuk bengkel dan acara TV. Sisanya (181 klip) ada di YT-Perang dan bisa disalin kapan saja.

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

- **Adegan tetap acara:** roda undian dan roda bonus, kartu A/B, kain penutup, bagian dalam garasi (dinding, jendela yang cahayanya berganti, lampu neon, pintu gulung). `gedung-bengkel-kereta-klasik` hanya tampak luar.
- **Item Part 1:** jok balap, oven batu gas, struk kuning "Sal's Pizza", surat peringatan.
- **Item Part 2:** pipa panas dari mesin ke oven, kantong suspensi angin, kompresor.
- **Item Part 3:** velg hitam (dan krom untuk kartu A), sayap raksasa (dan spoiler kecil), pistol semprot cat.
- **Alat bengkel:** bor, gerinda, alat las, troli, dongkrak.
- **Tokoh:** Rico, Lou, Dex, dan Tony belum diracik. Mulai dari tabel calon tokoh di atas.

## Aturan dan lisensi

- **Tokoh dan gerak Tripo** dibuat dengan Tripo AI dari akun pemilik repo (lihat `assets/tokoh/CREDITS.md`).
- **Benda `.forma`/`.glb`** buatan sendiri lewat generator YT-Perang. Tanpa logo atau merek asli; jangan ditambah.
- **Bunyi** sintetis buatan sendiri. `assets/bunyi/orang.npz` adalah ucapan dari Kokoro (narator gratis) yang dikaburkan sampai katanya tidak jelas.
- **Tidak disalin:** skill motion-format (berlisensi, tidak boleh masuk repo), program Sculta, aset pihak ketiga Polyfork, mocap CMU, dan stok alutsista.
- Benda yang di YT-Perang berstatus "disetujui user" (`kaleng-cat-42`, `jam-dinding-selam-43`, barang genggam): ubah warna atau sembunyikan bagian saat dirender saja, file aslinya jangan diubah.
- Kalau butuh bahan lain dari YT-Perang, cari dulu di katalognya: `node katalog/katalog.cjs cari <kata>` (dijalankan di klon YT-Perang), lalu salin dengan jalur yang sama.
