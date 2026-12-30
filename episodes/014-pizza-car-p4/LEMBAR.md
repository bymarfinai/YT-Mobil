# 014 · The Pizza Car, Part 4: "Six Hundred Pounds" (tes produksi)

30 Des 2026. User memilih Part 4 dari naskah 8 Part untuk diproduksi lebih dulu, dan meminta kerjanya dibagi per jenis ke beberapa chat. Nomor lama 011–013 tetap milik naskah 3 Part.

**Yang diminta user:** rasa reality show modif mobil; semua terjadi di **satu studio besar yang sama**; kameranya berpindah-pindah (drone, CCTV, panggul mengikuti orang jalan, slow motion, timelapse); bongkar-pasang **realistis dan mekanis**; ada **vendor** yang menawarkan modifikasi; studio tinggal ganti tema dan warna untuk episode lain.

Naskah: `episodes/001-pizza-car/naskah-8part.md` bagian **Part 4** dan "Urutan pasang". Denah: `episodes/001-pizza-car/denah-studio.png`. 90 detik, 9:16.

## Pembagian kerja

| Chat | Branch | Berkas miliknya (chat lain tidak menyentuh) |
|---|---|---|
| **Video** (induk) | `claude/video-011-pizza-p1` | berkas ini, `dialog.txt`, `motion/episodes/014-pizza-car-p4/` selain `tentara.json`, `AGENTS.md`, `motion/STATUS-NILAI.md`, `katalog/`, penggabungan semua branch |
| **Aset** | `claude/014-aset` | `tools/forma/kit-studio-bolt.mjs`, `tools/forma/kit-pizza-p4.mjs`, baris KIT di `stok-cerita.mjs`, `assets/forma/` kunci baru, `qa/eps001/ASET-014.md`, `lembar-014.*` |
| **Suara** | `claude/014-suara` | `voice.mp3`, `words.json`, `giliran.json`, `narasi.txt`, `rekaman/` di folder ini, `motion/suara-tokoh.json` (tambah MARV saja), `motion/kit/racikan.py` (tambah bunyi saja), `SUARA.md` di folder ini |
| **Karakter dan gerak** | `claude/014-gerak` | `engine/tokoh-acara.js` (tambah `marv` saja), `engine/barang-tangan.js` (tambah barang baru saja), `assets/gerak/` klip baru, `tools/tripo/racik/`, `motion/PUSTAKA-GERAK.md`, `docs/GERAK-3D.md`, `motion/episodes/014-pizza-car-p4/tentara.json`, `GERAK.md` di folder ini |
| **Kamera dan layar** | `claude/014-kamera` | `motion/kit/resep-kamera.js` (tambah enam resep saja, yang lama tidak diubah), `motion/kit/layar-acara.js` (baru), `motion/resep/`, `motion/LEMBAR-KIT.md`, `motion/episodes/uji-kamera/`, `KAMERA.md` di folder ini |

Aturan untuk semua: ikuti `AGENTS.md`. Tanpa kredit Tripo atau ElevenLabs sebelum user mengizinkan di chat itu. Aset dan tokoh yang sudah disetujui tidak diubah. Tanpa merek, logo, bendera. Tidak ada PR dan tidak menyentuh `main`. Kurang sesuatu dari chat lain = pakai pengganti sementara dan catat, jangan membuatkannya. Berkas di luar kolom miliknya perlu diubah = laporkan ke chat Video.

## Sumbu dan letak (engine: x kanan, y atas, z ke pintu besar; meter; titik 0 = tengah studio)
Dari denah: x = kolom − 15, z = baris − 10.

