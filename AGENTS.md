# Peta repo YT-Mobil (acara *Bolt by Midnight*): baca ini dulu

Cara kerja aset disalin dari YT-Perang (`AGENTS.md` dan `tools/forma/PANDUAN-ASET.md` di sana). Berkas ini ringkasan untuk repo ini.

## 1. Mulai dari mana

| Mau apa | Baca |
|---|---|
| Aturan acara, tokoh tetap, jam, uang | `docs/KONSEP-ACARA.md` |
| Naskah episode | `episodes/<nnn>-<nama>/naskah.md` |
| **Membuat video** (satu Part = satu video = satu sesi) | `motion/PANDUAN.md`, satu-satunya panduan; bahan tiap video di `episodes/<NNN>-…/LEMBAR.md` |
| Bahan yang sudah ada (benda, tokoh, gerak, bunyi) | `docs/PUSTAKA.md` |
| Gerak kru (41 gerak, pakai dulu) | `qa/pustaka/gerak-kru.jpg`, `python3 motion/tools/gerak-kru.py --daftar` |
| Cara bikin aset, langkah demi langkah | `docs/PANDUAN-ASET.md` (ringkas) dan `tools/forma/PANDUAN-ASET.md` (salinan YT-Perang, detail) |
| Aset satu episode: daftar, cek, titik adegan | `qa/eps<nnn>/ASET-<nnn>.md` dan `qa/eps<nnn>/lembar.jpg` |

## 2. Aturan tetap

- Repo publik: jangan commit API key, data pribadi, isi skill berlisensi, program Sculta/Blender, MP4, `output/`, `dist/`, atau `qa/forma/`.
- Tanpa logo, simbol, bendera, atau merek nyata. Tulisan dan angka = lapisan hias di engine, bukan geometri.
- Jangan pakai kredit Tripo atau ElevenLabs tanpa izin pemilik repo.
- Jangan ubah tampilan aset atau tokoh yang sudah disetujui tanpa izin. Versi lain dibuat dengan kunci baru (`dariStok()`).
- Jangan ubah naskah waktu membuat aset; fakta yang bentrok cukup dilaporkan.
- Selalu tunjukkan gambar ke pemilik repo. Jangan bilang "selesai" kalau ada cek yang belum lulus atau gambar yang belum dilihat.
- Push hanya ke branch kerja sendiri. Jangan gabung ke `main` atau buat PR sebelum diminta.

## 3. Aset 3D

Alur (sama dengan YT-Perang):

1. **Daftar benda dari naskah**, baris demi baris. Cek stok dulu (`docs/PUSTAKA.md`, `tools/forma/stok-cerita.mjs`, `stok-alutsista.mjs`). Stok yang disetujui tidak diubah; versi lain lewat kunci baru.
2. **Generator**: satu kit per episode `tools/forma/kit-<nama>.mjs` dengan `pabrikCerita()` dan `tulisCerita()` dari `alat-cerita.mjs`, didaftarkan di `KIT` pada `stok-cerita.mjs`. Kendaraan memakai `buat()` dari `kit-alut-roda.mjs` (jalur kendaraan stok), tetap didaftarkan di `stok-cerita.mjs`. Ukuran nyata, tandai yang perkiraan. Bagian bergerak `r_<id>_…` dengan poros dan batas gerak. Catat titik duduk, berdiri, pegang, kamera (`K.titik`).
3. **Kompilasi satu kunci**: `~/alat-aset/forma eval --strict --scene --out assets/forma/<k>.glb --render qa/forma/<k>.png assets/forma/src/<k>.forma`. **Jangan pakai `tools/forma-build.mjs`**: ia mencocokkan sepotong nama, jadi aset lain bisa ikut terkompilasi dan kehilangan teksturnya.
4. **Cek kedip** `node tools/forma/cek-kedip.mjs <k>`: wajib < 0,5%, target ≤ 0,1%. `--siapa 8` menyebut bagian yang berimpit.
5. **Potret polos** dan lihat sendiri (`node tools/forma/potret.mjs out.jpg --orang 0 --lihat d34,b34,samping,atas <k>`, plus kamera adegan). Betulkan bentuk dulu.
6. **Tekstur**: `KELUAR=<tmp> INTI=1 python3 tools/forma/tanam-tekstur.py <k>`, satu kunci per proses, paling banyak 3 bersamaan. Lalu `python3 tools/forma/massal/urut.py assets/forma <tmp> <k…>`, salin GLB ke `assets/forma/`, `python3 tools/forma/cek-melar.py <k>` (< 1%). Bagian bergerak masuk opsi `lepas` di baris `# lukis`. Kompilasi ulang menghapus tekstur.
7. **Lembar episode**: `python3 tools/forma/lembar-episode.py qa/eps<nnn>/lembar.json qa/eps<nnn>/lembar.jpg`, tanda BARU/STOK. Lihat tiap gambar.
8. **Catatan** `qa/eps<nnn>/ASET-<nnn>.md`: baris naskah → benda → bagian bergerak, hasil cek, yang belum pasti, yang belum ada, titik untuk adegan. Perbarui status di bawah. Commit dan push ke branch sendiri.
9. **Lapor**: lembar gambar, fakta yang bentrok dengan naskah, perkiraan, yang belum dicek. Tunggu penilaian.

