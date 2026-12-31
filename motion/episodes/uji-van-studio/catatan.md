# Uji van panjang + studio baru + lima tokoh baru di engine video (31 Des 2026)

Bukan video. Tujuh bidikan 2 detik, gambarnya `qa/eps001/uji/van-studio-di-engine.jpg`. Tanpa kredit.

Hasil: semua aset dan tokoh tampil benar di engine. `cek-tembus --ketat` NEMBUS 0. Sisa temuan KAKU dan KEMBAR karena klip contoh cuma berdiri; di video diganti gerak sungguhan.

## Yang dipakai untuk adegan 014

- Van di (0, 0,012, 0) moncong +x (`ry` 90°): sumbu van `(x, z)` jadi dunia `(z, −x)`. Pusat oven di dunia (−1,15; −0,12). Lantai van di y 0,53 (tokoh), 0,565 untuk `merangkak`.
- Derek dari sisi −z muat di depan panggung roda, tidak perlu memutar van. Rumus letak: `turunOven(h)` di `ep.src` (h = tinggi dasar oven).
- Bidikan pembuka: kamera di lantai van (0,6; 0,66; 0,16) melihat ke −x, fov 72. Oven, lubang atap, dan lengan derek masuk satu gambar.
- **Tony ke bawah oven: dari DALAM van, bukan dari pintu samping.** Pintu samping terlalu jauh dari oven, jadi tangannya menembus dinding. Merangkak di (0,36; 0,565; 0,02) lalu `raih()` tangan kanan.
- Di belakang x ± 1,0 ada sekat kabin: kamera di dalam van harus x < 0,95.
- Dex mengelas di (−0,08; 0,53; −0,1); lebih dekat, lengannya kena oven.
- Curhat Tony: di (−5,5; 3,5) menghadap kamera (−7,6; 1,32; 5,0), latarnya van dan kru. Jangan ke arah gerai: tangga menutupi latar.
- Halaman malam: `lampu` studio luar 1,1; lebih dari itu fasadnya silau.

## Yang masih harus dibetulkan waktu membuat adegan

- `wawancara`: jari kiri masuk paha (pakai `pahaTony()` dari 014). Ada tiang lampu tepat di belakang kepala Tony: geser kamera sedikit.
- Kotak rumah roda di dalam van polos: tutupi alat atau kabel.
- Sepatu putih Rico terlalu terang di bawah lampu kerja.
- Papan nama gedung masih kosong: tulisannya lapisan hias.
