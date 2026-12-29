# Peta repo YT-Mobil (acara *Bolt by Midnight*): baca ini dulu

Cara kerja aset disalin dari YT-Perang (`AGENTS.md` dan `tools/forma/PANDUAN-ASET.md` di sana). Berkas ini ringkasan untuk repo ini.

## 1. Mulai dari mana

| Mau apa | Baca |
|---|---|
| Aturan acara, tokoh tetap, jam, uang | `docs/KONSEP-ACARA.md` |
| Naskah episode | `episodes/<nnn>-<nama>/naskah.md` |
| Bahan yang sudah ada (benda, tokoh, gerak, bunyi) | `docs/PUSTAKA.md` |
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
| `kit-mobil-bengkel.mjs` (000, set tetap) | `garasi-bengkel`, `roda-undian`, `roda-bonus` | Menunggu penilaian user |
| `kit-mobil-sipil.mjs` (001) | `mobil-sedan-87-butut`, `mobil-sedan-87-merah` | Menunggu penilaian user |
| Stok salinan YT-Perang | lihat `docs/PUSTAKA.md` | Stok, tidak diubah |

## 4. Tokoh

Resep di `engine/tokoh-acara.js`: `rico`, `lou`, `dex`, `tony`. **Disetujui pemilik repo (29 Des 2026)**; jangan ubah tampilannya. Tokoh baru di luar cetakan butuh kredit Tripo: tanya dulu.

## 5. Status per episode

| Episode | Naskah | Aset | Video |
|---|---|---|---|
| 001 The Pizza Car | Draf revisi 2 | Sebagian: `qa/eps001/ASET-001.md`; menunggu penilaian user | Storyboard ditunda |

## 6. Susunan folder

| Folder | Isi |
|---|---|
| `assets/forma/` | Benda 3D `.glb`; sumbernya `assets/forma/src/*.forma` (hasil generator, jangan diedit) |
| `assets/tokoh/`, `assets/gerak/`, `assets/bunyi/` | Cetakan tokoh, gerak Tripo, bunyi |
| `engine/`, `motion/kit/` | Engine adegan dan alat bantu |
| `tools/forma/` | Generator, alat cek, tekstur, potret, lembar |
| `episodes/` | Naskah per episode |
| `qa/` | Gambar pustaka (`qa/pustaka/`) dan catatan per episode (`qa/eps<nnn>/`) |
| `docs/` | Konsep acara, pustaka, panduan aset |
