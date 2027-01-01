# Panduan membuat video Bolt by Midnight (satu-satunya, baca utuh)

Cara kerja disalin dari YT-Perang (`motion/PANDUAN.md` di sana, versi 27 Des 2026: dua tahap, gerbang, kartu ukuran) dan disesuaikan untuk acara modif mobil berdialog (29 Des 2026).
**Kalau dokumen lain berbeda dengan ini, ini yang benar.** Pelajaran baru ditulis di bagian yang cocok di sini, bukan di berkas baru dan bukan di chat. Diperiksa `motion/tools/cek-resep.py`: `mulai.sh` dan `gerbang.sh` berhenti kalau berkas ini belum dibaca utuh.
Cara user memakainya: buka sesi baru, tulis "kerjakan 011, ikuti motion/PANDUAN.md". **Satu Part = satu video = satu sesi baru**, lalu berhenti sesudah pratinjaunya ditunjukkan.

**Nomor video:** satu episode = 3 Part = 3 video. Nomor video tiga angka = episode dua angka + nomor Part: EP001 Part 1 = `011`, Part 2 = `012`, Part 3 = `013`; EP002 Part 1 = `021`. Folder: `episodes/011-pizza-car-p1/`, `motion/episodes/011-pizza-car-p1/`. Alat YT-Perang mengenali video dari tiga angka depan ini, jadi bentuknya jangan diubah. Aset tetap satu catatan per episode: `qa/eps001/`.

| § | Isi | § | Isi |
|---|---|---|---|
| 1 | Mulai: container dan bacaan | 8 | Dunia, benda, dan efek |
| 2 | Aturan tetap | 9 | Jam dinding, uang, dan gerak lambat |
| 3 | Urutan kerja | 10 | Suara |
| 4 | `rencana.md` | 11 | Ending |
| 5 | Menggambarkan adegan | 12 | Gerbang dan ukuran adegan bagus |
| 6 | Sudut kamera | 13 | Pengecekan |
| 7 | Orang, tangan, dan tembus | 14–15 | Jebakan; selesai dan revisi |

## 1. Mulai

**Siapkan container (sekali)**
1. Skill motion-format. Kalau `~/.claude/skills/motion-format` belum ada, ambil titipan privat user: alat `mcp__claude-artifacts__read_file`, slug `c8d1bdca-0d61-4083-9deb-f058c70fff0a`, `paths: ["mf.txt"]`. Berkasnya tersimpan di scratchpad; lalu:
   `mkdir -p ~/.claude/skills && base64 -d <mf.txt> > /tmp/mf.zip && unzip -qo /tmp/mf.zip -d ~/.claude/skills/ && rm /tmp/mf.zip`
   Hanya bisa dibuka dari akun user. Isi skill tidak pernah masuk repo, chat, atau perintah untuk asisten lain.
2. `motion/tools/siap-alat.sh` (merakit kerangka dasar `003`, lihat `motion/episodes/003-great-panjandrum/CATATAN.md`). Suara dialog: `motion/tools/siap-suara.sh`.
3. Sculta dan Blender untuk aset: `docs/PANDUAN-ASET.md` §1. Tidak dibutuhkan kalau semua aset Part itu sudah jadi.
4. **Jangan `npm install` di repo**: itu memasang Playwright versi lain dan semua alat potret mati.

**Yang dibaca, sebelum menulis rencana**
| Baca | Untuk |
|---|---|
| berkas ini, utuh | semua aturan |
| `docs/KONSEP-ACARA.md`, utuh | formula PULSE, adegan tetap, jam, cahaya jendela, uang, tokoh tetap |
| `qa/contoh-adegan/patokan-*.jpg` (empat gambar), `banding.jpg` | wujud nilai 9 (dari YT-Perang); yang disetujui lawan yang kurang. Yang ditiru cara bercerita dan ukuran gambarnya, bukan isinya |
| skill motion-format: **panggil lewat alat Skill**, lalu baca `references/gaya/sejarah-3d.md` di folder skill-nya, utuh | rasa 3D sinematik yang dipakai. Kalau bertentangan dengan repo ini, repo yang menang |
| `motion/POLA-9.md`, utuh (wajib) | kesalahan yang berulang di YT-Perang, perbaikan yang terbukti |
| `episodes/<EP>/LEMBAR.md`, dan Part itu di `episodes/<NNN>-*/naskah.md` | naskah, giliran bicara, angka di layar, catatan khusus |
| `qa/eps<NNN>/ASET-<NNN>.md` + `lembar.jpg` | benda per adegan, titik berdiri, titik kamera, bagian yang bergerak |
| `motion/SUDUT.md` | sudut khas yang sudah terpakai di video sebelumnya |
| `motion/PUSTAKA-GERAK.md`, dan daftar sudut di `motion/LEMBAR-KIT.md` bagian Kamera | memilih gerak dan shot yang sudah ada |

`katalog/KATALOG.md` dicari, tidak dibaca utuh. Contoh kode adegan di `motion/episodes/uji-garasi/ep.src` (garasi, mobil, roda, empat tokoh). Kode episode YT-Perang tidak ada di repo ini.

**Langkah persetujuan di alur skill dilewati.** Gaya, naskah, dan suara sudah diputuskan, jadi jangan menunggu user di tengah jalan. **Satu pertanyaan boleh di awal, sebelum rencana:** kalau `LEMBAR.md` bilang panjang atau suara belum diputuskan, tanya user, tawarkan 2 pilihan, dan tunggu jawabannya. Yang ditunjukkan: laporan gerak dan benda yang kurang, lembar potret di akhir tahap 1, dan pratinjau akhir. Berhenti di tengah hanya di titik potong memori, atau kalau masih tembus sesudah 2 kali dibetulkan.

## 2. Aturan tetap

**Repo dan biaya**
- Skill motion-format berlisensi: jangan commit kode skill atau zip-nya, sebagian atau seluruhnya. Adegan disimpan sebagai `scene.ed` lewat `simpan.sh`. `index.html`/`scene.html` rakitan jangan dikirim ke luar Claude; artefak privat boleh.
- Commit dan push hanya di branch kerja; tanpa PR atau merge kecuali user meminta. Repo publik: tanpa API key dan data pribadi. `output/`, `dist/`, MP4, `qa/forma/` tidak di-commit.
- Jangan habiskan kredit ElevenLabs atau Tripo tanpa izin user.
- Jawab user dalam bahasa Indonesia santai.