Alat dipasang di luar repo: `~/alat-aset` (Sculta `sculta-3d@0.5.1` dan pembungkus `forma`), plus `pip install bpy==5.3.1 numpy pillow`. Langkah pasang: `docs/PANDUAN-ASET.md` §1.

### Status aset

| Kit | Kunci | Status |
|---|---|---|
| `kit-mobil-bengkel.mjs` (000, set tetap) | `garasi-bengkel`, `roda-undian`, `roda-bonus` | **Disetujui pemilik repo (29 Des 2026)**; jangan ubah tampilannya |
| `kit-mobil-sipil.mjs` (001) | `mobil-sedan-87-butut`, `mobil-sedan-87-merah` | **Disetujui pemilik repo (29 Des 2026)**; jangan ubah tampilannya |
| `kit-pizza-p1.mjs` (011) | `jok-balap`, `oven-batu-gas`, `troli-oven`, `karpet-jamuran`, `penyedot-debu`, `genggam-struk-kuning`, `genggam-surat-peringatan`, `genggam-kunci-pas`, `genggam-jepit-aki-merah`, `genggam-jepit-aki-hitam` | **Disetujui pemilik repo (29 Des 2026)**; jangan ubah tampilannya |
| `kit-studio-bolt.mjs` (set tetap mulai 014) | `studio-bolt` (30 × 20 × 8 m, warna tema bisa diganti) | **Disetujui pemilik repo (30 Des 2026)**; jangan ubah tampilannya |
| `kit-pizza-p4.mjs` (014) | `panggung-roda`, `gerai-marv`, `pojok-wawancara`, `ruang-cat`, `lampu-sorot-studio`, `kamera-cctv`, `mobil-sedan-87-bongkar`, `suspensi-belakang`, `dongkrak-lantai`, `jackstand`, `derek-mesin`, `gantungan-oven`, `rangka-bagasi`, `mesin-las`, `genggam-gerinda`, `genggam-stang-las`, `genggam-topeng-las`, `genggam-kunci-momen`, `genggam-botol-semprot`, `genggam-meteran`, `genggam-per-lama`, `genggam-per-tebal` | **Disetujui pemilik repo (30 Des 2026)**; jangan ubah tampilannya |
| `kit-van.mjs` (van panjang, pengganti sedan) | `van-panjang-butut`, `van-panjang-bongkar`, `van-panjang-jadi` | **Disetujui pemilik repo (31 Des 2026)**; jangan ubah tampilannya |
| `kit-studio2.mjs` (studio baru, bentuk C) | `studio-bolt-2` (dalam), `studio-bolt-2-luar` (gedung + halaman) | **Disetujui pemilik repo (31 Des 2026)**; jangan ubah tampilannya |
| `kit-sunken.mjs` (021) | `mobil-sport-karatan`, `mobil-sport-lumpur`, `derek-danau`, `kait-danau`, `mesin-semprot`, `genggam-tongkat-semprot`, `genggam-kunci-mobil-tua`, `genggam-foto-mesin`, `genggam-kapur` | **Disetujui pemilik repo (2 Jan 2027)**; jangan ubah tampilannya |
| Stok salinan YT-Perang | lihat `docs/PUSTAKA.md` | Stok, tidak diubah |

## 4. Video (alur dua tahap YT-Perang)

Disalin dari jalur motion YT-Perang (29 Des 2026), aturannya di `motion/PANDUAN.md`: **tahap 1** rencana sampai bentuk kasar (rencana, cek library, ukur ruang, tulis semua adegan, potret dan cek tembus, simpan), potong memori, **tahap 2** detail sampai pratinjau (detail, potret besar, suara efek, gerbang GAGAL/LEMAH, pratinjau artefak privat). Butuh skill motion-format milik user (dipasang di container, tidak pernah di repo).

- **Nomor video** = episode dua angka + Part: EP001 Part 1 = `011`, Part 2 = `012`, Part 3 = `013`.
- **Suara**: dialog ElevenLabs (kredit, izin user; cadangan Supertonic gratis), satu suara per tokoh (`motion/suara-tokoh.json`), `motion/tools/dialog-gratis.py` → `voice.mp3`, `words.json`, `giliran.json`. Dibuat sebelum sesi video.
- Contoh adegan garasi + empat tokoh: `motion/episodes/uji-garasi/`.

## 5. Tokoh

