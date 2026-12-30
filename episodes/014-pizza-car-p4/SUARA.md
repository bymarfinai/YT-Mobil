# 014 · Suara: dialog, efek, musik montase

30 Des 2026. Semua gratis dan dibuat sendiri, tanpa kredit. **Belum dinilai user.** Pembuatnya tidak bisa mendengar: angka di bawah hasil ukur, bukan penilaian enak atau tidaknya.

## Dialog
`voice.mp3` 85,7 detik, 16 kalimat, 66 kata, sama dengan `dialog.txt`; keras −19,9 LUFS, puncak −3,7 dBFS. Kalimat terakhir selesai 85,39 (85,79 di layar dengan `at: .4`; batas 87).

- **Bergeser:** Lou "It's always the same price." 23,12–25,07 (rencana 22,0), karena kalimat Marv 4,5 detik. Selama Marv memakai pilihan A, mulai musik sesudah 25,5 detik layar.
- Rico, Lou, Dex, Tony memakai suara `cadangan` gratis, bukan suara yang disetujui di 011.
- "DEX." (48,5) cuma punya 2 rekaman yang lolos dari paling banyak 48 percobaan: paling perlu didengar.
- Hasil Supertonic acak. Jangan jalankan ulang tanpa alasan: suara dan waktunya berubah.

`dialog-gratis.py` berhenti di "would've" karena Whisper menulisnya "would have", dan sering menolak "Dex" (ditulis "Decks"). Untuk 014 dua kata itu disamakan di salinan sementara di luar repo; alatnya tidak diubah. Usul untuk chat Video: samakan keduanya di fungsi `isi`. Perintahnya juga butuh `--fonem "unbolts=AH N B OW L T S"`.

## Marv: tiga pilihan
Jarak warna suara = selisih rata-rata bentuk suara (cepstrum) ke tokoh lama yang paling mirip; makin besar makin beda. Sebagai pembanding, antar tokoh lama 4,5–8,4.

| Pilihan | Setelan | Nada tengah | Jarak terdekat | Lama kalimat |
|---|---|---|---|---|
| A (dipakai sementara) | Supertonic suara 9; contoh laju 1.35, `voice.mp3` laju 1.15 | 99 Hz, dekat Lou | 4,0 (Tony) | 4,3 dtk |
| **B (disarankan)** | Kokoro `bm_george`, laju 1.2, seru | 150 Hz, dekat Rico | 4,8 (Tony) | 2,9 dtk |
| C | Kokoro `am_santa`, laju 1.2, seru | 205 Hz, paling tinggi | 5,1 (Rico) | 2,9 dtk |

B dan C lebih pendek, jadi Lou bisa kembali ke sekitar 22 detik dan montase bersih dari dialog. Kokoro butuh `siap-suara.sh --kokoro`. Sesudah dipilih: ganti baris `MARV` di `motion/suara-tokoh.json`, buat ulang kalimatnya, lalu waktu 18,3–25,1 berubah.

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

## Yang harus dinilai dengan telinga
1. Marv: A, B, atau C; terdengar licin dan ramah menjual atau tidak.
2. "Dex." lalu "DEX.": naik jadi bentakan atau tidak.
3. NGIIK: lucu atau mengganggu. Bagasi, roda, dan oven: terasa berat atau tidak.
4. Musik: cocok untuk acara modif mobil atau terlalu keras.

Belum dicek: campuran akhir dengan dialog dan alas bengkel (`suara.sh` di sesi video), dan katalog belum dibangun ulang (milik chat Video).

## ElevenLabs
Belum dipakai, menunggu izin user. Dialog 388 huruf; dengan arahan nada perkiraannya 700–900 kredit untuk satu kali rekam semua kalimat. Usul suara Marv: Bill (`pqHfZKP75CvOlQylNhV4`, tua, jenis suara iklan), cadangan Callum (`N2lVS1w4EtoT3dr4eOWO`, serak, licik); keduanya belum dicoba. Akun masih paket gratis: aturan pemakaian komersial dan penyebutan nama harus dicek sebelum terbit.
