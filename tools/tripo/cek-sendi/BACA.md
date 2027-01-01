# Cek sendi tiap frame (014)

1. `node tools/tripo/cek-sendi/rekam.cjs <EP> <keluar.json> 4 30`: rekam letak dan putaran semua tulang di adegan jadi, 30 frame per detik (± 35 dtk).
2. `python3 tools/tripo/cek-sendi/lapor.py <json> dex,lou`: sendi yang melewati batas orang sungguhan, per rentang waktu. Kosong = bersih.
3. `python3 tools/tripo/cek-sendi/puntir.py <json> dex,lou`: lengan yang kulitnya terpuntir berlebihan. Kosong = bersih.
4. `python3 tools/tripo/cek-sendi/sentak.py <json> dex,lou`: sentakan satu frame dan kaki bergeser.

Lulus angka belum cukup: lihat lengannya dari dekat juga. Lengan yang lolos batas sendi masih bisa kelihatan diperas.
`pasang-014.py` memasang semua gerak baru ke salinan uji `014-uji-gerak` (letak, waktu, kamera); itu contekan untuk memasangnya ke `014-lima-masalah`.
