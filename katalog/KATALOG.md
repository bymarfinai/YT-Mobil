# Daftar pusat bahan Bolt by Midnight

Dibuat otomatis oleh `katalog/katalog.cjs` (isi sampai 2026-12-29), dari 2 cabang. **Jangan diedit tangan**; kalau bentrok saat digabung, jalankan ulang programnya.

**Cari dulu sebelum membuat sudut kamera, suasana, gerak, atau benda** (Indonesia atau Inggris, ikut mencari di semua cabang):
```
node katalog/katalog.cjs cari kapal selam
node katalog/katalog.cjs cari --jenis kamera torpedo
node katalog/katalog.cjs cari --jenis suasana malam laut
node katalog/katalog.cjs cek          # usul perapihan
```

Nilai resep: dari `motion/resep/asal.json` (adegan 039–053 yang memakai resep itu) dan `skor.json` juri (S = sudut, E = baru, 0–2). Penilaian user (0–2: 2 = adegan yang dipilih user atau episode contoh 039/041/042) dihitung dua kali lebih berat: gabungan = (2 × user + S) / 3.

| Jenis | Di main | Hanya di cabang |
|---|---|---|
| [Resep kamera (sudut khas)](#resep-kamera-sudut-khas) | 0 | 21 |
| [Resep suasana (cahaya, cuaca, warna, bunyi latar)](#resep-suasana-cahaya-cuaca-warna-bunyi-latar) | 0 | 25 |
| [Benda 3D (GLB)](#benda-3d-glb) | 0 | 34 |
| [Komponen interior (isi-*)](#komponen-interior-isi) | 0 | 3 |
| [Tokoh dan karakter stok](#tokoh-dan-karakter-stok) | 0 | 51 |
| [Pasukan perang](#pasukan-perang) | 0 | 28 |
| [Tentara racikan episode](#tentara-racikan-episode) | 0 | 4 |
| [Barang di tangan](#barang-di-tangan) | 0 | 46 |
| [Gerak (PUSTAKA-GERAK.md)](#gerak-pustaka-gerak-md) | 0 | 225 |
| [Kit dunia dan efek (motion/kit)](#kit-dunia-dan-efek-motion-kit) | 0 | 67 |
| [Efek suara (suara.py)](#efek-suara-suara-py) | 0 | 170 |
| [Tekstur hasil hitungan sendiri](#tekstur-hasil-hitungan-sendiri) | 0 | 8 |
| [Alat](#alat) | 0 | 66 |

## Baru di cabang, belum di main

Sudah dibuat sesi lain tapi belum digabung. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.

| Jenis | Nama | Kunci | Letak | Cabang |
|---|---|---|---|---|
| alat | RESEP KAMERA: sudut khas 039–053 jadi fungsi siap pakai (seri Opa Jenderal) | `resep-kamera.js` | `motion/kit/resep-kamera.js` | claude/lucid-hypatia-imnhgj |
| alat | RESEP SUASANA: satu nama untuk cahaya, langit, kabut, laut, cuaca, dan bunyi la… | `resep-suasana.js` | `motion/kit/resep-suasana.js` | claude/lucid-hypatia-imnhgj |
| alat | Angkanya petunjuk mencari masalah, BUKAN target: yang menentukan motion/PANDUAN… | `motion/tools/cek-bidikan.cjs` | `motion/tools/cek-bidikan.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Apakah episode ini dibuat sebelum aturan sekarang? Daftarnya cuma di motion/epi… | `motion/tools/aturan.py` | `motion/tools/aturan.py` | claude/lucid-hypatia-imnhgj |
| alat | Bank suara py | `motion/tools/bank-suara.py` | `motion/tools/bank-suara.py` | claude/lucid-hypatia-imnhgj |
| alat | Batas lemah py | `motion/tools/batas-lemah.py` | `motion/tools/batas-lemah.py` | claude/lucid-hypatia-imnhgj |
| alat | Bundel GLB Forma untuk satu folder kerja motion-format (badan statis aset seri,… | `motion/tools/glb-data.py` | `motion/tools/glb-data.py` | claude/lucid-hypatia-imnhgj |
| alat | Cek alur py | `motion/tools/cek-alur.py` | `motion/tools/cek-alur.py` | claude/lucid-hypatia-imnhgj |
| alat | Cek campur py | `motion/tools/cek-campur.py` | `motion/tools/cek-campur.py` | claude/lucid-hypatia-imnhgj |
| alat | Cek GERAK satu episode motion (bukan potret diam): benda yang berhenti mendadak… | `motion/tools/cek-gerak.cjs` | `motion/tools/cek-gerak.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Cek lemah cjs | `motion/tools/cek-lemah.cjs` | `motion/tools/cek-lemah.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Cek orang cjs | `motion/tools/cek-orang.cjs` | `motion/tools/cek-orang.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Cek ORANG satu episode motion: badan nembus benda, dua orang bertumpuk, orang k… | `motion/tools/cek-tembus.cjs` | `motion/tools/cek-tembus.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Cek panen py | `motion/tools/cek-panen.py` | `motion/tools/cek-panen.py` | claude/lucid-hypatia-imnhgj |
| alat | Cek pub cjs | `motion/tools/cek-pub.cjs` | `motion/tools/cek-pub.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Cek resep py | `motion/tools/cek-resep.py` | `motion/tools/cek-resep.py` | claude/lucid-hypatia-imnhgj |
| alat | Cek titik cjs | `motion/tools/cek-titik.cjs` | `motion/tools/cek-titik.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Cocokkan waktu tiap kata dari VO yang naskahnya sudah pasti → episodes/<EP>/wor… | `motion/tools/sejajar-vo.py` | `motion/tools/sejajar-vo.py` | claude/lucid-hypatia-imnhgj |
| alat | Data ep py | `motion/tools/data-ep.py` | `motion/tools/data-ep.py` | claude/lucid-hypatia-imnhgj |
| alat | Dialog gratis py | `motion/tools/dialog-gratis.py` | `motion/tools/dialog-gratis.py` | claude/lucid-hypatia-imnhgj |
| alat | Gerbang py | `motion/tools/gerbang.py` | `motion/tools/gerbang.py` | claude/lucid-hypatia-imnhgj |
| alat | Gerbang sebelum pratinjau ditunjukkan ke user: semua cek dijalankan, hasilnya d… | `motion/tools/gerbang.sh` | `motion/tools/gerbang.sh` | claude/lucid-hypatia-imnhgj |
| alat | Hitung tekstur alam untuk motion/kit/alam.js → assets/alam/ (ubin berulang, sem… | `motion/tools/panggang-alam.py` | `motion/tools/panggang-alam.py` | claude/lucid-hypatia-imnhgj |
| alat | Juri py | `motion/tools/juri.py` | `motion/tools/juri.py` | claude/lucid-hypatia-imnhgj |
| alat | Kebalikan ep-rakit.py: ambil lagi ep.src dari scene.html (dipakai saat merevisi… | `motion/tools/ep-urai.py` | `motion/tools/ep-urai.py` | claude/lucid-hypatia-imnhgj |
| alat | Kit bersama di dalam scene.html tanpa menyalinnya ke resep episode. | `motion/tools/kit-sisip.py` | `motion/tools/kit-sisip.py` | claude/lucid-hypatia-imnhgj |
| alat | Kuatkan SFX hasil motion/tools/sfx.mjs supaya bom dan tembakan terdengar heboh … | `motion/tools/sfx-heboh.sh` | `motion/tools/sfx-heboh.sh` | claude/lucid-hypatia-imnhgj |
| alat | Lembar untuk JURI (tes bisu, motion/PANDUAN.md §12): tiap adegan 3 gambar (awal… | `motion/tools/lembar-juri.cjs` | `motion/tools/lembar-juri.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Mulai adegan episode baru: kerangka jalan (laut, kapal, jam, gerak lambat, leda… | `motion/tools/mulai.sh` | `motion/tools/mulai.sh` | claude/lucid-hypatia-imnhgj |
| alat | Narator, subtitle, dan gambar harus mulai bersamaan: python3 motion/tools/cek-v… | `motion/tools/cek-vo.py` | `motion/tools/cek-vo.py` | claude/lucid-hypatia-imnhgj |
| alat | Panggang awan 3D dan ubin laut jadi gambar, supaya pratinjau ringan (kit motion… | `motion/tools/panggang-langit.py` | `motion/tools/panggang-langit.py` | claude/lucid-hypatia-imnhgj |
| alat | Pasang pustaka gerak CozyClay (assets/gerak/*.json, data hasil panggang) ke fol… | `motion/tools/gerak-lib.py` | `motion/tools/gerak-lib.py` | claude/lucid-hypatia-imnhgj |
| alat | Pasang semua kebutuhan jalur B di container baru (sekitar 1–2 menit), di luar r… | `motion/tools/siap-alat.sh` | `motion/tools/siap-alat.sh` | claude/lucid-hypatia-imnhgj |
| alat | Pembungkus Chromium untuk container cloud Claude Code (tanpa GPU, root): dipaka… | `motion/tools/chrome-cloud.sh` | `motion/tools/chrome-cloud.sh` | claude/lucid-hypatia-imnhgj |
| alat | Pola 9 py | `motion/tools/pola-9.py` | `motion/tools/pola-9.py` | claude/lucid-hypatia-imnhgj |
| alat | Potret cepat beberapa detik sekaligus. Dipanggil intip.sh; argumen: <EP> <folde… | `motion/tools/intip.cjs` | `motion/tools/intip.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Pustaka gerak py | `motion/tools/pustaka-gerak.py` | `motion/tools/pustaka-gerak.py` | claude/lucid-hypatia-imnhgj |
| alat | Rakit adegan uji aset (motion/arsip/SERAH-TERIMA.md §5 tahap A) dari adegan epi… | `motion/tools/uji-aset.sh` | `motion/tools/uji-aset.sh` | claude/lucid-hypatia-imnhgj |
| alat | Rakit lalu potret banyak detik sekaligus jadi SATU lembar (sekitar setengah men… | `motion/tools/intip.sh` | `motion/tools/intip.sh` | claude/lucid-hypatia-imnhgj |
| alat | Rakit pratinjau mandiri satu file (untuk artefak claude.ai) dari folder kerja m… | `motion/tools/bangun-pub.py` | `motion/tools/bangun-pub.py` | claude/lucid-hypatia-imnhgj |
| alat | Rakit scene.html episode baru dari sumber episode (ep.src) + kerangka seri. | `motion/tools/ep-rakit.py` | `motion/tools/ep-rakit.py` | claude/lucid-hypatia-imnhgj |
| alat | Rakit ulang folder kerja motion-format satu episode dari repo ini + skill yang … | `motion/tools/siapkan.sh` | `motion/tools/siapkan.sh` | claude/lucid-hypatia-imnhgj |
| alat | Render mp4 py | `motion/tools/render-mp4.py` | `motion/tools/render-mp4.py` | claude/lucid-hypatia-imnhgj |
| alat | Render SFX + ambience satu episode (synth seri engine/sfx.js) ke WAV. | `motion/tools/sfx.mjs` | `motion/tools/sfx.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Seluruh rantai suara sekali jalan: sfx.py → heboh → naik → cek narator (volume … | `motion/tools/suara.sh` | `motion/tools/suara.sh` | claude/lucid-hypatia-imnhgj |
| alat | Sfx naik py | `motion/tools/sfx-naik.py` | `motion/tools/sfx-naik.py` | claude/lucid-hypatia-imnhgj |
| alat | Simpan hasil kerja satu episode dari output/mf/<EP> ke motion/episodes/<EP> (sc… | `motion/tools/simpan.sh` | `motion/tools/simpan.sh` | claude/lucid-hypatia-imnhgj |
| alat | Terapkan / buat resep perubahan (format `diff -e`) terhadap template resep skil… | `motion/tools/edpatch.py` | `motion/tools/edpatch.py` | claude/lucid-hypatia-imnhgj |
| alat | Titik mjs | `motion/tools/titik.mjs` | `motion/tools/titik.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Uji medan cjs | `motion/tools/uji-medan.cjs` | `motion/tools/uji-medan.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Ukur gerak cjs | `motion/tools/ukur-gerak.cjs` | `motion/tools/ukur-gerak.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Ukur ruang cjs | `motion/tools/ukur-ruang.cjs` | `motion/tools/ukur-ruang.cjs` | claude/lucid-hypatia-imnhgj |
| alat | Vo gratis py | `motion/tools/vo-gratis.py` | `motion/tools/vo-gratis.py` | claude/lucid-hypatia-imnhgj |
| alat | words.json (VO asli ElevenLabs) → kata.js untuk subtitle motion-format. | `motion/tools/kata-ep.py` | `motion/tools/kata-ep.py` | claude/lucid-hypatia-imnhgj |
| alat | Alat bersama kit episode 042–059: penulis .forma dengan baris `# lukis:`, senap… | `tools/forma/alat-cerita.mjs` | `tools/forma/alat-cerita.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Alat bersama semua kit alutsista (udara, laut, lapis baja, artileri, senjata, h… | `tools/forma/alat-perang.mjs` | `tools/forma/alat-perang.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Aset per episode YT-Mobil (bukan stok alutsista): gabungan DATA dari kit per ep… | `tools/forma/stok-cerita.mjs` | `tools/forma/stok-cerita.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Cek balik py | `tools/forma/cek-balik.py` | `tools/forma/cek-balik.py` | claude/lucid-hypatia-imnhgj |
| alat | Cek berkedip: mencari permukaan beda warna yang menempel di bidang yang sama da… | `tools/forma/cek-kedip.mjs` | `tools/forma/cek-kedip.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Cek melar py | `tools/forma/cek-melar.py` | `tools/forma/cek-melar.py` | claude/lucid-hypatia-imnhgj |
| alat | Daftar stok alutsista: gabungan DATA dari semua kit-alut-*.mjs, bentuknya sama … | `tools/forma/stok-alutsista.mjs` | `tools/forma/stok-alutsista.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Lembar gambar aset satu episode: potret.mjs per benda, lalu disusun jadi satu J… | `tools/forma/lembar-episode.py` | `tools/forma/lembar-episode.py` | claude/lucid-hypatia-imnhgj |
| alat | Lembar potret aset: material asli seri (motion/kit/forma.js) + tentara 1,75 m s… | `tools/forma/potret.mjs` | `tools/forma/potret.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Mengecilkan GLB aset perang sesudah forma-build: catatan penyunting Sculta dibu… | `tools/forma/ringkas-glb.mjs` | `tools/forma/ringkas-glb.mjs` | claude/lucid-hypatia-imnhgj |
| alat | Tanam tekstur + UV ke dalam .glb hasil Sculta (langkah kedua sesudah tools/form… | `tools/forma/tanam-tekstur.py` | `tools/forma/tanam-tekstur.py` | claude/lucid-hypatia-imnhgj |
| alat | YT-Mobil: stok aset perang YT-Perang (kit-kendaraan/medan/kamp-perang) tidak di… | `tools/forma/stok-perang.mjs` | `tools/forma/stok-perang.mjs` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Bambu runcing | `bambu-runcing` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Bendera polos | `bendera-polos` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Bola | `bola` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Boneka beruang | `boneka` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Bor gigi | `bor-gigi` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Buku | `buku-tutup` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Buku catatan | `buku-terbuka` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Cangkir | `cangkir` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Cangkul | `cangkul` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Ember | `ember` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Gulungan peta | `peta-gulung` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Gulungan tambang | `tambang` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Jeriken | `jeriken` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Kaca mulut | `kaca-mulut` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Kamera | `kamera` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Kantong koin | `kantong-koin` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Keranjang pala | `keranjang-pala` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Keris | `keris` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Kuas | `kuas-lukis` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Kunci inggris | `kunci-inggris` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Layang-layang | `layangan` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Lentera | `lentera` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Palet cat | `palet` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Palu | `palu` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Pancing | `pancing` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Papan jepit | `papan-jepit` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Pedang pelaut | `pedang-pelaut` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Pena bulu | `pena-bulu` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Permen lolipop | `lolipop` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Peta terbuka | `peta-terbuka` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Radio genggam | `radio-genggam` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Seikat padi | `ikat-padi` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tampah pala | `tampah-pala` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tas belanja | `tas-belanja` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tas kerja | `tas-kerja` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tas tangan | `tas-tangan` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Teropong | `teropong-dua` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Teropong panjang | `teropong-panjang` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tombak | `tombak` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tongkat jalan | `tongkat-jalan` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tongkat kayu | `tongkat-tua` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tongkat kerajaan | `tongkat-raja` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Tongkat komando | `tongkat-komando` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Senapan | `senapan` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Senapan lontak | `senapan-lontak` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| barang di tangan | Senapan pendek | `karabin` | `engine/barang-tangan.js` | claude/lucid-hypatia-imnhgj |
| gerak | Baris-berbaris bersenjata | `⚔baris-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berbalik, laras ke bawah | `⚔tripo-balik-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdiri diam, laras ke bawah | `⚔tripo-diam-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdiri jaga, laras ke bawah | `⚔berdiri-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdiri membidik | `⚔berdiri-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdiri menembak satu-satu | `⚔berdiri-tembak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdiri, senapan menyilang di dada | `⚔berdiri-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Celingak-celinguk, laras ke bawah | `⚔tripo-celingukan-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Dari diam langsung lari, senapan diangkat ke dada | `⚔mulai-lari-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Dari siaga: angkat, bidik, tembak, turun lagi | `⚔angkat-bidik-tembak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan patroli, laras ke bawah | `⚔patroli` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan tegap, senapan di dada | `⚔jalan-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan, laras ke bawah | `⚔tripo-patroli` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan, senapan di dada | `⚔tripo-jalan-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kaget, merunduk, membawa senapan | `⚔tripo-kaget-merunduk` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kaget, mundur selangkah, membawa senapan | `⚔tripo-kaget-mundur` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Ketakutan, senapan didekap | `⚔tripo-takut-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kuda-kuda tempur, membidik | `⚔kuda-kuda-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kuda-kuda tempur, menembak | `⚔kuda-kuda-tembak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lari kecil, laras ke bawah | `⚔lari-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lari kecil, senapan di dada | `⚔lari-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lari kencang membawa senapan | `⚔sprint-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lari, berhenti, langsung membidik | `⚔lari-berhenti-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lari, senapan di dada | `⚔tripo-lari-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Maju cepat menembak dari pinggul | `⚔serbu-tembak-pinggul` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Maju pelan sambil membidik | `⚔patroli-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Maju ragu-ragu, senapan dipeluk | `⚔takut-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Maju sambil menembak | `⚔maju-tembak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Melangkah ke samping sambil membidik | `⚔geser-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Melompati rintangan sambil membawa senapan | `⚔lompat-rintangan-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menembak dari pinggul | `⚔tembak-pinggul` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengendap merunduk, senapan siap | `⚔mengendap-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengendap sambil membidik | `⚔mengendap-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menjatuhkan diri tiarap lalu membidik | `⚔tiarap-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menoleh waspada sambil siaga | `⚔awas-sekeliling` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menunggu, senapan di dada | `⚔tripo-menunggu-sandang` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Merunduk berlindung, senapan siap | `⚔merunduk-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Merunduk lalu membidik | `⚔merunduk-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mundur sambil menembak (tembakan perlindungan) | `⚔mundur-tembak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Prajurit terluka tetap membawa senapan | `⚔pincang-siaga` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Tembakan beruntun cepat | `⚔tembak-cepat` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Tiarap lalu menembak | `⚔tiarap-tembak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Turun jongkok lalu membidik | `⚔jongkok-bidik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Turun jongkok lalu menembak | `⚔jongkok-tembak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Angkat beban berat | `tripo:lift_heavy` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Balik badan 180° | `tripo:balik_badan` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Bangun dari berbaring | `tripo:bangun_berbaring` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Belok kanan 90° | `tripo:belok_kanan` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Belok kiri 90° | `tripo:belok_kiri` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berbalik | `tripo:turn` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berbaring dari berdiri | `tripo:berbaring` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berbisik | `tripo:berbisik` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Bercukur | `tripo:bercukur` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdebat | `tripo:berdebat` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdiri diam | `tripo:idle` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdiri mengangkat tangan | `tripo:angkat_tangan` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berdiri santai | `tripo:standing_relax` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berenang | `tripo:swim` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berhenti jalan | `tripo:berhenti_jalan` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berkuda (jalan) | `tripo:berkuda` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berlutut satu kaki lalu berdiri | `tripo:berlutut` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berpelukan | `tripo:hug` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berpikir | `tripo:berpikir` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Bersalaman (pasangan) | `tripo:salaman_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Bersalaman (tokoh utama) | `tripo:salaman_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Berselancar | `tripo:surf` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Bersorak | `tripo:cheer` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Bicara sambil berisyarat | `tripo:bicara_tangan` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Celingak-celinguk | `tripo:look_around` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Dadah 1 (duduk) | `tripo:wave_goodbye_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Dadah 2 | `tripo:wave_goodbye_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Dibalut (pasangan) | `tripo:balut_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Dibopong (pasangan) | `tripo:bopong_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Digendong (pasangan) | `tripo:gendong_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Ditarik dari air (pasangan) | `tripo:tarik_air_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Duduk | `tripo:sit` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Duduk bersila lalu berdiri | `tripo:bersila` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Duduk di kursi lalu berdiri | `tripo:duduk_kursi` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Frustrasi 1 | `tripo:frustrated_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Frustrasi 2 | `tripo:frustrated_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Gemetar aneh | `tripo:freaky` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Giring silang basket | `tripo:crossover_dribble` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Golf | `tripo:golf` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Ikut menarik kemudi (penolong kanan) | `tripo:kemudi_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Ikut menarik kemudi (penolong kiri) | `tripo:kemudi_c` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan | `tripo:walk` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan lesu | `tripo:depressed` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan mundur | `tripo:jalan_mundur` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan petantang-petenteng | `tripo:swagger` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jalan terseok (kaki kanan sakit) | `tripo:jalan_terseok` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Jatuh roboh | `tripo:fall` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Joget 1 | `tripo:dance_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Joget 2 | `tripo:dance_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Joget 3 | `tripo:dance_03` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Joget 4 | `tripo:dance_04` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Joget 5 | `tripo:dance_05` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Joget 6 | `tripo:dance_06` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kabur 1 | `tripo:flee_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kabur 2 | `tripo:flee_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kaget ketakutan | `tripo:frightened` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kalah 1 | `tripo:defeat_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kalah 2 (ambruk) | `tripo:defeat_03` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kena pukul badan 1 | `tripo:hit_to_body_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kena pukul badan 2 | `tripo:hit_to_body_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kena pukul kepala | `tripo:hit_to_head` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kena pukul perut | `tripo:hit_to_stomach` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kena pukul samping | `tripo:hit_to_side` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kesakitan (duduk di tanah) | `tripo:hurt` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kiper menangkap bola | `tripo:football_catch` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Kiper menyelamatkan bola | `tripo:football_save` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lari | `tripo:run` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lari naik tangga | `tripo:run_upstairs` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lempar bisbol | `tripo:pitch_baseball` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lipat tangan | `tripo:fold_arms` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lompat | `tripo:jump` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lompat parit | `tripo:lompat_parit` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lompat tali 1 | `tripo:jump_rope_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lompat tali 2 | `tripo:jump_rope_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Lompat turun | `tripo:jump_down` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Main gim (duduk) | `tripo:play_video_game` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Main HP (duduk) | `tripo:play_mobile_game` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Maju lalu menembak jongkok | `tripo:shoot` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Makan dari mangkuk | `tripo:makan` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Marah 1 | `tripo:angry_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Marah 2 (sambil jalan) | `tripo:angry_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Marah 3 | `tripo:angry_03` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Melangkah ke samping kanan | `tripo:geser_kanan` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Melangkah ke samping kiri | `tripo:geser_kiri` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Melangkahi ambang pintu lalu ditarik balik (tokoh utama) | `tripo:ambang_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Memalu paku | `tripo:memalu` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Memancing | `tripo:memancing` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Memanjat naik | `tripo:climb` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Memapah (tokoh utama) | `tripo:memapah_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Memapah (yang dipapah) | `tripo:memapah_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Membaca surat | `tripo:baca_surat` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Membacok / menebang | `tripo:chop` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Membalut luka (tokoh utama) | `tripo:balut_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Membopong teman luka (tokoh utama) | `tripo:bopong_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Membungkuk hormat | `tripo:bow` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menahan dahan | `tripo:menahan_dahan` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menangis | `tripo:cry` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menarik balik (pasangan) | `tripo:ambang_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menarik gerobak | `tripo:tarik_gerobak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menarik kemudi bersama (pilot) | `tripo:kemudi_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menarik orang dari air (tokoh utama) | `tripo:tarik_air_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menarik pintu | `tripo:tarik_pintu` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menaruh benda di meja | `tripo:taruh_meja` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mendaki lereng | `tripo:naik_lereng` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mendayung sampan | `tripo:mendayung` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mendorong gerobak | `tripo:dorong_gerobak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mendorong pintu | `tripo:dorong_pintu` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menebas | `tripo:slash` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menelepon 1 (duduk) | `tripo:make_a_call_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menelepon 2 | `tripo:make_a_call_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengambil benda dari lantai | `tripo:ambil_lantai` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengangguk | `tripo:mengangguk` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengangguk setuju | `tripo:agree` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengangkat peti berdua (pasangan) | `tripo:angkat_peti_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengangkat peti berdua (tokoh utama) | `tripo:angkat_peti_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengecat | `tripo:mengecat` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengeluh 1 | `tripo:complain_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengeluh 2 | `tripo:complain_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Mengetuk pintu | `tripo:ketuk_pintu` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menggali | `tripo:dig` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menggeleng | `tripo:menggeleng` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menggendong di punggung (tokoh utama) | `tripo:gendong_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menggergaji | `tripo:menggergaji` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menggiring bola basket | `tripo:dribble` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menimba air | `tripo:menimba` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menunggu | `tripo:wait` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menunjuk arah | `tripo:menunjuk_arah` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menunjuk peta di meja | `tripo:tunjuk_peta` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menuntun (pasangan) | `tripo:menuntun_b` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menuntun (tokoh utama) | `tripo:menuntun_a` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menuruni lereng | `tripo:turun_lereng` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyanyi 1 | `tripo:sing_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyanyi 2 | `tripo:sing_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyanyi 3 | `tripo:sing_03` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyanyi 4 | `tripo:sing_04` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyapa 1 (sambil jalan) | `tripo:greet_01` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyapa 2 | `tripo:greet_02` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyapa 3 | `tripo:greet_03` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyapa 4 (sambil jalan) | `tripo:greet_04` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyekop | `tripo:shovel` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Menyetir jip | `tripo:menyetir` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Merangkak (tangan dan lutut) | `tripo:merangkak` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Merapal mantra | `tripo:cast_a_spell` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |
| gerak | Merayap tiarap (tanpa senjata) | `tripo:merayap` | `motion/PUSTAKA-GERAK.md` | claude/lucid-hypatia-imnhgj |

Benda 3D yang hanya ada di cabang: 37 (claude/lucid-hypatia-imnhgj); lihat `katalog.json`.

## Resep kamera (sudut khas)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Benda melayang lewat dekat lensa | `bendaKeLensa` | dipakai 3 adegan (046, 051, 052), belum dinilai juri, user 1,3, gabungan 1,3 · Kamera diam di samping lintasan; roda, bom, topi, atau selongsong terbang mendekat dan lewat persis di depan lensa · RK.bendaKeLensa({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Dari atas ekor ke pengejar | `atasEkor` | dipakai 1 adegan (052), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera di atas badan belakang menghadap ke belakang; ekor dan sirip di depan lensa, pengejar membesar di belakangnya · RK.atasEkor({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Dari dalam tabung atau laras | `dalamTabung` | dipakai 4 adegan (043, 046, 047, 050), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera di dalam tabung torpedo atau laras beralur, mulutnya bulat terang, lalu dunia di luar atau benda keluar lewat lensa · RK.dalamTabung({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Dari hidung kaca pengebom | `hidungKaca` | dipakai 5 adegan (042), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera di dalam hidung kaca, rangka kaca membingkai layar, laut atau sasaran di bawah dan di depan · RK.hidungKaca({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Dari mata pelakunya | `mataPelaku` | dipakai 11 adegan (039, 043, 046, 049, 051, 053), belum dinilai juri, user 1,3, gabungan 1,3 · Kamera di mata orang yang berbuat, tangannya sendiri masuk layar (menulis, turun tangga, memutar katup) · RK.mataPelaku({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Dari mata pilot | `mataPilot` | dipakai 7 adegan (042, 051, 052), belum dinilai juri, user 1,7, gabungan 1,7 · Kamera di mata pilot menghadap kaca depan, panel dan bingkai kanopi di layar, cakrawala ikut miring saat pesawat berbelok · RK.mataPilot({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Di bawah perut yang menyapu lewat | `bawahPerut` | dipakai 10 adegan (041, 046, 048, 051, 052, 053), belum dinilai juri, user 1,1, gabungan 1,1 · Kamera rendah di bawah jalur pesawat atau kapal; perut, roda, ruang bom menutup layar saat lewat di atas · RK.bawahPerut({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Di depan benda sambil menoleh ke belakang | `depanMenoleh` | dipakai 1 adegan (048), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera terbang di depan peluru atau pesawat, melihat ke belakang: benda itu dan penembaknya di belakang · RK.depanMenoleh({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Lawan di cermin kokpit | `cerminKokpit` | dipakai 1 adegan (052), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera dekat sekali ke cermin di bingkai kanopi; yang terlihat di cermin adalah pengejar di belakang. Cermin pantul dipasang di episode · RK.cerminKokpit({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Lensa di tanah, benda lewat di atasnya | `lensaTanah` | dipakai 10 adegan (044, 045, 047, 053), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera ditanam di tanah, salju, air, atau landasan, menengadah: rantai tank, kolong truk, sepatu bot, atau roda pesawat lewat di atas lensa · RK.lensaTanah({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Lewat celah atau lubang | `lewatCelah` | dipakai 15 adegan (041, 044, 045, 046, 047, 048, 049, 050, 051), belum dinilai juri, user 1,1, gabungan 1,1 · Kamera tepat di balik celah intip, jari-jari roda, lubang pintu, palka, atau laci: bingkai gelap di tepi, yang dilihat di tengah · RK.lewatCelah({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Lewat lingkaran bidikan lawan | `lewatBidikan` | dipakai 2 adegan (052), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera di mata penembak lawan, sasaran bergoyang di dalam lingkaran bidik lalu masuk ke tengah. Cincin bidik dipasang di episode · RK.lewatBidikan({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Menempel di belakang benda yang melaju | `ikutBelakang` | dipakai 9 adegan (039, 041, 042, 046, 047, 048, 051, 052), belum dinilai juri, user 1,4, gabungan 1,4 · Kamera menempel tepat di belakang torpedo, peluru, bom, atau burung; dunia lewat, benda itu tetap di tengah sampai kena · RK.ikutBelakang({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Menunggang laras, melihat balik ke awak | `tungganLaras` | dipakai 4 adegan (043, 044, 046, 048), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera di atas ujung laras atau ujung benda, menghadap ke belakang: laras memanjang ke awaknya yang membidik · RK.tungganLaras({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Menyusuri laras dari moncong ke muka penembak | `susurLaras` | dipakai 2 adegan (044, 047), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera mulai di depan moncong, bergeser menyusuri laras sampai muka penembak di ujungnya · RK.susurLaras({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Muka di balik kaca jarum | `balikKaca` | dipakai 3 adegan (043, 046, 053), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera di balik kaca alat ukur: jarum dan angka besar di depan, muka orang yang membacanya di belakang · RK.balikKaca({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Mundur dari detail sampai semuanya terlihat | `mundurUngkap` | dipakai 7 adegan (041, 044, 045, 052, 053), belum dinilai juri, user 1,1, gabungan 1,1 · Mulai dari detail kecil memenuhi layar (kabel bom, muka di jendela), mundur terus sampai keadaan besarnya terungkap · RK.mundurUngkap({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Naik lurus dari bawah | `naikLurus` | dipakai 3 adegan (039, 044), belum dinilai juri, user 1,3, gabungan 1,3 · Kamera naik tegak dari satu titik (lubang, menara), terus menatap titik itu sampai keadaan di sekelilingnya terlihat · RK.naikLurus({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Potongan: dalam dan luar sekaligus | `potongan` | dipakai 4 adegan (041, 045, 047, 050), belum dinilai juri, user 1,3, gabungan 1,3 · Kamera tegak lurus ke bidang potong (dinding tank, tangki kapal): luar kena tembak, dalam orangnya selamat · RK.potongan({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Tegak lurus dari atas | `tegakLurus` | dipakai 8 adegan (043, 045, 046, 048, 049, 050, 053), belum dinilai juri, user 1,0, gabungan 1,0 · Kamera tepat di atas, menghadap lurus ke bawah: bentuk dan bayangan benda masuk pas ke tempatnya (dok, geladak, lingkaran jejak) · RK.tegakLurus({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| Turun menembus geladak | `turunMenembus` | dipakai 1 adegan (041), belum dinilai juri, user 2,0, gabungan 2,0 · Kamera turun lurus menembus geladak atau atap ke ruang di bawahnya (tangki, palka, ruang mesin), lalu mendatar · RK.turunMenembus({…}) | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |

## Resep suasana (cahaya, cuaca, warna, bunyi latar)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Di bawah laut | `bawah-laut` | dipakai 10 adegan (046, 050), belum dinilai juri, user 1,0, gabungan 1,0 · Biru hijau pekat, sinar dari permukaan, salju laut melayang. Kapal selam berburu, torpedo di air · RS.pakai('bawah-laut') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Di dalam badan pesawat | `kabin-pesawat` | dipakai 8 adegan (042, 053), belum dinilai juri, user 1,4, gabungan 1,4 · Ruang rusuk logam, sinar matahari masuk dari jendela samping. Penembak, juru foto, penumpang · RS.pakai('kabin-pesawat') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Fajar di laut | `fajar-laut` | dipakai 1 adegan (045), belum dinilai juri, user 1,0, gabungan 1,0 · Langit biru pucat ke jingga di cakrawala, cahaya rendah dari depan. Pagi sesudah malam yang panjang · RS.pakai('fajar-laut') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Fajar di padang | `padang-fajar` | dipakai 1 adegan (047), belum dinilai juri, user 1,0, gabungan 1,0 · Cakrawala jingga, kabut pagi tebal, matahari rendah di belakang benda. Sebelum serangan · RS.pakai('padang-fajar') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Geladak terbakar | `geladak-terbakar` | dipakai 7 adegan (043), belum dinilai juri, user 1,0, gabungan 1,0 · Siang kelabu tembaga, asap hitam mengepul, api di geladak. Kapal kena tembak · RS.pakai('geladak-terbakar') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Kabut hutan tempur | `kabut-hutan` | dipakai 6 adegan (039), belum dinilai juri, user 2,0, gabungan 2,0 · Kelabu cokelat, kabut tebal rendah di antara pohon, matahari pucat. Hutan Argonne, terkepung · RS.pakai('kabut-hutan') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Kokpit di udara | `kokpit` | dipakai 7 adegan (052), belum dinilai juri, user 2,0, gabungan 2,0 · Langit tinggi, cahaya dari depan atas masuk kaca, isi lembut di panel. Mata pilot, cermin, bidikan · RS.pakai('kokpit') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Lampu darurat merah | `darurat-merah` | dipakai 2 adegan (050), belum dinilai juri, user 1,0, gabungan 1,0 · Hampir hitam, satu lampu merah redup, kabut tebal. Kapal selam karam, ruang gelap tanpa listrik · RS.pakai('darurat-merah') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Landasan siang | `landasan` | dipakai 3 adegan (042, 048), belum dinilai juri, user 1,3, gabungan 1,3 · Biru muda, cahaya keras, kabut tipis di landasan. Pesawat lepas landas, pangkalan pulau · RS.pakai('landasan') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Langit tinggi | `langit-tinggi` | dipakai 21 adegan (042, 051, 052), belum dinilai juri, user 1,7, gabungan 1,7 · Biru dalam di atas awan, cahaya keras, kabut nyaris tidak ada. Pesawat di ketinggian 7.000 m · RS.pakai('langit-tinggi') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Laut kelabu, langit mendung | `kelabu-laut` | dipakai 18 adegan (043, 053), belum dinilai juri, user 1,0, gabungan 1,0 · Awan rendah, cahaya datar dingin, laut gelap. Pertempuran laut yang berat, hujan badai · RS.pakai('kelabu-laut') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Lorong batu terang | `ruang-batu` | dipakai 7 adegan (051), belum dinilai juri, user 1,0, gabungan 1,0 · Dinding kelabu pucat, cahaya dari atas, kabut nyaris tidak ada. Penjara, lorong benteng · RS.pakai('ruang-batu') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Malam di laut | `malam-laut` | dipakai 23 adegan (045, 049, 050), belum dinilai juri, user 1,0, gabungan 1,0 · Hampir hitam biru, bulan dingin dari samping, laut memantul samar. Menyusup malam, kapal selam di permukaan · RS.pakai('malam-laut') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Malam di padang | `malam-padang` | dipakai 2 adegan (047), belum dinilai juri, user 1,0, gabungan 1,0 · Biru gelap, bulan pucat dari samping rendah. Zeni menyelinap, ledakan malam terlihat terang · RS.pakai('malam-padang') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Padang siang terang | `padang-siang` | dipakai 19 adegan (047), belum dinilai juri, user 1,0, gabungan 1,0 · Langit biru, ladang hijau, kabut tipis di kejauhan. Tank di jalan, pertempuran terbuka · RS.pakai('padang-siang') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Pantai tropis siang | `pantai-tropis` | dipakai 9 adegan (048), belum dinilai juri, user 1,0, gabungan 1,0 · Biru tajam, cakrawala putih, matahari tinggi. Pulau, pantai pendaratan · RS.pakai('pantai-tropis') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Ruang kantor lampu kuning | `kantor-lampu` | dipakai 2 adegan (049), belum dinilai juri, user 1,0, gabungan 1,0 · Cokelat gelap, lampu meja hangat, kabut tipis. Membaca dokumen, ruang komandan · RS.pakai('kantor-lampu') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Ruang kapal kemasukan air | `ruang-banjir` | dipakai 12 adegan (041, 049), belum dinilai juri, user 1,1, gabungan 1,1 · Gelap hijau kehitaman, senter dan cahaya dari palka, air naik. Mengambil buku sandi sebelum tenggelam · RS.pakai('ruang-banjir') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Ruang kendali kapal selam | `ruang-kapal-selam` | dipakai 11 adegan (046, 050), belum dinilai juri, user 1,0, gabungan 1,0 · Gelap kelabu dingin, cahaya putih dari lampu atas, kabut rapat. Periskop, jarum, juru torpedo · RS.pakai('ruang-kapal-selam') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Salju siang kelabu | `salju-siang` | dipakai 13 adegan (044), belum dinilai juri, user 1,0, gabungan 1,0 · Langit putih kelabu, salju turun, cahaya datar. Ladang salju, hutan cemara musim dingin · RS.pakai('salju-siang') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Salju terang tinggi | `salju-terang` | dipakai 8 adegan (051), belum dinilai juri, user 1,0, gabungan 1,0 · Biru jernih, salju berkilau, matahari rendah keemasan. Terbang rendah di atas desa salju · RS.pakai('salju-terang') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Senja di salju | `salju-senja` | dipakai 5 adegan (044), belum dinilai juri, user 1,0, gabungan 1,0 · Biru tua ke jingga merah di cakrawala, matahari hampir tenggelam. Pertahanan terakhir sebelum gelap · RS.pakai('salju-senja') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Siang cerah di laut | `siang-laut` | dipakai 19 adegan (041, 048, 052), belum dinilai juri, user 1,6, gabungan 1,6 · Langit biru tua, cakrawala terang, laut bergelombang. Konvoi, kapal berlayar, serangan udara siang · RS.pakai('siang-laut') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Sore keemasan | `sore-emas` | dipakai 4 adegan (041, 043, 053), belum dinilai juri, user 1,3, gabungan 1,3 · Matahari rendah jingga dari samping, bayangan panjang. Pulang, selamat, penutup yang lega · RS.pakai('sore-emas') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| Tabir asap keemasan | `tabir-asap` | dipakai 1 adegan (043), belum dinilai juri, user 1,0, gabungan 1,0 · Kabut kuning kecokelatan menelan kapal, matahari tembus samar. Kapal bersembunyi di asap · RS.pakai('tabir-asap') | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |

## Benda 3D (GLB)

34 berkas di `assets/forma/<kunci>.glb`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): `katalog/katalog.json`, atau `node katalog/katalog.cjs cari <kata>`.

| Kelompok | Jumlah | Contoh kunci |
|---|---|---|
| Barang kecil | 8 | `barang-bangku`, `barang-derek-gantri-industri`, `barang-drum`, `barang-drum-merah` |
| Perabot | 7 | `perabot-kursi`, `perabot-meja-bengkel-kayu`, `perabot-meja-kantor`, `perabot-meja-kerja-kayu` |
| Barang genggam | 5 | `genggam-cangkir`, `genggam-kuas-lukis`, `genggam-kunci-inggris`, `genggam-palu` |
| Mobil | 2 | `mobil-sedan-87-merah`, `mobil-sedan-87-butut` |
| Roda | 2 | `roda-bonus`, `roda-undian` |
| Tokoh dan senapan pahatan | 2 | `senapan-tripo`, `infantri-tripo` |
| Garasi | 1 | `garasi-bengkel` |
| Gedung | 1 | `gedung-bengkel-kereta-klasik` |
| Jam | 1 | `jam-dinding-selam-43` |
| Kaleng | 1 | `kaleng-cat-42` |
| Kendaraan | 1 | `kendaraan-taksi` |
| Kursi | 1 | `kursi-van` |
| Pikap | 1 | `pikap` |
| Van | 1 | `van` |

## Komponen interior (isi-*)

3 berkas di `assets/forma/<kunci>.glb`. Daftar lengkap per kunci (nama, mirip tipe nyata apa, status): `katalog/katalog.json`, atau `node katalog/katalog.cjs cari <kata>`.

| Kelompok | Jumlah | Contoh kunci |
|---|---|---|
| Komponen interior | 3 | `isi-aki`, `isi-mesin-bensin4`, `isi-mesin-datar` |

## Tokoh dan karakter stok

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| 20 tokoh siap pakai (YTOrangTripo) | Bapak kampung | `bapak` | YTOrangTripo tokoh 'bapak' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Baret | `baret` | YTOrangTripo tokoh 'baret' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Buruh pabrik | `buruh` | YTOrangTripo tokoh 'buruh' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Infantri | `infantri` | YTOrangTripo tokoh 'infantri' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Inggris | `inggris` | YTOrangTripo tokoh 'inggris' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Insinyur | `insinyur` | YTOrangTripo tokoh 'insinyur' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Laksamana | `laksamana` | YTOrangTripo tokoh 'laksamana' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Mekanik perempuan | `mekanik` | YTOrangTripo tokoh 'mekanik' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Nelayan | `nelayan` | YTOrangTripo tokoh 'nelayan' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Nona kota | `nona` | YTOrangTripo tokoh 'nona' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Pejabat berjas | `pejabat` | YTOrangTripo tokoh 'pejabat' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Pejuang | `pejuang` | YTOrangTripo tokoh 'pejuang' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Pejuang perempuan | `pejuangwati` | YTOrangTripo tokoh 'pejuangwati' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Penerbang | `penerbang` | YTOrangTripo tokoh 'penerbang' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Penyandi | `penyandi` | YTOrangTripo tokoh 'penyandi' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Perwira | `perwira` | YTOrangTripo tokoh 'perwira' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Perwira Blok Timur | `soviet` | YTOrangTripo tokoh 'soviet' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Petani ladang | `petani` | YTOrangTripo tokoh 'petani' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Petani padi | `capingan` | YTOrangTripo tokoh 'capingan' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Profesor | `profesor` | YTOrangTripo tokoh 'profesor' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Seniman | `seniman` | YTOrangTripo tokoh 'seniman' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Sultan | `sultan` | YTOrangTripo tokoh 'sultan' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Turis | `turis` | YTOrangTripo tokoh 'turis' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 20 tokoh siap pakai (YTOrangTripo) | Wartawan | `wartawan` | YTOrangTripo tokoh 'wartawan' | `engine/orang-tripo.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Anak kecil | `anak` | YTOrangTambahan.TOKOH['anak'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Astronot | `astronot` | YTOrangTambahan.TOKOH['astronot'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Awak tank | `awakTank` | YTOrangTambahan.TOKOH['awakTank'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Dokter gigi | `dokterGigi` | YTOrangTambahan.TOKOH['dokterGigi'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Fotografer | `fotografer` | YTOrangTambahan.TOKOH['fotografer'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Nakhoda kapal | `nakhoda` | YTOrangTambahan.TOKOH['nakhoda'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Nenek | `nenek` | YTOrangTambahan.TOKOH['nenek'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Pasukan khusus | `pasukanKhusus` | YTOrangTambahan.TOKOH['pasukanKhusus'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Pedagang Inggris abad ke-17 | `saudagar` | YTOrangTambahan.TOKOH['saudagar'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Pejuang Amerika 1775 | `milisi` | YTOrangTambahan.TOKOH['milisi'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut asing | `pelautAsing` | YTOrangTambahan.TOKOH['pelautAsing'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut Belanda abad ke-17 | `pelautVoc` | YTOrangTambahan.TOKOH['pelautVoc'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Pelaut Indonesia | `pelautIndonesia` | YTOrangTambahan.TOKOH['pelautIndonesia'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Penjaga penjara Jerman | `penjaga` | YTOrangTambahan.TOKOH['penjaga'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Raja Swedia | `raja` | YTOrangTambahan.TOKOH['raja'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Teknisi radio | `teknisi` | YTOrangTambahan.TOKOH['teknisi'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Australia | `australia` | YTOrangTambahan.TOKOH['australia'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Belanda 1949 | `belanda49` | YTOrangTambahan.TOKOH['belanda49'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Tentara Vietnam 1960-an | `vietnam` | YTOrangTambahan.TOKOH['vietnam'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| 62 karakter tambahan (YTOrangTambahan) | Warga Banda | `wargaBanda` | YTOrangTambahan.TOKOH['wargaBanda'] | `engine/orang-tambahan.js` | cabang claude/lucid-hypatia-imnhgj |
| peran di pasukan perang | Peran pasukan: juru radio | `peran-radio` |  | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| peran di pasukan perang | Peran pasukan: pemimpin regu | `peran-pemimpin` |  | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| peran di pasukan perang | Peran pasukan: pengangkut | `peran-pengangkut` |  | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| peran di pasukan perang | Peran pasukan: pengintai | `peran-pengintai` |  | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| peran di pasukan perang | Peran pasukan: penjaga malam | `peran-lentera` |  | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| peran di pasukan perang | Peran pasukan: petugas medis | `peran-medis` |  | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| peran di pasukan perang | Peran pasukan: terluka | `peran-terluka` |  | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |

## Pasukan perang

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Gerilyawan rimba (1960-an) | `gerilyaRimba` | pasukanPerang('gerilyaRimba') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri abu 1918 (1918) | `jerman18` | pasukanPerang('jerman18') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri Amerika (1944) | `amerika44` | pasukanPerang('amerika44') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri Amerika 1918 (1918) | `amerika18` | pasukanPerang('amerika18') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri Amerika Vietnam (1968) | `amerika68` | pasukanPerang('amerika68') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri helm berduri (1914) | `jerman14` | pasukanPerang('jerman14') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri helm piring (1916 / 1940) | `inggris16` | pasukanPerang('inggris16') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri jas hijau (1812) | `grenadierHijau` | pasukanPerang('grenadierHijau') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri Jepang (1942) | `jepang42` | pasukanPerang('jepang42') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri Jerman (1944) | `jerman44` | pasukanPerang('jerman44') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri mantel biru (1916) | `prancis16` | pasukanPerang('prancis16') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Infanteri topi tabung (1812) | `grenadier` | pasukanPerang('grenadier') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Laskar Nusantara (abad ke-19) | `laskarNusantara` | pasukanPerang('laskarNusantara') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Laskar rakyat (1945–1949) | `laskar45` | pasukanPerang('laskar45') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Pasukan musim dingin (1942) | `sovietDingin` | pasukanPerang('sovietDingin') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Pejuang bawah tanah Eropa (1943) | `partisan` | pasukanPerang('partisan') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Pejuang pegunungan (1980-an) | `pejuangGunung` | pasukanPerang('pejuangGunung') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Pengawal istana Zanzibar (1896) | `pengawalIstana` | pasukanPerang('pengawalIstana') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Prajurit topi lebar (1915–1945) | `anzac` | pasukanPerang('anzac') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Serdadu Hindia Belanda (1900-an) | `kolonial` | pasukanPerang('kolonial') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Serdadu jas merah (1775) | `jasMerah` | pasukanPerang('jasMerah') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Serdadu kompeni (abad ke-17) | `kompeni` | pasukanPerang('kompeni') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Tentara Belanda (1947–1949) | `belandaKnil` | pasukanPerang('belandaKnil') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Tentara gurun modern (2000-an) | `gurunModern` | pasukanPerang('gurunModern') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Tentara hutan modern (1980–sekarang) | `rimbaModern` | pasukanPerang('rimbaModern') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Tentara jas biru (1776) | `kontinental` | pasukanPerang('kontinental') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Tentara Merah (1943) | `soviet43` | pasukanPerang('soviet43') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |
| Tentara republik (1947–1949) | `tentara45` | pasukanPerang('tentara45') merekrut tentara berbeda sebanyak yang dibutuhkan | `engine/pasukan-perang.js` | cabang claude/lucid-hypatia-imnhgj |

## Tentara racikan episode

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| dex dex (uji-garasi) | `uji:dex` | resep dex · salin dari motion/episodes/uji-garasi/tentara.json | `motion/episodes/uji-garasi/tentara.json` | cabang claude/lucid-hypatia-imnhgj |
| lou lou (uji-garasi) | `uji:lou` | resep lou · salin dari motion/episodes/uji-garasi/tentara.json | `motion/episodes/uji-garasi/tentara.json` | cabang claude/lucid-hypatia-imnhgj |
| rico rico (uji-garasi) | `uji:rico` | resep rico · salin dari motion/episodes/uji-garasi/tentara.json | `motion/episodes/uji-garasi/tentara.json` | cabang claude/lucid-hypatia-imnhgj |
| tony tony (uji-garasi) | `uji:tony` | resep tony · salin dari motion/episodes/uji-garasi/tentara.json | `motion/episodes/uji-garasi/tentara.json` | cabang claude/lucid-hypatia-imnhgj |

## Barang di tangan

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
|  | Bambu runcing | `bambu-runcing` | barang: [['bambu-runcing']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Bendera polos | `bendera-polos` | barang: [['bendera-polos']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Bola | `bola` | barang: [['bola']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Boneka beruang | `boneka` | barang: [['boneka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Bor gigi | `bor-gigi` | barang: [['bor-gigi']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Buku | `buku-tutup` | barang: [['buku-tutup']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Buku catatan | `buku-terbuka` | barang: [['buku-terbuka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Cangkir | `cangkir` | barang: [['cangkir']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Cangkul | `cangkul` | barang: [['cangkul']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Ember | `ember` | barang: [['ember']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Gulungan peta | `peta-gulung` | barang: [['peta-gulung']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Gulungan tambang | `tambang` | barang: [['tambang']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Jeriken | `jeriken` | barang: [['jeriken']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Kaca mulut | `kaca-mulut` | barang: [['kaca-mulut']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Kamera | `kamera` | barang: [['kamera']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Kantong koin | `kantong-koin` | barang: [['kantong-koin']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Keranjang pala | `keranjang-pala` | barang: [['keranjang-pala']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Keris | `keris` | barang: [['keris']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Kuas | `kuas-lukis` | barang: [['kuas-lukis']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Kunci inggris | `kunci-inggris` | barang: [['kunci-inggris']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Layang-layang | `layangan` | barang: [['layangan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Lentera | `lentera` | barang: [['lentera']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Palet cat | `palet` | barang: [['palet']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Palu | `palu` | barang: [['palu']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Pancing | `pancing` | barang: [['pancing']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Papan jepit | `papan-jepit` | barang: [['papan-jepit']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Pedang pelaut | `pedang-pelaut` | barang: [['pedang-pelaut']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Pena bulu | `pena-bulu` | barang: [['pena-bulu']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Permen lolipop | `lolipop` | barang: [['lolipop']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Peta terbuka | `peta-terbuka` | barang: [['peta-terbuka']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Radio genggam | `radio-genggam` | barang: [['radio-genggam']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Seikat padi | `ikat-padi` | barang: [['ikat-padi']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tampah pala | `tampah-pala` | barang: [['tampah-pala']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tas belanja | `tas-belanja` | barang: [['tas-belanja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tas kerja | `tas-kerja` | barang: [['tas-kerja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tas tangan | `tas-tangan` | barang: [['tas-tangan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Teropong | `teropong-dua` | barang: [['teropong-dua']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Teropong panjang | `teropong-panjang` | barang: [['teropong-panjang']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tombak | `tombak` | barang: [['tombak']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tongkat jalan | `tongkat-jalan` | barang: [['tongkat-jalan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tongkat kayu | `tongkat-tua` | barang: [['tongkat-tua']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tongkat kerajaan | `tongkat-raja` | barang: [['tongkat-raja']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
|  | Tongkat komando | `tongkat-komando` | barang: [['tongkat-komando']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
| laras | Senapan | `senapan` | barang: [['senapan']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
| laras | Senapan lontak | `senapan-lontak` | barang: [['senapan-lontak']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |
| laras | Senapan pendek | `karabin` | barang: [['karabin']] (docs/GERAK-3D.md bagian Barang di tangan) | `engine/barang-tangan.js` | cabang claude/lucid-hypatia-imnhgj |

## Gerak (PUSTAKA-GERAK.md)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| Gerak bersenjata | Baris-berbaris bersenjata | `⚔baris-sandang` | klip "⚔baris-sandang" · ruang 0,8 / 0,4 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Berbalik, laras ke bawah | `⚔tripo-balik-siaga` | klip "⚔tripo-balik-siaga" · ruang 1,0 / 1,3 / 1,1 / 1,7 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Berdiri diam, laras ke bawah | `⚔tripo-diam-siaga` | klip "⚔tripo-diam-siaga" · dipakai 1 · ruang 1,1 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Berdiri jaga, laras ke bawah | `⚔berdiri-siaga` | klip "⚔berdiri-siaga" · dipakai 3 · ruang 1,1 / 0,2 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Berdiri membidik | `⚔berdiri-bidik` | klip "⚔berdiri-bidik" · dipakai 6 · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Berdiri menembak satu-satu | `⚔berdiri-tembak` | klip "⚔berdiri-tembak" · dipakai 3 · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Berdiri, senapan menyilang di dada | `⚔berdiri-sandang` | klip "⚔berdiri-sandang" · ruang 1,0 / 0,3 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Celingak-celinguk, laras ke bawah | `⚔tripo-celingukan-siaga` | klip "⚔tripo-celingukan-siaga" · ruang 1,1 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Dari diam langsung lari, senapan diangkat ke dada | `⚔mulai-lari-sandang` | klip "⚔mulai-lari-sandang" · ruang 3,8 / 0,2 / 0,7 / 1,8 · berpindah 3,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Dari siaga: angkat, bidik, tembak, turun lagi | `⚔angkat-bidik-tembak` | klip "⚔angkat-bidik-tembak" · ruang 1,4 / 0,2 / 1,1 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Jalan patroli, laras ke bawah | `⚔patroli` | klip "⚔patroli" · ruang 1,0 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Jalan tegap, senapan di dada | `⚔jalan-sandang` | klip "⚔jalan-sandang" · dipakai 1 · ruang 0,8 / 0,3 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Jalan, laras ke bawah | `⚔tripo-patroli` | klip "⚔tripo-patroli" · dipakai 7 · ruang 1,0 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Jalan, senapan di dada | `⚔tripo-jalan-sandang` | klip "⚔tripo-jalan-sandang" · dipakai 3 · ruang 0,8 / 0,3 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Kaget, merunduk, membawa senapan | `⚔tripo-kaget-merunduk` | klip "⚔tripo-kaget-merunduk" · dipakai 3 · ruang 1,2 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Kaget, mundur selangkah, membawa senapan | `⚔tripo-kaget-mundur` | klip "⚔tripo-kaget-mundur" · dipakai 2 · ruang 1,1 / 0,2 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Ketakutan, senapan didekap | `⚔tripo-takut-sandang` | klip "⚔tripo-takut-sandang" · ruang 0,8 / 0,2 / 0,9 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Kuda-kuda tempur, membidik | `⚔kuda-kuda-bidik` | klip "⚔kuda-kuda-bidik" · dipakai 2 · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Kuda-kuda tempur, menembak | `⚔kuda-kuda-tembak` | klip "⚔kuda-kuda-tembak" · dipakai 1 · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Lari kecil, laras ke bawah | `⚔lari-siaga` | klip "⚔lari-siaga" · dipakai 5 · ruang 1,1 / 0,4 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Lari kecil, senapan di dada | `⚔lari-sandang` | klip "⚔lari-sandang" · ruang 0,8 / 0,4 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Lari kencang membawa senapan | `⚔sprint-sandang` | klip "⚔sprint-sandang" · dipakai 1 · ruang 0,9 / 0,6 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Lari, berhenti, langsung membidik | `⚔lari-berhenti-bidik` | klip "⚔lari-berhenti-bidik" · ruang 4,0 / 0,4 / 2,8 / 1,8 · berpindah 3,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Lari, senapan di dada | `⚔tripo-lari-sandang` | klip "⚔tripo-lari-sandang" · dipakai 1 · ruang 0,9 / 0,6 / 0,9 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Maju cepat menembak dari pinggul | `⚔serbu-tembak-pinggul` | klip "⚔serbu-tembak-pinggul" · ruang 1,2 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Maju pelan sambil membidik | `⚔patroli-bidik` | klip "⚔patroli-bidik" · ruang 1,3 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Maju ragu-ragu, senapan dipeluk | `⚔takut-siaga` | klip "⚔takut-siaga" · ruang 1,1 / 0,3 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Maju sambil menembak | `⚔maju-tembak` | klip "⚔maju-tembak" · dipakai 1 · ruang 1,3 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Melangkah ke samping sambil membidik | `⚔geser-bidik` | klip "⚔geser-bidik" · ruang 1,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Melompati rintangan sambil membawa senapan | `⚔lompat-rintangan-sandang` | klip "⚔lompat-rintangan-sandang" · ruang 5,0 / 0,6 / 0,8 / 2,1 · berpindah 4,4 m (depan/belakang/samping/ting… | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Menembak dari pinggul | `⚔tembak-pinggul` | klip "⚔tembak-pinggul" · dipakai 2 · ruang 1,3 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Mengendap merunduk, senapan siap | `⚔mengendap-siaga` | klip "⚔mengendap-siaga" · ruang 1,2 / 0,3 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Mengendap sambil membidik | `⚔mengendap-bidik` | klip "⚔mengendap-bidik" · dipakai 1 · ruang 1,5 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Menjatuhkan diri tiarap lalu membidik | `⚔tiarap-bidik` | klip "⚔tiarap-bidik" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Menoleh waspada sambil siaga | `⚔awas-sekeliling` | klip "⚔awas-sekeliling" · ruang 1,2 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Menunggu, senapan di dada | `⚔tripo-menunggu-sandang` | klip "⚔tripo-menunggu-sandang" · dipakai 1 · ruang 0,8 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Merunduk berlindung, senapan siap | `⚔merunduk-siaga` | klip "⚔merunduk-siaga" · dipakai 6 · ruang 1,4 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Merunduk lalu membidik | `⚔merunduk-bidik` | klip "⚔merunduk-bidik" · dipakai 5 · ruang 1,6 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Mundur sambil menembak (tembakan perlindungan) | `⚔mundur-tembak` | klip "⚔mundur-tembak" · ruang 1,4 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Prajurit terluka tetap membawa senapan | `⚔pincang-siaga` | klip "⚔pincang-siaga" · dipakai 2 · ruang 1,3 / 0,2 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Tembakan beruntun cepat | `⚔tembak-cepat` | klip "⚔tembak-cepat" · ruang 1,5 / 0,2 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Tiarap lalu menembak | `⚔tiarap-tembak` | klip "⚔tiarap-tembak" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Turun jongkok lalu membidik | `⚔jongkok-bidik` | klip "⚔jongkok-bidik" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak bersenjata | Turun jongkok lalu menembak | `⚔jongkok-tembak` | klip "⚔jongkok-tembak" · ruang TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Angkat beban berat | `tripo:lift_heavy` | klip "tripo:lift_heavy" · dipakai 11 · ruang 3,5 / 0,4 / 0,9 / 1,8 · berpindah 3,2 m (depan/belakang/samping/… | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Balik badan 180° | `tripo:balik_badan` | klip "tripo:balik_badan" · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Bangun dari berbaring | `tripo:bangun_berbaring` | klip "tripo:bangun_berbaring" · ruang 0,9 / 1,0 / 0,5 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Belok kanan 90° | `tripo:belok_kanan` | klip "tripo:belok_kanan" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Belok kiri 90° | `tripo:belok_kiri` | klip "tripo:belok_kiri" · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berbalik | `tripo:turn` | klip "tripo:turn" · ruang 0,6 / 0,9 / 0,7 / 1,7 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berbaring dari berdiri | `tripo:berbaring` | klip "tripo:berbaring" · ruang 0,5 / 1,4 / 0,4 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berbisik | `tripo:berbisik` | klip "tripo:berbisik" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Bercukur | `tripo:bercukur` | klip "tripo:bercukur" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berdebat | `tripo:berdebat` | klip "tripo:berdebat" · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berdiri diam | `tripo:idle` | klip "tripo:idle" · dipakai 30 · ruang 0,2 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berdiri mengangkat tangan | `tripo:angkat_tangan` | klip "tripo:angkat_tangan" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berdiri santai | `tripo:standing_relax` | klip "tripo:standing_relax" · dipakai 4 · ruang 0,2 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berenang | `tripo:swim` | klip "tripo:swim" · dipakai 3 · ruang 1,0 / 0,8 / 0,7 / 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berhenti jalan | `tripo:berhenti_jalan` | klip "tripo:berhenti_jalan" · ruang 2,4 / 0,2 / 0,4 / 1,8 · berpindah 2,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berkuda (jalan) | `tripo:berkuda` | klip "tripo:berkuda" · ruang 0,4 / 0,2 / 0,4 / 2,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berlutut satu kaki lalu berdiri | `tripo:berlutut` | klip "tripo:berlutut" · ruang 0,3 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berpelukan | `tripo:hug` | klip "tripo:hug" · ruang 0,5 / 0,5 / 1,2 / 1,8 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berpikir | `tripo:berpikir` | klip "tripo:berpikir" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Bersalaman (pasangan) | `tripo:salaman_b` | klip "tripo:salaman_b" · ruang 0,2 / 0,5 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Bersalaman (tokoh utama) | `tripo:salaman_a` | klip "tripo:salaman_a" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Berselancar | `tripo:surf` | klip "tripo:surf" · ruang 0,8 / 0,5 / 0,7 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Bersorak | `tripo:cheer` | klip "tripo:cheer" · dipakai 5 · ruang 0,6 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Bicara sambil berisyarat | `tripo:bicara_tangan` | klip "tripo:bicara_tangan" · ruang 0,6 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Celingak-celinguk | `tripo:look_around` | klip "tripo:look_around" · dipakai 16 · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Dadah 1 (duduk) | `tripo:wave_goodbye_01` | klip "tripo:wave_goodbye_01" · dipakai 1 · ruang 0,7 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Dadah 2 | `tripo:wave_goodbye_02` | klip "tripo:wave_goodbye_02" · ruang 1,9 / 0,3 / 0,8 / 1,8 · berpindah 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Dibalut (pasangan) | `tripo:balut_b` | klip "tripo:balut_b" · ruang 0,2 / 0,6 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Dibopong (pasangan) | `tripo:bopong_b` | klip "tripo:bopong_b" · ruang 0,2 / 0,7 / 0,9 / 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Digendong (pasangan) | `tripo:gendong_b` | klip "tripo:gendong_b" · ruang 0,7 / 0,2 / 0,4 / 2,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Ditarik dari air (pasangan) | `tripo:tarik_air_b` | klip "tripo:tarik_air_b" · ruang 0,3 / 0,5 / 0,4 / 1,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Duduk | `tripo:sit` | klip "tripo:sit" · dipakai 51 · ruang 0,8 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Duduk bersila lalu berdiri | `tripo:bersila` | klip "tripo:bersila" · ruang 0,6 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Duduk di kursi lalu berdiri | `tripo:duduk_kursi` | klip "tripo:duduk_kursi" · ruang 0,4 / 0,3 / 0,4 / 1,8 · berpindah 0,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Frustrasi 1 | `tripo:frustrated_01` | klip "tripo:frustrated_01" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Frustrasi 2 | `tripo:frustrated_02` | klip "tripo:frustrated_02" · ruang 0,5 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Gemetar aneh | `tripo:freaky` | klip "tripo:freaky" · ruang 0,7 / 0,2 / 0,4 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Giring silang basket | `tripo:crossover_dribble` | klip "tripo:crossover_dribble" · ruang 0,8 / 0,3 / 0,8 / 1,7 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Golf | `tripo:golf` | klip "tripo:golf" · ruang 0,5 / 0,5 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Ikut menarik kemudi (penolong kanan) | `tripo:kemudi_b` | klip "tripo:kemudi_b" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Ikut menarik kemudi (penolong kiri) | `tripo:kemudi_c` | klip "tripo:kemudi_c" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Jalan | `tripo:walk` | klip "tripo:walk" · dipakai 11 · ruang 0,5 / 0,3 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Jalan lesu | `tripo:depressed` | klip "tripo:depressed" · dipakai 10 · ruang 0,9 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Jalan mundur | `tripo:jalan_mundur` | klip "tripo:jalan_mundur" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Jalan petantang-petenteng | `tripo:swagger` | klip "tripo:swagger" · ruang 0,5 / 0,4 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Jalan terseok (kaki kanan sakit) | `tripo:jalan_terseok` | klip "tripo:jalan_terseok" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Jatuh roboh | `tripo:fall` | klip "tripo:fall" · dipakai 3 · ruang 0,8 / 0,5 / 2,2 / 2,1 · berpindah 1,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Joget 1 | `tripo:dance_01` | klip "tripo:dance_01" · ruang 1,2 / 0,9 / 1,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Joget 2 | `tripo:dance_02` | klip "tripo:dance_02" · ruang 0,5 / 0,8 / 0,8 / 1,8 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Joget 3 | `tripo:dance_03` | klip "tripo:dance_03" · ruang 0,8 / 0,6 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Joget 4 | `tripo:dance_04` | klip "tripo:dance_04" · ruang 0,6 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Joget 5 | `tripo:dance_05` | klip "tripo:dance_05" · ruang 0,6 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Joget 6 | `tripo:dance_06` | klip "tripo:dance_06" · ruang 0,5 / 0,4 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kabur 1 | `tripo:flee_01` | klip "tripo:flee_01" · dipakai 2 · ruang 1,6 / 1,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kabur 2 | `tripo:flee_02` | klip "tripo:flee_02" · ruang 10,8 / 0,6 / 0,9 / 2,9 · berpindah 10,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kaget ketakutan | `tripo:frightened` | klip "tripo:frightened" · dipakai 9 · ruang 0,6 / 0,4 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kalah 1 | `tripo:defeat_02` | klip "tripo:defeat_02" · ruang 0,5 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kalah 2 (ambruk) | `tripo:defeat_03` | klip "tripo:defeat_03" · ruang 1,2 / 1,1 / 1,8 / 2,0 · berpindah 0,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kena pukul badan 1 | `tripo:hit_to_body_01` | klip "tripo:hit_to_body_01" · dipakai 1 · ruang 0,9 / 0,2 / 0,9 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kena pukul badan 2 | `tripo:hit_to_body_02` | klip "tripo:hit_to_body_02" · ruang 0,9 / 0,2 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kena pukul kepala | `tripo:hit_to_head` | klip "tripo:hit_to_head" · ruang 0,9 / 0,7 / 1,0 / 1,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kena pukul perut | `tripo:hit_to_stomach` | klip "tripo:hit_to_stomach" · ruang 0,8 / 0,2 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kena pukul samping | `tripo:hit_to_side` | klip "tripo:hit_to_side" · ruang 1,1 / 0,3 / 0,8 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kesakitan (duduk di tanah) | `tripo:hurt` | klip "tripo:hurt" · dipakai 3 · ruang 0,7 / 0,4 / 0,6 / 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kiper menangkap bola | `tripo:football_catch` | klip "tripo:football_catch" · dipakai 1 · ruang 0,8 / 0,2 / 0,8 / 2,1 · berpindah 0,6 m (depan/belakang/sampi… | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Kiper menyelamatkan bola | `tripo:football_save` | klip "tripo:football_save" · ruang 3,4 / 0,2 / 0,9 / 1,8 · berpindah 3,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lari | `tripo:run` | klip "tripo:run" · dipakai 11 · ruang 0,8 / 0,6 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lari naik tangga | `tripo:run_upstairs` | klip "tripo:run_upstairs" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lempar bisbol | `tripo:pitch_baseball` | klip "tripo:pitch_baseball" · ruang 1,1 / 0,6 / 0,6 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lipat tangan | `tripo:fold_arms` | klip "tripo:fold_arms" · dipakai 4 · ruang 0,4 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lompat | `tripo:jump` | klip "tripo:jump" · dipakai 1 · ruang 0,4 / 0,3 / 0,4 / 2,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lompat parit | `tripo:lompat_parit` | klip "tripo:lompat_parit" · ruang 3,9 / 0,2 / 0,5 / 1,8 · berpindah 3,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lompat tali 1 | `tripo:jump_rope_01` | klip "tripo:jump_rope_01" · ruang 0,5 / 0,5 / 1,0 / 1,9 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lompat tali 2 | `tripo:jump_rope_02` | klip "tripo:jump_rope_02" · ruang 0,5 / 0,7 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Lompat turun | `tripo:jump_down` | klip "tripo:jump_down" · dipakai 1 · ruang 2,3 / 0,5 / 0,5 / 2,6 · berpindah 1,6 m (depan/belakang/samping/ti… | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Main gim (duduk) | `tripo:play_video_game` | klip "tripo:play_video_game" · ruang 0,7 / 0,2 / 0,5 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Main HP (duduk) | `tripo:play_mobile_game` | klip "tripo:play_mobile_game" · dipakai 2 · ruang 0,7 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Maju lalu menembak jongkok | `tripo:shoot` | klip "tripo:shoot" · dipakai 8 · ruang 5,0 / 0,5 / 1,0 / 1,6 · berpindah 3,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Makan dari mangkuk | `tripo:makan` | klip "tripo:makan" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Marah 1 | `tripo:angry_01` | klip "tripo:angry_01" · ruang 0,7 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Marah 2 (sambil jalan) | `tripo:angry_02` | klip "tripo:angry_02" · ruang 0,7 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Marah 3 | `tripo:angry_03` | klip "tripo:angry_03" · ruang 0,9 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Melangkah ke samping kanan | `tripo:geser_kanan` | klip "tripo:geser_kanan" · ruang 0,2 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Melangkah ke samping kiri | `tripo:geser_kiri` | klip "tripo:geser_kiri" · ruang 0,2 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Melangkahi ambang pintu lalu ditarik balik (tokoh utama) | `tripo:ambang_a` | klip "tripo:ambang_a" · ruang 1,0 / 0,2 / 0,5 / 1,8 · berpindah 0,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Memalu paku | `tripo:memalu` | klip "tripo:memalu" · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Memancing | `tripo:memancing` | klip "tripo:memancing" · ruang 0,6 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Memanjat naik | `tripo:climb` | klip "tripo:climb" · dipakai 5 · ruang 3,0 / 0,5 / 0,9 / 3,2 · berpindah 2,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Memapah (tokoh utama) | `tripo:memapah_a` | klip "tripo:memapah_a" · ruang 0,4 / 0,3 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Memapah (yang dipapah) | `tripo:memapah_b` | klip "tripo:memapah_b" · ruang 0,4 / 0,3 / 0,7 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Membaca surat | `tripo:baca_surat` | klip "tripo:baca_surat" · ruang 0,4 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Membacok / menebang | `tripo:chop` | klip "tripo:chop" · dipakai 2 · ruang 0,9 / 0,2 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Membalut luka (tokoh utama) | `tripo:balut_a` | klip "tripo:balut_a" · ruang 0,7 / 0,2 / 0,3 / 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Membopong teman luka (tokoh utama) | `tripo:bopong_a` | klip "tripo:bopong_a" · ruang 0,5 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Membungkuk hormat | `tripo:bow` | klip "tripo:bow" · ruang 0,9 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menahan dahan | `tripo:menahan_dahan` | klip "tripo:menahan_dahan" · ruang 0,4 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menangis | `tripo:cry` | klip "tripo:cry" · ruang 0,4 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menarik balik (pasangan) | `tripo:ambang_b` | klip "tripo:ambang_b" · ruang 0,7 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menarik gerobak | `tripo:tarik_gerobak` | klip "tripo:tarik_gerobak" · ruang 0,4 / 0,3 / 0,5 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menarik kemudi bersama (pilot) | `tripo:kemudi_a` | klip "tripo:kemudi_a" · ruang 0,6 / 0,2 / 0,2 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menarik orang dari air (tokoh utama) | `tripo:tarik_air_a` | klip "tripo:tarik_air_a" · ruang 0,8 / 0,2 / 0,4 / 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menarik pintu | `tripo:tarik_pintu` | klip "tripo:tarik_pintu" · ruang 0,6 / 0,7 / 0,6 / 1,8 · berpindah 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menaruh benda di meja | `tripo:taruh_meja` | klip "tripo:taruh_meja" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mendaki lereng | `tripo:naik_lereng` | klip "tripo:naik_lereng" · ruang 3,0 / 0,2 / 0,4 / 2,2 · berpindah 2,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mendayung sampan | `tripo:mendayung` | klip "tripo:mendayung" · ruang 0,8 / 0,2 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mendorong gerobak | `tripo:dorong_gerobak` | klip "tripo:dorong_gerobak" · ruang 0,6 / 0,3 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mendorong pintu | `tripo:dorong_pintu` | klip "tripo:dorong_pintu" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menebas | `tripo:slash` | klip "tripo:slash" · ruang 0,9 / 0,2 / 1,1 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menelepon 1 (duduk) | `tripo:make_a_call_01` | klip "tripo:make_a_call_01" · dipakai 2 · ruang 0,5 / 0,2 / 0,3 / 1,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menelepon 2 | `tripo:make_a_call_02` | klip "tripo:make_a_call_02" · dipakai 2 · ruang 0,5 / 0,3 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengambil benda dari lantai | `tripo:ambil_lantai` | klip "tripo:ambil_lantai" · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengangguk | `tripo:mengangguk` | klip "tripo:mengangguk" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengangguk setuju | `tripo:agree` | klip "tripo:agree" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengangkat peti berdua (pasangan) | `tripo:angkat_peti_b` | klip "tripo:angkat_peti_b" · ruang 0,2 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengangkat peti berdua (tokoh utama) | `tripo:angkat_peti_a` | klip "tripo:angkat_peti_a" · ruang 0,6 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengecat | `tripo:mengecat` | klip "tripo:mengecat" · ruang 0,6 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengeluh 1 | `tripo:complain_01` | klip "tripo:complain_01" · dipakai 1 · ruang 0,8 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengeluh 2 | `tripo:complain_02` | klip "tripo:complain_02" · ruang 0,7 / 0,5 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mengetuk pintu | `tripo:ketuk_pintu` | klip "tripo:ketuk_pintu" · ruang 0,4 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menggali | `tripo:dig` | klip "tripo:dig" · ruang 0,9 / 0,3 / 0,4 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menggeleng | `tripo:menggeleng` | klip "tripo:menggeleng" · ruang 0,2 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menggendong di punggung (tokoh utama) | `tripo:gendong_a` | klip "tripo:gendong_a" · ruang 0,6 / 0,3 / 0,3 / 1,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menggergaji | `tripo:menggergaji` | klip "tripo:menggergaji" · ruang 0,6 / 0,2 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menggiring bola basket | `tripo:dribble` | klip "tripo:dribble" · ruang 1,8 / 0,9 / 1,7 / 1,7 · berpindah 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menimba air | `tripo:menimba` | klip "tripo:menimba" · ruang 0,6 / 0,2 / 0,2 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menunggu | `tripo:wait` | klip "tripo:wait" · dipakai 2 · ruang 0,3 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menunjuk arah | `tripo:menunjuk_arah` | klip "tripo:menunjuk_arah" · ruang 0,4 / 0,2 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menunjuk peta di meja | `tripo:tunjuk_peta` | klip "tripo:tunjuk_peta" · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menuntun (pasangan) | `tripo:menuntun_b` | klip "tripo:menuntun_b" · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menuntun (tokoh utama) | `tripo:menuntun_a` | klip "tripo:menuntun_a" · ruang 0,4 / 0,4 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menuruni lereng | `tripo:turun_lereng` | klip "tripo:turun_lereng" · ruang 3,1 / 0,2 / 0,4 / 2,7 · berpindah 2,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyanyi 1 | `tripo:sing_01` | klip "tripo:sing_01" · ruang 0,6 / 0,6 / 0,8 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyanyi 2 | `tripo:sing_02` | klip "tripo:sing_02" · ruang 1,1 / 0,6 / 1,0 / 1,8 · berpindah 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyanyi 3 | `tripo:sing_03` | klip "tripo:sing_03" · ruang 1,6 / 0,6 / 1,0 / 1,8 · berpindah 1,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyanyi 4 | `tripo:sing_04` | klip "tripo:sing_04" · ruang 0,7 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyapa 1 (sambil jalan) | `tripo:greet_01` | klip "tripo:greet_01" · dipakai 11 · ruang 0,6 / 0,3 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyapa 2 | `tripo:greet_02` | klip "tripo:greet_02" · dipakai 3 · ruang 0,6 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyapa 3 | `tripo:greet_03` | klip "tripo:greet_03" · ruang 0,7 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyapa 4 (sambil jalan) | `tripo:greet_04` | klip "tripo:greet_04" · ruang 0,6 / 0,3 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyekop | `tripo:shovel` | klip "tripo:shovel" · ruang 1,2 / 0,3 / 0,7 / 1,7 · berpindah 0,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Menyetir jip | `tripo:menyetir` | klip "tripo:menyetir" · ruang 0,7 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Merangkak (tangan dan lutut) | `tripo:merangkak` | klip "tripo:merangkak" · ruang 0,9 / 0,8 / 0,2 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Merapal mantra | `tripo:cast_a_spell` | klip "tripo:cast_a_spell" · ruang 0,9 / 0,6 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Merayap tiarap (tanpa senjata) | `tripo:merayap` | klip "tripo:merayap" · ruang 0,9 / 0,7 / 0,2 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Minum dari botol | `tripo:minum` | klip "tripo:minum" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Mulai jalan | `tripo:mulai_jalan` | klip "tripo:mulai_jalan" · ruang 2,9 / 0,2 / 0,4 / 1,8 · berpindah 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Naik jip (sisi sopir) | `tripo:naik_jip` | klip "tripo:naik_jip" · ruang 0,7 / 0,2 / 1,2 / 2,1 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Naik tangga (jalan) | `tripo:naik_tangga` | klip "tripo:naik_tangga" · ruang 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Naik tangga tegak | `tripo:naik_tangga_tegak` | klip "tripo:naik_tangga_tegak" · ruang 0,5 / 0,2 / 0,3 / 2,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Naik unta (jalan) | `tripo:berunta` | klip "tripo:berunta" · ruang 0,4 / 0,2 / 0,5 / 3,4 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Ngeri 1 | `tripo:scared_01` | klip "tripo:scared_01" · dipakai 6 · ruang 0,4 / 0,3 / 0,4 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Ngeri 2 | `tripo:scared_02` | klip "tripo:scared_02" · ruang 0,4 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Pemanasan | `tripo:warm_up` | klip "tripo:warm_up" · ruang 0,9 / 0,6 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Peregangan | `tripo:scratch` | klip "tripo:scratch" · ruang 0,9 / 0,5 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Pose hati | `tripo:heart_pose` | klip "tripo:heart_pose" · ruang 0,5 / 0,2 / 0,9 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Push-up | `tripo:press-up` | klip "tripo:press-up" · dipakai 1 · ruang 1,0 / 0,8 / 0,4 / 0,9 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Rayakan menang | `tripo:victory_celebration` | klip "tripo:victory_celebration" · dipakai 3 · ruang 0,4 / 0,4 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Salto | `tripo:flip` | klip "tripo:flip" · ruang 2,8 / 0,2 / 0,7 / 1,8 · berpindah 2,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Serah-terima (pasangan) | `tripo:serah_terima_b` | klip "tripo:serah_terima_b" · ruang 0,2 / 0,5 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Serah-terima (tokoh utama) | `tripo:serah_terima_a` | klip "tripo:serah_terima_a" · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Sit-up silang | `tripo:cross_body_crunch` | klip "tripo:cross_body_crunch" · ruang 0,9 / 0,7 / 0,5 / 1,0 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Takut | `tripo:afraid` | klip "tripo:afraid" · dipakai 10 · ruang 0,5 / 0,2 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tembak (diam) | `tripo:fire` | klip "tripo:fire" · ruang 1,3 / 0,2 / 0,3 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tembakan basket | `tripo:basketball_shot` | klip "tripo:basketball_shot" · ruang 2,6 / 0,2 / 0,5 / 1,9 · berpindah 2,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tendang depan 1 | `tripo:front_kick_01` | klip "tripo:front_kick_01" · ruang 0,5 / 0,6 / 1,6 / 1,9 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tendang depan 2 | `tripo:front_kick_02` | klip "tripo:front_kick_02" · ruang 0,9 / 0,9 / 1,0 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tepuk tangan | `tripo:clap` | klip "tripo:clap" · dipakai 4 · ruang 0,5 / 0,2 / 0,3 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Terbaring luka | `tripo:terbaring_luka` | klip "tripo:terbaring_luka" · ruang 0,8 / 1,0 / 0,4 / 0,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Terjun berguling | `tripo:dive` | klip "tripo:dive" · dipakai 2 · ruang 4,8 / 0,3 / 1,1 / 1,5 · berpindah 4,1 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tersedu | `tripo:sob` | klip "tripo:sob" · ruang 0,5 / 0,2 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tertawa 1 | `tripo:laugh_01` | klip "tripo:laugh_01" · ruang 0,9 / 0,2 / 0,6 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tertawa 2 | `tripo:laugh_02` | klip "tripo:laugh_02" · ruang 0,8 / 0,4 / 0,7 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tidur miring | `tripo:tidur` | klip "tripo:tidur" · ruang 0,5 / 0,2 / 1,0 / 0,5 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tinju 1 | `tripo:box_01` | klip "tripo:box_01" · ruang 1,0 / 0,6 / 0,4 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tinju 2 | `tripo:box_02` | klip "tripo:box_02" · ruang 1,0 / 0,6 / 0,6 / 1,7 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Tinju 3 | `tripo:box_03` | klip "tripo:box_03" · ruang 0,8 / 0,5 / 0,5 / 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Turun dari jip (sisi sopir) | `tripo:turun_jip` | klip "tripo:turun_jip" · ruang 0,7 / 0,2 / 1,4 / 2,1 · berpindah 0,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Turun tangga (jalan) | `tripo:turun_tangga` | klip "tripo:turun_tangga" · ruang 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Turun tangga tegak | `tripo:turun_tangga_tegak` | klip "tripo:turun_tangga_tegak" · ruang 0,5 / 0,2 / 0,3 / 2,6 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Umpan bola | `tripo:football_pass` | klip "tripo:football_pass" · ruang 0,9 / 0,2 / 1,9 / 1,8 · berpindah 1,3 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |
| Gerak tanpa senjata | Voli | `tripo:volleyball` | klip "tripo:volleyball" · ruang 1,9 / 1,0 / 0,6 / 2,0 · berpindah 1,2 m (depan/belakang/samping/tinggi) | `motion/PUSTAKA-GERAK.md` | cabang claude/lucid-hypatia-imnhgj |

## Kit dunia dan efek (motion/kit)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam.js | alur roda/rantai yang muncul tepat waktu dilewati · AL.pijak(aktor, .07) sesudah L.pose(t… | `alam.js:jejakKendaraan` | jejakKendaraan(L, {mulai: detik, dalam: .07, lapis: 0/1}) | `motion/kit/alam.js` | cabang claude/lucid-hypatia-imnhgj |
| alam.js | kawah bom yang baru ada sesudah detik itu (pasangan kit efek) · AL.siap() sekali, sesudah… | `alam.js:kawah` | kawah(x, z, jari, detik) | `motion/kit/alam.js` | cabang claude/lucid-hypatia-imnhgj |
| alam.js | tinggi tanah termasuk perbukitan di luar peta | `alam.js:tinggi` | tinggi(x, z) | `motion/kit/alam.js` | cabang claude/lucid-hypatia-imnhgj |
| bawahlaut.js | jejak gelembung di belakang benda yang lewat (torpedo, baling-baling) | `bawahlaut.js:jejak` | jejak(w, tb => V3 / null, {laju, umur, benih}) | `motion/kit/bawahlaut.js` | cabang claude/lucid-hypatia-imnhgj |
| bawahlaut.js | semburan gelembung sekali, u = detik sejak mulai (torpedo lepas, ledakan) | `bawahlaut.js:gelembungAwal` | gelembungAwal(x, y, z, u, n, benih, s) | `motion/kit/bawahlaut.js` | cabang claude/lucid-hypatia-imnhgj |
| bongkar.js | bagian yang disentuh → {id, nama, info}; BK.sorot(id) menyalakannya, BK.sorot(null) memad… | `bongkar.js:kena` | kena(raycaster) | `motion/kit/bongkar.js` | cabang claude/lucid-hypatia-imnhgj |
| bongkar.js | kotak batas saat itu, untuk mengatur kamera | `bongkar.js:kotak` | kotak(t, k) | `motion/kit/bongkar.js` | cabang claude/lucid-hypatia-imnhgj |
| bongkar.js | sembunyikan separuh kiri yang sudah bergeser (potongan bersih dari samping) | `bongkar.js:kiri` | kiri(false) | `motion/kit/bongkar.js` | cabang claude/lucid-hypatia-imnhgj |
| drama.js | angka besar di atas layar (jam, jarak, peluru); <small> untuk satuannya. hitung(t, [[t, n… | `drama.js:tampil` | tampil(html, alfa, skala) | `motion/kit/drama.js` | cabang claude/lucid-hypatia-imnhgj |
| drama.js | jam dunia: melambat mulus mulai detik a, normal lagi tepat di detik b. Semua benda memaka… | `drama.js:jamLambat` | jamLambat({a, b, v: .17}) | `motion/kit/drama.js` | cabang claude/lucid-hypatia-imnhgj |
| drama.js | ledakan benda yang kena tembak: kilat, percikan, lidah api tertiup ke arah e; untuk dentu… | `drama.js:kenaMesin` | kenaMesin(d, [x,y,z], [ex,ey,ez], {s}) | `motion/kit/drama.js` | cabang claude/lucid-hypatia-imnhgj |
| drama.js | letakkan pesawat di p, hidung ke q (letaknya sesaat lagi); garisnya harus terus maju | `drama.js:terbang` | terbang(g, p, q, miring, {rpm, w, naik}) | `motion/kit/drama.js` | cabang claude/lucid-hypatia-imnhgj |
| drama.js | rel kamera mulus (Catmull-Rom) → fungsi t untuk BIDIKAN. guncangan: pulsa(t - detik, kuat) | `drama.js:rel` | rel([[t, [p], [s], fov], …]) | `motion/kit/drama.js` | cabang claude/lucid-hypatia-imnhgj |
| drama.js | satu garis cahaya; warna 0 = jingga, 1 = hijau | `drama.js:push` | push(p, arah, panjang, tebal, warna) | `motion/kit/drama.js` | cabang claude/lucid-hypatia-imnhgj |
| efek.js | → [dx, dy, dz, miring] untuk kamera; makin jauh makin kecil, datang sedikit terlambat (ge… | `efek.js:guncang` | guncang(t, [[detik, x, z, s], …], cam) | `motion/kit/efek.js` | cabang claude/lucid-hypatia-imnhgj |
| efek.js | cangkang udara mampat saja (sudah termasuk di bom/air) | `efek.js:kejut` | kejut(u, x, y, z, s) | `motion/kit/efek.js` | cabang claude/lucid-hypatia-imnhgj |
| efek.js | meledak di AIR: kilat teredam, kejut di muka air, kolom air (kolomAir), cincin buih | `efek.js:air` | air(u, x, y, z, s, {benih}) | `motion/kit/efek.js` | cabang claude/lucid-hypatia-imnhgj |
| efek.js | peluru/bom meledak di TANAH. u = detik sejak meledak (boleh minus), s = besar (1 = granat… | `efek.js:bom` | bom(u, x, y, z, s, {benih, tanah: 0..1}) | `motion/kit/efek.js` | cabang claude/lucid-hypatia-imnhgj |
| efek.js | roda/kaki menghantam genangan (tirai air; butirnya AL.percik) | `efek.js:ciprat` | ciprat(t, tb => [x, y, z, yaw, kuat], benih, s) | `motion/kit/efek.js` | cabang claude/lucid-hypatia-imnhgj |
| efek.js | satu peluru pelacak · EFEK.hujam(u, x, y, z, s, benih) peluru menghunjam tanah: semburan … | `efek.js:pelacak` | pelacak(u, dari, ke, laju) | `motion/kit/efek.js` | cabang claude/lucid-hypatia-imnhgj |
| efek.js | tembakan meriam/senapan: lidah api, asap ke depan, debu terangkat dari tanah di bawah lar… | `efek.js:moncong` | moncong(u, [x,y,z], [arah], s, {tanah}) | `motion/kit/efek.js` | cabang claude/lucid-hypatia-imnhgj |
| laut.js | ledakan di darat/geladak: kilat, bola api, asap, pecahan | `laut.js:ledakan` | ledakan(u, x, y, z, s, o) | `motion/kit/laut.js` | cabang claude/lucid-hypatia-imnhgj |
| laut.js | semburan ledakan di air, u = detik sejak meledak | `laut.js:kolomAir` | kolomAir(u, x, y, z, tinggi, jari, o) | `motion/kit/laut.js` | cabang claude/lucid-hypatia-imnhgj |
| laut.js | tinggi air (sama dengan shader) | `laut.js:ombakH` | ombakH(x, z, t) | `motion/kit/laut.js` | cabang claude/lucid-hypatia-imnhgj |
| medan.js | benda diam: ditaruh & dimiringkan mengikuti tanah (condong 0 = tetap tegak) | `medan.js:taruh` | taruh(aktor, x, z, ry, {condong: 1, benam: .02, alas: [lebar, panj) | `motion/kit/medan.js` | cabang claude/lucid-hypatia-imnhgj |
| medan.js | tinggi tanah (persis permukaan segitiganya); MD.normal(x, z) | `medan.js:tinggi` | tinggi(x, z) | `motion/kit/medan.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | ============ [10b] KARAKTER SERI (engine chars3d + aturan motion-shorts-3d) | `tokoh.js` | /*@KIT tokoh*/ | `motion/kit/tokoh.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | ============ [8] MEJA PERANG (studio seri, dari 007) | `meja.js` | /*@KIT meja*/ | `motion/kit/meja.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | ALAM (seri Opa Jenderal) | `alam.js` | /*@KIT alam*/ | `motion/kit/alam.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | ALAT MEJA PERANG: gunting, pion bunker, peta kertas berlubang | `alat-meja.js` | /*@KIT alat-meja*/ | `motion/kit/alat-meja.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | Bahan bunyi generasi kedua (27 Des 2026): dibuat sesudah user menilai 36 dari 158 bunyi "… | `bahan.py` | /*@KIT bahan*/ | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | BAWAH LAUT (dipanen dari 046 Venturer vs U-864, disetujui user 26 Des 2026) | `bawahlaut.js` | /*@KIT bawahlaut*/ | `motion/kit/bawahlaut.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | BONGKAR (seri Opa Jenderal) | `bongkar.js` | /*@KIT bongkar*/ | `motion/kit/bongkar.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | BULDOSER RANTAI 1940-an (generik, baja dicat zaitun, tanpa lambang/nomor) | `buldoser.js` | /*@KIT buldoser*/ | `motion/kit/buldoser.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | Bunyi latar resep suasana (motion/kit/resep-suasana.js) + bunyi yang dulu ditulis ulang d… | `suasana.py` | /*@KIT suasana*/ | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | DEKOI KARET TIUP (seri Opa Jenderal; 002 Ghost Army) | `karet.js` | /*@KIT karet*/ | `motion/kit/karet.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | DRAMA (rumus 042 Old 666 yang disetujui user, 26 Des 2026) | `drama.js` | /*@KIT drama*/ | `motion/kit/drama.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | EFEK LEDAKAN & TEMBAKAN (seri Opa Jenderal) | `efek.js` | /*@KIT efek*/ | `motion/kit/efek.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | FORMA GLB (pustaka aset seri Opa Jenderal) | `forma.js` | /*@KIT forma*/ | `motion/kit/forma.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | GENANG: air yang naik di dalam ruangan tertutup, senter, dan cahaya darurat (seri Opa Jen… | `genang.js` | /*@KIT genang*/ | `motion/kit/genang.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | KENDARAAN HALUS (seri Opa Jenderal) | `kendaraan.js` | /*@KIT kendaraan*/ | `motion/kit/kendaraan.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | Kit SUARA jalur B: efek berlapis buatan sendiri (tanpa rekaman, tanpa kredit). Butuh nump… | `suara.py` | /*@KIT suara*/ | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | LANGIT BERAWAN (seri Opa Jenderal) | `langit.js` | /*@KIT langit*/ | `motion/kit/langit.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | LAUT, AIR, API, ASAP (seri Opa Jenderal) | `laut.js` | /*@KIT laut*/ | `motion/kit/laut.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | LINGKUNGAN P7 (seri Opa Jenderal) | `lingkungan.js` | /*@KIT lingkungan*/ | `motion/kit/lingkungan.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | MEDAN TEMPUR (seri Opa Jenderal) | `medan.js` | /*@KIT medan*/ | `motion/kit/medan.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (dulu terting… | `racikan.py` | /*@KIT racikan*/ | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | RAIH: tangan dan badan tentara stok mengikuti benda (seri Opa Jenderal) | `raih.js` | /*@KIT raih*/ | `motion/kit/raih.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | SALJU (dipanen dari 044 Audie Murphy, disetujui user 26 Des 2026) | `salju.js` | /*@KIT salju*/ | `motion/kit/salju.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | SERI — mesin episode Opa Jenderal (dari pola 003) | `seri.js` | /*@KIT seri*/ | `motion/kit/seri.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | STUDIO UJI ASET (alur "aset dulu", motion/arsip/SERAH-TERIMA.md §5 tahap A) | `studio-uji.js` | /*@KIT studio-uji*/ | `motion/kit/studio-uji.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | Tentara stok (Tripo, engine/pasukan-perang.js) di jalur motion. Paketnya dibuat tools/tri… | `tentara.js` | /*@KIT tentara*/ | `motion/kit/tentara.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | VEGETASI HALUS (seri Opa Jenderal) | `vegetasi.js` | /*@KIT vegetasi*/ | `motion/kit/vegetasi.js` | cabang claude/lucid-hypatia-imnhgj |
| raih.js | badan atas membungkuk (radian), dibagi ke tiga ruas punggung | `raih.js:tekuk` | tekuk(A, maju, miring, putar) | `motion/kit/raih.js` | cabang claude/lucid-hypatia-imnhgj |
| raih.js | badan turun h meter, telapak tetap menapak, lutut menekuk. Dipanggil tepat sesudah A.pose… | `raih.js:turun` | turun(A, h) | `motion/kit/raih.js` | cabang claude/lucid-hypatia-imnhgj |
| raih.js | kepala | `raih.js:nunduk` | nunduk(A, angguk, geleng) | `motion/kit/raih.js` | cabang claude/lucid-hypatia-imnhgj |
| raih.js | MENGGENGGAM gagang: titik = tengah gagang, sumbu = arah gagang ke sisi IBU JARI, tebal = … | `raih.js:pegang` | pegang(A, 'Right' / 'Left', titik, sumbu, {tebal, jari, siku, k, ge) | `motion/kit/raih.js` | cabang claude/lucid-hypatia-imnhgj |
| raih.js | merangkak dengan telapak dan lutut di tanah; klip = klip badan rebah (mis. 'tripo:swim' d… | `raih.js:rangkak` | rangkak(A, klip, {x, z, ry, d, fase, tanah}) | `motion/kit/raih.js` | cabang claude/lucid-hypatia-imnhgj |
| raih.js | telapak kaki di titik (anak tangga, bibir perahu) | `raih.js:pijak` | pijak(A, 'Right' / 'Left', titik, {k, lutut}) | `motion/kit/raih.js` | cabang claude/lucid-hypatia-imnhgj |
| raih.js | telapak tangan sampai di titik; k 0..1 campuran; siku = arah siku; jari = arah jari; tela… | `raih.js:raih` | raih(A, 'Right' / 'Left', titik, {k, siku, jari, telapak, genggam) | `motion/kit/raih.js` | cabang claude/lucid-hypatia-imnhgj |
| resep-kamera.js | → nama resep; RK.R[nama].nama / .ket / .asal keterangan. Lembar pratinjau: motion/resep/l… | `resep-kamera.js:daftar` | daftar() | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| resep-suasana.js | → {pal, laut, kit, bunyi, …}: pal = baris PALET; laut = {tampak, amp}; kit = kit yang har… | `resep-suasana.js:pakai` | pakai(nama) | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| resep-suasana.js | semua resep masuk PALET dengan kuncinya sendiri ('malam-laut', 'kokpit', …), lalu EP.pal … | `resep-suasana.js:pasang` | pasang() | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| resep-suasana.js | tiap frame (opsional): LAUT.visible dan LAUTU.uAmp.value menurut resep; UK.uAir kalau kit… | `resep-suasana.js:dunia` | dunia(nama, t) | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| salju.js | jejak satu orang berjalan lurus, sudah ada di belakang, bertambah di depan | `salju.js:jejakOrang` | jejakOrang(A, klip, x, z, ry, w0, w1, blk) | `motion/kit/salju.js` | cabang claude/lucid-hypatia-imnhgj |
| salju.js | satu lubang kaki di salju (pakai AL dan TENTARA_LAJU dari episode) | `salju.js:lubangKaki` | lubangKaki(x, z, ry, w, kiri) | `motion/kit/salju.js` | cabang claude/lucid-hypatia-imnhgj |
| tentara.js | → berjalan lurus dari (x, z), telapak tidak selip; A.maju('jalan', detik) → jarak tempuh … | `tentara.js:jalan` | jalan('jalan', detik, {x, z, ry, mulai: detikAwal}) | `motion/kit/tentara.js` | cabang claude/lucid-hypatia-imnhgj |

## Efek suara (suara.py)

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| bahan bunyi generasi kedua (motion/kit/bahan.py) | baja besar mengerang dan berderit: lambung, menara, pelat yang ditekuk (pengganti erang) | `derit_baja` | derit_baja(d, b=1, f=34., berat=1.) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | banyak orang bersorak menang (pengganti sorak) | `sorai` | sorai(d=3., b=1, n=26) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | banyak sepatu bot berjalan bersama, tidak persis serempak; tanah: kerikil, keras | `langkah_regu` | langkah_regu(n=10, laju=.5, b=1, orang=6, tanah='kerikil') | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | beberapa tentara berteriak bersahutan, katanya tidak jelas | `teriakan` | teriakan(d=2., b=1, n=4) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | benda berat diseret; bahan: logam, kayu, tanah | `seret` | seret(d, b=1, bahan='logam', kasar=.5) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | engsel, roda katup, atau katrol kering yang mencicit | `derit_engsel` | derit_engsel(d, b=1, f=170.) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | kayu berderit: papan geladak, roda gerobak, kursi | `derit_kayu` | derit_kayu(d, b=1, f=42.) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | kerumunan bergumam, tidak ada kata yang jelas | `gumam_orang` | gumam_orang(d=3., b=1, n=12) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | orang berbisik: bentuk mulut dari ucapan asli, pita suaranya diganti hembusan napas | `bisikan` | bisikan(d=2., b=1) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | peluru menembus kulit pesawat: letup tajam, pelat tipis bergetar, serpih kecil jatuh | `tembus_pelat` | tembus_pelat(b=1, n=6, laju=.075) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | satu tarikan lalu hembusan napas lewat mulut; berat = terengah | `tarik_napas` | tarik_napas(b=1, berat=.5) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bahan bunyi generasi kedua (motion/kit/bahan.py) | suara orang di ujung telepon atau radio, kata tidak jelas (pengganti corong) | `telepon` | telepon(d=2., b=1) | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | angin ladang + serangga, sunyi sebelum tembakan (asal 047) | `senyap` | senyap(d, b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | angin musim dingin (asal 044/051) | `dingin` | dingin(C, a, z, v=1., b=1, s=.35) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | api menyala terus (asal 044) | `bakar` | bakar(C, a, z, v=1., b=1, ramai=1.2) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | baling-baling di dalam air, syuh-syuh-syuh; hz boleh fungsi u 0..1 (asal 046) | `baling_air` | baling_air(d, b, hz, f=170., batuk=0.) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | baling-baling helikopter, tepukan rendah berulang (asal 053) | `bilah_heli` | bilah_heli(d, b, laju=11.) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | dayung sekoci (asal 049) | `dayung` | dayung(C, a, z, v=1., b=1, jeda=1.0) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | desis + siul baling-baling torpedo yang lewat; paling dekat di pas*lama (asal 046) | `torpedo_lewat` | torpedo_lewat(b, lama, v, dekat, pas=.5) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di dalam kapal selam yang kemasukan air: air tercurah, lambung mengerang, tetesan (asal 0… | `ruang_banjir` | ruang_banjir(C, a, z, v=1., b=1, deras=.5) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di dalam pesawat, teredam; bolong = angin masuk lubang (asal 042) | `kabin_pesawat` | kabin_pesawat(C, a, z, v=1., b=1, bolong=0, f=56, **k) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | di luar pesawat bermesin bintang (asal 042) | `luar_pesawat` | luar_pesawat(C, a, z, v=1., b=1, f=56, **k) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | geladak terbuka (asal 053) | `dek_terbuka` | dek_terbuka(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gelembung naik di air (asal 050) | `gelembung` | gelembung(d, b, n=30) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gema ruang batu (penjara, lorong) (asal 051) | `ruang_batu` | ruang_batu(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | gemuruh laut didengar dari dalam lambung (asal 046) | `dalamair` | dalamair(d, b) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | hujan deras di geladak (asal 043) | `hujan` | hujan(C, a, z, v=.3, b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | kapal selam karam, lambung mengerang dalam gelap (asal 050) | `lambung_erang` | lambung_erang(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | kokpit tertembak, mesin tersendat, angin masuk, panel bergetar (asal 052) | `kokpit_rusak` | kokpit_rusak(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | ladang sunyi sebelum tembakan, angin dan serangga (asal 047) | `ladang_sunyi` | ladang_sunyi(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | langkah banyak orang di tanah (asal 044/051) | `regu_jalan` | regu_jalan(C, a, z, v=1., b=1, laju=.27, pan=0., n=3) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut + angin di pantai atau geladak (asal 048) | `alas_laut` | alas_laut(C, a, z, v=.5, b=1, n=1.0) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut dalam, sunyi (asal 046) | `laut_dalam` | laut_dalam(C, a, z, v=1., b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | laut malam (asal 049) | `malam_laut` | malam_laut(C, a, z, v=1., b=1, besar=1.) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | meriam raksasa di cakrawala, gemuruh tanpa ketajaman (asal 043) | `meriam_jauh` | meriam_jauh(b, besar=1.) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | mesin turbin + haluan membelah air + angin; f = saring (Hz) kalau di dalam (asal 043) | `mesin_kapal` | mesin_kapal(C, a, z, v=1., b=1, f=None) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | motor listrik kapal selam merayap (asal 046) | `motor_listrik` | motor_listrik(d, b, f=62.) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | motor listrik torpedo: dengung bernada + desis baling-baling (asal 050) | `dengung_torpedo` | dengung_torpedo(d, b, f=240., naik=0.) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | orang berbisik, katanya tidak jelas (asal 046) | `bisik` | bisik(d, b) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | panel bergetar (asal 042/053) | `geletar` | geletar(C, a, z, v=.3, b=1) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | peluru memantul dari baja tebal, badan tank berdengung (asal 047) | `lonceng_baja` | lonceng_baja(b, f=1.) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | ruang kendali kapal selam di bawah air (asal 046) | `ruang_selam` | ruang_selam(C, a, z, v=1., b=0) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tank berjalan: mesin diesel menggeram, rantai berderak di roda gigi, sesekali mencicit (a… | `tank_jalan` | tank_jalan(d, b, v=1.) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tank merayap, diesel berat + rantai berderak (asal 044) | `rantai_tank` | rantai_tank(C, a, z, v=1., b=1, pan=0., tutupi=900) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | tarik dan buang napas (asal 050) | `napas` | napas(b) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| bunyi latar dan bunyi panen (motion/kit/suasana.py) | udara mampat menendang torpedo keluar tabung (asal 046) | `embus` | embus(b, d=.9) | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | air mengalir, percikan, atau puing kecil jatuh; laju = rapatnya | `gemericik` | gemericik(d, b=1, laju=22) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | air menyembur deras dari selang, pipa, atau lubang | `selang` | selang(d, b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | alarm atau bel berdering | `dering` | dering(d, b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | angin; siulan = kerasnya lengking | `angin` | angin(d, b=1, siulan=.4) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | api menyala dan berderak; ramai = banyaknya letupan | `api` | api(d, b=1, ramai=1.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | ban atau rem berdecit | `decit` | decit(d, b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | banyak orang bersorak; n = jumlah orang (dinilai user kurang: episode baru pakai sorai, t… | `sorak` | sorak(d, b=1, n=54) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | benda berat jatuh atau membentur; f kecil = makin berat | `gedebuk` | gedebuk(b=1, f=62., tau=.16) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | benda bergerak lewat (Doppler), dari jarak dan sumber bunyinya | `lewat` | lewat(jarak, sumber, acuan=20.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | bom jatuh | `siul` | siul(d, b=1, f0=2100., f1=820.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | bom/torpedo meledak di air: dentum teredam, semburan naik, air jatuh kembali | `plume` | plume(b=1, besar=1.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | haluan membelah air | `belah` | belah(d, b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | kaca pecah: hentakan lalu serpihan berjatuhan | `kaca` | kaca(b=1, besar=1.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | kertas digeser atau dibalik | `kertas` | kertas(b=1, d=.28) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | lambung kapal mengerang (stick-slip lewat resonansi pelat) (dinilai user kurang: episode … | `erang` | erang(d, b=1, f=70., kuat=1.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | langkah sepatu; n = jumlah, laju = jeda | `langkah` | langkah(n, laju=.5, b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | ledakan; besar = ukuran, jauh 0..1 = makin teredam | `ledak` | ledak(b=1, besar=1., jauh=0.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | logam berdenting; F = nada, tau = panjang gaung (kunci, gelas, lonceng) | `denting` | denting(b=1, F=(410, 933, 1480, 2210, 3070), tau=.35) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | meriam antipesawat meletus di udara | `flak` | flak(b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | mesin bintang: letupan silinder + baling-baling; f0 = letupan/dtk; rpm(u) pengali nada | `radial` | radial(d, b=1, f0=56., rpm=lambda u: 1. + 0 * u, kasar=.5) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | mesin kapal: hentak + dengung; rpm(u) 0..1 | `mesin` | mesin(d, b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | mesin pesawat pemburu, sumber untuk lewat() | `pemburu` | pemburu(b=1, f0=104.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | ombak dan laut lepas; besar = tinggi ombaknya | `laut` | laut(d, b=1, besar=1.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | pelat besi sobek | `sobek` | sobek(d, b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | peluru menembus kulit aluminium: tok tajam + dengung pelat (dinilai user kurang: episode … | `kena` | kena(b=1, n=6, laju=.055) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | pesawat lewat; titik terdekat di pas*lama | `lintas` | lintas(b=1, lama=1.6, dekat=9., v=130., f0=104., pas=.5) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | pompa kapal bekerja berulang | `pompa` | pompa(d, b=1, laju=2.2) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | rana + film digulung | `jepret` | jepret(b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | rentetan meriam otomatis 20 mm | `meriam` | meriam(b=1, n=4, laju=.12) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | satu detak jantung (lub-dub) | `jantung` | jantung(b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | satu teriakan burung camar | `camar` | camar(b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | senapan mesin berat 12,7 mm: ledakan pendek, tiap peluru sedikit beda, gema badan | `senapan` | senapan(d, b=1, laju=12.5, berat=1.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | suara orang di ujung telepon, tanpa kata (dinilai user kurang: episode baru pakai telepon… | `corong` | corong(d, b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | terompet Jericho + baling-baling mesin | `sirene` | sirene(b=1, f0=520., f1=760.) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| efek suara tunggal (motion/kit/suara.py) | uap atau udara bocor mendesis | `desis` | desis(d, b=1) | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | air menetes di ruang besi (asal 050) | `tetes` | tetes(C, t, v=.3, b=1, n=6, jeda=.62) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | badan pesawat patah dua di landasan (asal 055) | `pesawat_patah` | pesawat_patah(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | banyak orang mendorong benda besi berat sambil berteriak (asal 053) | `seret_besi` | seret_besi(C, a, z, v=.62, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bata atau batu berjatuhan (asal 051) | `bata_jatuh` | bata_jatuh(C, t, v=.4, b=1, n=14) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang berteriak, katanya tidak jelas (asal 051) | `teriak` | teriak(C, t, v=.28, p=0., b=1, d=1.8) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | beberapa orang mendorong meriam atau benda beroda berat (asal 047) | `dorong_meriam` | dorong_meriam(C, a, z, v=.42, p=-.2, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | berjalan di ruangan yang tergenang (asal 049) | `langkah_air` | langkah_air(C, t, v=.55, p=-.2, b=1, n=4, jeda=.9) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bom atau peluru meriam jatuh: siulan, ledakan, puing berjatuhan (asal 048) | `bom_jatuh` | bom_jatuh(C, t, v=1., p=0., b=1, besar=1.3) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | bom kena tembok: dentuman, bata berjatuhan satu-satu, debu puing (asal 051) | `tembok_runtuh` | tembok_runtuh(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | cangkir digeser lalu beradu (asal 049) | `cangkir` | cangkir(C, t, v=.3, p=-.2, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | deret balok kayu didorong di peta lalu berhenti (asal 044) | `geser_kayu` | geser_kayu(C, t, v=.5, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | deret peluru menyapu air (asal 054) | `ciprat_rentet` | ciprat_rentet(C, t, v=.5, p=0., b=1, n=20, jeda=.07) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | dermaga tenang: riak, angin, camar (asal 054) | `dermaga` | dermaga(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | desing peluru meriam mendekat, berhenti tepat saat kena (asal 043) | `peluru_datang` | peluru_datang(C, t, v=.3, p=0., b=1, d=.75) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | detak jantung selama gerak lambat, makin keras (asal 042–053) | `jantung_lambat` | jantung_lambat(C, a, z, v=.66, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | granat meledak di dalam tank, teredam baja (asal 047) | `meledak_dari_dalam` | meledak_dari_dalam(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | gudang peledak atau dok meledak, ledakan terbesar di episode (asal 045) | `ledakan_raksasa` | ledakan_raksasa(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | halaman buku dibalik: diangkat, menyapu udara, lalu jatuh (asal 049) | `halaman` | halaman(C, t, v=.34, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | haluan kapal putus lalu jatuh ke laut, ledakan susul-menyusul (asal 043) | `haluan_patah` | haluan_patah(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | helikopter dibuang ke laut, menghantam air (asal 053) | `heli_jatuh` | heli_jatuh(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jam berdetak; bisa makin keras untuk hitung mundur (asal 051) | `detak` | detak(C, a, z, v=.12, v1=None, dt=.5) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jangkrik malam (asal 047) | `jangkrik` | jangkrik(C, a, z, v=.045, p=.3) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jari mengetuk kaca jarum bensin (asal 053) | `ketuk_kaca` | ketuk_kaca(C, t, v=.42, p=.1, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | jeruji atau palang besi penjara beradu (asal 051) | `jeruji` | jeruji(C, t, v=.5, p=-.1, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kabel baja atau rantai diseret di geladak (asal 053) | `kabel_seret` | kabel_seret(C, t, v=.55, p=.3, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kain parasut keluar berkibar, mengembang dengan hentakan, lalu talinya menegang (asal 055) | `parasut` | parasut(C, t, v=.5, p=-.4, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kanopi pesawat ditarik paksa lalu tangannya terlepas (asal 052) | `kanopi_macet` | kanopi_macet(C, t, v=.7, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal kecil berjalan: mesin, haluan membelah air, laut (asal 054) | `perahu` | perahu(C, a, z, v=1., b=1, rpm=lambda u: 1. + 0 * u) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapal menabrak gerbang baja: dentuman, gerbang berdentang, haluan remuk, air tersibak (as… | `benturan_baja` | benturan_baja(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kapur mencoret papan tulis (asal 052) | `kapur` | kapur(C, t, v=.22, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kerumunan bergumam rendah (asal 054) | `gumam` | gumam(C, a, z, v=.22, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | kicau burung pendek, tanda aman kembali (asal 052) | `burung` | burung(C, t, v=.12, p=.3, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | laci besi ditarik sampai mentok (asal 049) | `laci` | laci(C, t, v=.7, p=.15, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | lampu putus satu-satu, dengung listrik turun lalu mati (asal 043) | `lampu_padam` | lampu_padam(C, t, v=.4, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ledakan di dalam air, didengar dari kapal selam lain (asal 046) | `dentuman_bawah_air` | dentuman_bawah_air(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | lonceng tanda menyelam atau bahaya, cepat (asal 050) | `lonceng_selam` | lonceng_selam(C, t, v=.5, p=.2, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | menara atau tabung berputar lalu terkunci (asal 047/043) | `putar_menara` | putar_menara(C, a, z, v=.55, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | menara rusak dipaksa berputar, cincinnya menggesek (asal 047) | `menara_macet` | menara_macet(C, a, z, v=.9, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | meniup kantong udara, makin kencang tiap tiupan (asal 050) | `kantong_napas` | kantong_napas(C, t, v=.75, b=1, n=4) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin dimatikan, baling-baling melambat lalu berhenti (asal 053) | `mesin_mati` | mesin_mati(C, a, z, v=1.35, b=1, f=56) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin kapal didengar dari ruang dalam (asal 045) | `mesin_dari_dalam` | mesin_dari_dalam(C, a, z, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | mesin pesawat meletup-letup lalu lemah (asal 052) | `mesin_batuk` | mesin_batuk(C, t, v=.28, p=.2, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | motor listrik melambat lalu mati, baterai habis (asal 046) | `motor_padam` | motor_padam(C, t, v=.8, d=2.1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | oli panas menyembur ke kaca (asal 052) | `oli_menyembur` | oli_menyembur(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang merayap di rumput (asal 047) | `merayap` | merayap(C, a, z, v=.22, p=.2, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang muncul ke permukaan (asal 049) | `kepala_muncul` | kepala_muncul(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | orang terjun ke air (asal 049) | `masuk_air` | masuk_air(C, t, v=.95, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | papan kapal atau roda kemudi kayu berderit (asal 054) | `kayu_derit` | kayu_derit(C, t, v=.7, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pelatuk ditarik, pelurunya habis (asal 044) | `klik_kosong` | klik_kosong(C, t, v=1., p=.05, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluit atau klakson kapal di kejauhan (asal 053) | `peluit_kapal` | peluit_kapal(C, t, v=.35, p=.1, d=1.3) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluit penjaga atau perwira (asal 051) | `peluit` | peluit(C, t, v=.10, p=.3) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru besar menembus kapal: ledakan, pelat sobek, serpihan (asal 043) | `kena_besar` | kena_besar(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru di peti meletus sendiri karena api, tidak beraturan (asal 055) | `peluru_meletus` | peluru_meletus(C, t, v=.55, b=1, n=9) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru didorong masuk laras, lalu kuncinya menutup (asal 047) | `isi_meriam` | isi_meriam(C, t, v=.5, p=.2, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru kena, didengar dari dalam tank (asal 047) | `pantul_dari_dalam` | pantul_dari_dalam(C, t, v=1., p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru mental dari baja tank: dentang, ledakan kecil, desing pantulan (asal 047) | `pantul_tank` | pantul_tank(C, t, v=1., p=0., b=1, f=1.) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | peluru meriam meleset, tiang air naik lalu jatuh (asal 043) | `tiang_air` | tiang_air(C, t, v=.9, p=0., b=1, besar=1.5) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pemburu lawan menembak dari dekat, meriam dan senapan bersamaan (asal 052) | `pesawat_menembak` | pesawat_menembak(C, a, z, v=.7, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pensil menggores kertas atau peta, goresan demi goresan; f = goresan per 2 detik (asal 05… | `pensil` | pensil(C, a, z, v=.3, b=1, f=9) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | periskop muncul, air menetes dari lensanya (asal 046) | `periskop` | periskop(C, t, v=.8, p=.1, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat kita ditembaki, pelatnya kena bertubi-tubi (asal 052) | `tertembak` | tertembak(C, a, z, v=.7, b=1, n=8) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat melintas dekat, dari jauh lalu menjauh (asal 048/051) | `pesawat_lewat` | pesawat_lewat(C, t, v=.8, p=0., b=1, lama=1.6, laju=150, f=104, dekat=8) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat menukik, raungnya naik (asal 052) | `menukik` | menukik(C, a, z, v=1.25, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pesawat rusak menyentuh landasan, ban berdecit, badan bergesek (asal 055) | `mendarat_darurat` | mendarat_darurat(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | ping sonar pemburu kapal selam (asal 049) | `asdic` | asdic(C, t, v=.13, p=.4, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu baja jebol, engsel sobek, daun pintu jatuh (asal 051) | `pintu_jebol` | pintu_jebol(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu palka bom terbuka, terkunci, angin masuk (asal 051) | `palka_bom` | palka_bom(C, t, v=.7, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pintu sekat atau palka baja ditutup lalu dikunci (asal 050) | `tutup_palka` | tutup_palka(C, t, v=.55, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pipa pecah lalu air menyembur di ruangan (asal 049) | `pipa_pecah` | pipa_pecah(C, a, z, v=.8, p=-.35, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | pita peluru ditarik dari peti lalu dipasang (asal 044) | `pita_peluru` | pita_peluru(C, t, v=.5, p=.1, b=1, n=16) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | radio berdesis lalu suara operator tanpa kata (asal 053) | `radio` | radio(C, a, z, v=.34, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda katup diputar, berderit tiap putaran (asal 049) | `roda_katup` | roda_katup(C, t, v=.36, p=-.35, b=1, n=3) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | roda pesawat menghantam geladak, ban berdecit, lalu memantul sekali (asal 053) | `roda_pantul` | roda_pantul(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sakelar besar, lampu sorot menyala (asal 045) | `sakelar` | sakelar(C, t, v=.8, p=-.1, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu dentang lonceng, panjang; untuk penutup atau kabar duka (asal 049) | `lonceng_kapal` | lonceng_kapal(C, t, v=.42, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu peluru masuk air (asal 054) | `ciprat` | ciprat(C, t, v=.5, p=0., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | satu selongsong meriam besar jatuh berdentang (asal 048) | `selongsong_meriam` | selongsong_meriam(C, t, v=.30, p=.2, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | sekat kapal jebol, baut putus satu-satu, lampu pecah (asal 049) | `sekat_jebol` | sekat_jebol(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | selongsong kuningan berjatuhan dan memantul di geladak atau baja (asal 044) | `selongsong` | selongsong(C, t, v=.22, b=1, n=8, jeda=.12) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin di kejauhan, teredam (asal 045) | `senapan_jauh` | senapan_jauh(C, a, z, v=.4, p=0., b=1, laju=11, jauh=2200) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | senapan mesin dikokang: baut ditarik, mentok, lalu menghantam maju (asal 044) | `kokang` | kokang(C, t, v=.55, p=.1, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tanda masuk gerak lambat (asal 047/044) | `waktu_melambat` | waktu_melambat(C, t, v=1.1, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangan memukul kaca kanopi berulang (asal 052) | `pukul_kaca` | pukul_kaca(C, t, v=.75, b=1, n=5, jeda=.57) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tangki bensin meletup, tutupnya terbang lalu jatuh di baja (asal 044) | `tutup_tangki` | tutup_tangki(C, t, v=1., p=.1, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tembakan meriam tank atau meriam antitank (asal 047) | `meriam_tank` | meriam_tank(C, t, v=1., p=0., b=1, besar=1.4) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | tong bom laut bergulir, masuk air, lalu meledak di bawah (asal 049) | `bom_laut` | bom_laut(C, t, v=1., p=-.2, b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | torpedo ditendang udara mampat dari tabung geladak (asal 043) | `torpedo_lepas` | torpedo_lepas(C, t, v=1., p=0., b=1, k=1.) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | torpedo menghantam lambung: dentuman, tiang air, pelat sobek, kapal mengerang (asal 050) | `torpedo_kena` | torpedo_kena(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |
| racikan bunyi per kejadian (motion/kit/racikan.py) | waktu kembali normal: sunyi sekejap lalu dentuman (asal 042–050) | `dentuman_puncak` | dentuman_puncak(C, t, v=1., b=1) | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |

## Tekstur hasil hitungan sendiri

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| alam | Tekstur Daun | `daun` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/daun.webp` | cabang claude/lucid-hypatia-imnhgj |
| alam | Tekstur Kerikil | `kerikil` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/kerikil.webp` | cabang claude/lucid-hypatia-imnhgj |
| alam | Tekstur Kulit | `kulit` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/kulit.webp` | cabang claude/lucid-hypatia-imnhgj |
| alam | Tekstur Serasah | `serasah` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/serasah.webp` | cabang claude/lucid-hypatia-imnhgj |
| alam | Tekstur Tanah | `tanah` | dipakai kit alam.js (motion/tools/panggang-alam.py) | `assets/alam/tanah.webp` | cabang claude/lucid-hypatia-imnhgj |
| langit | Tekstur Awan cumulus | `awan-cumulus` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/awan-cumulus.webp` | cabang claude/lucid-hypatia-imnhgj |
| langit | Tekstur Buih | `buih` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/buih.webp` | cabang claude/lucid-hypatia-imnhgj |
| langit | Tekstur Ombak | `ombak` | dipakai kit langit.js dan laut.js (motion/tools/panggang-langit.py) | `assets/langit/ombak.webp` | cabang claude/lucid-hypatia-imnhgj |

## Alat

| Kelompok | Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|---|
| motion/kit | RESEP KAMERA: sudut khas 039–053 jadi fungsi siap pakai (seri Opa Jenderal) | `resep-kamera.js` | /*@KIT resep-kamera*/ | `motion/kit/resep-kamera.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/kit | RESEP SUASANA: satu nama untuk cahaya, langit, kabut, laut, cuaca, dan bunyi latar (seri … | `resep-suasana.js` | /*@KIT resep-suasana*/ | `motion/kit/resep-suasana.js` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Angkanya petunjuk mencari masalah, BUKAN target: yang menentukan motion/PANDUAN.md §12. | `motion/tools/cek-bidikan.cjs` |  | `motion/tools/cek-bidikan.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Apakah episode ini dibuat sebelum aturan sekarang? Daftarnya cuma di motion/episode-lama.… | `motion/tools/aturan.py` |  | `motion/tools/aturan.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Bank suara py | `motion/tools/bank-suara.py` |  | `motion/tools/bank-suara.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Batas lemah py | `motion/tools/batas-lemah.py` |  | `motion/tools/batas-lemah.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Bundel GLB Forma untuk satu folder kerja motion-format (badan statis aset seri, lihat mot… | `motion/tools/glb-data.py` |  | `motion/tools/glb-data.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek alur py | `motion/tools/cek-alur.py` |  | `motion/tools/cek-alur.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek campur py | `motion/tools/cek-campur.py` |  | `motion/tools/cek-campur.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek GERAK satu episode motion (bukan potret diam): benda yang berhenti mendadak, muncul/h… | `motion/tools/cek-gerak.cjs` |  | `motion/tools/cek-gerak.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek lemah cjs | `motion/tools/cek-lemah.cjs` |  | `motion/tools/cek-lemah.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek orang cjs | `motion/tools/cek-orang.cjs` |  | `motion/tools/cek-orang.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek ORANG satu episode motion: badan nembus benda, dua orang bertumpuk, orang kaku sepert… | `motion/tools/cek-tembus.cjs` |  | `motion/tools/cek-tembus.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek panen py | `motion/tools/cek-panen.py` |  | `motion/tools/cek-panen.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek pub cjs | `motion/tools/cek-pub.cjs` |  | `motion/tools/cek-pub.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek resep py | `motion/tools/cek-resep.py` |  | `motion/tools/cek-resep.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cek titik cjs | `motion/tools/cek-titik.cjs` |  | `motion/tools/cek-titik.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Cocokkan waktu tiap kata dari VO yang naskahnya sudah pasti → episodes/<EP>/words.json (g… | `motion/tools/sejajar-vo.py` |  | `motion/tools/sejajar-vo.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Data ep py | `motion/tools/data-ep.py` |  | `motion/tools/data-ep.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Dialog gratis py | `motion/tools/dialog-gratis.py` |  | `motion/tools/dialog-gratis.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Gerbang py | `motion/tools/gerbang.py` |  | `motion/tools/gerbang.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Gerbang sebelum pratinjau ditunjukkan ke user: semua cek dijalankan, hasilnya dua daftar,… | `motion/tools/gerbang.sh` |  | `motion/tools/gerbang.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Hitung tekstur alam untuk motion/kit/alam.js → assets/alam/ (ubin berulang, semua hitunga… | `motion/tools/panggang-alam.py` |  | `motion/tools/panggang-alam.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Juri py | `motion/tools/juri.py` |  | `motion/tools/juri.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Kebalikan ep-rakit.py: ambil lagi ep.src dari scene.html (dipakai saat merevisi episode d… | `motion/tools/ep-urai.py` |  | `motion/tools/ep-urai.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Kit bersama di dalam scene.html tanpa menyalinnya ke resep episode. | `motion/tools/kit-sisip.py` |  | `motion/tools/kit-sisip.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Kuatkan SFX hasil motion/tools/sfx.mjs supaya bom dan tembakan terdengar heboh di speaker… | `motion/tools/sfx-heboh.sh` |  | `motion/tools/sfx-heboh.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Lembar untuk JURI (tes bisu, motion/PANDUAN.md §12): tiap adegan 3 gambar (awal, tengah, … | `motion/tools/lembar-juri.cjs` |  | `motion/tools/lembar-juri.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Mulai adegan episode baru: kerangka jalan (laut, kapal, jam, gerak lambat, ledakan) + wak… | `motion/tools/mulai.sh` |  | `motion/tools/mulai.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Narator, subtitle, dan gambar harus mulai bersamaan: python3 motion/tools/cek-vo.py <EP> | `motion/tools/cek-vo.py` |  | `motion/tools/cek-vo.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Panggang awan 3D dan ubin laut jadi gambar, supaya pratinjau ringan (kit motion/kit/langi… | `motion/tools/panggang-langit.py` |  | `motion/tools/panggang-langit.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Pasang pustaka gerak CozyClay (assets/gerak/*.json, data hasil panggang) ke folder kerja … | `motion/tools/gerak-lib.py` |  | `motion/tools/gerak-lib.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Pasang semua kebutuhan jalur B di container baru (sekitar 1–2 menit), di luar repo. Aman … | `motion/tools/siap-alat.sh` |  | `motion/tools/siap-alat.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Pembungkus Chromium untuk container cloud Claude Code (tanpa GPU, root): dipakai mf.py po… | `motion/tools/chrome-cloud.sh` |  | `motion/tools/chrome-cloud.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Pola 9 py | `motion/tools/pola-9.py` |  | `motion/tools/pola-9.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Potret cepat beberapa detik sekaligus. Dipanggil intip.sh; argumen: <EP> <folder> <detik,… | `motion/tools/intip.cjs` |  | `motion/tools/intip.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Pustaka gerak py | `motion/tools/pustaka-gerak.py` |  | `motion/tools/pustaka-gerak.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Rakit adegan uji aset (motion/arsip/SERAH-TERIMA.md §5 tahap A) dari adegan episode yang … | `motion/tools/uji-aset.sh` |  | `motion/tools/uji-aset.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Rakit lalu potret banyak detik sekaligus jadi SATU lembar (sekitar setengah menit). Pakai… | `motion/tools/intip.sh` |  | `motion/tools/intip.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Rakit pratinjau mandiri satu file (untuk artefak claude.ai) dari folder kerja motion-form… | `motion/tools/bangun-pub.py` |  | `motion/tools/bangun-pub.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Rakit scene.html episode baru dari sumber episode (ep.src) + kerangka seri. | `motion/tools/ep-rakit.py` |  | `motion/tools/ep-rakit.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Rakit ulang folder kerja motion-format satu episode dari repo ini + skill yang terpasang. | `motion/tools/siapkan.sh` |  | `motion/tools/siapkan.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Render mp4 py | `motion/tools/render-mp4.py` |  | `motion/tools/render-mp4.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Render SFX + ambience satu episode (synth seri engine/sfx.js) ke WAV. | `motion/tools/sfx.mjs` |  | `motion/tools/sfx.mjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Seluruh rantai suara sekali jalan: sfx.py → heboh → naik → cek narator (volume patokan 04… | `motion/tools/suara.sh` |  | `motion/tools/suara.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Sfx naik py | `motion/tools/sfx-naik.py` |  | `motion/tools/sfx-naik.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Simpan hasil kerja satu episode dari output/mf/<EP> ke motion/episodes/<EP> (scene jadi r… | `motion/tools/simpan.sh` |  | `motion/tools/simpan.sh` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Terapkan / buat resep perubahan (format `diff -e`) terhadap template resep skill motion-f… | `motion/tools/edpatch.py` |  | `motion/tools/edpatch.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Titik mjs | `motion/tools/titik.mjs` |  | `motion/tools/titik.mjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Uji medan cjs | `motion/tools/uji-medan.cjs` |  | `motion/tools/uji-medan.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Ukur gerak cjs | `motion/tools/ukur-gerak.cjs` |  | `motion/tools/ukur-gerak.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Ukur ruang cjs | `motion/tools/ukur-ruang.cjs` |  | `motion/tools/ukur-ruang.cjs` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | Vo gratis py | `motion/tools/vo-gratis.py` |  | `motion/tools/vo-gratis.py` | cabang claude/lucid-hypatia-imnhgj |
| motion/tools | words.json (VO asli ElevenLabs) → kata.js untuk subtitle motion-format. | `motion/tools/kata-ep.py` |  | `motion/tools/kata-ep.py` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Alat bersama kit episode 042–059: penulis .forma dengan baris `# lukis:`, senapan mesin 1… | `tools/forma/alat-cerita.mjs` |  | `tools/forma/alat-cerita.mjs` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Alat bersama semua kit alutsista (udara, laut, lapis baja, artileri, senjata, helikopter)… | `tools/forma/alat-perang.mjs` |  | `tools/forma/alat-perang.mjs` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Aset per episode YT-Mobil (bukan stok alutsista): gabungan DATA dari kit per episode, ben… | `tools/forma/stok-cerita.mjs` |  | `tools/forma/stok-cerita.mjs` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Cek balik py | `tools/forma/cek-balik.py` |  | `tools/forma/cek-balik.py` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Cek berkedip: mencari permukaan beda warna yang menempel di bidang yang sama dan TAMPAK d… | `tools/forma/cek-kedip.mjs` |  | `tools/forma/cek-kedip.mjs` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Cek melar py | `tools/forma/cek-melar.py` |  | `tools/forma/cek-melar.py` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Daftar stok alutsista: gabungan DATA dari semua kit-alut-*.mjs, bentuknya sama dengan STO… | `tools/forma/stok-alutsista.mjs` |  | `tools/forma/stok-alutsista.mjs` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Lembar gambar aset satu episode: potret.mjs per benda, lalu disusun jadi satu JPG berjudu… | `tools/forma/lembar-episode.py` |  | `tools/forma/lembar-episode.py` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Lembar potret aset: material asli seri (motion/kit/forma.js) + tentara 1,75 m sebagai pem… | `tools/forma/potret.mjs` |  | `tools/forma/potret.mjs` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Mengecilkan GLB aset perang sesudah forma-build: catatan penyunting Sculta dibuang, bentu… | `tools/forma/ringkas-glb.mjs` |  | `tools/forma/ringkas-glb.mjs` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | Tanam tekstur + UV ke dalam .glb hasil Sculta (langkah kedua sesudah tools/forma-build.mj… | `tools/forma/tanam-tekstur.py` |  | `tools/forma/tanam-tekstur.py` | cabang claude/lucid-hypatia-imnhgj |
| tools/forma | YT-Mobil: stok aset perang YT-Perang (kit-kendaraan/medan/kamp-perang) tidak disalin ke r… | `tools/forma/stok-perang.mjs` |  | `tools/forma/stok-perang.mjs` | cabang claude/lucid-hypatia-imnhgj |
