# uji-kamera · uji gaya kamera, bukan video

Dibuat 30 Des 2026 untuk 014: enam resep kamera reality show, timelapse, slow motion, dan tulisan layar (`layar-acara`). 56,5 detik, tanpa suara, memakai garasi, mobil, dan tokoh stok. Derek dan pelat baut cuma pengganti bentuk sederhana. **Menunggu penilaian user.** Penjelasan: `episodes/014-pizza-car-p4/KAMERA.md`.

| Detik | Gaya |
|---|---|
| 0 | drone masuk pintu |
| 7 | dipanggul mengikuti orang jalan |
| 13 | zoom mendadak |
| 17 | CCTV |
| 22,5 · 24,2 · 28,6 | timelapse: mencopot roda · menggerinda · mengelas |
| 25,9 | lompatan waktu: matahari terbenam |
| 30,5 · 35,5 | menempel di kait derek · di kunci pas |
| 39,5 | wawancara |
| 44,5 | slow motion (46–48,2) |
| 50 | drone naik ke atap |

Putaran 2 (30 Des 2026): drone dihaluskan dan timelapse diganti sesuai masukan user. Merakit ulang butuh tiga barang genggam dari `claude/014-aset` dan tiga klip kerja dari `claude/014-gerak` (daftarnya di `KAMERA.md`), jadi gabungkan branch itu dulu.

Merakit ulang (sesudah `motion/tools/siap-alat.sh`):
```
mkdir -p output/mf/uji-kamera && cp motion/episodes/uji-kamera/ep.src output/mf/uji-kamera/ && echo 'window.KATA=[];' > output/mf/uji-kamera/kata.js
NODE_PATH=$(npm root -g) node tools/tripo/panggang-tokoh.cjs uji-kamera
python3 motion/tools/ep-rakit.py uji-kamera && motion/tools/intip.sh uji-kamera "1,7,13,17,24" --tanpa-rakit
```