**Isi video**
- Efek layar (bloom, grain, vignette, tilt-shift) tidak diubah tanpa izin. Kabut, palet, dan cahaya itu isi adegan, boleh diubah.
- Tanpa logo, simbol, bendera, atau merek nyata; mobil dan item tanpa bentuk persis merek. Jangan meniru nama, logo, musik, atau tokoh *Pimp My Ride* / Xzibit; hanya pola acaranya.
- **Tulisan dan angka** (jam, uang, label biaya, kartu A/B, papan rencana, "MIDNIGHT") = lapisan di layar atau hias di engine, bukan geometri.
- **Muka tokoh tampil**, juga dari depan. Tepat saat seorang tokoh bicara, yang tampil tokoh itu atau orang yang mendengarnya bereaksi, bukan orang lain yang diam.
- Komedi hangat: tidak ada yang terluka, tidak ada yang dipermalukan. Fakta di layar = naskah; angka uang dan jam tidak dikarang.
- **Bahan yang sudah jadi tidak diubah tanpa izin user:** naskah, suara (`episodes/<EP>/voice.mp3`, `words.json`, `giliran.json`), aset dan tokoh yang sudah disetujui (Rico, Lou, Dex, Tony: `engine/tokoh-acara.js`), tampilan kit. Sesi tidak memotong naskah sendiri; kalau terlalu panjang, tanya user. Kit boleh ditambah fungsi baru.
- **Pakai yang sudah ada dulu, wajib.** Yang benar-benar tidak ada baru dibuat, lalu dipanen (§15).

## 3. Urutan kerja

Dua tahap, dipisah satu kali potong memori (alur YT-Perang, disepakati user di sana 27 Des 2026 sesudah 8 putaran potret karena letak orang dan tangan ditebak, dan memori penuh tiga kali).

**Syarat sebelum mulai:** suara Part itu sudah jadi (§10) dan aset yang disebut naskah Part itu sudah ada di `qa/eps<NNN>/ASET-<NNN>.md`. Benda yang belum ada dilaporkan di langkah 3; adegannya ditulis dengan pengganti terdekat.

**Tahap 1: rencana sampai bentuk kasar**

| # | Langkah | Yang dikerjakan | Selesai kalau |
|---|---|---|---|
| 1 | **Baca sekali** | daftar di §1. Kode kit **tidak dibuka** | semua terbaca, tidak diulang |
| 2 | **Rencana** | `rencana.md` (§4): lima keputusan besar, bagi naskah jadi adegan menurut baris tabel naskah (isinya tidak dipotong), kejadian awal → akhir, shot, siapa bicara dan siapa bereaksi, benda di tangan, cahaya jendela, periksa sendiri ke §4–§7 dan `POLA-9.md`. Angka letak dan jarak **tidak** ditulis di sini | tabelnya lengkap. Langsung lanjut, user tidak perlu melihatnya |
| 3 | **Cek library** | tiap gerak, pegangan, dan benda dicari di katalog. Yang tidak ada dikumpulkan jadi **satu** laporan ke user (bentuknya di §7) | laporan terkirim; adegan lain jalan terus |
| 4 | **Ukur ruang** | `mulai.sh <EP>`, `tentara.json`, `ep-rakit.py <EP>`, lalu `ruang.json` dan `node motion/tools/ukur-ruang.cjs <EP>` (§7). Alat itu sekaligus memeriksa `rencana.md` (`cek-alur.py`) | semua MUAT, satu ukuran badan per tokoh untuk seluruh video, dan rencana lolos. **Belum lolos = jangan menulis adegan** |
| 5 | **Baca lembar kit** | `motion/LEMBAR-KIT.md`, satu halaman | |
| 6 | **Tulis SEMUA adegan** | tempat, kamera, orang, waktu dari `kt()` dan `giliran.json`, kejadian kunci tiap baris naskah, jam dan uang di layar. Angka letak disalin dari langkah 4 | semua adegan ada |
| 7 | **Potret dan cek tembus**, sekaligus, sekali untuk semua adegan | `intip.sh <EP> "<awal dan akhir tiap adegan>"` bersama `cek-tembus.cjs <EP>` | satu lembar + satu daftar temuan |
| 8 | **Betulkan** semuanya dalam satu kali tulis, periksa ulang adegan itu saja (`--adegan`) | paling banyak **2 kali** | NEMBUS 0. Masih ada = berhenti, lapor ke user adegan mana dan kenapa |
| 9 | **Simpan** | `simpan.sh <EP>`, `papan-claude.md`, `motion/episodes/<EP>/lanjut.md` (yang sudah jadi, yang belum, ukuran badan, adegan yang menunggu gerak atau benda baru), commit (termasuk `bacaan.json`), push, lembar potret dikirim ke user | user punya gambarnya |

✂️ **Potong memori.** Berhenti di sini dan minta user mengetik `/compact`, atau membuka sesi baru dengan "lanjut 0NN dari lanjut.md". Tahap 2 cukup membaca berkas ini, `lanjut.md`, dan `rencana.md`; di sesi baru pun begitu, karena bacaan tahap 1 sudah tercatat di `bacaan.json` (ditulis alat, jangan dibuat tangan). Container baru tetap menjalankan §1 dan `siapkan.sh`.

**Tahap 2: detail sampai pratinjau**

| # | Langkah | Yang dikerjakan | Selesai kalau |
|---|---|---|---|
| 10 | **Baca catatan** | berkas ini, `lanjut.md`, `rencana.md`. Yang lain tidak dibaca ulang | |
| 11 | **Isi detail** semua adegan sekaligus | jari menggenggam, timelapse, percikan, asap, api, montir latar, kerusakan yang menetap, ekspresi, mulut bicara, gerak lambat. Gerak atau benda baru dari user dipasang di sini kalau sudah jadi | semua adegan terisi |
| 12 | **Potret detail**, sekali untuk semua adegan | `intip.sh <EP> "<awal dan akhir tiap adegan>" --besar` bersama `cek-tembus.cjs <EP> --tangan 48` (cara melihatnya §13). Semua temuan dibetulkan dalam **satu** kali tulis | tiap adegan dilihat dan diberi ✓ di `rencana.md` |
| 13 | **Suara** (§10) | `motion/episodes/<EP>/sfx.py`, `motion/tools/suara.sh <EP>` | median sekitar 14 dB, kata di bawah 0 dB paling banyak 1 dari 15, tidak pecah |
| 14 | **Gerbang** (§12) | `python3 motion/tools/bangun-pub.py output/mf/<EP> <pub>/index.html`, lalu `motion/tools/gerbang.sh <EP> <pub>` | keluar dua daftar: GAGAL dan LEMAH |
| 15 | **Betulkan yang GAGAL** | semuanya sekali tulis, lalu `gerbang.sh <EP> <pub> --adegan a,b` untuk adegan itu saja. Paling banyak **2 kali**. Yang LEMAH **tidak** dibetulkan sendiri | GAGAL 0. Masih ada = berhenti, lapor ke user adegan mana dan kenapa |
| 16 | **Pratinjau** artefak privat, dikirim bersama daftar LEMAH | `publish_files`, semua berkas di folder pub (di atas 64 MB kirim dua kali); isi `output/mf/<EP>/gerbang.md` ditulis di pesannya | link dan daftarnya sampai ke user |
| 17 | **Simpan** (§15) | `simpan.sh <EP>`, status, panen, commit, push | tunggu jawaban user. Revisi hanya kalau user meminta |