Resep di `engine/tokoh-acara.js`: `rico`, `lou`, `dex`, `tony` (**disetujui pemilik repo 29 Des 2026**), `marv` (**disetujui 30 Des 2026**); jangan ubah tampilannya. Tony berwajah hidup: kunci `tony-baru` di `engine/tokoh-baru.js` (**disetujui 30 Des 2026**), cara pakainya di `motion/PANDUAN.md` §7. `rico-baru`, `lou-baru`, `dex-baru`, `marv-baru` **disetujui 31 Des 2026**, cara pakainya sama (pembuatnya `tools/tokoh-baru/`); jangan ubah tampilannya. Video baru dengan tokoh `*-baru` wajib memakai kit `sendi` dan rak gerak kru (`motion/pustaka/gerak-kru.json`, **disetujui 1 Jan 2027**; jangan ubah geraknya). Tokoh baru di luar cetakan butuh kredit Tripo: tanya dulu.

## 6. Status per episode

| Episode | Naskah | Aset | Video |
|---|---|---|---|
| 001 The Pizza Car | Draf revisi 2 (3 Part). **Versi baru 8 Part draf 1 menunggu penilaian:** `episodes/001-pizza-car/naskah-8part.md`, pilihannya di `adu-naskah.md` | Part 1 lengkap, Part 2–3 sebagian: `qa/eps001/ASET-001.md`; garasi, roda, mobil, dan benda Part 1 disetujui | 011 (P1): suara versi 6 disetujui (Rico, Lou, Tony ElevenLabs; Dex Supertonic), video tahap 2 jadi, pratinjau menunggu penilaian. 012–013: belum. Rinci: `motion/STATUS-NILAI.md` |
| 001 Part 4 versi PULSE (014 "Thirty-Five Inches"), pengganti versi sedan | `naskah-p4-pulse.md`. Sesudah menonton videonya, user minta fokus ke langkah memasang oven: **`naskah-p4-langkah.md` disetujui 31 Des 2026**, dialognya di `episodes/014-lima-masalah/` **disetujui 31 Des 2026** | Van panjang dan studio baru **disetujui 31 Des 2026** | Dialog ElevenLabs disetujui. Tahap 2 jadi (74 dtk), dinilai user tidak jelas tujuannya, diganti: `motion/episodes/014-tiga-lima-inci/lanjut.md`. Penggantinya "Five Problems": tahap 2 jadi (84,6 dtk), alurnya oke menurut user, tapi kamera, nada suara, dan tangan dibongkar: gaya reality show di semua adegan (dialog lama, tanpa rekam ulang; gerbang GAGAL 0, LEMAH 3). Gerak baru kelima tokoh dan sendi puntir **disetujui 1 Jan 2027** dan sudah dipasang (GAGAL 0, LEMAH 2), digabung ke `main` 1 Jan 2027, pratinjau menunggu penilaian, `motion/episodes/014-lima-masalah/lanjut.md` |
| 001 Part 4 (014) versi lama (sedan), tes produksi | Bagian Part 4 di `naskah-8part.md`, dipilih user 30 Des 2026 | Aset, Marv, dan 28 gerak bengkel **disetujui 30 Des 2026**, sudah digabung | Dialog ElevenLabs, 12 efek, dan musik **disetujui 30 Des 2026**, sudah digabung. Semua gaya kamera dan tulisan layar **disetujui 30 Des 2026**, sudah digabung. Tahap 2 jadi (90 dtk, gerbang GAGAL 0, LEMAH 6), Tony baru sudah dipasang, pratinjau menunggu penilaian: `motion/episodes/014-pizza-car-p4/lanjut.md`. Video di `claude/video-011-pizza-p1`. Pembagian: `episodes/014-pizza-car-p4/LEMBAR.md` |
| 002 The Sunken Car | Part 1 (draf 2) **disetujui user 2 Jan 2027**: `episodes/002-sunken-car/naskah.md` | Part 1 **disetujui 2 Jan 2027**: `qa/eps002/ASET-002.md` | 021 (P1): dialog ElevenLabs dan delapan gerak baru menunggu penilaian. Tahap 2 jadi (86,5 dtk, gerbang GAGAL 0, LEMAH 9), pratinjau menunggu penilaian: `motion/episodes/021-sunken-car-p1/lanjut.md` |

## 7. Susunan folder

| Folder | Isi |
|---|---|
| `assets/forma/` | Benda 3D `.glb`; sumbernya `assets/forma/src/*.forma` (hasil generator, jangan diedit) |
| `assets/tokoh/`, `assets/gerak/`, `assets/bunyi/` | Cetakan tokoh, gerak Tripo, bunyi |
| `engine/` | Tokoh, gerak, dan alat engine |
| `motion/` | Alur video: `PANDUAN.md`, alat (`tools/`), kit adegan (`kit/`), tempat kerja tiap video (`episodes/`) |
| `katalog/` | Daftar pusat bahan: `node katalog/katalog.cjs cari <kata>` |
| `tools/forma/` | Generator, alat cek, tekstur, potret, lembar |
| `episodes/` | Naskah per episode (`001-pizza-car/`) dan bahan per video (`011-pizza-car-p1/`: LEMBAR, dialog, suara) |
| `qa/` | Gambar pustaka (`qa/pustaka/`) dan catatan per episode (`qa/eps<nnn>/`) |
| `docs/` | Konsep acara, pustaka, panduan aset |
