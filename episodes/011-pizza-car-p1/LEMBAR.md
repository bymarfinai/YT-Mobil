# 011 · The Pizza Car, Part 1: "Day 1 — Interior"

Semua bahan video ini mulai dari sini. Aturannya di `motion/PANDUAN.md`. Cara user memulai: sesi baru, "kerjakan 011, ikuti motion/PANDUAN.md".

| Bahan | Letak |
|---|---|
| Naskah (tabel adegan, angka di layar, gambar, suara) | `episodes/001-pizza-car/naskah.md`, bagian Part 1 |
| Aturan acara (PULSE, jam, cahaya, uang) | `docs/KONSEP-ACARA.md` |
| Suara dialog dan waktu per kata (ElevenLabs, Dex sementara Supertonic, 62,9 detik) | `episodes/011-pizza-car-p1/voice.mp3`, `words.json`; siapa bicara kapan: `giliran.json`; sumbernya `dialog.txt` |
| Aset, titik berdiri dan kamera | `qa/eps001/ASET-001.md`, `lembar.jpg` |
| Tokoh | `engine/tokoh-acara.js`: `rico`, `lou`, `dex`, `tony` (disetujui 29 Des 2026) |
| Tempat kerja | `motion/episodes/011-pizza-car-p1/`, dibuat `mulai.sh 011-pizza-car-p1` |
| Contoh adegan garasi | `motion/episodes/uji-garasi/ep.src` |
| Keadaan terakhir | `motion/STATUS-NILAI.md` |

**Panjang:** suara 62,9 detik + 3 detik diam = sekitar 66–67 detik, sama dengan rencana naskah (±66 detik). Tidak perlu dipotong.

**Belum diputuskan sebelum sesi video** (tanya user dulu kalau masih begini):
- **Suara keempat tokoh belum disetujui; dikerjakan di sesi tersendiri** (permintaan user, 29 Des). Yang ada di repo sekarang versi 6 (ElevenLabs). Riwayat, nada diukur dari trek Part 1:
  - versi 1 (puck, onyx, liam, adam): user bilang masih mirip; Rico, Tony, Dex 123–126 Hz.
  - versi 2 (Rico campuran eric + fenrir digeser +2 semitone, Lou −1,5, Dex +2): Lou 88, Tony 119, Dex 139, Rico 175 Hz; user bilang suara Rico kaya robot.
  - versi 3 (suara bawaan tanpa campuran dan tanpa geser: eric, onyx, fenrir, michael): Lou 91, Tony 119, Dex 155, Rico 155 Hz, jadi Rico dan Dex mirip lagi. Diganti versi 4.
  - versi 4 (Supertonic, suara bawaan 5 Rico, 6 Lou, 8 Dex, 9 Tony): user memilih Supertonic sesudah audisi Rico ("bagusan supertonik"); Tony dan Lou dibaca tenang; user bilang lemas.
  - versi 5 (semua berseru dan lebih cepat, Tony pindah ke suara 7): jadi cadangan.
  - versi 6 (ElevenLabs eleven_v4: Rico Liam, Lou Brian, Tony Chris, Dex Harry; rekaman per kalimat di `rekaman/`): user minta dicoba sesudah mendengar bandingannya; menunggu penilaian. **Dex belum dibuat** (server gratis penuh), sementara Supertonic: taruh `rekaman/08-DEX.mp3` dan `11-DEX.mp3`, lalu jalankan ulang `dialog-gratis.py`.
  - Akun ElevenLabs masih paket gratis: cek aturan pemakaian komersial dan penyebutan nama sebelum video terbit.
- Aset EP001 yang sudah ada (garasi, roda, mobil rongsok dan merah) masih menunggu penilaian user.
- Aset Part 1 yang belum ada: jok balap, oven batu gas, karpet jamuran, struk kuning, surat peringatan, kartu A/B (lapisan layar). Dibuat di sesi aset (`docs/PANDUAN-ASET.md`), bukan di sesi video.

## Catatan khusus
- Jam: Hari 1, 08:00 → MIDNIGHT; uang $3,000 → $1,400, tiap turun berlabel (`CLEANUP −$100`, jok balap −$600, oven −$900). `1 HOUR LEFT` di 23:00.
- Cahaya jendela berganti mengikuti jam: pagi putih (adegan 2–5), siang ke senja (adegan 6), malam dengan neon (adegan 7–9).
- Gerak lambat di bagian S, sesudah "Moment of truth." (56,2 dtk): api gas menyembur dari mulut oven dan percikan, normal lagi bersama dentuman; lalu lampu mobil mati.
- Benda pengikat: mobilnya. Gambar pertama (sedan butut, cat pudar, pagi) ↔ gambar terakhir (mobil gelap, oven menyala oranye di wajah Tony, malam).
- Struk kuning "Sal's Pizza" jatuh dari bawah jok di adegan 5: benda kecil yang nanti ditutup di Part 3. Tulisannya lapisan hias, bukan geometri.
- Montir latar: yang mengelas di adegan 1 (kunci pas jatuh), tiga yang mendorong oven di adegan 7. Belum ada resepnya; dicatat di laporan langkah 3.

## Dialog dan waktunya (dari `giliran.json`)
Detik dihitung dari awal `voice.mp3`; di adegan suara dipasang `at: .4`. Kalimat disalin apa adanya dari naskah.

| Detik | Siapa | Kalimat | Baris naskah |
|---|---|---|---|
| 0,50–3,48 | tony | I want my car to cook pizza... while I drive. | 1 P |
| 5,50–7,07 | rico | Let's see your budget. | 2 P |
| 10,00–12,59 | lou | Three grand. Three days. | 2 P (sesudah roda berhenti) |
| 12,94–16,29 | tony | One more cold pizza and I'm fired. Friday. | 3 U |
| 16,64–18,06 | rico | Then let's build. | 3 U |
| 19,00–20,24 | lou | One day at a time. | 4 L |
| 25,00–28,65 | tony | This was my grandpa's car. Thirty years of deliveries. | 5 L |
| 36,00–39,41 | tony | Racing seat. Cold pizza means I need speed. | 6 L |
| 46,00–46,81 | dex | Brick oven! | 7 L |
| 48,00–48,95 | lou | That's heavy. | 7 L |
| 50,00–52,82 | tony | ...Brick oven. Every customer says: cold. | 7 L |
| 55,00–56,19 | dex | Moment of truth. | 8 S |
| 60,50–62,59 | lou | Oven works. Car doesn't. | 9 E |

Sela tanpa dialog: 7,3–10 (roda berputar), 21–25 (papan rencana), 28,7–36 (timelapse bersih-bersih, struk jatuh, kartu A/B jok), 39,4–46 (timelapse jok, kartu A/B oven), 56,2–60,5 (gerak lambat, oven menyala, aki habis).