Tidak ada juri AI di alur ini: gerbang mencari yang salah dan yang lemah, user yang menilai.

Commit dan push tiap tahap selesai, supaya sesi yang berhenti di tengah tidak kehilangan kerja. Jangan memoles adegan 1 sebelum semua adegan ada.

## 4. `rencana.md`

Contoh jadinya (YT-Perang): `qa/contoh-adegan/rencana-039.md`, `rencana-041.md`. Di atas tabel, lima baris berawalan `- `: **benda pengikat** (biasanya mobilnya sendiri, di adegan mana saja), **gambar pertama ↔ gambar terakhir**, **palet dan titik baliknya** (cahaya jendela pagi → malam, lalu neon), **angka yang habis** (jam dan uang), **puncak dan gerak lambatnya** (bagian S).

| # | Kalimat | Jenis gambar | Yang dilihat (satu hal) | Awal → akhir (kata kerja) | Dtk | Kamera ada di mana | Tangan memegang apa | Yang berubah (keadaan) | Kejadian kunci di lembar kasar | Resep kamera | Resep suasana |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 2 | Let's see your budget. / Three grand. Three days. | benda tunggal | roda undian berputar | roda kabur, melambat, jarum lewat $500, berhenti di $3,000 | 6,5 | di depan roda setinggi pasak, Rico di tepi bingkai | Rico memegang pasak jam 3 | anggaran belum ada → $3,000 · DAY 1 · 08:00 | roda berhenti di $3,000, jam besar menyala | baru: roda acara | - |

- **Kalimat** = baris dialog (siapa: kalimat), atau `—` untuk adegan tanpa dialog (timelapse, kartu A/B, gerak lambat).
- **Kamera** menyebut tempat yang nyata ("menempel di jok", "dari dalam bagasi"), bukan "close-up" atau "dinamis". **Tangan** menyebut gagangnya; tidak ada gagang = tulis apa yang ditambahkan.
- **Yang berubah**: `keadaan awal → keadaan akhir`, bukan gerak kamera, atau diawali `senyap` (paling banyak dua adegan). Wajib, juga kolom **kejadian kunci**. Di acara ini perubahannya biasanya: item terpasang, uang turun dengan label, jam maju, cahaya jendela berganti, mobil berubah.
- **Resep kamera**: nama dari library dulu. Shot baru ditulis `baru: <alasannya>`, paling banyak 3 dari 10 adegan (30%), dan yang disukai user masuk library. Satu resep paling banyak 2 adegan. **Resep suasana**: nama dari katalog, atau `-`.
- Rencanakan sudut berani jauh di atas 50% (§6).

**Tabel "Orang dan tempat"** (wajib, dicek `cek-alur.py`): satu baris per orang per adegan, kolom pertama nama orang. Tanpa angka jarak: angkanya keluar dari `ukur-ruang.cjs`.

| Orang | Adegan | Gerak | Tempat | Yang dipegang / di dekatnya |
|---|---|---|---|---|
| rico | 2 | tripo:idle + pegang | luas: garasi-bengkel berdiri[4] | pasak roda undian |
| tony | 6 | tripo:sit + duduk | sempit: mobil-sedan-87-butut duduk[0] | setir |
| - | 4 | - | - | - |

- `sempit` = kabin mobil, kolong mobil, bagasi, ruang mesin, dan semua tempat yang dindingnya dalam jangkauan tangan. Orang di `sempit`, dan orang yang memegang benda yang terpasang, **wajib** ada di `ruang.json` dengan nomor adegan yang sama.
- Titik stok dilihat dengan `node motion/tools/titik.mjs <kunci>` (garasi: `berdiri`, `kamera`, `mobil`, `roda`, `meja`, `jam`; mobil: `duduk`, `berdiri`, `kamera`; roda: `berdiri`, `pegang`, `kamera`).

## 5. Menggambarkan adegan

**Kenapa 039 dan 041 YT-Perang bernilai 9** (ukurannya dipakai juga di sini)
1. Tanpa suara dan subtitle ceritanya terbaca.
2. Satu adegan satu hal; latarnya tenang.
3. Kejadiannya selesai di dalam bidikan itu: jok terpasang, jarum roda berhenti, api oven menyala. Karena itu boleh 3–8 detik.
4. Jenis gambarnya terus berganti.
5. Satu benda mengikat cerita (mobilnya), dan gambar terakhir membalas gambar pertama.
6. Satu suasana, dibalik sekali di titik balik cerita (di acara ini: cahaya jendela pagi → malam, lalu neon dan api).

Yang **bukan** penyebabnya: potongan cepat, banyak muka dekat, kamera yang selalu bergerak.

**Formula tiap Part (PULSE, `docs/KONSEP-ACARA.md`)**
- **P** langsung di tengah kejadian; angka yang habis (jam, uang) muncul di 10 detik pertama.
- **U** kenapa tamu tidak bisa berhenti (taruhannya), dengan benda yang terlihat (surat, struk).
- **L** papan rencana (sebagian diblur), kartu A/B, timelapse pasang, cerita mobil. Angka makin kecil.
- **S** jam hari itu sampai MIDNIGHT: kejadian terbesar, gerak lambat sekali.
- **E** satu kalimat yang menjawab pertanyaan Part itu, gambar terakhir diam 3 detik.
- **Adegan tetap** (roda, jam besar, cahaya jendela, papan rencana, kartu A/B, timelapse, kain) sekitar sepertiga durasi. Bentuknya boleh sama tiap episode, tapi isinya (mobil, item, cerita) harus beda; sudut kameranya jangan disalin dari Part sebelumnya (`SUDUT.md`).

**Tiap adegan menjawab lima hal sebelum dibuat**
1. Siapa yang diikuti, dan apa yang tangannya kerjakan. Satu baris naskah = satu kata kerja yang kelihatan dilakukan.
2. Depan, tengah, belakang: benda dekat kamera, pelakunya, lalu montir latar yang bekerja, dalam bingkai yang sama.
3. Apa yang berubah dari gambar pertama ke terakhir. "Kamera mendekat" bukan perubahan.
4. Ukurannya: muka/tangan (≥ 45% tinggi layar), badan (25–45%), atau besar (mobil atau benda utama ≥ setengah lebar layar). Tidak tiga kali berturut-turut sama.
5. Sumber cahaya hangatnya apa (jendela, neon, lampu kerja, api), dan benda utama lepas dari latar karena apa.

**Dialog**
- Yang bicara tampil, mulutnya bergerak (`lirik: 1`) persis di detik `giliran.json`. Yang mendengar tidak bicara (`lirik: -1`) dan menoleh ke pembicara (`tengok`).
- Jawaban pendek ("That's heavy.") boleh dari muka yang bereaksi, bukan selalu dua orang bergantian. Satu orang bicara + benda yang dibicarakan dalam satu bingkai lebih baik dari dua muka.
- Kalimat tentang masa lalu ("This was my grandpa's car.") digambar lewat benda yang ada sekarang (struk lama jatuh dari bawah jok), bukan kilas balik.

