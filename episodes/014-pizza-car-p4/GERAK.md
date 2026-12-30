# 014 · Karakter dan gerak

30 Des 2026. **Status: Marv dan 28 gerak baru disetujui user (30 Des 2026)**; jangan diubah tanpa izin. `cek-gerak` di adegan jadi belum dijalankan. Tanpa kredit Tripo. Tampilan Rico, Lou, Dex, dan Tony tidak diubah.

- Delapan orang: `motion/episodes/014-pizza-car-p4/tentara.json` (`rico`, `lou`, `dex`, `tony`, `marv`, `montir1`–`3`). Panggang: `node tools/tripo/panggang-tokoh.cjs 014-pizza-car-p4`.
- Resep: `tools/tripo/racik/bengkel.js`. Gambar berurutan: `node tools/tripo/racik/lembar.cjs`.
- Stok yang dipakai apa adanya: `diam`, `bicara`, `jalan`, `lari`, `geleng`, `tengok`, `sorak`, `menang`, `tepuk`.

## Gerak
Satuan meter dan detik, orang menghadap +z, titik 0 di pijakan. ↻ = berulang. Ruang = depan / belakang / samping / tinggi. Koordinat (samping; tinggi; depan), samping + = kiri orangnya.

| Nama di `tentara.json` | Klip | Detik | Lama | Ruang | Orang | Letak dan sasaran |
|---|---|---|---|---|---|---|
| `gerinda` | `tripo:gerinda` | 0–9 | 2,0 ↻ | 0,7 / 0,1 / 0,2 / 1,6 | lou | Lou berdiri di **sisi** mobil, titik asal 0,275 m dari muka luar bodi. Piringan menempel di (0; 0,897; 0,625) = baut engsel |
| `angkat_tutup_a` | `tripo:angkat_tutup_a` | 0–9 | 4,4 | 0,5 / 0,1 / 1,1 / 1,7 | lou | sisi kanan mobil. Kedua orang berhadapan 2,3 m, satu titik asal; tutup naik 16 cm lalu digeser 0,9 m ke belakang mobil |
| `angkat_tutup_b` | `tripo:angkat_tutup_b` | 0–9 | 4,4 | 0,1 / 0,5 / 1,1 / 1,7 | montir2 | sisi seberang, titik asal **sama** dengan `_a` (jangan digeser atau diputar lagi) |
| `tunggu` | `tripo:lari_tunggu` | 1–5 | 3,5 | 3,2 / 0,1 / 0,3 / 1,7 | tony | berpindah sendiri 2,7 m ke depan; jangan dimajukan dengan `jalan()` |
| `meteran` | `tripo:ukur_meteran` | 9–18 | 4,0 | 0,6 / 0,1 / 0,5 / 1,6 | lou | belakang mobil, 0,36 m dari bibir. Ujung pita di tangan kiri (0,15; 0,943; 0,435) |
| `bemper` | `tripo:tekan_bemper` | 9–18 | 1,2 ↻ | 0,6 / 0,1 / 0,3 / 1,4 | dex | belakang mobil, 0,34 m. Bodi harus ikut turun: ambil tinggi bemper dari `benda` |
| `bawa_per` | `tripo:bawa_per` | 18–24 | 1,1 ↻ | 0,4 / 0,3 / 0,2 / 1,7 | marv | jalan; pakai `A.jalan`, 0,71 m/dtk |
| `pamer_per` | `tripo:pamer_per` | 18–24 | 3,0 ↻ | 0,5 / 0,1 / 0,3 / 1,7 | marv | berdiri |
| `dongkrak` | `tripo:pompa_dongkrak` | 24–40 | 1,4 ↻ | 0,7 / 0,1 / 0,2 / 1,7 | montir1, montir2 | engsel tuas (0; 0,135; 0,925) di depan orangnya; `r_tuas.rotation.x = sudut − 0,838`, sudut 1,10 → 0,90 rad |
| `copot_roda` | `tripo:copot_roda` | 24–40 | 3,4 | 0,5 / 0,1 / 0,4 / 1,2 | montir1, montir3 | pusat roda (0; 0,46; 0,405), ditarik ke 0,29. Mobil terangkat sekitar 12 cm |
| `angkat_roda` | `tripo:angkat_roda` | 24–40 | 2,8 | 0,6 / 0,1 / 0,5 / 1,7 | montir1, montir2, montir3 | roda mulai berdiri di lantai, pusat 0,40 m di depan |
| `bawa_roda` | `tripo:bawa_roda` | 24–40 | 1,2 ↻ | 0,4 / 0,2 / 0,5 / 1,7 | montir1, montir2, montir3 | jalan, 0,50 m/dtk |
| `pasang_per` | `tripo:pasang_per` | 24–40 | 3,6 | 0,6 / 0,1 / 0,2 / 1,2 | montir1, montir2 | pusat per berakhir di (−0,02; 0,60; 0,328) |
| `las` | `tripo:mengelas` | 24–40 | 3,0 ↻ | 0,6 / 0,1 / 0,3 / 1,2 | montir1, montir3 | besi siku tinggi 0,42 m, 0,50 m di depan. Percikan di ujung stang |
| `derek` | `tripo:pompa_derek` | 40–54 | 1,6 ↻ | 0,4 / 0,1 / 0,3 / 1,7 | montir2, montir3 | engsel tuas (0; 1,13; 0,89), tiang 0,088 ke kiri orangnya; `r_tuas.rotation.x = sudut − 0,203`, sudut +0,20 → −0,22 rad |
| `tuntun_oven` | `tripo:tuntun_oven` | 40–54 | 1,6 ↻ | 0,6 / 0,2 / 0,3 / 1,7 | montir2, montir3 | jalan, 0,28 m/dtk; muka oven 0,4 m di depan, dasar oven 1,0 m |
| `turun_oven` | `tripo:turunkan_oven` | 40–54 | 4,0 | 0,6 / 0,1 / 0,2 / 1,7 | montir1, montir3 | oven turun 42 cm, mendarat di detik 2,75, lalu ambles 7 cm lagi **bersama mobil** (bodi harus ikut turun) |
| `lihat_atas` | `tripo:lihat_atas` | 40–54 | 4,0 ↻ | 0,2 / 0,1 / 0,4 / 1,7 | dex | berdiri di bawah oven |
| `tarik_a` | `tripo:tarik_teman_a` | 40–54 | 3,2 | 0,6 / 1,1 / 0,3 / 1,7 | lou | Lou; mundur 1,05 m. Titik asal sama dengan `_b` |
| `tarik_b` | `tripo:tarik_teman_b` | 40–54 | 3,2 | 0,2 / 1,1 / 0,5 / 1,7 | dex | Dex; mundur bersama `_a` |
| `momen` | `tripo:kencang_momen` | 54–62 | 1,8 ↻ | 0,6 / 0,1 / 0,4 / 1,6 | montir1, montir3 | belakang mobil, 0,34 m dari bibir. Baut (0; 0,637; 0,58). KLIK di 0,97 dtk |
| `lihat_buntut` | `tripo:lihat_buntut` | 54–62 | 4,5 | 0,5 / 0,1 / 0,5 / 1,7 | rico | Rico, bebas |
| `wawancara` | `tripo:wawancara` | 62–67 | 4,0 ↻ | 0,5 / 0,1 / 0,3 / 1,6 | rico, lou, dex, tony, marv | permukaan bangku 0,45 m, pusat bangku 0,29 m di belakang titik asal |
| `sabun` | `tripo:semprot_sabun` | 67–74 | 2,4 ↻ | 0,6 / 0,1 / 0,3 / 1,6 | dex | belakang mobil, 0,50 m. Sasaran (0,04; 0,93; 0,65). Semprot di 0,30 / 0,65 / 1,00 dtk |
| `aki` | `tripo:jepit_aki` | 67–74 | 3,2 | 0,7 / 0,1 / 0,3 / 1,6 | dex | **sisi** mobil, 0,25 m dari muka luar. Kutub merah (0,0275) dan hitam (−0,0275) di tinggi 1,10; z 0,60 |
| `tombol` | `tripo:tekan_tombol` | 74–83 | 2,2 | 0,5 / 0,1 / 0,4 / 1,7 | dex | belakang mobil, 0,60 m. Tombol (−0,05; 1,147; 0,58), ditekan di 1,55 dtk |
| `semburan` | `tripo:kaget_semburan` | 74–83 | 2,8 | 0,3 / 0,4 / 0,4 / 1,7 | rico, lou, dex, tony, marv, montir1, montir2, montir3 | mundur 0,36 m |
| `bengong` | `tripo:bengong` | 83–90 | 4,0 ↻ | 0,2 / 0,1 / 0,4 / 1,7 | rico, lou, dex, tony, marv, montir1, montir2, montir3 | berdiri, semua orang |

