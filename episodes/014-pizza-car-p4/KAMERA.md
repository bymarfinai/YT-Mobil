# Kamera dan tampilan layar 014

**Status: MENUNGGU PENILAIAN USER (30 Des 2026).** Enam resep di `motion/kit/resep-kamera.js`, tulisan layar di `motion/kit/layar-acara.js`, contoh jalan di `motion/episodes/uji-kamera/` (56,5 detik, semua gaya; kode contohnya `ep.src`). Angka yang sudah dipilih user nanti ditandai di sini.

**Masukan user, putaran 1 (30 Des 2026):** drone kurang halus; timelapse terasa orangnya cuma menonton, sebaiknya zoom ke orang yang sedang kerja dan lompatan waktunya memakai matahari terbenam. Sudah dikerjakan di putaran 2 (bagian "Timelapse" dan `drone` di bawah).

**Disetujui user (30 Des 2026), jangan diubah tanpa izin:** `drone` (masuk dan naik), timelapse close-up orang bekerja, dan lompatan waktu matahari terbenam, dengan setelan di `uji-kamera`. Gaya lain (dipanggul, zoom mendadak, CCTV, menempel, wawancara, slow motion) dan tulisan layar sudah dilihat user tanpa keberatan, tetapi belum disetujui secara tersurat. Barang genggam dan klip kerja pinjaman dinilai di chat Aset dan Gerak.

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
| `drone` | `lintasan: [[x,y,z], …]`, `lihat` (titik, daftar titik, atau fungsi) | `halus` .45 (detik perataan), `diam` .03 (bagian akhir melayang), `belok` .35, `ancang` 0, `fov` [60, 56] | Kunci halusnya: ≥ 6,5 detik, jalur melengkung lebar, dan ≥ 3 m dari benda yang dilihat. Beri ≥ 1 m dari kepala orang. Naik ke atap: atap dan lampu harus disembunyikan. Putaran 1 patah karena miringnya melonjak 343°/dtk di titik jalur; sekarang 12°/dtk dan dijaga `uji` |

Contoh yang dipakai di uji: lihat `BIDIKAN` di `motion/episodes/uji-kamera/ep.src`.

## Timelapse dan slow motion (bukan resep kamera)
- **Timelapse = potongan dekat orang yang bekerja**, 1,5–2 detik per pekerjaan, lensa merapat pelan ke tangan (`rel`, fov turun 6–12), klip kerja diputar 1,4–1,75 kali lebih cepat. Bukan orang yang meloncat-loncat dari jauh. Tanda TIMELAPSE lewat `timelapse: [[a, b]]`. `LA.lompat` tetap ada kalau perlu gambar yang meloncat.
- Alat menempel di tangan: letaknya sudah direkam di klip kerja (`benda`, bertanda `bingkai`). Di `ep.src` disalin ke `REK`, lalu `alat(GERINDA, O.lou, 'genggam-gerinda', w)`. Percikan: `percik(…)`.
- **Lompatan waktu = matahari terbenam** (`senja`, 2,7 detik): studio dari luar, matahari turun di belakang kota, awan berlari, lampu jendela dan kota menyala, bintang keluar, jam ikut lari. Kodenya `U_SENJA` / `SENJA` di `ep.src`; `k` 0 → 1 = siang ke malam. Langit biasa dimatikan lewat `EP.tanpaLangit`. **Jangan taruh orang di adegan ini** kecuali jalurnya sudah dicek: putaran 2 sempat ada yang berjalan menembus dinding, dan `cek-tembus` tidak menangkapnya (dinding garasi tidak ikut diperiksa).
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
| 6, 7 | timelapse | potongan dekat: roda dicopot, gerinda atau per, `senja`, lalu las; kamera resep lama (`lensaTanah`, `balikKaca`) boleh dipakai di dalamnya |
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

- **Aset dan Gerak:** uji putaran 2 memakai `genggam-gerinda`, `genggam-stang-las`, `genggam-topeng-las` (`claude/014-aset`, e082e1f) serta klip `copot_roda`, `gerinda`, `mengelas` (`claude/014-gerak`, dc54ae4), yang juga belum disetujui. Berkasnya tidak ikut di branch ini; ada sesudah semua branch digabung.

## Hasil cek (uji-kamera)
| Cek | Hasil |
|---|---|
| `node motion/kit/resep-kamera.js uji` | 27 resep, semua sah, termasuk sifat khas enam resep baru dan kehalusan drone |
| `node motion/kit/layar-acara.js uji` | 17 cek, semua benar |
| `cek-tembus` | 0 badan menembus benda, 0 tangan tak sampai. Tersisa: 1 "melayang" (montir berlutut, telapaknya memang terangkat; klipnya bertanda `tanpaPijak`) dan 10 orang kurang bergerak (latar, dan orang yang menahan alat) |
| `cek-titik` | 226 gambar, 0 rusak |
| `cek-pub` | lulus; tanpa suara karena ini uji gambar |
| orang melewati dinding | dihitung tiap 0,05 detik di semua adegan: 0 |
| Belum dicek | kelancaran di HP user; subtitle sungguhan (uji memakai label gaya di letak subtitle) |
