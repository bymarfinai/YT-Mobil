# Bolt by Midnight

Reality show modifikasi mobil, seluruh dunianya 3D. Setiap episode punya satu tamu dengan mobil yang punya cerita, dan bengkel harus menyelesaikan modifikasinya dalam tiga hari kerja. Setiap hari kerja berakhir tepat tengah malam. Dialog dalam bahasa Inggris.

Satu episode dibagi jadi **3 Part** (3 video, ±60 detik per video), satu Part untuk satu hari kerja.

## Struktur repo

```
README.md               ← halaman ini
EPISODES.md             ← daftar episode dan statusnya
docs/
  KONSEP-ACARA.md       ← aturan acara: nama, tokoh tetap, formula PULSE, jam, cahaya, uang, aset tetap
  PUSTAKA.md            ← daftar aset siap pakai (salinan dari YT-Perang), cara pakai, yang belum ada
  PANDUAN-ASET.md       ← cara bikin aset baru: mobil kelas A, benda, tokoh; pasang alat
assets/
  forma/                ← 35 benda 3D (.glb) + sumber .forma: garasi, roda undian & bonus, mobil Tony, mesin, perabot bengkel, alat
  tokoh/                ← cetakan tokoh ber-rig dan peta mukanya
  gerak/                ← 181 gerak Tripo, 17 gerak dasar, gerak bersenjata
  bunyi/                ← bank suara orang (dikaburkan) untuk pustaka bunyi
engine/                 ← Three.js + kode tokoh (rig, muka, resep pakaian, barang di tangan); tokoh-acara.js = Rico, Lou, Dex, Tony
motion/kit/             ← pustaka bunyi sintetis (Python) + forma.js (bahan 3D di engine)
tools/
  forma/                ← generator benda dan mobil, kompilasi, tanam tekstur, cek, potret
  tripo/                ← alat tokoh dan gerak Tripo (galeri, cek rig, uji gerak)
  tokoh/                ← pratinjau tokoh acara
qa/pustaka/             ← gambar katalog benda, mobil Tony, tokoh acara
episodes/
  001-pizza-car/
    naskah.md           ← naskah Part 1–3, aset khusus episode, catatan
```

## Episode baru

1. Buat folder `episodes/NNN-slug/` (nomor tiga digit, slug huruf kecil pakai tanda hubung), misalnya `episodes/002-taxi-van/`.
2. Tulis `naskah.md` dengan susunan yang sama seperti [`episodes/001-pizza-car/naskah.md`](episodes/001-pizza-car/naskah.md).
3. Ikuti aturan di [`docs/KONSEP-ACARA.md`](docs/KONSEP-ACARA.md). Tamu, mobil, item, dan cerita harus beda dari episode lain.
4. Tambahkan barisnya di [`EPISODES.md`](EPISODES.md).