**Tambahan**
- **Detik 0–3**: kejadian aneh dan orangnya, lalu mukanya. Bengkel tidak pernah sepi: montir latar bekerja.
- **Muka**: minimal 3 adegan jelas dengan ekspresi yang cocok, satu memenuhi layar.
- **Timelapse**: bendanya berubah keadaan beberapa kali dalam satu bidikan (jok lama → kosong → rel → jok baru), cahaya jendela ikut berganti, jam ikut melompat. Kamera tetap atau pelan.
- **Kartu A/B**: dua pilihan dengan harga, yang dipilih menyala. Sesudahnya bendanya langsung terlihat dipasang.
- **Kamera mengikuti sesuatu yang bergerak**, bukan mengelilingi benda diam. Bidikan jauh hanya untuk tempat, sekitar 3 detik.
- **Akibat menetap**: item yang sudah terpasang, kerusakan, noda, dan uang yang sudah habis ikut sampai adegan akhir. Buntut mobil yang amblas tetap amblas.
- **Tidak mulai dari hitam** tiap adegan: pakai `EP.sambung`; hitam hanya untuk pergantian hari.
- Bingkai 9:16: lebar pandang hanya sekitar ±25°. Bidikan lebar disusun vertikal; subtitle tidak menimpa muka, jam, atau uang.

**Jenis gambar** (minimal 7 per Part, tidak dua kali berturut-turut)
| Jenis | Untuk baris seperti |
|---|---|
| muka bereaksi | "That's heavy.", kaget, lega |
| orang mengerjakan | membaut rel jok, menyambung kabel |
| tangan dan kertas dari mata pelakunya | surat peringatan, struk, papan rencana |
| benda tunggal yang bercerita | roda berhenti, oven menyala, jam MIDNIGHT |
| kartu A/B | memilih item |
| timelapse | memasang item, jam maju |
| ikut benda yang bergerak | oven didorong, struk jatuh |
| dibelah, yang tidak terlihat | kabel di bawah jok, aki di bawah kap |
| besar melawan kecil | oven berat, buntut mobil amblas |
| banyak orang | kru menatap hasilnya |
| senyap | hening sebelum klik |

## 6. Sudut kamera

**Paling sedikit setengah adegan bersudut berani** (S = 2). Contoh (YT-Perang): `qa/contoh-adegan/sudut-052.jpg`. Yang ditiru cara mikirnya, bukan gambarnya. Untuk tiap adegan tanya enam hal, ambil jawaban yang paling mengagetkan:
1. Kamera bisa **menempel** di mana? Velg, jok, kap, pintu bagasi, roda undian, jarum jam.
2. Dari **mata siapa**? Tamu di jok, montir di kolong, Lou di balik papan jepit.
3. **Lewat apa** melihatnya? Kaca spion, lubang velg, celah kap, kaca depan retak, pantulan cat.
4. **Bagian mana dari aset** yang paling detail? Penuhi layar dengannya saat ia bekerja.
5. Apa yang **lewat dekat sekali** di depan lensa? Kunci pas, percikan gerinda, kain.
6. **Lensanya** bisa berubah? Kena oli, debu ampelas, kabut semprotan cat.

- Mulai dari resep: `node katalog/katalog.cjs cari --jenis kamera <kata>` → `RK.<nama>({a, b, …})` di `motion/kit/resep-kamera.js`. Resep YT-Perang memakai nama benda perang (laras, kokpit); isinya umum: `lewatCelah` = celah kap, `mataPelaku` = mata tamu, `bendaKeLensa` = kunci lewat lensa.
- Satu resep atau satu sudut di `SUDUT.md` dipakai **paling banyak 2 adegan per video**, dan bukan sudut khas video tepat sebelumnya. Shot baru paling banyak 3 dari 10 adegan (§4).
- Berani bukan berarti bingung: A tetap 2. Setengah sisanya tenang supaya yang berani terasa.
- Mencari sudut: isi satu `RR()` dengan 5–6 calon tiap 0,4 detik, `intip.sh` sekali, pilih yang terbaik.
- Kamera di dalam garasi: dinding depan dan pintu garasi ada di z sekitar +5. Kamera di luarnya hanya menatap pintu (kesalahan pertama di `uji-garasi`).

## 7. Orang, tangan, dan tembus

**Tidak sepi.** Tiap orang punya tugas; uji: "orang ini sedang ___ karena ___". Berdiri dengan tangan menggantung menghadap kamera tidak dihitung ramai.

| Gambar | Orang yang kelihatan (patokan) |
|---|---|
| dekat, satu orang jadi fokus | 1–2 di depan + 1–3 bekerja di belakangnya |
| garasi dari jauh | Rico, Lou, Dex, tamu + 3–4 montir latar di posnya |
| di dalam mobil | sebanyak jok yang dipakai |
| kru menatap hasil | semua tokoh + montir latar |

- Tokoh tetap: `rico`, `lou`, `dex` dan tamu episode (`tony` di EP001), resepnya `engine/tokoh-acara.js`, **jangan diubah**. Di `tentara.json`: `"rico": {"resep": "rico", "klip": [...]}`. Montir latar diracik dari resep `orang-tambahan` atau laci `orang-tripo.js` dengan `ubah` (warna overall, topi), tidak memakai muka tokoh tetap. Montir latar baru di luar cetakan butuh kredit Tripo: tanya dulu.
- Tinggi tiap tokoh sama di semua adegan dan semua Part (Lou paling besar, Dex paling kurus): tulis di `tentara.json` dan `lanjut.md`.
- Tiga lapis: cerita utama, kerja yang mendukung, kehidupan bengkel di belakang. Bereaksi pada kejadian yang sama, beda 0,2–0,8 detik. Pelaku utama tetap paling jelas. Cek: `cek-orang.cjs <EP>`.
- Hemat: satu resep orang sekitar 1–2 MB, salinannya (`tentara('m1', {benih: 2})`) gratis.

**Gerak dan pegangan: ada di library = pakai, tidak ada = lapor.** Gerak tidak dikarang di sesi video; user membuatkannya di sesi tersendiri supaya fokus dan masuk library.
1. Cari di `PUSTAKA-GERAK.md` dan katalog (`cari --jenis gerak <kata>`). Yang sering dipakai acara ini: `tripo:idle`, `tripo:bicara_tangan`, `tripo:menunjuk_arah`, `tripo:sit`, gerak kerja dan dorong di `PUSTAKA-GERAK.md`.
2. Boleh disetel di `tentara.json`: potong `dari`/`sampai`, ubah `fps`, opsi `{duduk}` / `{pegang}`. Tangan yang **diam** memegang atau menyentuh benda: `pegang()` / `raih()`. Pergelangan diurus mesin (`tentara.js`): tekukan > 75° diluruskan lewat siku. Kalau lengan masih menyiku seperti tulang, beri `siku: 25` di `pose()`; kalau sikunya masuk benda, `siku: false`. Lihat selalu potret dekat tangannya.
3. Selain itu (membaut, menyedot lantai, mendorong troli, menyambung kabel, memutar roda undian, mengecat dengan kuas, …) masuk laporan. Satu laporan untuk seluruh video, di langkah 3:

   | KURANG | Dipakai | Badan | Tangan | Benda | Tempat |
   |---|---|---|---|---|---|
   | memutar roda undian | 011 adegan 2 | berdiri di kanan roda, condong sedikit | kanan menarik pasak ke bawah, kiri lepas | pasak roda undian | garasi, luas |

