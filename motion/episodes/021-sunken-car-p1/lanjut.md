# 021 "The Sunken Car" Part 1: catatan lanjut (akhir tahap 1, 2 Jan 2027)

**Keadaan 2 Jan 2027: tahap 2 jadi, menunggu penilaian user.** Pratinjau privat https://claude.ai/artifact/NgcD9gnCD5TfrPpEdPTkL7 (slug af979e14-9a96-458a-9355-a2531e72e210; perbarui slug ini, jangan buat baru). Gerbang GAGAL 0, LEMAH 9:
- gerak lambat waktu palu kena rangka cuma 0,7 detik (56,3-57,1)
- pendengar kurang gerak: 20,4 · 24,9 · 30,3 · 37,9 · 40,1 · 65,8 · 77,8 · 81,8

Belum dinilai user: dialog ElevenLabs (1.001 dari 1.300 huruf terpakai), delapan gerak baru, efek suara dan musik. Suara: `sfx.py`, `PLAFON=.85 motion/tools/suara.sh 021-sunken-car-p1`. Lapisan lumpur dipanen ke `motion/kit/kikis-lumpur.js`.

- Naskah `episodes/002-sunken-car/naskah.md` dan aset disetujui user. Dialog dan delapan gerak baru (Kelompok 12) **menunggu penilaian user**.
- Revisi di container baru: PANDUAN §1, `motion/tools/siapkan.sh 021-sunken-car-p1`, `python3 motion/tools/ep-urai.py 021-sunken-car-p1`, ubah `ep.src`, `intip.sh`, gerbang, `simpan.sh`.
- Letak: moncong mobil ke +x. `dm(x,y,z)` = titik bodi ke dunia saat itu; **di `BIDIKAN` pakai `dm0()`**, karena di awal video mobil masih di danau (z −400) dan resep kamera menyimpan titiknya sekali di panggilan pertama.
- Kaca depan dan samping satu mesh `clearglass`, disembunyikan di 17–19 (40,95–50,5) karena memutih.
- Ukuran badan 100%. Dex duduk: kaki ditaruh dengan `pijak()` di ruang kaki, kalau tidak pahanya masuk ke terowongan.
- `cek-tembus` cara ketat: NEMBUS 0. `cek-alur`: cocok. `ukur-ruang`: 13 dari 16 muat; 21, 25, 26 dinilai terhadap pintu yang tertutup, padahal tubuhnya dibungkukkan di videonya. Batas alat tidak diubah.
- Catatan alat: gerak lambat palu 0,7 dtk (patokan 1,5). KAKU di orang yang cuma mendengarkan; badan dan kepalanya diayun lewat `hidup()`, yang tidak ikut dihitung alat.

Belum: detail, efek suara, musik, gerbang, pratinjau (tahap 2).