| Area | Pusat (x, z) | Ukuran (x × z) |
|---|---|---|
| Studio | 0, 0 | 30 × 20, atap 8 |
| Mobil | 0, 0 | 8 × 6. **Moncong ke +x, bagasi ke −x**; di belakang bagasi kosong sampai x = −8 supaya derek bisa masuk |
| Panggung roda dan jam | 0, −7,3 | 8 × 4,2 |
| Gerai Marv | −10,2, −6,3 | 8,4 × 6,2 |
| Lou dan papan rencana | 10,2, −6,7 | 8,4 × 5,4 |
| Area las | −11,2, 1,4 | 6,4 × 6 |
| Ruang cat | 11,2, 1 | 6,4 × 6,8 |
| Pojok wawancara | −11,2, 7,7 | 6,4 × 3,4 |
| Alat dan mesin | 11,2, 7,7 | 6,4 × 3,4 |
| Pintu besar | 0, 10 | lebar 5 |

## Aset yang dibutuhkan
Stok dulu (`docs/PUSTAKA.md`). Oven: `oven-batu-gas` (kaki 1,24 × 0,53, tinggi 1,37, dipasang mulut ke belakang mobil). Mobil: `mobil-sedan-87-butut`.

| Kunci | Isi | Bagian bergerak |
|---|---|---|
| `studio-bolt` | bangunan 30 × 20 × 8: lantai, dinding, rangka atap, jendela tinggi, pintu besar, lampu gantung, rel lampu studio, garis area di lantai. Bidang yang berganti warna tiap episode dinamai `tema_a_*` (dinding), `tema_b_*` (aksen), dicat hampir putih supaya bisa diwarnai di engine | dinding depan/belakang/kiri/kanan dan atap bisa disembunyikan, pintu besar |
| `gerai-marv` | gerai suku cadang: rangka, tirai, meja, rak penuh barang bengkel, lampu sorot, papan nama kosong | tirai |
| `panggung-roda`, `pojok-wawancara`, `ruang-cat`, `lampu-sorot-studio`, `kamera-cctv` | latar tiap area. Pojok wawancara: bangku, ban bekas, latar bengkel | - |
| `derek-mesin` | derek hidrolik kaki garpu. Kaki setinggi ≤ 0,16 m supaya masuk kolong bemper; jangkauan mendatar dari tiang ke kait ≥ 2,0 m; kait bisa setinggi ≥ 2,9 m | lengan, silinder, kait, tuas pompa, roda |
| `dongkrak-lantai`, `jackstand` | dongkrak buaya dan penyangga | tuas, lengan angkat; tiang |
| `suspensi-belakang` | isi rumah roda belakang yang kelihatan waktu roda dilepas: tromol, lengan, peredam, dudukan per | `perlama`, `perbaru` (bisa disembunyikan) |
| `rangka-bagasi` | rangka besi siku di lantai bagasi untuk dudukan oven | empat baut |
| `mesin-las` | mesin las beroda dan tabung gas | roda |
| `genggam-gerinda` | gagang badan Ø 6 cm, gagang samping, piringan Ø 12,5 cm di depan | `piring` |
| `genggam-stang-las`, `genggam-topeng-las` | stang las; topeng bergagang | - |
| `genggam-kunci-momen` | panjang 50 cm, gagang Ø 3 cm, kepala soket | - |
| `genggam-botol-semprot`, `genggam-meteran` | botol sabun semprot; meteran dengan pita | pelatuk; pita |
| `genggam-per-lama`, `genggam-per-tebal` | per keong Ø 12 cm, panjang 26 cm; kawat 11 mm karatan dan 17 mm baru | - |

Barang genggam mengikuti kontrak titik pegang `kit-genggam.mjs`. Periksa juga: `r_bagasi`, `r_rl`, `r_rr` mobil bisa digeser lepas sebagai satu keping utuh tanpa menyisakan lubang aneh. Kalau tidak, buat kunci baru `mobil-sedan-87-bongkar` yang tampilan luarnya sama persis.

## Karakter dan gerak
- **Marv** (`marv`): vendor tetap. Umur 60-an, licin, selalu tersenyum menjual, dulu pernah bangkrut dan ditolong kakek Tony. Harus langsung beda dari Rico (bukan kacamata hitam dan kumis tipis) dan Lou (bukan botak berjanggut).
- Montir latar: tiga racikan di `motion/episodes/011-pizza-car-p1/tentara.json`.