4. Adegan yang menunggu tetap ditulis tanpa gerak itu (gerak library terdekat) dan dicatat di `lanjut.md`.
5. Gerak baru disimpan bersama ruang geraknya **dan letak benda di tangannya**, supaya bendanya mengikuti tangan.

**Ukur ruang, sebelum menulis kode:** `motion/episodes/<EP>/ruang.json`, lalu `node motion/tools/ukur-ruang.cjs <EP>` (sekitar 3 detik per orang; bentuk berkasnya di kepala alat).
- Alat mencari titik berdiri, arah, `turun`, dan `tekuk` yang tidak menembus benda dan tangannya sampai, sepanjang geraknya, terhadap bentuk `.glb` yang asli. Barisnya disalin apa adanya ke kode.
- **Satu ukuran badan per tokoh untuk semua adegan.** Kalau tidak muat (kabin sedan), semua orang dikecilkan rata, paling kecil 90%. Tidak pernah hanya kepalanya, dan tidak pernah beda antar adegan.
- `GANTI` = tidak muat juga di 90%: ganti gerak, tempat, atau gagangnya. Jangan dipaksa di kode.
- Benda yang bergerak di tangan: `titik` diisi beberapa titik jalurnya. Bagian yang disembunyikan di adegan itu (pintu, kap) ditulis di `tanpa`.
- Yang tidak dihitung: kamera, efek, benda buatan sendiri di kode. Karena itu potret dan `cek-tembus` tetap jalan sekali sesudahnya.

**Tangan menggenggam, syarat mutlak.** Contoh: `qa/contoh-adegan/tangan-benar.jpg` lawan `tangan-salah.jpg`.
- `pegang(A, 'Right', titik, sumbu, {tebal})` untuk setir, kunci, pasak roda, gagang troli, kuas, pistol semprot, kabel. `raih()` tanpa jari hanya untuk menyentuh. Kembaliannya di atas 0,03 = tangannya tidak sampai: dekatkan.
- Gagangnya harus ada, jari-jari sekitar 1,5 cm. Benda bergerak → titik dan sumbunya dihitung tiap frame, sesudah `pose()` dan `updateMatrixWorld(true)`.
- Orang di depan alat memegangnya. Duduk `{duduk: {maju, tangan, kerja}}`, berdiri `{pegang: {tangan: [samping, tinggi, depan], kerja}}`; `kerja` = `setir`, `putar`, `tulis`, `ketik`. Kertas (surat, struk) dijepit di tepi samping. Tangan dari dekat diukur, tidak cukup dilihat: `docs/GERAK-3D.md`, "Tangan dari dekat".

**Tidak ada yang tembus, syarat mutlak**
- Dicegah di langkah ukur ruang, lalu dicek `cek-tembus.cjs` cara ketat (tebal badan, barang di tangan, orang lain, tiap 0,2 detik).
- **NEMBUS 0 di akhir tahap 1 dan sebelum pratinjau**; `gerbang.sh` menolak kalau belum. Tanda `!!` tidak boleh dibiarkan; salah lapor kecil ditulis alasannya di `tembus-wajar.json`. `tembus.json` ikut di-commit.
- Kain dan benda empuk: `userData.empuk = true`. Jangan menandai benda keras supaya lolos.
- `--tangan 48`: lihat **setiap** kotak di `output/mf/<EP>/tangan/`. `KOSONG` hanya boleh kalau memang melambai, menunjuk, atau menggantung. `SILANG` dan `KERUT` juga harus 0.
- Yang tidak terlihat alat: baju tembus baju, barang yang menempel di badan (kacamata Rico dan Lou, ikat kepala Dex), muka masuk lingkaran setir, benda lawan benda. Dilihat sendiri dalam gambar besar.

**Jebakan tokoh stok**
- Isi klip dilihat dari awal sampai habis, jangan percaya namanya.
- `tripo:sit` tegak hanya di detik 0–1,9 (juga 6,9–9); di antaranya membungkuk dalam. Pakai `["tripo:sit", 0, 1.9, …]`, geraknya dari `kerja`, `campur`, `tengok`.
- Kiri badan orang = +x kalau ia menghadap +z, jadi tuas di −x dipegang tangan kanan.
- `lirik: 1` = mulut bicara, hanya selama `giliran.json` orang itu. Orang diam pakai `lirik: -1` atau `tengok`.
- Klip tenang bolak-balik otomatis; berhenti di gambar terakhir: `{tahan: true}`. Yang tiba atau pergi berjalan, tidak meluncur.
- Masuk dan keluar mobil: jejaknya di luar badan mobil sepanjang gerak, periksa 6 gambar per detik; pintunya dibuka dulu (`userData.parts`).
- Tokoh tambahan ikut disembunyikan di awal tiap frame (masukkan ke daftar orang adeganmu).

**Tokoh baru berwajah hidup (kunci `*-baru`; `tony-baru` disetujui pemilik repo 30 Des 2026, dipakai utuh di 014; hasil ujinya `motion/episodes/uji-tony-014/catatan.md`)**
- Klip `wawancara` (duduk): tangan kirinya masuk ke paha dan `cek-tembus` tidak menangkapnya. Pakai `pahaTony()` dari 014, dan lihat potret dekatnya.
- **Curhat atau wawancara jangan di depan dinding** (catatan user 014): dudukkan orangnya di tengah studio, di belakangnya kru yang benar-benar kerja di dua atau tiga jarak (mengelas, membaut, lewat membawa barang). Latar buram secukupnya (`latar.kuat` ±.3) supaya kerjanya masih terbaca, kamera bergeser pelan, dua sudut kalau lebih dari 3 dtk, orangnya di seberang papan nama. Contoh: `curhat` di 014.
- Senyum bertahan waktu bicara (raut dengan `smile` > 0,3); raut lain tidak berubah.
- Di `tentara.json` tulis `"resep": "tony-baru"`; `panggang-tokoh.cjs` memanggil pemanggangnya sendiri. Daftar resep dan rautnya di `engine/tokoh-baru.js`. `rico-baru`, `lou-baru`, `dex-baru`, `marv-baru` memakai rangka dan gerak yang sama (disetujui 31 Des 2026, belum dites di video utuh); tinggi yang dipakai saat uji: Rico 1,76, Lou 1,84, Dex 1,76, Marv 1,80. Contoh semua 46 gerak: `motion/episodes/uji-empat-baru/tentara.json`.
- Pasang kit `tokoh-baru.js` sesudah kit `tentara.js`, lalu ganti `tentara('tony', …)` dengan `tokohBaru('tony', …)`. Panggilan dan nama raut lama tetap jalan. Tambahannya: `raut` campuran, `mata`, `medan: true` untuk jalan di tanah tidak rata.
- **Lengan tidak boleh terpuntir** (user, 1 Jan 2027): pasang kit `sendi` tepat sesudah kit `tentara`, dan pakai klip dari **rak gerak kru** dulu (`docs/PUSTAKA.md`, `qa/pustaka/gerak-kru.jpg`); cukup tulis namanya di `tentara.json`. Klip stok mentah (`scared_01`, `berpikir`, `lihat_atas`, …) di badan tokoh ini membuat lengan terperas. Setelan baru diperiksa `tools/tripo/cek-sendi/`. `ep-rakit.py` memberi PERINGATAN kalau kit `sendi` lupa dipasang.
- Barang di `bawa` belum ikut digambar; pasang barangnya di adegan dengan `pegang()`.

