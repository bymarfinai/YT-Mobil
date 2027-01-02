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
- **Contoh gaya baru:** 50,2-60,35 dtk (berat, turun, mendarat, tahan, awal baut) dengan musik, hening sebelum "It's holding", sorak. NEMBUS 0 di lima adegan itu. **Dipilih user (31 Des 2026): "Pakai tanpa rekam"**, jadi gaya ini untuk semua adegan dan dialognya tetap rekaman lama.
- **Suara:** nada tengah Rico meloncat 101-317 Hz antar kalimat; Lou datar di "That was the floor", "Five problems", "It's holding" (rentang 6-7 seminada, yang lain 11-24). User memilih tidak merekam ulang.

## Gaya reality show di semua adegan (31 Des 2026)

- Campuran `diam` + `bicara_tangan` di `P0` dibuang. Orang yang bicara atau bereaksi memakai `G()`; `raih()`/`pegang()` hanya untuk tangan yang benar-benar menyentuh benda (dan lima jari Lou). Tambahan klip: lipat, geleng, kaget, keluh.
- Tiap adegan bicara dipotong ke reaksi kru; muka yang bicara selalu terlihat. "Light it!" sekarang dari dalam jendela van, menghadap Dex. Reaksi Lou disisipkan di antara "So..." dan "we drive it?".
- Resep yang disetujui tetap dipakai di 1, 2, 3, 6, 7, 10, 11, 12, 14, 15, 17, 18, 19, 21, 24, 25, 27, 28, 29, 30, 31, 32; sisanya `panggul()`. Angka resep tidak diubah.
- Musik (rekaman `motion/musik` yang disetujui) sekarang di hampir semua babak, putus sebelum hentakan; sapuan di tiap potongan baru.
- `panggul()` dan `G()` ada di scene.ed; kalau gaya ini disetujui, pindahkan ke kit.
- Gerbang: GAGAL 0, LEMAH 3 (2 Lou hampir diam 1,9 dtk; 24 mirip adegan sebelumnya; 31 cuma lampu dasbor yang berubah). NEMBUS 0. 48 potongan tangan dan gambar pertama tiap potongan baru sudah dilihat.
- Suara: dialog di atas efek median 13,4 dB, 2 kata tertutup sedikit ("It" 7,1 dan "the" 51,5), -12,1 LUFS. Diperiksa lewat angka, belum didengar.
- Artefak yang sama sudah diperbarui, **menunggu penilaian user**. Data tokoh 42 MB dibagi dua berkas (`tentara-data-2.js`).

## Penilaian user (31 Des 2026): tinggal gerakan Lou dan Dex
- "masalahnya tinggal di gerakan sih, terutama gerakan si kakek, dan mas2 baju oren itu masih banyak yg off."
- Sebab: pose duduk Lou beku lalu digeser turun, lompatan Dex dihitung rumus, tangan ditempelkan ke alat sementara badan diam.
- Usul user: gambar contoh pose dibuat lewat ChatGPT di Chrome, lalu ditiru di sesi baru. Dua contoh dulu: `lou_duduk_tepi` dan `dex_lompat_uji`, diracik tanpa kredit di branch `claude/014-gerak-lou-dex`. Sesudah disetujui baru gerak lain; pemasangan ke video dikerjakan di sini.

## Gerak baru terpasang (1 Jan 2027, branch `claude/014-gerak-lou-dex`)
- User menyetujui semua gerak baru Rico, Lou, Dex, Tony, Marv, dan sendi puntir ("Setuju semua"), lalu: "ini nnti akan jd pustaka sih tp srg terapkan dl ke eps ini". Dipasang di sini dulu, lalu masuk pustaka di hari yang sama ("semua assetnya masukin pustaka"): `docs/PUSTAKA.md`. Adegan ini sekarang memakai kit `kru` untuk `panggul()` dan `pudar()`; 10 potret sama persis dengan sebelumnya.
- Yang berubah: klip di `tentara.json`, letak orang, sembilan kamera bergeser sedikit, pijakan rendah di jendela (kenop), lembar atap mulai dari 2,42, kit `sendi` dinyalakan di `scene.ed`. Dialog, efek suara, dan aset tidak diubah. Daftar klip: `docs/GERAK-3D.md` Kelompok 10 dan 11.
- Cek: gerbang GAGAL 0, LEMAH 2 (24 mirip adegan sebelumnya; 31 cuma lampu dasbor yang berubah). 2.539 frame identik dengan salinan uji yang disetujui. Batas sendi: bersih kecuali Tony (sorak, bahu kanan +24°; pergelangan sekejap di 76,3 dan 81,3; kaki di bawah setir, tidak terlihat).
- Pratinjau privat baru: https://claude.ai/artifact/Ue6Uj2rFCBVP3gsf6usiAY. Versi sebelumnya tetap di tautan lama untuk dibandingkan.
- Digabung ke `main` 1 Jan 2027 atas permintaan user, bersama isi `claude/video-011-pizza-p1`. Lanjutkan dari `main`.

## Penilaian user (2 Jan 2027): video oke, disimpan dulu
- "yaa menurut gua video nya udh okk sih tapi tuh yaa masih perlu di revine lagi naskahnya. tapi yauda simpen dulu aja"
- Jadi gerak, kamera, dan gambarnya dikunci. Yang terbuka cuma naskah; user belum menyebut bagian mana. Tanya dulu sebelum mengubah apa pun.
- Naskah berubah = dialog direkam ulang (kredit ElevenLabs, izin user dulu) dan waktu adegan yang kena bergeser, jadi adegan itu dipotret dan diperiksa ulang.
