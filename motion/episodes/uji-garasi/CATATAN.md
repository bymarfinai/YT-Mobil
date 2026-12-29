# uji-garasi · uji alat, bukan video

Dibuat 29 Des 2026 untuk membuktikan alur dua tahap YT-Perang jalan di repo ini: garasi, mobil rongsok, roda undian, jam, papan, dan Rico/Lou/Dex/Tony dari `engine/tokoh-acara.js`, 6 detik, tanpa suara.
Tidak bernomor, jadi pemeriksa otomatis (`cek-resep.py`, `aturan.py`) melewatinya. Kodenya contoh menaruh garasi dan tokoh untuk sesi video (`ep.src`).

Merakit ulang (sesudah `motion/tools/siap-alat.sh`):
```
mkdir -p output/mf/uji-garasi && cp motion/episodes/uji-garasi/ep.src output/mf/uji-garasi/ && echo 'window.KATA=[];' > output/mf/uji-garasi/kata.js
NODE_PATH=$(npm root -g) node tools/tripo/panggang-tokoh.cjs uji-garasi
python3 motion/tools/ep-rakit.py uji-garasi && motion/tools/intip.sh uji-garasi "1,4.5" --tanpa-rakit --besar
```
