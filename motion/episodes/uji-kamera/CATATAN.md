# uji-kamera · uji gaya kamera, bukan video

Dibuat 30 Des 2026 untuk 014: enam resep kamera reality show, timelapse, slow motion, dan tulisan layar (`layar-acara`). 52 detik, tanpa suara, memakai garasi, mobil, dan tokoh stok. Derek dan pelat baut cuma pengganti bentuk sederhana. **Menunggu penilaian user.** Penjelasan: `episodes/014-pizza-car-p4/KAMERA.md`.

| Detik | Gaya |
|---|---|
| 0 | drone masuk pintu |
| 5,5 | dipanggul mengikuti orang jalan |
| 11,5 | zoom mendadak |
| 15,5 | CCTV |
| 21 | timelapse |
| 27 · 32 | menempel di kait derek · di kunci pas |
| 36 | wawancara |
| 41 | slow motion (42,5–44,7) |
| 46,5 | drone naik ke atap |

Merakit ulang (sesudah `motion/tools/siap-alat.sh`):
```
mkdir -p output/mf/uji-kamera && cp motion/episodes/uji-kamera/ep.src output/mf/uji-kamera/ && echo 'window.KATA=[];' > output/mf/uji-kamera/kata.js
NODE_PATH=$(npm root -g) node tools/tripo/panggang-tokoh.cjs uji-kamera
python3 motion/tools/ep-rakit.py uji-kamera && motion/tools/intip.sh uji-kamera "1,7,13,17,24" --tanpa-rakit
```
