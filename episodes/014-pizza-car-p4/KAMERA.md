# Kamera dan tampilan layar 014

**Status: MENUNGGU PENILAIAN USER (30 Des 2026).** Enam resep di `motion/kit/resep-kamera.js`, tulisan layar di `motion/kit/layar-acara.js`, contoh jalan di `motion/episodes/uji-kamera/` (52 detik, semua gaya; kode contohnya `ep.src`). Angka yang sudah dipilih user nanti ditandai di sini.

## Pasang di episode
1. Kit: `drama, tentara, raih, resep-kamera, layar-acara` (lalu `bengkel` dan lainnya).
2. `BIDIK` harus meneruskan hasil resep **apa adanya**. Jangan menyalin `miring: 0` dari 011: `miring`, `buram`, `lensa`, dan `latar` dipakai.
```js
const _bd = bidikanDari(BIDIKAN), _ck = {t: -1};
BIDIK = t => { if (_ck.t === t && _ck.siap) return _ck.B; siapGerak(t); return _bd(t); };   // siapGerak menaruh kait, kunci, dan lain-lain
```
3. Sesudah `BIDIK`, `EP`, dan `window.KARAKTER` ada: `LA.pasang({…})` sekali. Di `SCENE.frame`: `LA.gambar(t)`, **menggantikan** `gambar(t)` dan `hud(t)`.
4. Benda yang ditempeli kamera (`aksiMenempel`) ditaruh di `siapGerak(t)`, bukan di fungsi adegan: kamera dihitung lebih dulu daripada pose orang.

## Enam resep: `[t0, RK.<nama>({a: t0, b: t1, …})]`
Semua dari `t`. `a`, `b` = awal dan akhir. Meter dan detik.

| Resep | Wajib diisi | Setelan (nilai awal) | Yang perlu diingat |
|---|---|---|---|
| `panggulIkut` | `orang: t => [x, 0, z]` (kakinya), `letak` (kamera dihitung dari orangnya) | `letak2` akhir, `mata` 1.38, `telat` .32, `guncang` 1, `hz` 1.75 langkah, `fov` [50, 47] | `orang` juga dipanggil untuk detik sebelum `a`, jadi harus tetap benar di sana. Orang boleh berhenti di tengah: bingkai menyusul sendiri |
| `panggulZoom` | `letak`, `luas` (dilihat dulu), `muka`, `zoom` (detik zoom mulai) | `lama` .3, `meleset` .035, `guncang` 1, `fov` [50, 17] | `muka` titik tetap atau fungsi hitungan sendiri, **jangan** membaca tulang kepala (masih pose frame lalu). Sisakan ≥ 1,2 detik sesudah `zoom` supaya fokusnya sempat dibetulkan |
| `cctv` | `pojok`, `lihat` | `fov` 88, `geser` 0 (menoleh pelan, radian), `miring` .035 | Lengkung, bintik, sendat, dan jam kecil dari `LA`. Periksa tiang, rel pintu, dan lampu di depan lensa |
| `aksiMenempel` | `benda: () => obj` | `pasang`, `arah`, `atas` (koordinat benda), `ikut` 1 (0 = cakrawala rata), `getar` 1, `fov` [84, 78] | Lensa lebar: benda lebih dekat dari 3 cm terpotong |
| `wawancara` | `muka`, `hadap` (arah muka orang) | `jarak` 2, `sisi` −1/1, `fov` 36, `rapat` .035, `turun` .13, `pertiga` 1/6, `tebal` .55, `latar` 1 | Semua yang lebih jauh dari `jarak + tebal` diburamkan. Latar minimal 2 m di belakang orang. Tangan yang maju ke lensa tetap tajam |
| `drone` | `lintasan: [[x,y,z], …]`, `lihat` (titik, daftar titik, atau fungsi) | `ancang` .02, `diam` .1 (bagian akhir melayang), `belok` .6, `fov` [64, 58] | Beri ≥ 1 m dari kepala orang. Naik ke atap: atap dan lampu harus disembunyikan |

Contoh yang dipakai di uji: lihat `BIDIKAN` di `motion/episodes/uji-kamera/ep.src`.

## Timelapse dan slow motion (bukan resep kamera)
- **Timelapse:** kamera nyaris diam (`rel` dengan geser kecil), lalu `n = LA.lompat(t, a, .25).n` memilih letak dan pose orang, jadi mereka meloncat dari tugas ke tugas. Jam dipercepat lewat `jam` di `LA.pasang`, cahaya digeser pelan dari sore ke malam. Tanda TIMELAPSE lewat `timelapse: [[a, b]]`.
- **Slow motion:** `JW = jamLambat({a, b, v: .18})`; api dan orang memakai `JW(t)`, kamera dan tulisan memakai `t`.