**Tahan sekejap waktu benturan:** kit `hentak.js`, boleh untuk semua video. Pakai di 1–3 benturan terpenting saja.

## 8. Dunia, benda, dan efek

**Cari dulu di katalog, wajib** (dicek `cek-resep.py`): `node katalog/katalog.cjs cari <kata>`, bisa kalimat biasa, `--jenis kamera|suasana|gerak|benda|kit|suara`.
- **Benda**: `qa/eps<NNN>/ASET-<NNN>.md` → `tools/forma/stok-cerita.mjs`, `stok-alutsista.mjs` → `ls assets/forma`. Aset baru ikut `docs/PANDUAN-ASET.md` (sesi aset tersendiri, bukan di sesi video). Yang tidak dekat kamera ditulis `kunci @1024` atau `@512` di `glb.txt` sejak awal.
- **Garasi**: `formaAktor('garasi-bengkel', {induk: DUNIA})` di titik nol, isinya disusun menurut `tools/forma/susun-garasi.json` (koordinat engine `[x, y, z, sudut°, skala]`). Mobil di lajur kiri (`[-3, 0, -0.3]`), lift di kanan. Contoh: `motion/episodes/uji-garasi/ep.src`.
- **Bagian bergerak**: `.userData.parts['…']` (pintu, kap, bagasi, pintu garasi, jarum roda). Batas geraknya di `ASET-<NNN>.md`.
- **Suasana**: palet `garasi` (contoh di `uji-garasi`) diatur per jam; `RS.pasang()` dan resep di `motion/kit/resep-suasana.js` boleh dipakai kalau cocok (`kantor-lampu`, `sore-emas`).
- **Kit**: `drama` (gerak lambat, rel kamera, angka di layar), `efek` (percikan, asap, api), `tentara`, `raih`. Laut, langit, medan, dan alam hampir tidak dipakai (kecuali bidikan luar garasi).

**Efek**
- Tiap bunyi kelihatan sumbernya di detik yang sama: bor, gerinda, kunci jatuh, oven menyala.
- Kejadian puncak (bagian S) = gambar terbesar di Part itu: kamera cukup dekat, nyala atau semburan memenuhi layar, ada akibat yang menetap (aki mati, mobil gelap). Lihat 5 gambar berurutan ukuran besar.
- Percikan gerinda dan las montir latar menghidupkan bengkel; jangan menutupi pelaku utama.
- **Bagian hitam** dicari di semua adegan: kolong mobil dan kabin terlalu gelap (naikkan `isi`, `hem`, atau tambah lampu kerja), kamera di luar dinding, bayangan benda POV (`castShadow = false`).

## 9. Jam dinding, uang, dan gerak lambat

- **Jam**: jam sungguhan, format 24 jam `HH:MM`, bukan hitung mundur. Hari kerja 08:00 → tengah malam. Di detik itu angka diganti tulisan besar **MIDNIGHT**. Dua jam terakhir diberi tulisan kecil (`1 HOUR LEFT`, `30 MIN LEFT`) sesuai naskah. Jam di dinding (aset `jam-dinding-selam-43`) dan jam di layar menunjukkan jam yang sama.
- **Cahaya jendela ikut jam**: 08:00–12:00 putih terang, 12:00–16:00 kuning, 16:00–19:00 oranye, 19:00–MIDNIGHT biru dengan neon bengkel menyala.
- **Uang**: tiap perubahan angka punya label di layar (`CLEANUP −$100`) di detik yang sama dengan bendanya dibeli atau dipasang. Tidak ada angka yang turun tanpa alasan. Angka dari naskah saja.
- **Angka yang habis** disebut di 10 detik pertama, diingatkan 2–3 kali makin kecil (jam melompat, detak makin rapat). Kejadian terbesar tepat di MIDNIGHT.
- **Gerak lambat satu kali per Part**, 2–2,5 detik di layar, di bagian S (sesudah kalimat S, di jeda suara). Yang dilambatkan benda yang tepat sebelumnya cepat dan banyak (api, percikan, debu). Turun ke 17–20%, tidak pernah berhenti.
- **Satu waktu untuk seluruh dunia**: `JW(t)` untuk semua benda; kamera, jam di layar, dan suara tetap memakai `t`. Tepat saat normal kembali, kejadian terbesar terlihat dan terdengar.
- Lihat 8 gambar per detik dari 1 detik sebelum sampai 1 detik sesudahnya.

## 10. Suara

- **Dialog**: ElevenLabs (dicoba atas permintaan user 29 Des 2026; tiap pembuatan memakai kredit, jadi izin user dulu; rekaman per kalimat di `episodes/<EP>/rekaman/`), cadangannya Supertonic gratis (pasang `motion/tools/siap-suara.sh`), satu suara per tokoh (`motion/suara-tokoh.json`), dibuat **sebelum** sesi video: `~/kokoro/v/bin/python motion/tools/dialog-gratis.py <EP>` dari `episodes/<EP>/dialog.txt` (`<detik rencana> SIAPA: kalimat`, kalimat disalin apa adanya dari naskah). Hasilnya `voice.mp3`, `words.json` (subtitle), `giliran.json` (siapa bicara kapan), `narasi.txt`. Suara tokoh harus **jelas berbeda** (user, 29 Des: versi pertama terlalu mirip): nada dasarnya berjauhan, diukur, bukan ditebak. Suara campuran dan geser nada dinilai seperti robot, jadi pakai suara bawaan; yang diatur hanya `laju` dan `seru` untuk pembawa acara (dibaca berseru, subtitle tetap ejaan naskah). Supertonic kadang menelan kata; alatnya mengulang dan memeriksa tiap kalimat sendiri. Ganti satu tokoh saja: `--ulang NAMA`. Meniru suara orang tidak dipakai tanpa izin orangnya. Suara tokoh yang sudah disetujui user tidak diganti. Suara diganti = semua adegan dipotret ulang, karena waktunya bergeser.
- `SCENE.audio.vo` wajib `at: .4`, dicek `cek-vo.py`. Dialog tidak pernah dilambatkan.
- **Cari bunyinya dulu**: `cari --jenis suara <kata>` → `racikan.py` (kejadian berlapis), `suasana.py` (latar), `suara.py` (tunggal), `bahan.py` (derit, gesekan, suara orang). Bunyi bengkel (bor, gerinda, kompresor, kunci jatuh, klik roda, detak jam) yang belum ada diracik dan disimpan di `racikan.py` supaya Part berikutnya tinggal pakai.
- Alas bengkel (kipas, radio jauh, kompresor) tidak pernah kosong, kecuali hening yang disengaja sebelum puncak. Yang terbesar di jeda kalimat.
- Volume: `suara.sh` sudah memuat urutannya (`sfx-heboh.sh` → `sfx-naik.py` → `cek-campur.py`). Masih pecah: ulangi dengan `PLAFON=.90`.

