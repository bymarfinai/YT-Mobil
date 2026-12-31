# 014 "Five Problems": catatan lanjut (akhir tahap 2, 31 Des 2026)

- Naskah `episodes/001-pizza-car/naskah-p4-langkah.md`, dialog `episodes/014-lima-masalah/`; keduanya disetujui user 31 Des 2026 ("Oke, mulai videonya").
- Revisi di container baru: PANDUAN §1, `motion/tools/siapkan.sh 014-lima-masalah`, `python3 motion/tools/ep-urai.py 014-lima-masalah`, ubah `ep.src`, `intip.sh`, gerbang, `simpan.sh`.
- Letak: moncong van ke +x, `dm(x,y,z)` = titik bodi van ke dunia. Pintu samping dan derek di sisi −z, jendela jualan di sisi +z, mulut oven ke +z. Pintu belakang disembunyikan di semua adegan.
- 13, 16, dan 22 memakai sudut buritan yang mirip supaya beda per lama dan baru bisa dibandingkan: `SAG1` (lama), `SAG2` (baru).
- Kaca van tergabung satu mesh `clearglass`; kaca jendela jualan dibuang menurut letaknya (cari `VAN.sudah`). Menyembunyikan lewat nama `kaca9` tidak berpengaruh.
- Pintu 46 inci = lebar bukaan pintu samping di aset (1,16 m). Oven 54 inci = lebar meja oven di aset (1,36 m).
- `cek-tembus` cara ketat: NEMBUS 0, TAKSAMPAI 0. `cek-alur`: cocok.
- `ukur-ruang`: 3 dari 9 muat. Enam sisanya (2, 24, 28, 30, 31, 32) dinilai tanpa bungkuk dan tanpa kaki yang masuk lubang, padahal di videonya badan dibungkukkan; tangan dan tembusnya diperiksa lewat potret dan `cek-tembus`. Batas alat tidak diubah.
- Kemudi van ada di sisi kanan (aset yang sudah disetujui), padahal ceritanya di Amerika. Cukup dilaporkan.
- Suara efek: `sfx.py`, rakit dengan `PLAFON=.85 motion/tools/suara.sh 014-lima-masalah`. Dialog di atas efek median 15,1 dB, tidak ada yang pecah.

## Hasil tahap 2

- Pratinjau privat: https://claude.ai/artifact/DXyx3icQFdrZhRAcZsoa6q. Gerbang: GAGAL 0, LEMAH 14. NEMBUS 0. Menunggu penilaian user.
- LEMAH: cuma kamera yang gerak (3, 4, 12, 14, 24, 26, 29, 31); awal mirip akhir (7, 16, 30; 16 disengaja, van memang tidak ambles lagi); orang hampir diam (10, 23, 31).
- Alat dibetulkan: `cek-lemah.cjs` membaca arah muka dari sumbu +z tulang kepala, padahal di tokoh `*-baru` sumbu itu menghadap ke belakang, jadi yang diukur rambut. Sekarang arahnya dari pose ikat (telapak ke jari kaki). Batas 16% tidak diubah. Sesudah dibetulkan, muka tergelap 33% (10 gerinda); angka MUKA GELAP video lama yang memakai tokoh `*-baru` belum diukur ulang.
- 15,0–15,6 dtk gambar kabur sekejap: bawaan resep `panggulZoom` yang disetujui, tidak diubah.
- Plat tipis di `rangkabaru` dibuang di video (bukan di aset) supaya rangkanya terlihat sama waktu turun dan sesudah mendarat.
- Dipanen: `motion/kit/van-bolt.js` (poros van, kunci kontak berputar, buang kaca), `coret_daftar`, `nada_masalah`, `musik_potong` di `racikan.py`.
- Potret awal dan akhir 32 adegan serta 48 potongan tangan sudah dilihat; suaranya baru diperiksa lewat angka, belum didengar.

## Penilaian user atas tahap 2 (31 Des 2026)

"alurnya udh ok, cuma untuk pengambilan kamera, nada suara nya beberapa, gerakan tangan (ini banyak banget yg off). keseruannya hilang jadinya. kaya bukan reality show tapi kaya org ke bengkel biasa."

- **Sebab tangan:** `P0` mencampur `diam` dengan `bicara_tangan` 14-60% di semua orang yang berdiri, jadi tangan menggantung di tengah. Gantinya `G()`: satu gerak asli utuh, tanpa campuran. Klip baru di `tentara.json`: atas, pinggang, pikir, tuntun, takut, angkat, tunjuk, menang, tepuk, tawa, santai.
- **Sebab kamera:** satu gambar diam per kalimat, momen puncak tanpa muka. Gantinya `panggul()` (dipanggul, lensa menyentak ke muka) dan potongan 0,5-1 dtk ke reaksi kru.
- **Contoh gaya baru:** 50,2-60,35 dtk (berat, turun, mendarat, tahan, awal baut) dengan musik, hening sebelum "It's holding", sorak. NEMBUS 0 di lima adegan itu. **Menunggu penilaian user.** Adegan lain masih gaya lama, gerbang belum dijalankan lagi, dan artefak pratinjau masih versi tahap 2 lama.
- **Suara:** nada tengah Rico meloncat 101-317 Hz antar kalimat; Lou datar di "That was the floor", "Five problems", "It's holding" (rentang 6-7 seminada, yang lain 11-24). Rekam ulang butuh izin kredit.