## Tulisan layar (`LA`)
```js
LA.pasang({jam: [[0, 17], [24, 17.3], [40, 21], …, [83, 24]], uang: [[0, 1500], [23.4, 1200, 'SPRINGS & STEEL']], hari: 'DAY 1', timelapse: [[24, 40]],
  nama: [[62.2, 66.6, 'TONY', 'It was his grandpa’s car']], cctv: {cam: 'CAM 04'}, sembunyi: [[86.5, 90]]});
```
Detiknya cuma contoh; pakai `kt('=kata')`.

| Isi | Cara |
|---|---|
| Jam HH:MM lalu MIDNIGHT | `jam: [[detik, jam], …]`, jam pecahan (22.5 = 22:30), 24 = MIDNIGHT |
| Uang dan label | baris berikut di `uang` = uang barunya; "SPRINGS & STEEL −$300" dihitung sendiri |
| `10 MIN LEFT` | keluar sendiri waktu jam 23:50 (juga `1 HOUR LEFT` 23:00 dan `30 MIN LEFT` 23:30); ganti lewat `sisa: [[jam, teks], …]` |
| Nama orang | `nama: [[a, b, 'TONY', 'keterangan']]` |
| CCTV | otomatis selama resep `cctv`; `cctv: {cam, fps 10, lengkung .34, halus 430}`. Jam besar dan uang diganti jam kecil di sudut |
| Warna tema | `warna` (tulisan), `aksen` (garis, label, sisa waktu), atau `LA.tema({…})` di tengah video |
| Hilang sementara | `sembunyi: [[a, b]]` |

Letak di 1080 × 1920: uang dan jam y 150–300, TIMELAPSE y 392, nama orang y 1080–1240 dan x 60–840 (di atas subtitle, di kiri tombol Shorts).

## Usul untuk adegan 014
| Adegan | Resep | Setelan awal |
|---|---|---|
| 2 | `panggulZoom` | `zoom` waktu tutup bagasi lepas, `muka` = Tony, `fov` [50, 19] |
| 4 | `panggulIkut` | `orang` = titik yang naik dari bemper ke Lou, `mata` lebih rendah, `guncang` 1 |
| 6, 7 | timelapse | kamera resep lama (`lensaTanah`, `balikKaca`), orang lewat `LA.lompat` |
| 8 | `aksiMenempel` | `benda` = kait derek; `pasang` [.02, −.06, .36], `arah` [0, −1.6, −.6] |
| 10 | `cctv` | `pojok` di sudut belakang studio setinggi ± 6 m, `fov` 60–70 karena studionya lebih besar daripada garasi uji |
| 11 | `panggulZoom` | adegannya cuma 2,8 dtk: `zoom` ≤ 1,2 dtk sesudah mulai |
| 12 | `aksiMenempel` | `benda` = kunci momen; `pasang` di ujung gagang, `arah` ke baut |
| 13 | `wawancara` | `jarak` 2,35, `fov` 36, latar mobil dan kru |
| 16 | slow motion | `v` .18, sekitar 2 detik |
| 17 | `panggulIkut` | `orang` = titik yang bergeser dari Dex ke Lou, `letak` tetap |
| 18 | `drone` | naik lurus sampai di atas rangka atap; `lihat` ke api |

## Yang dibutuhkan dari chat lain
- **Aset:** atap, lampu gantung, dan rel lampu `studio-bolt` jadi bagian sendiri yang bisa disembunyikan. Di garasi lama lampu neonnya menyatu, jadi menutupi drone.
- **Video:** opsi `tanpa` di `motion/kit/forma.js` memanggil `removeFromParent()`, yang belum ada di three r128, jadi galat. Di uji ditambal satu baris di `ep.src`; sebaiknya dibetulkan di kitnya. Katalog juga perlu dibuat ulang (`node katalog/katalog.cjs`) supaya enam resep ini ketemu.

## Hasil cek (uji-kamera)
| Cek | Hasil |
|---|---|
| `node motion/kit/resep-kamera.js uji` | 27 resep, semua sah, termasuk sifat khas enam resep baru |
| `node motion/kit/layar-acara.js uji` | 17 cek, semua benar |
| `cek-tembus` | 0 badan menembus benda, 0 tangan tak sampai. Tersisa temuan ringan: 2 kaki meluncur (timelapse, memang meloncat) dan 9 orang berdiri kurang bergerak (latar uji) |
| `cek-titik` | 208 gambar, 0 rusak |
| `cek-pub` | lulus; tanpa suara karena ini uji gambar |
| Belum dicek | kelancaran di HP user; subtitle sungguhan (uji memakai label gaya di letak subtitle) |