| Detik | Siapa | Gerak |
|---|---|---|
| 0–9 | Lou | menggerinda dua tangan, membungkuk ke bagasi; lalu mengangkat tutup bagasi berdua dengan montir |
| 1–5 | Tony | lari masuk, dua tangan maju: "Wait!" |
| 9–18 | Lou, Dex | menarik meteran; Dex menekan bemper dengan satu tangan |
| 18–24 | Marv | muncul dari balik oven sambil membawa per tebal; Lou menggeleng |
| 24–40 | montir | memompa dongkrak, mencopot dan mengangkat roda, memasang per, mengelas jongkok dengan topeng |
| 40–54 | montir, Dex, Lou | memompa tuas derek, menuntun oven yang tergantung; Dex berdiri di bawahnya menengadah, lalu ditarik Lou |
| 54–62 | montir, Rico | mengencangkan baut dengan kunci momen; Rico membungkuk melihat buntut mobil |
| 62–67 | Tony | duduk di bangku, bicara ke kamera (dipakai semua wawancara) |
| 67–74 | Dex | menyemprot sabun ke sambungan gas, menjepit kabel aki |
| 74–83 | Dex, semua | menekan tombol; terkejut kena semburan; bersorak |
| 83–90 | semua | bengong menatap mobil mati, muka kena cahaya api |

## Suara
- Dialog: `dialog.txt`. Suara Rico, Lou, Dex, Tony tetap; **Marv belum punya**. Buat dulu versi gratis lengkap supaya waktu katanya ada, lalu minta izin user untuk versi ElevenLabs.
- Total 90 detik termasuk 3 detik diam. Kalimat terakhir selesai paling lambat detik 87.
- Bunyi baru: gerinda dan percikan, baut karatan, tutup bagasi lepas, NGIIK per tua, dongkrak dipompa, roda dicopot, rantai derek tegang, oven mendarat dan mobil amblas, KLIK kunci momen, semprotan botol, klik pemantik, dengung kamera CCTV. Sudah ada: `las_listrik`, `semburan_api`, `lampu_padam`, `kunci_angin`, `mobil_amblas`, `alas_bengkel`.
- Musik montase timelapse (detik 24–40), ketukan kencang, disintesis sendiri, bebas hak cipta.

## Kamera dan tampilan layar
Enam resep, namanya dipakai `motion/episodes/014-pizza-car-p4/rencana.md`:

| Resep | Gaya | Dipakai adegan |
|---|---|---|
| `panggulIkut` | dipanggul, goyang halus, terlambat sedikit mengikuti orang yang jalan | 4, 17 |
| `panggulZoom` | dipanggul, zoom mendadak ke muka, sedikit kelewatan lalu memperbaiki bingkai dan fokus | 2, 11 |
| `cctv` | diam di pojok atas, lensa lebar melengkung, gambar buram berbintik, jumlah gambar per detik rendah, jam kecil di sudut | 10 |
| `aksiMenempel` | menempel di alat yang bergerak (kait derek, gagang kunci), dunia yang berayun | 8, 12 |
| `wawancara` | kaki tiga setinggi mata, orang di sepertiga layar, latar buram | 13 |
| `drone` | terbang halus dengan ancang-ancang dan rem, masuk pintu atau naik ke atap | 18 |

Semua dihitung dari waktu `t` (goyangannya pun), jadi gambar di detik yang sama selalu sama.

`layar-acara.js`: jam acara (HH:MM lalu **MIDNIGHT**), uang dan label pengeluaran, `10 MIN LEFT`, nama orang waktu wawancara, tampilan CCTV, tampilan timelapse. Gayanya melanjutkan jam dan uang di video 011, warnanya bisa ikut tema episode. Aman dari subtitle dan tombol YouTube Shorts di 9:16.