Titik mobil yang dipakai (sumbu aset mobil, bagasi ke −z): bibir belakang z −2,68, muka luar sisi x ±0,95. Jadi "belakang mobil 0,34 m" = titik asal di z −3,02 dan "sisi 0,25 m" = x ±1,20, menghadap mobil.

## Letak alat di tangan
Letak alat **sudah direkam per frame** di klipnya, jadi jangan ditempel dengan `YTBarangTangan`:

```js
// c = isi assets/gerak/tripo/<klip>.json; f = [x, y, z, qx, qy, qz, qw], 30 per detik, dalam ruang orangnya
const F = c.benda[i].f, a = F[Math.min(F.length - 1, Math.round(t % ((c.n - 1) / 30) * 30))];
alat.position.set(a[0], a[1], a[2]); alat.quaternion.set(a[3], a[4], a[5], a[6]);   // alat = anak dari grup di posisi & ry orangnya
```

Skala grup = tinggi orang / 1,76. GLB-nya langsung cocok karena titik 0 = genggaman.

| Klip | Indeks `benda` | GLB |
|---|---|---|
| `gerinda` | 2 | `genggam-gerinda` |
| `ukur_meteran` | 2 | `genggam-meteran` |
| `bawa_per` | 0 | `genggam-per-tebal` |
| `pamer_per` | 0 | `genggam-per-tebal` |
| `pasang_per` | 0 | `genggam-per-tebal` |
| `mengelas` | 3 | `genggam-stang-las` |
| `mengelas` | 5 | `genggam-topeng-las` |
| `kencang_momen` | 5 | `genggam-kunci-momen` |
| `semprot_sabun` | 2 | `genggam-botol-semprot` |
| `jepit_aki` | 3 | `genggam-jepit-aki-merah` |
| `jepit_aki` | 5 | `genggam-jepit-aki-hitam` |

