# 011 The Pizza Car P1: catatan lanjut (akhir tahap 1, 29 Des 2026)

Tahap 2 cukup membaca `motion/PANDUAN.md`, berkas ini, dan `rencana.md`. Container baru: PANDUAN §1, `motion/tools/siapkan.sh 011-pizza-car-p1`, `python3 motion/tools/ep-urai.py 011-pizza-car-p1`. Untuk mengukur ruang lagi: `python3 motion/episodes/011-pizza-car-p1/belah.py` dulu (membuat `mobil-belah.glb`).

## Sudah jadi
- 16 adegan 0–66,4 dtk, semua kamera dan gerak, tulisan layar (uang, jam, potongan harga), kartu A/B, papan rencana, subtitle. Tiap adegan sudah dilihat awal dan akhirnya.
- `ukur-ruang` 10/10 muat. `cek-tembus` cara ketat: 0 temuan (NEMBUS 0, TAKSAMPAI 0, KAKU 0). Tangan dekat sudah dilihat.
- Ukuran badan 100%. Tinggi: Lou 1.82, Rico 1.76, Dex 1.74, Tony 1.74, montir1 1.72, montir2 1.76, montir3 1.78.

## Menunggu user
- **Montir latar** (resep di `tentara.json`, tanpa kredit): montir1 perempuan bandana merah baju biru; montir2 topi gelap baju hijau; montir3 helm kuning baju abu-abu. Status: **menunggu penilaian user**.
- **Mobil dibelah di y 0,95 pada adegan 8 dan 10** (atap dan plafon tidak digambar): waktu duduk, puncak kepala Tony jauh melewati plafon (menembus walau posisi duduk diubah-ubah). Aset aslinya tidak diubah; pembelahan dihitung di `ep.src`.

## Belum / detail tahap 2
- Belum dijalankan: suara efek (`suara.sh`), `bangun-pub.py`, `gerbang.sh`.
- 6 `papan`: kapur dan garis lingkaran tidak kelihatan waktu ditulis (di luar bingkai), muka Lou agak ke tepi; lingkarannya baru tampak di potret papan.
- 7 `struk`: jok lama terangkat hanya sekejap (0,3 dtk), jarang terbaca "dicopot".
- 8 `bersih`: karpet dan pembawanya di tepi kanan bingkai.
- 11 `kartuoven`: Dex tertutup bingkai kartu B.
- 13 `dorong`: para pendorong banyak tertutup troli.
- 14 `kabel`: jepit masuk ke balik tepi kap, kutub aki tidak kelihatan.
- 15 `whoomp`: api masih gumpalan terang, perlu bentuk lidah api.
- 4 `surat`: jempol menutupi sedikit tepi bawah cap dan tanda tangan.
- 3 `jam`: roda undian disembunyikan supaya Lou dan jam kelihatan.

## Gerak dan benda yang tidak ada (pengganti yang dipakai)
- Gerak: memutar roda, menarik tali, mengelas, menyedot debu, membawa karpet, menjepit kabel, memasang baut. Semuanya `diam`/`jalan`/`dorong` dengan tangan dipasang ke bendanya.
- Benda: kursi pijat bekas = sofa stok diperkecil; kotak penghangat, obor las, kapur, pijakan = bentuk sederhana di `ep.src`.

## Alat
- `mulai.sh`, `panggang-tokoh.cjs`, `ukur-ruang.cjs`, `intip.sh`, `cek-tembus.cjs`, `simpan.sh`, `ep-urai.py` jalan di repo ini tanpa diubah. Kerangka `ep.src` dan `glb.txt` bawaan `mulai.sh` masih bertema laut YT-Perang: harus diganti seluruhnya.
- `perabot-papan-tulis` membawa tulisan rencana militer bawaan: pasang dengan `hias: false`.
