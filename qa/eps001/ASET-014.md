# Aset 014: Six Hundred Pounds (30 Des 2026)

Status: **disetujui pemilik repo (30 Des 2026)**; jangan ubah tampilannya. Lembar gambar: `lembar-014.jpg` (susunan `lembar-014.json`; foto rakitan `lembar-014.<kode>.jpg`).
Generator: `tools/forma/kit-studio-bolt.mjs` (studio, dipakai semua episode) dan `tools/forma/kit-pizza-p4.mjs` (sisanya).

| Adegan | Kunci | Bagian bergerak |
|---|---|---|
| Semua | `studio-bolt` 30 × 20 × 8 m | dinding depan, belakang, kiri, kanan, `atap`, `lampu`, `rel` bisa disembunyikan; `pintubesara` (px 0..−2,55), `pintubesarb` (px 0..2,55), `pintuorang`, `kipas0/1` |
| Roda dan jam | `panggung-roda` | `jamjam`, `jammenit` (z = −sudut). Roda memakai stok `roda-undian` dan `roda-bonus` |
| Marv menawarkan per | `gerai-marv` | `tiraikiri`, `tiraikanan` (skala x 0,16 = terbuka, 1 = tertutup) |
| Wawancara Tony | `pojok-wawancara` | - (bangku, tinggi duduk 0,47) |
| Latar | `ruang-cat`, `lampu-sorot-studio`, `kamera-cctv` | tirai; `garpu` + `kepala`; `putar` + `kepala` |
| Tutup bagasi dan roda dilepas | `mobil-sedan-87-bongkar` (kunci tambahan) | `bagasi`, `rl`, `rr` lepas utuh; `bautengsel` (py 0..0,2); lainnya sama dengan butut |
| Ganti per | `suspensi-belakang` | `perlama`, `perbaru` (skala y 0,55..1,15), `peredam`. **Sembunyikan salah satu per** |
| Mobil naik | `dongkrak-lantai`, `jackstand` | `lengan`, `piring`, `tuas`, roda; `tiang` (py 0..0,14) |
| Derek | `derek-mesin`, `gantungan-oven` (kunci tambahan) | `lengan`, `silinder`, `batang`, `kait`, `tuas`, roda |
| Dudukan oven | `rangka-bagasi` | `baut0..3` (py), `jepit0..3` (px) |
| Las | `mesin-las`, `genggam-stang-las`, `genggam-topeng-las` | roda; `pelatuk` |
| Alat tangan | `genggam-gerinda`, `genggam-kunci-momen`, `genggam-botol-semprot`, `genggam-meteran`, `genggam-per-lama`, `genggam-per-tebal` | `piring`; `soket`; `pelatuk`; `pita` + `ujung` |

Poros, batas gerak, dan titik pegang, berdiri, kamera ada di `DATA.<kunci>` tiap generator (sumbu engine, sudut radian).

## Warna tema

`studio-bolt` dan `panggung-roda` sengaja **tanpa tekstur tanam** supaya warnanya bisa diganti. Setelah GLB dimuat dan sebelum `formaAktor`:

```js
for (const k of ['studio-bolt', 'panggung-roda']) GLB[k].scene.traverse(m => {
  const n = m.name + ' ' + (m.parent?.name || ''), w = /tema_a/.test(n) ? A : /tema_b/.test(n) ? B : 0;
  if (m.isMesh && w) { m.material = m.material.clone(); m.material.color.set(w); }
});
```

Pasangan siap pakai (`TEMA` di `kit-studio-bolt.mjs`): merah–kuning (014), biru–oranye, hijau–krem, ungu–toska. Contohnya di lembar gambar.

## Rantai ukuran derek → oven → bagasi

Pakai `poseDerek(tinggiKait)` dan `poseDongkrak(tinggi)` dari `kit-pizza-p4.mjs`: hasilnya sudut semua bagian, jadi silinder selalu tersambung ke lengan.

| Keadaan | Tinggi kait dari lantai derek |
|---|---|
| Oven terangkat dari `troli-oven` | 2,77 m |
| Oven lewat di atas bibir bagasi | 2,90 m |
| Oven duduk di `rangka-bagasi` | 2,307 m |

- Mobil di (0, 0,012, 0) putar 90°. Bagasi di x = −2,28. Derek di x = −(2,28 + jangkauan), kaki masuk kolong bemper.
- `gantungan-oven` sejajar kait; `oven-batu-gas` 1,80 m di bawahnya, mulut ke belakang mobil.
- Mobil di atas jackstand: naik 0,126 m (jackstand paling rendah, di bawah rel rangka, z mobil −0,75, x ±0,52).
- Semua keadaan ini sudah dirakit dan dipotret di dalam studio.

## Cek

- Kedip sebelum tekstur: ≤ 0,09% semua. Sesudah tekstur: ≤ 0,10%, kecuali `genggam-topeng-las` 0,13% (lulus batas wajib 0,5%, sedikit di atas target 0,1%).
- Melar: 0,0% semua aset bertekstur. `studio-bolt` dan `panggung-roda` tidak bertekstur, jadi cek ini tidak berlaku.
- `mobil-sedan-87-bongkar` dibanding `mobil-sedan-87-butut` dari kamera yang sama (waktu masih 1024 px): beda 0,1–0,3% piksel. Setelah itu teksturnya dinaikkan ke 2048 px karena catnya berbintik dari dekat; perbandingan piksel tidak diulang, hanya dilihat.

## Kenapa ada mobil versi bongkar