Roda, tuas, tutup bagasi, dan oven juga ada di `benda` (kotak atau silinder pengganti; ambil letaknya, pakai GLB aslinya). Silinder: sumbunya +y.

- **Meteran**: pita keluar ke arah +z barang. `r_pita.scale.z = panjang / 1,118`; `r_ujung.position.z` ditambah `panjang − 1,118`. Panjang = jarak rumah meteran ke tangan kiri (0,2 → 0,45 m).
- **Kunci momen** butuh **batang sambungan soket** Ø 1,8 × 34 cm dari kepala kunci turun ke baut, karena lantai bagasi 40 cm di bawah bibir dan lengan tokoh pendek. Letaknya di `benda` bernama `batang sambungan soket`; belum ada GLB, silinder biasa cukup.
- **Barang dibawa berjalan atau berdiri biasa** (bukan kerja): delapan barang baru sudah terdaftar di `engine/barang-tangan.js`.

## Hasil cek
| Cek | Hasil |
|---|---|
| Kaki, lantai, badan ke benda, selip (`uji-racik`), di delapan orangnya | 58 dari 58 lulus |
| Tangan ke kepala, badan, dan kaki; sentakan (`uji-gerak`), di delapan orangnya | 58 dari 58 lulus |
| Tangan di data yang diputar video dibanding letak alat | 57 pasangan, selisih paling besar 1,7 cm |
| Delapan barang baru di tangan (`uji-barang`): Lou dan Marv, lima gerak | 40 dari 40 lulus |
| `motion/tools/cek-gerak.cjs` | **belum dijalankan**: butuh adegan jadi, dijalankan chat Video |

## Yang kurang
- Uji memakai kotak pengganti mobil, oven, dan derek, belum model aslinya. Letak akhirnya perlu dilihat lagi di adegan.
- Tangan tokoh tidak punya telunjuk terpisah: tombol ditekan dengan ujung jari rapat.
- `tekan_tombol` dan `semprot_sabun` diukur di tengah badan; tombol asli ada di x +0,525 dan selang gas di sekitar x +0,4, jadi orangnya digeser sejauh itu.
- `pasang_per`: dudukan per yang asli lebih jauh ke dalam rumah roda. Orangnya harus dekat sekali, atau ambil bidikan dekat.
- Muka cahaya api (83–90) urusan lampu adegan; geraknya hanya `bengong`.
- Tidak ada gerak naik ke derek atau masuk ke kolong mobil; tidak diminta naskah.

## Berkas di luar kolom chat ini yang ikut berubah
`tools/tripo/preset.json` (28 entri, ditulis otomatis oleh `racik-gerak.cjs`) dan `motion/ruang-gerak.json` (hasil `ukur-gerak.cjs`). Branch ini juga sudah menggabungkan `claude/014-aset` supaya GLB alatnya tersedia.
