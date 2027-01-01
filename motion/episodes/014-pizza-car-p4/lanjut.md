# 014 The Pizza Car P4: catatan lanjut (akhir tahap 2, 30 Des 2026)

Pratinjau privat sudah dikirim, menunggu penilaian user. Revisi di container baru: PANDUAN §1, `motion/tools/siapkan.sh 014-pizza-car-p4`, `python3 motion/tools/ep-urai.py 014-pizza-car-p4`, ubah `ep.src`, `intip.sh`, gerbang, `bangun-pub.py`, `simpan.sh`. Suara: `PLAFON=.85 motion/tools/suara.sh 014-pizza-car-p4` (tanpa PLAFON ada satu titik pecah).

## Hasil cek
- Gerbang: GAGAL 0 di putaran kedua. Putaran pertama 2: bahan jendela senja baru disiapkan waktu main (sekarang di `window.PANAS`), dan resep `drone` tercatat di adegan 17 (jalurnya memang mulai 83,5; `b` jadi 90,6).
- `cek-tembus` cara ketat: NEMBUS 0. Suara: dialog di atas efek median 14,9 dB, 3 dari 66 kata di bawah 0 dB, 0 titik pecah.
- LEMAH 6 (user yang memutuskan): 1 dan 5 Lou nyaris diam (menggerinda; berdiri di belakang Marv); 8 `angkat` awal mirip akhir; 14 satu montir latar diam; 15 `tombol` satu orang diam, Dex menahan napas; 18 `naik` hanya kamera (disengaja).
- **Tony baru dipasang (izin user 30 Des 2026):** resep `tony-baru`, kit `tokoh-baru` sesudah `tentara`, `tokohBaru('tony', …)`. Di `curhat`, `pahaTony()` menaruh tangan kiri di atas paha (klip `wawancara` menembus paha) dan melepasnya waktu klip mengangkat tangan. Rico, Lou, Dex, Marv, dan montir masih gaya lama.
- **Pergelangan seperti tulang (catatan user setelah pratinjau pertama), dibetulkan di `motion/kit/tentara.js`:** kulit lengan bawah dapat ruas bantu, siku ikut meluruskan lengan, tekukan tangan bebas dibatasi 88°, lengan dicampur lewat induknya waktu ganti gerak (dulu memendek dan robek). Per pose: `{siku: false}` (gerinda) atau `{siku: 25}` (tombol). Tangan yang ikut bicara sekarang mulus (`ramaiBicara`; dulu meloncat 3 cm tiap 3 frame). Sisa di atas 100°: `derek`, `momen`, `meteran`, `gerinda`, `turun_oven`, karena tangannya memegang benda. Warna lengan bawah Dex lebih pucat dari tangannya: bagian tampilan yang disetujui, belum diubah, diserahkan ke sesi upgrade karakter.
- **Empat adegan lemah dibetulkan (permintaan user 30 Des 2026):** `ukur` mulai lebih jauh dari dalam bagasi, muka Lou dan pita terbaca; `bemper` dari sisi muka Dex, Tony pindah ke belakangnya; `tombol` dua potongan (jari di tombol, lalu 74,7 muka Dex dengan kru condong menahan napas); `curhat` dua sudut (potong di 65,0).
- **Curhat dipindah ke tengah studio** (user: latar terlalu datar, tidak kelihatan sibuk). Tony di `barang-bangku` (−7,4; 0) membelakangi bagasi; di belakangnya Lou membaut, montir3 mengelas, montir1 mengangkut kardus, montir2 lewat, Rico menawar ke Marv. Lapisan terasa karena kamera bergeser pelan, `latar.kuat` .3 (bukan 1), dan `jarak` lebih jauh dari ujung bangku. Tony di sepertiga kanan supaya papan namanya tidak menutupi badan. `pojok-wawancara` tetap ada sebagai latar studio.

## Belum dicek
- Kelancaran di HP (63 MB), bunyi didengar telinga orang, syarat pakai komersial ElevenLabs Starter.

## Yang diputuskan
- Lima adegan lemah tahap 1 (5, 7, 10, 14, 18) dibetulkan atas permintaan user 30 Des 2026.
- Rangka dilas di atas kuda-kuda di pojok las, lalu diturunkan ke bagasi selagi membara.
- Kuda-kuda, batang sambungan soket, pita meteran berangka, dan kepala baut = bentuk sederhana di `ep.src`.
- 12 `kunci` memakai kamera baru, bukan `aksiMenempel`: menempel di kunci membuat gambarnya membingungkan.
- `EP.langsungTerang` di `motion/kit/seri.js`: gambar pertama tidak memudar dari hitam.

## Alat
- Dipanen: `motion/kit/realita.js` (percikan, asap tipis, busa sabun, hentakan kamera, langit senja; belum dicoba dari kit), `desir_kamera` dan `rekaman_musik` di `motion/kit/racikan.py`, 13 nama gerak di `katalog/nama.json`.
- Khusus episode, tidak dipanen: rekaman alat (`REK`), derek, pita meteran, pencahayaan mobil, daftar adegan.
- `layar-acara.js`: jam sempat menulis 24:00 sekejap sebelum MIDNIGHT, sudah dibetulkan. `bangun-pub.py`: keterangan halaman masih menyebut seri lain, sudah diganti.