Mobil butut yang disetujui tidak diubah. Waktu tutup bagasinya dilepas ada celah aneh, dan rumah rodanya cuma bidang hitam rata. Versi bongkar menambah engsel, baut, dan rumah roda berongga, dan menggeser kotak pizza di jok belakang ± 14 cm ke tengah. Selalu pakai bersama `suspensi-belakang`.

## Bentrok dengan naskah dan perkiraan

- Ukuran "44 inci" (1,12 m) tidak cocok: mulut bagasi 1,56 m, kaki oven 1,24 m, meja oven 1,34 m. Naskah tidak diubah.
- Derek lebih besar dari derek mesin biasa, karena harus mengangkat oven setinggi 1,37 m melewati bibir bagasi.
- Ruang cat 5,8 m, pas-pasan untuk mobil 5,4 m.
- Ukuran studio, gerai, dan panggung perkiraan.

## Belum dicek

- Barang genggam di tangan tokoh (bagian chat Gerak) dan semua aset di engine video. Potret memakai alat potret.
- Tulisan papan nama gerai, angka meteran, api, percikan, dan kabel las hidup = lapisan engine, belum ada.

## Perlu diubah chat lain

- Video: status di `AGENTS.md` dan `docs/PUSTAKA.md`; warna tema di atas; papan nama gerai 3,96 × 0,66 m (`DATA['gerai-marv'].titik.tulisan`).
- Video: lampu studio berjarak jauh butuh `shadow.camera.near` ± 2 dan `shadow.bias` ± −0,00005; dengan bias besar mobil terlihat melayang.
- Gerak: sikap delapan `genggam-*` di `engine/barang-tangan.js`.

# Tambahan 31 Des 2026: van panjang dan studio baru

Dari `episodes/014-pizza-car-p4/TUGAS-ASET-VAN-STUDIO.md`. Aset lama tidak diubah.

## Van panjang (disetujui 31 Des 2026)

`tools/forma/kit-van.mjs`: `van-panjang-butut`, `-bongkar`, `-jadi`. Gambar: `konsep/van-cat-luar.jpg`, `konsep/van-cat-dalam.jpg`. Ukuran perkiraan.

- 103–128 ribu segitiga, 8,4–9,4 MB. Kedip sesudah tekstur 0,02–0,03%, melar 0,0%.
- Part yang disembunyikan: butut `perbaru`; bongkar `perbaru`, `potonganatap`, `rangkabaru`; jadi `perlama`.
- Pintu samping: `pintusamping` px +0,07 lalu pz −1,16. Daun saji `daunsaji` z −1,5; `mejasaji` z +1,57.
- Tinggi ruang di dalam ± 1,5 m (± 1,9 m di bawah atap yang dinaikkan): tokoh membungkuk atau duduk.
- Oven masuk dengan sela paling kecil 2,5 cm ke rumah roda. Jangkauan derek 1,836 → 2,212 m, jadi derek mundur ± 38 cm.
- Moncong +x: derek dari sisi −z sempit terhadap panggung roda (± z −5,1). Kalau kurang, putar van 180°.

## Studio baru bentuk C (disetujui 31 Des 2026)

`tools/forma/kit-studio2.mjs` (penulis gedung: `alat-ruang.mjs`). Gambar: `studio2-luar.jpg`, `studio2-dalam.jpg`. Potret ulang: `node tools/forma/potret-studio.mjs`.

| Kunci | Isi | Segitiga | Berkas | Kedip |
|---|---|---|---|---|
| `studio-bolt-2` | Ruang tengah 16 × 20 m setinggi ± 12 m, sayap kiri dan kanan, balkon tiga sisi (5,2 m), ruang kendali, tangga, ceruk kru berlantai naik 30 cm | 142 ribu | 2,5 MB | 0,01% |
| `studio-bolt-2-luar` | Muka bertingkat, kanopi berlampu, papan nama kosong, jam, tangga samping, halaman berpagar | 134 ribu | 2,1 MB | 0,06% |

- Dua-duanya dipasang di (0, 0, 0). Kalau tampil bersamaan, sembunyikan `isiterang` pada gedung luar.
- Tanpa tekstur sendiri, sama seperti `studio-bolt`; cek melar tidak berlaku.
- Letak area di `titik.area`. **Berubah dari studio lama:** `gerai-marv` ke (−10,7, 0, −6,5) dan `pojok-wawancara` ke (−11,2, 0, 7,8). Mobil tetap di (0, 0).
- Sofa, meja kopi, monitor, lift, meja alat, meja las, dan papan jadwal sudah menyatu; tidak perlu benda tambahan.
- Cek tabrakan (di atas lantai): van, derek, panggung roda, gerai, ruang cat, pojok wawancara, mesin las, jackstand, dongkrak, dan lampu tidak menyentuh studio. Jalur van 2,4 × 2,45 m lewat pintu besar bebas.
- Part bergerak: `pintubesar` py 0..4,5; `jamjam`, `jammenit`, `kipasa`, `kipasb` putar z. Dinding, atap, balkon, tangga, dan ruang kendali bisa disembunyikan untuk kamera.
- Warna tema: simpul `tema_a` (dinding) dan `tema_b` (aksen); empat pasang contoh di `TEMA`.
- Papan nama, papan skor, dan papan jadwal kosong. Letak tulisannya di `titik.tulisan`.

Belum dicek: tokoh berjalan dan duduk di dalamnya, dan tampil di engine video. Pintu kecil kiri belakang di gedung luar tidak punya pasangan di dalam (tertutup gerai Marv).
