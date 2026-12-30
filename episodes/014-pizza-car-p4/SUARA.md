# 014 · Suara: dialog, efek, musik montase

30 Des 2026. Dialog dari ElevenLabs (izin user 30 Des 2026); efek dan musik dibuat sendiri, tanpa kredit. **Dialog, 12 efek, dan musik montase disetujui user 30 Des 2026.** Aturan user: efek suara selalu dibuat sendiri, jangan dari ElevenLabs. Pembuatnya tidak bisa mendengar: angka di bawah hasil ukur, bukan penilaian enak atau tidaknya.

## Dialog
`voice.mp3`, 16 kalimat, 66 kata, sama dengan `dialog.txt`. Kalimat terakhir selesai 86.33 (di layar +0,4 karena `at: .4`; batas 87). Rekaman per kalimat di `rekaman/`, model eleven_v4, 364 kredit untuk satu kali rekam semuanya.

- Rico, Lou, Dex, Tony memakai suara ElevenLabs di `suara-tokoh.json`; nada Rico, Lou, dan Tony terukur sekisar dengan Part 1. Dex sekarang juga ElevenLabs (Harry); di Part 1 yang disetujui ia memakai suara gratis, jadi bisa terdengar beda.
- **Marv: Bill** (`pqHfZKP75CvOlQylNhV4`, tua, jenis suara iklan), arahan `[warmly] [mischievously]`.
- Jeda di `05-MARV` dan `15-LOU` dipendekkan sesudah direkam; kata-katanya tidak diubah.
- **Bergeser:** Lou "Those springs..." 15,39 (rencana 15,0); Lou "It's always the same price." 23,30–25,28 (rencana 22,0), jadi masuk 1,3 detik ke montase. Mulai musik sesudah 25,7 detik layar, atau pelan di bawah kalimatnya.
- Kata dicek dengan Whisper: semua terdengar lengkap.

`dialog-gratis.py` berhenti di "would've" (Whisper menulisnya "would have") dan sering menolak "Dex" waktu memakai suara gratis. Usul untuk chat Video: samakan keduanya di fungsi `isi`. Perintah untuk merakit ulang: `~/kokoro/v/bin/python motion/tools/dialog-gratis.py 014-pizza-car-p4 --fonem "unbolts=AH N B OW L T S"`. Dengan semua rekaman ada, hasilnya tidak acak.

## Efek baru (`motion/kit/racikan.py`, bagian "bengkel dan studio (014)")
`C` = meja campur, `t` atau `a, z` = detik layar, `v` keras, `p` kiri-kanan, `b` benih.

| Bunyi | Panggil | Catatan waktu | Puncak | Titik berat nada |
|---|---|---|---|---|
| Gerinda dan percikan | `gerinda(C, a, z, tekan=[(m, s)])` | `tekan` = saat piringan menempel di besi | 0,45 | 1653 Hz |
| Baut karatan | `baut_karatan(C, t, n=3)` | KRAK di `t + .42·n` | 0,60 | 994 Hz |
| Tutup bagasi lepas | `bagasi_lepas(C, t)` | lepas di `t + .27`, lalu bergoyang | 0,64 | 296 Hz |
| NGIIK per tua | `ngiik_per(C, t, d=.75, lepas=.55)` | naik selama `d`, turun dari `t + d + .18` | 0,54 | 732 Hz |
| Dongkrak dipompa | `dongkrak_pompa(C, t, n=4, jeda=.46)` | satu pompa tiap `jeda` | 0,43 | 600 Hz |
| Roda dicopot | `roda_lepas(C, t)` | ban jatuh di `t + .72`, memantul dua kali | 1,16 | 166 Hz |
| Rantai derek tegang | `rantai_tegang(C, t, d=1.5)` | kencang di `t + d` | 0,60 | 558 Hz |
| Oven mendarat, mobil amblas | `oven_mendarat(C, t)` | kena di `t`, memantul sekali, diam di `t + 1` | 1,44 | 95 Hz |
| KLIK kunci momen | `kunci_momen(C, t)` | `t` = KLIK-nya; derik mulai `t − .62` | 0,60 | 960 Hz |
| Semprotan botol | `semprot_botol(C, t, n=3)` | satu semprot tiap .42 detik | 0,27 | 6503 Hz |
| Klik pemantik | `pemantik(C, t, n=1)` | `t` = KLIK-nya | 0,55 | 934 Hz |
| Kamera CCTV | `kamera_cctv(C, a, z, geser=True)` | klik di `a`, motor kamera dari `a + .25` | 0,26 | 526 Hz |

Puncak diukur pada `v` bawaan, sebelum meja campur; di atas 1 diredam `Campur.simpan`. Oven mendarat 93% tenaganya di bawah 200 Hz: di HP yang terdengar terutama besi dan pernya.

Sudah ada, tidak dibuat ulang: `las_listrik`, `semburan_api`, `lampu_padam`, `kunci_angin`, `mobil_amblas`, `alas_bengkel`. Bedanya: `mobil_amblas` = oven jatuh (011), `oven_mendarat` = diturunkan derek dan memantul sekali.

## Musik montase
`musik_montase(C, a, z, v=.5, laju=150)`: drum, bas kasar, gitar, dan besi bengkel sebagai ketukan. Karangan sendiri lewat hitungan, tanpa rekaman atau contoh lagu.

- 16 detik = 10 bar, satu ketuk 0,4 detik. Bar 1–2 pembuka, 3–5 drum dan gitar masuk, 6–10 penuh, setengah bar terakhir isian, pukulan penutup tepat di `z` dengan ekor sekitar 1,5 detik.
- Panjang lain boleh: tempo disesuaikan supaya jumlah bar bulat.
- Potong gambar di ketukan: `jarak, daftar = ketukan_montase(a, z)`.
- Dengan efek pakai `v` sekitar .27. Pada campuran contoh (300–5000 Hz, dibanding musik): dongkrak +6,8 dB, KLIK +5,1, per +3,9, baut +2,7, roda +0,6, las −2,9. Las bersifat latar.


Belum dicek: campuran akhir dengan dialog dan alas bengkel (`suara.sh` di sesi video), dan katalog belum dibangun ulang (milik chat Video).

## ElevenLabs
Akun sekarang paket Starter. Aturan pemakaian komersial dan penyebutan nama untuk paket ini belum dicek; cek sebelum terbit.

## Bahan salinan (30 Des 2026)
User mengizinkan mengambil SFX, musik, dan VFX dari YT-Perang dan YT-Ronaldo. 20 bunyi YT-Perang ada di bagian akhir `racikan.py`; 8 musik (dan 3 musik bengkel buatan sendiri) di `motion/musik/README.md`; 25 VFX (dipangkas dari 79 atas permintaan user) di `motion/kit/vfx/README.md`; kit gambar YT-Perang `darurat.js`, `kecil.js`, `samar.js` (baru dicek bisa dibaca, belum dicoba di adegan).
