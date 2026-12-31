# 014 "Five Problems": catatan lanjut (akhir tahap 1, 31 Des 2026)

- Naskah `episodes/001-pizza-car/naskah-p4-langkah.md`, dialog `episodes/014-lima-masalah/`; keduanya disetujui user 31 Des 2026 ("Oke, mulai videonya").
- Revisi di container baru: PANDUAN §1, `motion/tools/siapkan.sh 014-lima-masalah`, `python3 motion/tools/ep-urai.py 014-lima-masalah`, ubah `ep.src`, `intip.sh`, gerbang, `simpan.sh`.
- Letak: moncong van ke +x, `dm(x,y,z)` = titik bodi van ke dunia. Pintu samping dan derek di sisi −z, jendela jualan di sisi +z, mulut oven ke +z. Pintu belakang disembunyikan di semua adegan.
- 13, 16, dan 22 memakai sudut buritan yang mirip supaya beda per lama dan baru bisa dibandingkan: `SAG1` (lama), `SAG2` (baru).
- Kaca van tergabung satu mesh `clearglass`; kaca jendela jualan dibuang menurut letaknya (cari `VAN.sudah`). Menyembunyikan lewat nama `kaca9` tidak berpengaruh.
- Pintu 46 inci = lebar bukaan pintu samping di aset (1,16 m). Oven 54 inci = lebar meja oven di aset (1,36 m).
- `cek-tembus` cara ketat: NEMBUS 0, TAKSAMPAI 0. `cek-alur`: cocok.
- `ukur-ruang`: 3 dari 9 muat. Enam sisanya (2, 24, 28, 30, 31, 32) dinilai tanpa bungkuk dan tanpa kaki yang masuk lubang, padahal di videonya badan dibungkukkan; tangan dan tembusnya diperiksa lewat potret dan `cek-tembus`. Batas alat tidak diubah.
- Kemudi van ada di sisi kanan (aset yang sudah disetujui), padahal ceritanya di Amerika. Cukup dilaporkan.
- `assets/audio/sfx-014.mp3` masih salinan sementara dari video lama; `sfx.py` sendiri dibuat di tahap 2.

## Dikerjakan di tahap 2

1. Orang yang hampir diam: 2 Lou, 5 dan 6 Tony, 10 Dex, 13 dan 16 Lou, 24 Dex, 27 Lou, 30–32 Tony.
2. 23 tangan Lou, 24 tangan kiri, 31 putaran kunci, 10 plat atap terlalu putih.
3. Potret besar dan `--tangan 48`; lihat sendiri lengan yang menembus badan sendiri.
4. Suara efek, gerbang, pratinjau privat.
