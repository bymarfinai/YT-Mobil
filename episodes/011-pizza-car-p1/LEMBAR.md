# 011 · The Pizza Car, Part 1: "Day 1 — Interior"

Semua bahan video ini mulai dari sini. Aturannya di `motion/PANDUAN.md`. Cara user memulai: sesi baru, "kerjakan 011, ikuti motion/PANDUAN.md".

| Bahan | Letak |
|---|---|
| Naskah (tabel adegan, angka di layar, gambar, suara) | `episodes/001-pizza-car/naskah.md`, bagian Part 1 |
| Aturan acara (PULSE, jam, cahaya, uang) | `docs/KONSEP-ACARA.md` |
| Suara dialog dan waktu per kata (Kokoro, 63,2 detik) | `episodes/011-pizza-car-p1/voice.mp3`, `words.json`; siapa bicara kapan: `giliran.json`; sumbernya `dialog.txt` |
| Aset, titik berdiri dan kamera | `qa/eps001/ASET-001.md`, `lembar.jpg` |
| Tokoh | `engine/tokoh-acara.js`: `rico`, `lou`, `dex`, `tony` (disetujui 29 Des 2026) |
| Tempat kerja | `motion/episodes/011-pizza-car-p1/`, dibuat `mulai.sh 011-pizza-car-p1` |
| Contoh adegan garasi | `motion/episodes/uji-garasi/ep.src` |
| Keadaan terakhir | `motion/STATUS-NILAI.md` |

**Panjang:** suara 63,2 detik + 3 detik diam = sekitar 66–67 detik, sama dengan rencana naskah (±66 detik). Tidak perlu dipotong.

**Belum diputuskan sebelum sesi video** (tanya user dulu kalau masih begini):
- **Suara keempat tokoh belum disetujui; dikerjakan di sesi tersendiri** (permintaan user, 29 Des). Yang ada di repo sekarang versi 3 (sementara). Riwayat, nada diukur dari trek Part 1:
  - versi 1 (puck, onyx, liam, adam): user bilang masih mirip; Rico, Tony, Dex 123–126 Hz.
  - versi 2 (Rico campuran eric + fenrir digeser +2 semitone, Lou −1,5, Dex +2): Lou 88, Tony 119, Dex 139, Rico 175 Hz; user bilang suara Rico kaya robot.
  - versi 3 (suara bawaan tanpa campuran dan tanpa geser: eric, onyx, fenrir, michael): belum didengar user; Lou 91, Tony 119, Dex 155, Rico 155 Hz, jadi Rico dan Dex mirip lagi.
- Aset EP001 yang sudah ada (garasi, roda, mobil rongsok dan merah) masih menunggu penilaian user.
- Aset benda Part 1 sudah ada dan disetujui user (29 Des 2026, 10 kunci, `tools/forma/kit-pizza-p1.mjs`). Belum dicoba: Tony duduk di `jok-balap` (puncak jok ± 4 cm di bawah plafon), montir memegang `karpet-jamuran` dan mendorong `troli-oven`. Kartu A/B = lapisan layar, dibuat di sesi video.

## Catatan khusus
- Jam: Hari 1, 08:00 → MIDNIGHT; uang $3,000 → $1,400, tiap turun berlabel (`CLEANUP −$100`, jok balap −$600, oven −$900). `1 HOUR LEFT` di 23:00.
- Cahaya jendela berganti mengikuti jam: pagi putih (adegan 2–5), siang ke senja (adegan 6), malam dengan neon (adegan 7–9).
- Gerak lambat di bagian S, sesudah "Moment of truth." (56,3 dtk): api gas menyembur dari mulut oven dan percikan, normal lagi bersama dentuman; lalu lampu mobil mati.
- Benda pengikat: mobilnya. Gambar pertama (sedan butut, cat pudar, pagi) ↔ gambar terakhir (mobil gelap, oven menyala oranye di wajah Tony, malam).
- Struk kuning "Sal's Pizza" jatuh dari bawah jok di adegan 5: benda kecil yang nanti ditutup di Part 3. Tulisannya lapisan hias, bukan geometri.
- Montir latar: yang mengelas di adegan 1 (kunci pas jatuh), tiga yang mendorong oven di adegan 7. Belum ada resepnya; dicatat di laporan langkah 3.

## Dialog dan waktunya (dari `giliran.json`)
Detik dihitung dari awal `voice.mp3`; di adegan suara dipasang `at: .4`. Kalimat disalin apa adanya dari naskah.

| Detik | Siapa | Kalimat | Baris naskah |
|---|---|---|---|
| 0,50–3,62 | tony | I want my car to cook pizza... while I drive. | 1 P |
| 5,50–6,78 | rico | Let's see your budget. | 2 P |
| 10,00–12,37 | lou | Three grand. Three days. | 2 P (sesudah roda berhenti) |
| 12,72–15,96 | tony | One more cold pizza and I'm fired. Friday. | 3 U |
| 16,31–17,50 | rico | Then let's build. | 3 U |
| 19,00–20,96 | lou | One day at a time. | 4 L |
| 25,00–28,67 | tony | This was my grandpa's car. Thirty years of deliveries. | 5 L |
| 36,00–39,28 | tony | Racing seat. Cold pizza means I need speed. | 6 L |
| 46,00–46,70 | dex | Brick oven! | 7 L |
| 48,00–49,07 | lou | That's heavy. | 7 L |
| 50,00–52,50 | tony | ...Brick oven. Every customer says: cold. | 7 L |
| 55,00–55,92 | dex | Moment of truth. | 8 S |
| 60,50–62,89 | lou | Oven works. Car doesn't. | 9 E |

Sela tanpa dialog: 6,6–10 (roda berputar), 21–25 (papan rencana), 28–36 (timelapse bersih-bersih, struk jatuh, kartu A/B jok), 39–46 (timelapse jok, kartu A/B oven), 56,3–60,5 (gerak lambat, oven menyala, aki habis).