## 11. Ending

- **Bagian E**: satu kalimat jawaban ("Oven works. Car doesn't."), lalu **3–4 detik gambar sesudah kata terakhir** (`cek-pub.cjs` menerima 3–5); bunyi memudar.
- Yang tidak boleh: suara atau gerak terputus di tengah, epilog, atau pertanyaan ke penonton yang tidak ada di naskah.
- Gambar terakhir memperlihatkan arti kalimat terakhir dan membalas pembuka (Part 1: mobil butut di pembuka ↔ mobil gelap dengan oven menyala di akhir). Kamera melambat, gerak selesai, tidak ada benda baru.
- Naskah terasa belum menjawab pembukanya: bilang ke user, jangan ditambah diam-diam.

## 12. Gerbang dan ukuran adegan bagus

**Gerbang** (`gerbang.sh`) menjalankan semua cek sekaligus dan memisahkan hasilnya:

| Daftar | Isinya | Yang dilakukan |
|---|---|---|
| **GAGAL** | tembus, tangan tidak sampai, suara tidak sejajar, kotak hitam, muka gelap, ukuran orang berubah, benda hilang/muncul/meloncat di dalam layar, rencana tidak cocok dengan kode, halaman rusak, alat cek mati | wajib dibetulkan sebelum user melihat |
| **LEMAH** | awal sama dengan akhir, cuma kamera yang gerak, gambar mirip adegan sebelumnya, orang terlalu kecil, gerak lambat tidak terasa, benda berhenti mendadak, orang kaku atau kembar | dikirim ke user bersama pratinjau, user yang memutuskan |

- Batas LEMAH dan muka gelap ada di `motion/batas-lemah.json`, dihitung dari video YT-Perang yang disetujui user (039, 041–053). Jangan diubah supaya lolos. Sesudah 5 Part Bolt by Midnight disetujui, batasnya dihitung ulang dari Part-Part itu (`batas-lemah.py`). "Gambar mirip" paling kasar (sering salah tuduh, apalagi di garasi yang sama): lihat gambarnya dulu sebelum ditulis ke user.
- Benda yang memang harus hilang atau berhenti, atau muka yang memang siluet: tulis di `motion/episodes/<EP>/gerbang-wajar.json` `[{"ad", "jenis", "alasan"}]`. Alasannya ikut tampil di laporan ke user.
- Alat tidak bisa menilai apakah ceritanya nyambung, lucu, atau gambarnya menarik. Jangan bilang "sudah bagus" ke user karena gerbangnya lulus.

**Ukuran adegan bagus: setara 039 dan 041 YT-Perang.** Kartu ini dipakai waktu menyusun rencana (langkah 2), bukan untuk memberi nilai sesudah jadi.

<!-- KARTU -->
Tiap jawaban 0, 1, atau 2. Ragu = angka yang lebih rendah.

**Per adegan (A–E dan S)**
| | Pertanyaan | 2 | 1 | 0 |
|---|---|---|---|---|
| A **Terbaca** | Tebakan dari gambar bisu cocok dengan kalimatnya? | siapa dan kejadian utamanya benar | tempat atau topiknya benar, kejadian utamanya tidak | salah atau tidak tahu |
| B **Satu pusat** | Mata langsung ke satu hal? | satu hal, besar atau berdiri sendiri, lepas dari latar | ada, tapi kecil, gelap, terpotong, atau bersaing | tidak jelas |
| C **Kejadian** | Apa yang berubah dari gambar pertama ke terakhir? Kamera yang bergerak dan tulisan yang muncul TIDAK dihitung | keadaan orang, benda, atau pengetahuan kita berubah (terpasang, menyala, kosong, terungkap, sampai) | bergerak atau berpindah, keadaannya tetap | hampir sama |
| D **Bersih** | Ada yang salah? (gayanya memang kartun, itu bukan kesalahan) | tidak ada | satu hal mengganggu: terlalu pucat atau terang, terpotong janggal, ekspresi salah nada | tembus, melayang, hilang, rusak |
| E **Baru** | Dibanding SEMUA adegan sebelumnya | jenis gambarnya beda dan informasinya baru | salah satu saja | mengulang |
| S **Sudut** | Kameranya ditaruh di mana? | di tempat yang mengagetkan dan cuma ada di cerita ini: menempel di benda, dari mata pelakunya, lewat celah atau cermin, atau benda berdetail memenuhi layar | rapi tapi biasa: dari samping atau depan setinggi mata | jauh, datar, asal kelihatan |

Tangan yang dekat ke kamera tapi tidak menggenggam bendanya, atau badan dan tangan yang menembus benda: D = 0.

Senyap yang disengaja boleh C = 2 kalau kalimatnya memang tentang senyap atau itu penutup, paling banyak dua adegan per video.

**Per video (F–J)**
| | 2 | 1 | 0 |
|---|---|---|---|
| F **Pembuka** | kejadian aneh dan orangnya terbaca di adegan 1 | salah satu saja | tidak terbaca |
| G **Utas dan penutup** | satu benda atau orang mengikat awal, tengah, akhir, dan gambar terakhir membalas yang pertama | ada pengikatnya, penutupnya biasa | adegan lepas-lepas |
| H **Suasana** | satu palet khas, dan berubah tepat di titik balik cerita | paletnya khas tapi rata terus | campur aduk atau pucat |
| I **Irama** | panjang adegan bervariasi jelas dan mengikuti cerita, momen besar diberi waktu | cukup, tapi rata atau terburu-buru | monoton |
| J **Puncak** | momen terbesar jadi gambar terbesar dan akibatnya menetap sesudahnya | ada puncak, tapi kecil atau akibatnya hilang | tidak ada puncak |
<!-- /KARTU -->

