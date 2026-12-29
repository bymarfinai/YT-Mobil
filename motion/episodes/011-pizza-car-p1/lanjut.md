# 011 The Pizza Car P1: catatan lanjut (akhir tahap 2, 29 Des 2026)

Pratinjau privat sudah dikirim, menunggu penilaian user. Revisi di container baru: PANDUAN §1, `motion/tools/siapkan.sh 011-pizza-car-p1`, `python3 motion/tools/ep-urai.py 011-pizza-car-p1`, ubah, `intip.sh`, gerbang, `simpan.sh`. Suara: `PLAFON=.88 motion/tools/suara.sh 011-pizza-car-p1` (tanpa PLAFON ada beberapa titik pecah).

## Hasil cek
- Gerbang: GAGAL 0 (7 di putaran pertama, 2 di putaran kedua, 0 di putaran ketiga khusus adegan 10). `cek-tembus` cara ketat: NEMBUS 0, TAKSAMPAI 0.
- Suara: dialog di atas efek median 14,6 dB, 0 dari 68 kata di bawah 0 dB, 0 titik pecah.
- LEMAH 4 (user yang memutuskan): 1 kunci pas berhenti mendadak di depan lensa (5,0); 3 `jam` isinya cuma berubah 6%; 7 struk berhenti mendadak waktu mendarat dan dipungut; 13 oven berhenti mendadak waktu jatuh ke bagasi (54,0).

## Yang diputuskan
- Montir latar (resep di `tentara.json`, tanpa kredit) dan mobil dibelah di y 0,95 pada adegan 8 dan 10: user menjawab "sesuai rekomendasi dan kebutuhan lu", jadi dipakai.
- 14 `kabel`: aki bawaan mobil tertutup sepatbor, jadi dipakai stok `isi-aki` yang ditaruh di atas sepatbor.
- 6 `papan`: kamera pindah ke samping papan (resep `potongan`), bukan `susurLaras`.

## Gerak dan benda yang tidak ada (pengganti yang dipakai)
- Gerak: memutar roda, menarik tali, mengelas, menyedot debu, membawa karpet, menjepit kabel, memasang baut. Semuanya `diam`/`jalan`/`dorong` dengan tangan dipasang ke bendanya.
- Benda: kursi pijat bekas = sofa stok diperkecil; kotak penghangat, obor las, kapur, pijakan = bentuk sederhana di `ep.src`.

## Alat
- Kerangka `ep.src` dan `glb.txt` bawaan `mulai.sh` masih bertema laut YT-Perang: harus diganti seluruhnya. `perabot-papan-tulis` membawa tulisan rencana militer bawaan: pasang dengan `hias: false`.
- Dipanen: `motion/kit/bengkel.js` (lidah api, kolam sprite, mobil dibelah; belum dicoba dari kit), bunyi bengkel di `motion/kit/racikan.py` (dipakai `sfx.py` video ini). Belum dipanen: kartu A/B, jam dan uang di layar.
