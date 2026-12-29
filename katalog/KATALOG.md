# Daftar pusat bahan seri Opa Jenderal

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
| [Benda 3D (GLB)](#benda-3d-glb) | 0 | 34 |
| [Komponen interior (isi-*)](#komponen-interior-isi) | 0 | 3 |
| [Tokoh dan karakter stok](#tokoh-dan-karakter-stok) | 0 | 51 |
| [Pasukan perang](#pasukan-perang) | 0 | 28 |
| [Barang di tangan](#barang-di-tangan) | 0 | 46 |
| [Kit dunia dan efek (motion/kit)](#kit-dunia-dan-efek-motion-kit) | 0 | 5 |
| [Efek suara (suara.py)](#efek-suara-suara-py) | 0 | 170 |
| [Alat](#alat) | 0 | 11 |

## Baru di cabang, belum di main

Sudah dibuat sesi lain tapi belum digabung. Pakai dari cabangnya (`git show origin/<cabang>:<letak>`), jangan dibuat ulang.

| Jenis | Nama | Kunci | Letak | Cabang |
|---|---|---|---|---|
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
| kit | Bahan bunyi generasi kedua (27 Des 2026): dibuat sesudah user menilai 36 dari 1… | `bahan.py` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| kit | Bunyi latar resep suasana (motion/kit/resep-suasana.js) + bunyi yang dulu ditul… | `suasana.py` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| kit | FORMA GLB (pustaka aset seri Opa Jenderal) | `forma.js` | `motion/kit/forma.js` | claude/lucid-hypatia-imnhgj |
| kit | Kit SUARA jalur B: efek berlapis buatan sendiri (tanpa rekaman, tanpa kredit). … | `suara.py` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| kit | Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (du… | `racikan.py` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| pasukan | Gerilyawan rimba (1960-an) | `gerilyaRimba` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri abu 1918 (1918) | `jerman18` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri Amerika (1944) | `amerika44` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri Amerika 1918 (1918) | `amerika18` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri Amerika Vietnam (1968) | `amerika68` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri helm berduri (1914) | `jerman14` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri helm piring (1916 / 1940) | `inggris16` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri jas hijau (1812) | `grenadierHijau` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri Jepang (1942) | `jepang42` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri Jerman (1944) | `jerman44` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri mantel biru (1916) | `prancis16` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Infanteri topi tabung (1812) | `grenadier` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Laskar Nusantara (abad ke-19) | `laskarNusantara` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Laskar rakyat (1945–1949) | `laskar45` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Pasukan musim dingin (1942) | `sovietDingin` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Pejuang bawah tanah Eropa (1943) | `partisan` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Pejuang pegunungan (1980-an) | `pejuangGunung` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Pengawal istana Zanzibar (1896) | `pengawalIstana` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Prajurit topi lebar (1915–1945) | `anzac` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Serdadu Hindia Belanda (1900-an) | `kolonial` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Serdadu jas merah (1775) | `jasMerah` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Serdadu kompeni (abad ke-17) | `kompeni` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Tentara Belanda (1947–1949) | `belandaKnil` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Tentara gurun modern (2000-an) | `gurunModern` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Tentara hutan modern (1980–sekarang) | `rimbaModern` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Tentara jas biru (1776) | `kontinental` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Tentara Merah (1943) | `soviet43` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| pasukan | Tentara republik (1947–1949) | `tentara45` | `engine/pasukan-perang.js` | claude/lucid-hypatia-imnhgj |
| suara | baja besar mengerang dan berderit: lambung, menara, pelat yang ditekuk (penggan… | `derit_baja` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | banyak orang bersorak menang (pengganti sorak) | `sorai` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | banyak sepatu bot berjalan bersama, tidak persis serempak; tanah: kerikil, keras | `langkah_regu` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | beberapa tentara berteriak bersahutan, katanya tidak jelas | `teriakan` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | benda berat diseret; bahan: logam, kayu, tanah | `seret` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | engsel, roda katup, atau katrol kering yang mencicit | `derit_engsel` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | kayu berderit: papan geladak, roda gerobak, kursi | `derit_kayu` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | kerumunan bergumam, tidak ada kata yang jelas | `gumam_orang` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | orang berbisik: bentuk mulut dari ucapan asli, pita suaranya diganti hembusan n… | `bisikan` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru menembus kulit pesawat: letup tajam, pelat tipis bergetar, serpih kecil … | `tembus_pelat` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | satu tarikan lalu hembusan napas lewat mulut; berat = terengah | `tarik_napas` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | suara orang di ujung telepon atau radio, kata tidak jelas (pengganti corong) | `telepon` | `motion/kit/bahan.py` | claude/lucid-hypatia-imnhgj |
| suara | angin ladang + serangga, sunyi sebelum tembakan (asal 047) | `senyap` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | angin musim dingin (asal 044/051) | `dingin` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | api menyala terus (asal 044) | `bakar` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | baling-baling di dalam air, syuh-syuh-syuh; hz boleh fungsi u 0..1 (asal 046) | `baling_air` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | baling-baling helikopter, tepukan rendah berulang (asal 053) | `bilah_heli` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | dayung sekoci (asal 049) | `dayung` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | desis + siul baling-baling torpedo yang lewat; paling dekat di pas*lama (asal 0… | `torpedo_lewat` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | di dalam kapal selam yang kemasukan air: air tercurah, lambung mengerang, tetes… | `ruang_banjir` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | di dalam pesawat, teredam; bolong = angin masuk lubang (asal 042) | `kabin_pesawat` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | di luar pesawat bermesin bintang (asal 042) | `luar_pesawat` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | geladak terbuka (asal 053) | `dek_terbuka` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | gelembung naik di air (asal 050) | `gelembung` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | gema ruang batu (penjara, lorong) (asal 051) | `ruang_batu` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | gemuruh laut didengar dari dalam lambung (asal 046) | `dalamair` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | hujan deras di geladak (asal 043) | `hujan` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | kapal selam karam, lambung mengerang dalam gelap (asal 050) | `lambung_erang` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | kokpit tertembak, mesin tersendat, angin masuk, panel bergetar (asal 052) | `kokpit_rusak` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | ladang sunyi sebelum tembakan, angin dan serangga (asal 047) | `ladang_sunyi` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | langkah banyak orang di tanah (asal 044/051) | `regu_jalan` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | laut + angin di pantai atau geladak (asal 048) | `alas_laut` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | laut dalam, sunyi (asal 046) | `laut_dalam` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | laut malam (asal 049) | `malam_laut` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | meriam raksasa di cakrawala, gemuruh tanpa ketajaman (asal 043) | `meriam_jauh` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | mesin turbin + haluan membelah air + angin; f = saring (Hz) kalau di dalam (asa… | `mesin_kapal` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | motor listrik kapal selam merayap (asal 046) | `motor_listrik` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | motor listrik torpedo: dengung bernada + desis baling-baling (asal 050) | `dengung_torpedo` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | orang berbisik, katanya tidak jelas (asal 046) | `bisik` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | panel bergetar (asal 042/053) | `geletar` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru memantul dari baja tebal, badan tank berdengung (asal 047) | `lonceng_baja` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | ruang kendali kapal selam di bawah air (asal 046) | `ruang_selam` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | tank berjalan: mesin diesel menggeram, rantai berderak di roda gigi, sesekali m… | `tank_jalan` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | tank merayap, diesel berat + rantai berderak (asal 044) | `rantai_tank` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | tarik dan buang napas (asal 050) | `napas` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | udara mampat menendang torpedo keluar tabung (asal 046) | `embus` | `motion/kit/suasana.py` | claude/lucid-hypatia-imnhgj |
| suara | air mengalir, percikan, atau puing kecil jatuh; laju = rapatnya | `gemericik` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | air menyembur deras dari selang, pipa, atau lubang | `selang` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | alarm atau bel berdering | `dering` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | angin; siulan = kerasnya lengking | `angin` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | api menyala dan berderak; ramai = banyaknya letupan | `api` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | ban atau rem berdecit | `decit` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | banyak orang bersorak; n = jumlah orang (dinilai user kurang: episode baru paka… | `sorak` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | benda berat jatuh atau membentur; f kecil = makin berat | `gedebuk` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | benda bergerak lewat (Doppler), dari jarak dan sumber bunyinya | `lewat` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | bom jatuh | `siul` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | bom/torpedo meledak di air: dentum teredam, semburan naik, air jatuh kembali | `plume` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | haluan membelah air | `belah` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | kaca pecah: hentakan lalu serpihan berjatuhan | `kaca` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | kertas digeser atau dibalik | `kertas` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | lambung kapal mengerang (stick-slip lewat resonansi pelat) (dinilai user kurang… | `erang` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | langkah sepatu; n = jumlah, laju = jeda | `langkah` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | ledakan; besar = ukuran, jauh 0..1 = makin teredam | `ledak` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | logam berdenting; F = nada, tau = panjang gaung (kunci, gelas, lonceng) | `denting` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | meriam antipesawat meletus di udara | `flak` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | mesin bintang: letupan silinder + baling-baling; f0 = letupan/dtk; rpm(u) penga… | `radial` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | mesin kapal: hentak + dengung; rpm(u) 0..1 | `mesin` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | mesin pesawat pemburu, sumber untuk lewat() | `pemburu` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | ombak dan laut lepas; besar = tinggi ombaknya | `laut` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | pelat besi sobek | `sobek` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru menembus kulit aluminium: tok tajam + dengung pelat (dinilai user kurang… | `kena` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | pesawat lewat; titik terdekat di pas*lama | `lintas` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | pompa kapal bekerja berulang | `pompa` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | rana + film digulung | `jepret` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | rentetan meriam otomatis 20 mm | `meriam` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | satu detak jantung (lub-dub) | `jantung` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | satu teriakan burung camar | `camar` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | senapan mesin berat 12,7 mm: ledakan pendek, tiap peluru sedikit beda, gema bad… | `senapan` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | suara orang di ujung telepon, tanpa kata (dinilai user kurang: episode baru pak… | `corong` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | terompet Jericho + baling-baling mesin | `sirene` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | uap atau udara bocor mendesis | `desis` | `motion/kit/suara.py` | claude/lucid-hypatia-imnhgj |
| suara | air menetes di ruang besi (asal 050) | `tetes` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | badan pesawat patah dua di landasan (asal 055) | `pesawat_patah` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | banyak orang mendorong benda besi berat sambil berteriak (asal 053) | `seret_besi` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | bata atau batu berjatuhan (asal 051) | `bata_jatuh` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | beberapa orang berteriak, katanya tidak jelas (asal 051) | `teriak` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | beberapa orang mendorong meriam atau benda beroda berat (asal 047) | `dorong_meriam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | berjalan di ruangan yang tergenang (asal 049) | `langkah_air` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | bom atau peluru meriam jatuh: siulan, ledakan, puing berjatuhan (asal 048) | `bom_jatuh` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | bom kena tembok: dentuman, bata berjatuhan satu-satu, debu puing (asal 051) | `tembok_runtuh` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | cangkir digeser lalu beradu (asal 049) | `cangkir` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | deret balok kayu didorong di peta lalu berhenti (asal 044) | `geser_kayu` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | deret peluru menyapu air (asal 054) | `ciprat_rentet` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | dermaga tenang: riak, angin, camar (asal 054) | `dermaga` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | desing peluru meriam mendekat, berhenti tepat saat kena (asal 043) | `peluru_datang` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | detak jantung selama gerak lambat, makin keras (asal 042–053) | `jantung_lambat` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | granat meledak di dalam tank, teredam baja (asal 047) | `meledak_dari_dalam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | gudang peledak atau dok meledak, ledakan terbesar di episode (asal 045) | `ledakan_raksasa` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | halaman buku dibalik: diangkat, menyapu udara, lalu jatuh (asal 049) | `halaman` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | haluan kapal putus lalu jatuh ke laut, ledakan susul-menyusul (asal 043) | `haluan_patah` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | helikopter dibuang ke laut, menghantam air (asal 053) | `heli_jatuh` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | jam berdetak; bisa makin keras untuk hitung mundur (asal 051) | `detak` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | jangkrik malam (asal 047) | `jangkrik` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | jari mengetuk kaca jarum bensin (asal 053) | `ketuk_kaca` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | jeruji atau palang besi penjara beradu (asal 051) | `jeruji` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | kabel baja atau rantai diseret di geladak (asal 053) | `kabel_seret` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | kain parasut keluar berkibar, mengembang dengan hentakan, lalu talinya menegang… | `parasut` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | kanopi pesawat ditarik paksa lalu tangannya terlepas (asal 052) | `kanopi_macet` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | kapal kecil berjalan: mesin, haluan membelah air, laut (asal 054) | `perahu` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | kapal menabrak gerbang baja: dentuman, gerbang berdentang, haluan remuk, air te… | `benturan_baja` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | kapur mencoret papan tulis (asal 052) | `kapur` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | kerumunan bergumam rendah (asal 054) | `gumam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | kicau burung pendek, tanda aman kembali (asal 052) | `burung` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | laci besi ditarik sampai mentok (asal 049) | `laci` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | lampu putus satu-satu, dengung listrik turun lalu mati (asal 043) | `lampu_padam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | ledakan di dalam air, didengar dari kapal selam lain (asal 046) | `dentuman_bawah_air` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | lonceng tanda menyelam atau bahaya, cepat (asal 050) | `lonceng_selam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | menara atau tabung berputar lalu terkunci (asal 047/043) | `putar_menara` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | menara rusak dipaksa berputar, cincinnya menggesek (asal 047) | `menara_macet` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | meniup kantong udara, makin kencang tiap tiupan (asal 050) | `kantong_napas` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | mesin dimatikan, baling-baling melambat lalu berhenti (asal 053) | `mesin_mati` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | mesin kapal didengar dari ruang dalam (asal 045) | `mesin_dari_dalam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | mesin pesawat meletup-letup lalu lemah (asal 052) | `mesin_batuk` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | motor listrik melambat lalu mati, baterai habis (asal 046) | `motor_padam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | oli panas menyembur ke kaca (asal 052) | `oli_menyembur` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | orang merayap di rumput (asal 047) | `merayap` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | orang muncul ke permukaan (asal 049) | `kepala_muncul` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | orang terjun ke air (asal 049) | `masuk_air` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | papan kapal atau roda kemudi kayu berderit (asal 054) | `kayu_derit` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pelatuk ditarik, pelurunya habis (asal 044) | `klik_kosong` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluit atau klakson kapal di kejauhan (asal 053) | `peluit_kapal` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluit penjaga atau perwira (asal 051) | `peluit` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru besar menembus kapal: ledakan, pelat sobek, serpihan (asal 043) | `kena_besar` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru di peti meletus sendiri karena api, tidak beraturan (asal 055) | `peluru_meletus` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru didorong masuk laras, lalu kuncinya menutup (asal 047) | `isi_meriam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru kena, didengar dari dalam tank (asal 047) | `pantul_dari_dalam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru mental dari baja tank: dentang, ledakan kecil, desing pantulan (asal 047) | `pantul_tank` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | peluru meriam meleset, tiang air naik lalu jatuh (asal 043) | `tiang_air` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pemburu lawan menembak dari dekat, meriam dan senapan bersamaan (asal 052) | `pesawat_menembak` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pensil menggores kertas atau peta, goresan demi goresan; f = goresan per 2 deti… | `pensil` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | periskop muncul, air menetes dari lensanya (asal 046) | `periskop` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pesawat kita ditembaki, pelatnya kena bertubi-tubi (asal 052) | `tertembak` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pesawat melintas dekat, dari jauh lalu menjauh (asal 048/051) | `pesawat_lewat` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pesawat menukik, raungnya naik (asal 052) | `menukik` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pesawat rusak menyentuh landasan, ban berdecit, badan bergesek (asal 055) | `mendarat_darurat` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | ping sonar pemburu kapal selam (asal 049) | `asdic` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pintu baja jebol, engsel sobek, daun pintu jatuh (asal 051) | `pintu_jebol` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pintu palka bom terbuka, terkunci, angin masuk (asal 051) | `palka_bom` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pintu sekat atau palka baja ditutup lalu dikunci (asal 050) | `tutup_palka` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pipa pecah lalu air menyembur di ruangan (asal 049) | `pipa_pecah` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | pita peluru ditarik dari peti lalu dipasang (asal 044) | `pita_peluru` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | radio berdesis lalu suara operator tanpa kata (asal 053) | `radio` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | roda katup diputar, berderit tiap putaran (asal 049) | `roda_katup` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | roda pesawat menghantam geladak, ban berdecit, lalu memantul sekali (asal 053) | `roda_pantul` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | sakelar besar, lampu sorot menyala (asal 045) | `sakelar` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | satu dentang lonceng, panjang; untuk penutup atau kabar duka (asal 049) | `lonceng_kapal` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | satu peluru masuk air (asal 054) | `ciprat` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | satu selongsong meriam besar jatuh berdentang (asal 048) | `selongsong_meriam` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | sekat kapal jebol, baut putus satu-satu, lampu pecah (asal 049) | `sekat_jebol` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | selongsong kuningan berjatuhan dan memantul di geladak atau baja (asal 044) | `selongsong` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | senapan mesin di kejauhan, teredam (asal 045) | `senapan_jauh` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | senapan mesin dikokang: baut ditarik, mentok, lalu menghantam maju (asal 044) | `kokang` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | tanda masuk gerak lambat (asal 047/044) | `waktu_melambat` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | tangan memukul kaca kanopi berulang (asal 052) | `pukul_kaca` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | tangki bensin meletup, tutupnya terbang lalu jatuh di baja (asal 044) | `tutup_tangki` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | tembakan meriam tank atau meriam antitank (asal 047) | `meriam_tank` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | tong bom laut bergulir, masuk air, lalu meledak di bawah (asal 049) | `bom_laut` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | torpedo ditendang udara mampat dari tabung geladak (asal 043) | `torpedo_lepas` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | torpedo menghantam lambung: dentuman, tiang air, pelat sobek, kapal mengerang (… | `torpedo_kena` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| suara | waktu kembali normal: sunyi sekejap lalu dentuman (asal 042–050) | `dentuman_puncak` | `motion/kit/racikan.py` | claude/lucid-hypatia-imnhgj |
| tokoh | Bapak kampung | `bapak` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Baret | `baret` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Buruh pabrik | `buruh` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Infantri | `infantri` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Inggris | `inggris` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Insinyur | `insinyur` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Laksamana | `laksamana` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Mekanik perempuan | `mekanik` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Nelayan | `nelayan` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Nona kota | `nona` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pejabat berjas | `pejabat` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pejuang | `pejuang` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pejuang perempuan | `pejuangwati` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Penerbang | `penerbang` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Penyandi | `penyandi` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Perwira | `perwira` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Perwira Blok Timur | `soviet` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Petani ladang | `petani` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Petani padi | `capingan` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Profesor | `profesor` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Seniman | `seniman` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Sultan | `sultan` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Turis | `turis` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Wartawan | `wartawan` | `engine/orang-tripo.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Anak kecil | `anak` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Astronot | `astronot` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Awak tank | `awakTank` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Dokter gigi | `dokterGigi` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Fotografer | `fotografer` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Nakhoda kapal | `nakhoda` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Nenek | `nenek` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pasukan khusus | `pasukanKhusus` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pedagang Inggris abad ke-17 | `saudagar` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pejuang Amerika 1775 | `milisi` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pelaut asing | `pelautAsing` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pelaut Belanda abad ke-17 | `pelautVoc` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Pelaut Indonesia | `pelautIndonesia` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Penjaga penjara Jerman | `penjaga` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Raja Swedia | `raja` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |
| tokoh | Teknisi radio | `teknisi` | `engine/orang-tambahan.js` | claude/lucid-hypatia-imnhgj |

Benda 3D yang hanya ada di cabang: 37 (claude/lucid-hypatia-imnhgj); lihat `katalog.json`.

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

## Kit dunia dan efek (motion/kit)

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Bahan bunyi generasi kedua (27 Des 2026): dibuat sesudah user menilai 36 dari 158 bunyi "… | `bahan.py` | /*@KIT bahan*/ | `motion/kit/bahan.py` | cabang claude/lucid-hypatia-imnhgj |
| Bunyi latar resep suasana (motion/kit/resep-suasana.js) + bunyi yang dulu ditulis ulang d… | `suasana.py` | /*@KIT suasana*/ | `motion/kit/suasana.py` | cabang claude/lucid-hypatia-imnhgj |
| FORMA GLB (pustaka aset seri Opa Jenderal) | `forma.js` | /*@KIT forma*/ | `motion/kit/forma.js` | cabang claude/lucid-hypatia-imnhgj |
| Kit SUARA jalur B: efek berlapis buatan sendiri (tanpa rekaman, tanpa kredit). Butuh nump… | `suara.py` | /*@KIT suara*/ | `motion/kit/suara.py` | cabang claude/lucid-hypatia-imnhgj |
| Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (dulu terting… | `racikan.py` | /*@KIT racikan*/ | `motion/kit/racikan.py` | cabang claude/lucid-hypatia-imnhgj |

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

## Alat

| Nama | Kunci | Keterangan | Letak | Ada di |
|---|---|---|---|---|
| Alat bersama kit episode 042–059: penulis .forma dengan baris `# lukis:`, senapan mesin 1… | `tools/forma/alat-cerita.mjs` |  | `tools/forma/alat-cerita.mjs` | cabang claude/lucid-hypatia-imnhgj |
| Alat bersama semua kit alutsista (udara, laut, lapis baja, artileri, senjata, helikopter)… | `tools/forma/alat-perang.mjs` |  | `tools/forma/alat-perang.mjs` | cabang claude/lucid-hypatia-imnhgj |
| Aset per episode YT-Mobil (bukan stok alutsista): gabungan DATA dari kit per episode, ben… | `tools/forma/stok-cerita.mjs` |  | `tools/forma/stok-cerita.mjs` | cabang claude/lucid-hypatia-imnhgj |
| Cek balik py | `tools/forma/cek-balik.py` |  | `tools/forma/cek-balik.py` | cabang claude/lucid-hypatia-imnhgj |
| Cek berkedip: mencari permukaan beda warna yang menempel di bidang yang sama dan TAMPAK d… | `tools/forma/cek-kedip.mjs` |  | `tools/forma/cek-kedip.mjs` | cabang claude/lucid-hypatia-imnhgj |
| Cek melar py | `tools/forma/cek-melar.py` |  | `tools/forma/cek-melar.py` | cabang claude/lucid-hypatia-imnhgj |
| Daftar stok alutsista: gabungan DATA dari semua kit-alut-*.mjs, bentuknya sama dengan STO… | `tools/forma/stok-alutsista.mjs` |  | `tools/forma/stok-alutsista.mjs` | cabang claude/lucid-hypatia-imnhgj |
| Lembar gambar aset satu episode: potret.mjs per benda, lalu disusun jadi satu JPG berjudu… | `tools/forma/lembar-episode.py` |  | `tools/forma/lembar-episode.py` | cabang claude/lucid-hypatia-imnhgj |
| Lembar potret aset: material asli seri (motion/kit/forma.js) + tentara 1,75 m sebagai pem… | `tools/forma/potret.mjs` |  | `tools/forma/potret.mjs` | cabang claude/lucid-hypatia-imnhgj |
| Mengecilkan GLB aset perang sesudah forma-build: catatan penyunting Sculta dibuang, bentu… | `tools/forma/ringkas-glb.mjs` |  | `tools/forma/ringkas-glb.mjs` | cabang claude/lucid-hypatia-imnhgj |
| Tanam tekstur + UV ke dalam .glb hasil Sculta (langkah kedua sesudah tools/forma-build.mj… | `tools/forma/tanam-tekstur.py` |  | `tools/forma/tanam-tekstur.py` | cabang claude/lucid-hypatia-imnhgj |