**Kejadian kunci wajib ada di lembar kasar.** Yang boleh menyusul hanya efek halus. Jok terpasang, roda berhenti di angka, oven masuk bagasi, buntut mobil amblas, api menyala: sudah terlihat walau bentuknya kasar. Sebelum mengirim lembarnya, tutup kalimatnya dan sebutkan apa yang berubah di tiap adegan; tidak bisa disebut = belum siap. F sampai J juga harus beres di sini.

**Revisi (hanya kalau user meminta)**
- Hanya adegan yang disebut user. Yang sudah bagus dikunci: adegan lain, dan sudut kamera yang tidak dikeluhkan, tidak ikut berubah.
- Yang besar dulu: kejadiannya dan sudutnya, bukan cacat kecil yang murah. Simpan dan commit versi sebelumnya dulu.
- Sesudahnya `gerbang.sh <EP> <pub> --adegan a,b`, lalu pratinjau baru.

**Jangan revisi tanpa akhir.** Begitu user bilang cukup, video ditutup dan temuan ringan dicatat saja.

## 13. Pengecekan

1. **Dilihat, dicentang, jangan diulang.** Semua adegan dipotret sekali jalan (langkah 7 dan 12): `intip.sh <EP> "<detik>" --besar`, `cek-gerak.cjs <EP> --lembar`, `cek-tembus.cjs <EP> --tangan 48`. Lihat gambarnya satu per satu, beri ✓ di `rencana.md`. Sesudah itu hanya adegan yang diubah atau kena no. 2 yang dipotret lagi.
2. **Benda yang dipakai bersama berubah** (mobil, tokoh, cahaya garasi, fungsi kit) = potret satu detik dari setiap adegan yang memakainya.
3. **Perbaikan kecil**: cek adegan itu, detik terakhir adegan sebelumnya, dan detik pertama adegan sesudahnya.
4. **Gerbang lengkap** sekali di akhir (§12). Sesudah membetulkan, hanya adegan yang GAGAL yang dicek ulang.
5. Tiap adegan dibandingkan dengan `banding.jpg` waktu potret detail (langkah 12), bukan sesudah gerbang.
6. Bilang jujur ke user apa yang belum dicek; kelancaran di perangkat user tidak bisa diukur dari sini.

**Jangan kehabisan memori:** paling banyak dua cek berbasis browser sekaligus. `gerbang.sh` dan `cek-gerak.cjs --lembar` masing-masing sendirian.

**Hemat token:** `intip.sh` banyak detik sekaligus; jangan mencetak berkas data atau `index.html` ke chat; dokumen lain dibaca sebagiannya saja.

## 14. Jebakan teknis

- **Kotak hitam melebar = titik rusak (NaN)**: `cek-titik.cjs <EP>` harus 0. Di shader selalu `pow(max(x, 0.), …)`; normal kosong diisi (0, 1, 0).
- **Pratinjau macet** = shader dirakit saat adegan pertama muncul. `customProgramCacheKey` dipakai bersama oleh bahan yang kodenya sama, jangan uuid.
- Benda yang dipotong `discard` perlu `customDepthMaterial` dengan potongan yang sama.
- `kt('=kata')` tanpa nomor mengambil kemunculan pertama ("oven" muncul berkali-kali: pakai nomornya). `adegan(t)` mengembalikan nomor; namanya `ADEGAN[adegan(t)][1]`.
- `updateMatrixWorld` dipanggil sebelum `localToWorld`.
- Data aset di atas 30 MB dipecah otomatis (`glb-data-2.js`); terbitkan semua berkas di folder pub. Garasi + mobil + roda sudah sekitar 6 MB: benda latar ditulis `@1024` atau `@512` di `glb.txt`.
- Sesudah `git pull` atau pindah commit: `ep-urai.py <EP> --timpa`, kalau tidak yang dirakit masih versi lama.
- `tools/tripo/panggang-tokoh.cjs` memuat `engine/tokoh-acara.js` lewat galeri: resep `rico`, `lou`, `dex`, `tony` langsung bisa dipakai di `tentara.json`. Resep yang tidak dikenal keluar sebagai tentara bawaan berbaju hijau (pernah terjadi di `uji-garasi`): lihat potretnya.

## 15. Selesai dan revisi

**Selesai**
- Pratinjau artefak privat sampai ke user, `motion/tools/simpan.sh <EP>`, commit, push.
- `motion/STATUS-NILAI.md`: baris videomu saja (keadaan, durasi, kata user, jumlah GAGAL dan LEMAH, model, lama sesi, ongkos tiap tahap). 3–6 sudut khasnya dicatat di `motion/SUDUT.md`.
- **Panen (wajib)**: `python3 motion/tools/cek-panen.py <EP>`. Kode yang bisa dipakai ulang Part berikutnya (jam di layar, label uang, kartu A/B, timelapse, cahaya jendela per jam, bunyi bengkel, sudut) disalin jadi fungsi bernama di `motion/kit/`: asalnya di kepala berkas, kalimat pertama komentar = keterangannya. Resep baru ke `resep-kamera.js` / `resep-suasana.js` dan `motion/resep/asal.json`.
- **Beri nama (wajib)**: gerak racikan di `katalog/nama.json` bagian `racikan`; benda baru punya `nama`, `acuan`, `tahun` di `DATA` kit-nya. Lalu `node katalog/katalog.cjs` dan `… cek`.
- Lapor ke user: link pratinjau, durasi, daftar LEMAH, yang belum dicek, gerak dan resep yang dipakai, yang dipanen. Lalu berhenti.

**Merevisi di container baru**: `motion/tools/siapkan.sh <EP>`, `python3 motion/tools/ep-urai.py <EP>`, ubah, `intip.sh`, gerbang, `simpan.sh`. Hanya bagian yang diminta user.
**Render MP4** hanya kalau diminta: `render-mp4.py <EP> --pekerja 4`.
**Disuruh lanjut sesudah berhenti**: `git status`, simpan dulu, teruskan dari titik terakhir.

**Pelajaran yang membentuk aturan di atas** (dari YT-Perang; pelajaran Bolt by Midnight ditambahkan di bawahnya)
- 041–048 versi pertama dikebut dan ditolak user: potret diam tidak menangkap gerak. Kerja paralel bukan alasan melewatkan pemeriksaan.
- 054: revisi yang membetulkan dua cacat kecil dan membiarkan kelemahan besarnya tetap bernilai rendah.
- 055 yang dibuat tanpa kartu ukuran dinilai user 4. Kartunya dipakai waktu menyusun rencana.
- 055 alur baru: sudut yang sudah bagus ikut terganti waktu direvisi. Karena itu yang sudah bagus dikunci waktu revisi.
- 053 sekali jadi dalam sekitar 2 jam karena rencananya lengkap dulu dan NEMBUS sudah 0 sebelum dinilai.
- Bolt by Midnight `uji-garasi` (29 Des 2026): tokoh keluar sebagai tentara bawaan karena galeri belum memuat `tokoh-acara.js`; kamera lebar di luar pintu garasi hanya memotret pintu.
