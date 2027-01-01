# Pustaka gerak untuk tentara stok (jalur motion)

Dibuat otomatis oleh `motion/tools/pustaka-gerak.py`, jangan diedit tangan. **Pilih gerak dari sini dulu.** Memutar tulang sendiri hanya untuk yang benar-benar tidak ada, dan sebisa mungkin lewat `motion/kit/raih.js`.

Ketemu 27 Des 2026: 039–053 hanya memakai 75 dari 272 gerak yang ada (`tripo:sit` saja 48 kali), lalu tiap episode masih memutar tulang sendiri sekitar 20 kali. Hasilnya gerak kaku dan mirip di semua episode.

## Cara memakai

Di `motion/episodes/<EP>/tentara.json`, bagian `klip`: `"namaku": ["<klip>", dari, sampai, "<raut>", fps, {opsi}]`. Contoh lengkap: `motion/episodes/053-buang-ly/tentara.json`, `042-old-666/tentara.json`. Cara memutar di adegan: kepala `motion/kit/tentara.js` (`A.pose`, `A.jalan`, `A.maju`, `campur` untuk menyambung dua klip).
- `sampai` = 0: klip berulang (jalan, lari, diam). Isi detik akhir untuk gerak sekali jalan.
- Opsi `{duduk: {...}}` untuk `tripo:sit` (jok, setir, tuas), `{pegang: {tangan: [...], kerja}}` untuk orang berdiri yang memegang alat. Rinciannya di kepala `tools/tripo/panggang-tokoh.cjs`.
- Tangan menggenggam benda di adegan: `pegang()`; badan membungkuk `tekuk()`; kepala `nunduk()`; kaki di anak tangga `pijak()`; merangkak `rangkak()`. Semua di kepala `motion/kit/raih.js`.
- Melihat geraknya: `node tools/tripo/galeri-tripo.mjs --tambahan --perang` → `dist/gerak-tripo.html`. Aturan dan jebakan: `docs/GERAK-3D.md`.

## Ruang tiap gerak

Kolom **Ruang** = titik terjauh badan, tangan, kaki, dan ujung laras dari pinggang di awal klip: **depan / belakang / samping / tinggi**, meter, untuk orang 1,76 m (kalikan kalau tokohnya lebih besar). "Berpindah" = badannya sendiri bergeser. Diukur sepanjang klip oleh `motion/tools/ukur-gerak.cjs` (`motion/ruang-gerak.json`), jadi bukan perkiraan.
Benda, dinding, atau orang lain harus lebih jauh dari angka itu, kecuali yang memang disentuh lewat `raih.js` atau opsi `{duduk}` / `{pegang}`. Di ruang sempit tidak perlu dihitung sendiri: `motion/tools/ukur-ruang.cjs` yang mengukurnya.

## Gerak bersenjata (`⚔nama`)

Senapan sudah menempel di tangan, kaki menapak, anti-tembus sudah beres.

| Klip | Keterangan | Dipakai | Ruang |
|---|---|---|---|
| `⚔berdiri-siaga` | Berdiri jaga, laras ke bawah. |  | 1,1 / 0,2 / 1,0 / 1,8 |
| `⚔berdiri-sandang` | Berdiri, senapan menyilang di dada. |  | 1,0 / 0,3 / 1,0 / 1,8 |
| `⚔berdiri-bidik` | Berdiri membidik. |  | 1,4 / 0,2 / 1,1 / 1,8 |
| `⚔berdiri-tembak` | Berdiri menembak satu-satu. |  | 1,4 / 0,2 / 1,1 / 1,8 |
| `⚔awas-sekeliling` | Menoleh waspada sambil siaga. |  | 1,2 / 0,2 / 0,5 / 1,7 |
| `⚔angkat-bidik-tembak` | Dari siaga: angkat, bidik, tembak, turun lagi. |  | 1,4 / 0,2 / 1,1 / 1,8 |
| `⚔kuda-kuda-bidik` | Kuda-kuda tempur, membidik. |  | 1,5 / 0,2 / 0,5 / 1,7 |
| `⚔kuda-kuda-tembak` | Kuda-kuda tempur, menembak. |  | 1,5 / 0,2 / 0,5 / 1,7 |
| `⚔tembak-cepat` | Tembakan beruntun cepat. |  | 1,5 / 0,2 / 0,5 / 1,7 |
| `⚔tembak-pinggul` | Menembak dari pinggul. |  | 1,3 / 0,2 / 0,5 / 1,7 |
| `⚔patroli` | Jalan patroli, laras ke bawah. |  | 1,0 / 0,3 / 0,4 / 1,8 |
| `⚔patroli-bidik` | Maju pelan sambil membidik. |  | 1,3 / 0,3 / 0,3 / 1,8 |
| `⚔maju-tembak` | Maju sambil menembak. |  | 1,3 / 0,3 / 0,3 / 1,8 |
| `⚔serbu-tembak-pinggul` | Maju cepat menembak dari pinggul. |  | 1,2 / 0,3 / 0,4 / 1,8 |
| `⚔jalan-sandang` | Jalan tegap, senapan di dada. |  | 0,8 / 0,3 / 0,8 / 1,8 |
| `⚔baris-sandang` | Baris-berbaris bersenjata. |  | 0,8 / 0,4 / 0,9 / 1,8 |
| `⚔mengendap-siaga` | Mengendap merunduk, senapan siap. |  | 1,2 / 0,3 / 0,5 / 1,7 |
| `⚔mengendap-bidik` | Mengendap sambil membidik. |  | 1,5 / 0,3 / 0,6 / 1,7 |
| `⚔mundur-tembak` | Mundur sambil menembak (tembakan perlindungan). |  | 1,4 / 0,3 / 0,3 / 1,8 |
| `⚔geser-bidik` | Melangkah ke samping sambil membidik. |  | 1,4 / 0,2 / 0,3 / 1,8 |
| `⚔takut-siaga` | Maju ragu-ragu, senapan dipeluk. |  | 1,1 / 0,3 / 0,5 / 1,8 |
| `⚔pincang-siaga` | Prajurit terluka tetap membawa senapan. |  | 1,3 / 0,2 / 0,5 / 1,5 |
| `⚔lari-sandang` | Lari kecil, senapan di dada. |  | 0,8 / 0,4 / 0,8 / 1,8 |
| `⚔lari-siaga` | Lari kecil, laras ke bawah. |  | 1,1 / 0,4 / 0,4 / 1,8 |
| `⚔sprint-sandang` | Lari kencang membawa senapan. |  | 0,9 / 0,6 / 0,8 / 1,7 |
| `⚔mulai-lari-sandang` | Dari diam langsung lari, senapan diangkat ke dada. |  | 3,8 / 0,2 / 0,7 / 1,8 · berpindah 3,0 |
| `⚔lari-berhenti-bidik` | Lari, berhenti, langsung membidik. |  | 4,0 / 0,4 / 2,8 / 1,8 · berpindah 3,5 |
| `⚔lompat-rintangan-sandang` | Melompati rintangan sambil membawa senapan. |  | 5,0 / 0,6 / 0,8 / 2,1 · berpindah 4,4 |
| `⚔merunduk-siaga` | Merunduk berlindung, senapan siap. |  | 1,4 / 0,2 / 0,6 / 1,7 |
| `⚔merunduk-bidik` | Merunduk lalu membidik. |  | 1,6 / 0,2 / 0,6 / 1,7 |
| `⚔jongkok-bidik` | Turun jongkok lalu membidik. |  | TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) |
| `⚔jongkok-tembak` | Turun jongkok lalu menembak. |  | TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) |
| `⚔tiarap-bidik` | Menjatuhkan diri tiarap lalu membidik. |  | TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) |
| `⚔tiarap-tembak` | Tiarap lalu menembak. |  | TIDAK BISA DIPAKAI (klip dasarnya diarsipkan) |
| `⚔tripo-patroli` | Jalan, laras ke bawah. |  | 1,0 / 0,3 / 0,4 / 1,8 |
| `⚔tripo-jalan-sandang` | Jalan, senapan di dada. |  | 0,8 / 0,3 / 0,8 / 1,8 |
| `⚔tripo-lari-sandang` | Lari, senapan di dada. |  | 0,9 / 0,6 / 0,9 / 1,5 |
| `⚔tripo-diam-siaga` | Berdiri diam, laras ke bawah. |  | 1,1 / 0,2 / 0,4 / 1,8 |
| `⚔tripo-celingukan-siaga` | Celingak-celinguk, laras ke bawah. |  | 1,1 / 0,2 / 0,7 / 1,8 |
| `⚔tripo-menunggu-sandang` | Menunggu, senapan di dada. |  | 0,8 / 0,2 / 0,8 / 1,8 |
| `⚔tripo-balik-siaga` | Berbalik, laras ke bawah. |  | 1,0 / 1,3 / 1,1 / 1,7 · berpindah 0,5 |
| `⚔tripo-kaget-mundur` | Kaget, mundur selangkah, membawa senapan. |  | 1,1 / 0,2 / 1,0 / 1,8 |
| `⚔tripo-kaget-merunduk` | Kaget, merunduk, membawa senapan. |  | 1,2 / 0,2 / 0,6 / 1,8 |
| `⚔tripo-takut-sandang` | Ketakutan, senapan didekap. |  | 0,8 / 0,2 / 0,9 / 1,7 |

Kaget sambil memegang senapan (`⚔tripo-kaget-*`, disetujui user): `docs/GERAK-3D.md` bagian "Kaget sambil pegang senapan".

## Gerak kru Bolt by Midnight (tulis namanya saja)

Untuk Rico, Lou, Dex, Tony, dan Marv (`*-baru`), **pakai ini dulu**. Semuanya disetujui user (1 Jan 2027): lengan tidak terpuntir, sendi di dalam batas orang. Cukup tulis namanya di `orang.<tokoh>.klip`; setelannya diisi `motion/tools/gerak-kru.py`. Selalu bersama kit `sendi`. Gambarnya `qa/pustaka/gerak-kru.jpg`; letak dan waktu contoh di `docs/GERAK-3D.md` Kelompok 10 dan 11.

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `rico_atas` | Rico mendongak melihat ke atas |  | 0,2 / 0,2 / 0,4 / 1,8 |
| `rico_bicara` | Rico bicara dengan tangan (berulang 4 dtk) |  | 0,6 / 0,2 / 0,3 / 1,8 |
| `rico_pinggang` | Rico berkacak pinggang |  | 0,3 / 0,2 / 0,4 / 1,8 |
| `rico_takut` | Rico takut, tangan di dada |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `rico_tawa` | Rico tertawa |  | 0,9 / 0,2 / 0,6 / 1,8 |
| `rico_pikir` | Rico berpikir, tangan di dagu |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `rico_tunjuk` | Rico menunjuk (loncatan satu frame di klip stok (2,42 dtk) sudah disambung) |  | 0,4 / 0,2 / 0,7 / 1,8 |
| `lou_kaget` | Lou kaget sampai mundur |  | 0,4 / 0,5 / 0,6 / 1,8 |
| `lou_tepuk` | Lou bertepuk tangan mantap (telapak bertemu di 0,30 lalu tiap 0,42 dtk) |  | 0,5 / 0,2 / 0,5 / 1,8 |
| `lou_geleng` | Lou menghela napas lalu menggeleng |  | 0,3 / 0,3 / 0,4 / 1,8 |
| `lou_geleng_lurus` | Lou menggeleng biasa |  | 0,2 / 0,2 / 0,4 / 1,8 |
| `lou_takut` | Lou cemas, tangan di dada |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `lou_pikir` | Lou berpikir, tangan di dagu |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `lou_atas` | Lou mendongak melihat ke atas |  | 0,2 / 0,2 / 0,4 / 1,8 |
| `lou_duduk_tepi` | Lou duduk di tepi lantai van sampai van ambles (menyentuh tepi di 2,55 dtk) |  | 0,4 / 0,3 / 0,6 / 1,8 |
| `lou_duduk_ringan` | Lou duduk di tepi van yang sudah kuat (menyentuh tepi di 2,55 dtk) |  | 0,4 / 0,3 / 0,6 / 1,8 |
| `lou_terperosok` | Lou terperosok, kaki menembus lantai (butuh lubang di lantai) |  | 0,5 / 0,5 / 0,6 / 1,7 |
| `lou_sabun` | Lou berlutut menyemprot air sabun (semprot di 0,12 dan 0,40 dtk; pakai genggam-botol-semprot) |  | 0,4 / 0,2 / 0,6 / 1,3 |
| `lou_tutup_atap` | Lou menaruh lembar atap dari bangku (pasangannya dex_tutup_atap, di sisi seberang) |  | 0,5 / 0,2 / 0,7 / 1,8 |
| `dex_kaget` | Dex kaget mundur |  | 0,3 / 0,5 / 0,4 / 1,8 · berpindah 0,4 |
| `dex_pinggang` | Dex berkacak pinggang |  | 0,3 / 0,2 / 0,4 / 1,8 |
| `dex_atas` | Dex mendongak melihat ke atas |  | 0,2 / 0,2 / 0,4 / 1,8 |
| `dex_lompat_uji` | Dex melompat dua kali menguji lantai (mendarat di 1,41 dan 2,11 dtk) |  | 0,5 / 0,6 / 0,7 / 2,0 |
| `dex_baut` | Dex mengencangkan baut setengah berlutut (satu tarikan 0,6 dtk; pakai genggam-kunci-momen) |  | 0,3 / 0,2 / 0,6 / 1,3 |
| `dex_gerinda` | Dex menggerinda atap dari bangku (pakai genggam-gerinda) |  | 0,7 / 0,3 / 0,6 / 1,5 · berpindah 0,3 |
| `dex_las` | Dex mengelas lantai sambil berlutut (pakai genggam-stang-las dan genggam-topeng-las; letak topeng = jejak di klip) |  | 0,2 / 0,2 / 0,7 / 1,1 |
| `dex_ganti_per` | Dex mengganti per roda (pakai genggam-per-lama dan genggam-per-tebal) |  | 0,6 / 0,2 / 0,7 / 1,2 |
| `dex_selang` | Dex memasang selang gas |  | 0,3 / 0,2 / 0,6 / 1,3 |
| `dex_kenop` | Dex memutar kenop lewat jendela (kenop diputar di 0,82–1,03 dtk, tangan kiri) |  | 0,5 / 0,3 / 0,8 / 1,5 |
| `dex_aba` | Dex memberi aba-aba turun lalu kaget (tersentak di 1,95 dtk) |  | 0,4 / 0,4 / 0,5 / 1,7 |
| `dex_tutup_atap` | Dex menaruh lembar atap dari bangku (pasangannya lou_tutup_atap) |  | 0,5 / 0,2 / 0,7 / 1,8 |
| `tony_setir` | Tony di belakang setir, kunci tidak menyala (kunci diputar di 2,85 dan 3,55 dtk) |  | 0,6 / 0,3 / 0,8 / 1,5 |
| `tony_angkat` | Tony mengangkat tangan |  | 0,4 / 0,2 / 0,4 / 1,8 |
| `tony_kaget` | Tony kaget mundur |  | 0,3 / 0,5 / 0,4 / 1,8 · berpindah 0,4 |
| `tony_sorak` | Tony bersorak, tangan ke atas (bahu kanan sedikit lewat batas orang (+24°), di gambar wajar) |  | 0,6 / 0,3 / 0,7 / 1,8 |
| `tony_takut` | Tony takut, tangan di dada |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `tony_pikir` | Tony berpikir, tangan di dagu |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `tony_menang` | Tony merayakan kemenangan |  | 0,4 / 0,4 / 0,6 / 1,8 |
| `marv_angkat` | Marv mengangkat tangan |  | 0,4 / 0,2 / 0,4 / 1,8 |
| `marv_pikir` | Marv berpikir, tangan di dagu |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `marv_atas` | Marv mendongak melihat ke atas |  | 0,2 / 0,2 / 0,4 / 1,8 |

## Gerak tanpa senjata (`tripo:nama`)

### Aksi & kena serang

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:fire` | tembak (diam) |  | 1,3 / 0,2 / 0,3 / 1,7 |
| `tripo:shoot` | maju lalu menembak jongkok |  | 5,0 / 0,5 / 1,0 / 1,6 · berpindah 3,7 |
| `tripo:dive` | terjun berguling |  | 4,8 / 0,3 / 1,1 / 1,5 · berpindah 4,1 |
| `tripo:fall` | jatuh roboh |  | 0,8 / 0,5 / 2,2 / 2,1 · berpindah 1,1 |
| `tripo:hurt` | kesakitan (duduk di tanah) |  | 0,7 / 0,4 / 0,6 / 1,2 |
| `tripo:hit_to_head` | kena pukul kepala |  | 0,9 / 0,7 / 1,0 / 1,9 |
| `tripo:hit_to_body_01` | kena pukul badan 1 |  | 0,9 / 0,2 / 0,9 / 1,7 |
| `tripo:hit_to_body_02` | kena pukul badan 2 |  | 0,9 / 0,2 / 0,8 / 1,8 |
| `tripo:hit_to_stomach` | kena pukul perut |  | 0,8 / 0,2 / 0,8 / 1,7 |
| `tripo:hit_to_side` | kena pukul samping |  | 1,1 / 0,3 / 0,8 / 1,7 |
| `tripo:slash` | menebas |  | 0,9 / 0,2 / 1,1 / 1,7 |
| `tripo:box_01` | tinju 1 | 2 | 1,0 / 0,6 / 0,4 / 1,8 |
| `tripo:box_02` | tinju 2 |  | 1,0 / 0,6 / 0,6 / 1,7 |
| `tripo:box_03` | tinju 3 |  | 0,8 / 0,5 / 0,5 / 1,8 |
| `tripo:front_kick_01` | tendang depan 1 |  | 0,5 / 0,6 / 1,6 / 1,9 · berpindah 0,8 |
| `tripo:front_kick_02` | tendang depan 2 |  | 0,9 / 0,9 / 1,0 / 1,8 |
| `tripo:flee_01` | kabur 1 |  | 1,6 / 1,4 / 0,7 / 1,8 |
| `tripo:flee_02` | kabur 2 |  | 10,8 / 0,6 / 0,9 / 2,9 · berpindah 10,3 |
| `tripo:climb` | memanjat naik |  | 3,0 / 0,5 / 0,9 / 3,2 · berpindah 2,4 |
| `tripo:jump_down` | lompat turun |  | 2,3 / 0,5 / 0,5 / 2,6 · berpindah 1,6 |
| `tripo:defeat_02` | kalah 1 |  | 0,5 / 0,6 / 0,4 / 1,8 |
| `tripo:defeat_03` | kalah 2 (ambruk) |  | 1,2 / 1,1 / 1,8 / 2,0 · berpindah 0,7 |

### Lokomosi

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:walk` | jalan | 7 | 0,5 / 0,3 / 0,3 / 1,8 |
| `tripo:run` | lari | 5 | 0,8 / 0,6 / 0,5 / 1,5 |
| `tripo:swagger` | jalan petantang-petenteng |  | 0,5 / 0,4 / 0,5 / 1,8 |
| `tripo:depressed` | jalan lesu |  | 0,9 / 0,5 / 0,5 / 1,8 |
| `tripo:run_upstairs` | lari naik tangga |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `tripo:naik_tangga` | naik tangga (jalan) |  | 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 |
| `tripo:turun_tangga` | turun tangga (jalan) |  | 2,0 / 0,2 / 0,4 / 2,8 · berpindah 1,8 |
| `tripo:jalan_mundur` | jalan mundur |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:geser_kiri` | melangkah ke samping kiri |  | 0,2 / 0,2 / 0,4 / 1,7 |
| `tripo:geser_kanan` | melangkah ke samping kanan |  | 0,2 / 0,2 / 0,4 / 1,7 |
| `tripo:belok_kiri` | belok kiri 90° |  | 0,4 / 0,4 / 0,4 / 1,7 |
| `tripo:belok_kanan` | belok kanan 90° |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:balik_badan` | balik badan 180° |  | 0,4 / 0,4 / 0,4 / 1,7 |
| `tripo:mulai_jalan` | mulai jalan |  | 2,9 / 0,2 / 0,4 / 1,8 · berpindah 2,5 |
| `tripo:berhenti_jalan` | berhenti jalan |  | 2,4 / 0,2 / 0,4 / 1,8 · berpindah 2,2 |
| `tripo:jalan_terseok` | jalan terseok (kaki kanan sakit) |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:naik_lereng` | mendaki lereng |  | 3,0 / 0,2 / 0,4 / 2,2 · berpindah 2,8 |
| `tripo:turun_lereng` | menuruni lereng |  | 3,1 / 0,2 / 0,4 / 2,7 · berpindah 2,9 |
| `tripo:naik_tangga_tegak` | naik tangga tegak |  | 0,5 / 0,2 / 0,3 / 2,6 |
| `tripo:turun_tangga_tegak` | turun tangga tegak |  | 0,5 / 0,2 / 0,3 / 2,6 |
| `tripo:lompat_parit` | lompat parit |  | 3,9 / 0,2 / 0,5 / 1,8 · berpindah 3,5 |
| `tripo:merangkak` | merangkak (tangan dan lutut) | 4 | 0,9 / 0,8 / 0,2 / 0,9 |
| `tripo:merayap` | merayap tiarap (tanpa senjata) | 2 | 0,9 / 0,7 / 0,2 / 0,9 |
| `tripo:turn` | berbalik |  | 0,6 / 0,9 / 0,7 / 1,7 · berpindah 0,5 |
| `tripo:jump` | lompat | 2 | 0,4 / 0,3 / 0,4 / 2,1 |
| `tripo:flip` | salto |  | 2,8 / 0,2 / 0,7 / 1,8 · berpindah 2,5 |
| `tripo:swim` | berenang |  | 1,0 / 0,8 / 0,7 / 0,8 |

### Diam

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:duduk_kursi` | duduk di kursi lalu berdiri |  | 0,4 / 0,3 / 0,4 / 1,8 · berpindah 0,3 |
| `tripo:bersila` | duduk bersila lalu berdiri |  | 0,6 / 0,2 / 0,6 / 1,8 |
| `tripo:berlutut` | berlutut satu kaki lalu berdiri |  | 0,3 / 0,5 / 0,5 / 1,8 |
| `tripo:bangun_berbaring` | bangun dari berbaring |  | 0,9 / 1,0 / 0,5 / 1,8 · berpindah 0,4 |
| `tripo:berbaring` | berbaring dari berdiri |  | 0,5 / 1,4 / 0,4 / 1,8 · berpindah 0,4 |
| `tripo:tidur` | tidur miring |  | 0,5 / 0,2 / 1,0 / 0,5 |
| `tripo:terbaring_luka` | terbaring luka |  | 0,8 / 1,0 / 0,4 / 0,7 |
| `tripo:idle` | berdiri diam | 12 | 0,2 / 0,2 / 0,5 / 1,8 |
| `tripo:wait` | menunggu | 6 | 0,3 / 0,2 / 0,4 / 1,8 |
| `tripo:standing_relax` | berdiri santai | 2 | 0,2 / 0,2 / 0,5 / 1,8 |
| `tripo:look_around` | celingak-celinguk | 3 | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:fold_arms` | lipat tangan | 2 | 0,4 / 0,2 / 0,5 / 1,8 |
| `tripo:sit` | duduk | 10 | 0,8 / 0,2 / 0,3 / 1,5 |
| `tripo:scratch` | peregangan | 1 | 0,9 / 0,5 / 0,6 / 1,8 |

### Emosi

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:angry_01` | marah 1 |  | 0,7 / 0,4 / 0,7 / 1,8 |
| `tripo:angry_02` | marah 2 (sambil jalan) |  | 0,7 / 0,6 / 0,4 / 1,8 |
| `tripo:angry_03` | marah 3 |  | 0,9 / 0,2 / 0,5 / 1,8 |
| `tripo:frustrated_01` | frustrasi 1 |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:frustrated_02` | frustrasi 2 |  | 0,5 / 0,4 / 0,7 / 1,8 |
| `tripo:complain_01` | mengeluh 1 | 2 | 0,8 / 0,4 / 0,7 / 1,8 |
| `tripo:complain_02` | mengeluh 2 |  | 0,7 / 0,5 / 0,7 / 1,8 |
| `tripo:afraid` | takut | 3 | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:scared_01` | ngeri 1 | 8 | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:scared_02` | ngeri 2 |  | 0,4 / 0,2 / 0,3 / 1,7 |
| `tripo:frightened` | kaget ketakutan |  | 0,6 / 0,4 / 0,8 / 1,8 |
| `tripo:freaky` | gemetar aneh |  | 0,7 / 0,2 / 0,4 / 1,5 |
| `tripo:cry` | menangis |  | 0,4 / 0,3 / 0,4 / 1,8 |
| `tripo:sob` | tersedu |  | 0,5 / 0,2 / 0,5 / 1,8 |
| `tripo:laugh_01` | tertawa 1 | 4 | 0,9 / 0,2 / 0,6 / 1,8 |
| `tripo:laugh_02` | tertawa 2 |  | 0,8 / 0,4 / 0,7 / 1,8 |
| `tripo:cheer` | bersorak | 10 | 0,6 / 0,3 / 0,7 / 1,8 |
| `tripo:victory_celebration` | rayakan menang | 7 | 0,4 / 0,4 / 0,6 / 1,8 |
| `tripo:clap` | tepuk tangan | 5 | 0,5 / 0,2 / 0,3 / 1,8 |

### Sosial

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:salaman_a` | bersalaman (tokoh utama) |  | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:salaman_b` | bersalaman (pasangan) |  | 0,2 / 0,5 / 0,4 / 1,8 |
| `tripo:serah_terima_a` | serah-terima (tokoh utama) |  | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:serah_terima_b` | serah-terima (pasangan) |  | 0,2 / 0,5 / 0,4 / 1,8 |
| `tripo:menuntun_a` | menuntun (tokoh utama) |  | 0,4 / 0,4 / 0,4 / 1,7 |
| `tripo:menuntun_b` | menuntun (pasangan) |  | 0,4 / 0,3 / 0,4 / 1,7 |
| `tripo:memapah_a` | memapah (tokoh utama) |  | 0,4 / 0,3 / 0,6 / 1,7 |
| `tripo:memapah_b` | memapah (yang dipapah) |  | 0,4 / 0,3 / 0,7 / 1,7 |
| `tripo:bopong_a` | membopong teman luka (tokoh utama) |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:bopong_b` | dibopong (pasangan) |  | 0,2 / 0,7 / 0,9 / 1,4 |
| `tripo:agree` | mengangguk setuju |  | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:bow` | membungkuk hormat |  | 0,9 / 0,2 / 0,4 / 1,8 |
| `tripo:greet_01` | menyapa 1 (sambil jalan) |  | 0,6 / 0,3 / 0,4 / 1,8 |
| `tripo:greet_02` | menyapa 2 |  | 0,6 / 0,2 / 0,5 / 1,8 |
| `tripo:greet_03` | menyapa 3 |  | 0,7 / 0,2 / 0,5 / 1,8 |
| `tripo:greet_04` | menyapa 4 (sambil jalan) |  | 0,6 / 0,3 / 0,7 / 1,8 |
| `tripo:wave_goodbye_01` | dadah 1 (duduk) |  | 0,7 / 0,2 / 0,3 / 1,5 |
| `tripo:wave_goodbye_02` | dadah 2 |  | 1,9 / 0,3 / 0,8 / 1,8 · berpindah 1,7 |
| `tripo:hug` | berpelukan |  | 0,5 / 0,5 / 1,2 / 1,8 · berpindah 0,6 |
| `tripo:heart_pose` | pose hati |  | 0,5 / 0,2 / 0,9 / 1,8 |
| `tripo:make_a_call_01` | menelepon 1 (duduk) |  | 0,5 / 0,2 / 0,3 / 1,5 |
| `tripo:make_a_call_02` | menelepon 2 |  | 0,5 / 0,3 / 0,6 / 1,8 |
| `tripo:play_mobile_game` | main HP (duduk) |  | 0,7 / 0,2 / 0,3 / 1,5 |
| `tripo:play_video_game` | main gim (duduk) |  | 0,7 / 0,2 / 0,5 / 1,5 |
| `tripo:cast_a_spell` | merapal mantra |  | 0,9 / 0,6 / 0,5 / 1,8 |

### Pintu & benda

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:ketuk_pintu` | mengetuk pintu |  | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:dorong_pintu` | mendorong pintu |  | 0,6 / 0,2 / 0,4 / 1,8 |
| `tripo:tarik_pintu` | menarik pintu |  | 0,6 / 0,7 / 0,6 / 1,8 · berpindah 0,5 |
| `tripo:ambil_lantai` | mengambil benda dari lantai |  | 0,7 / 0,2 / 0,4 / 1,8 |
| `tripo:taruh_meja` | menaruh benda di meja |  | 0,6 / 0,2 / 0,4 / 1,8 |
| `tripo:minum` | minum dari botol |  | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:makan` | makan dari mangkuk |  | 0,4 / 0,2 / 0,3 / 1,8 |
| `tripo:baca_surat` | membaca surat | 1 | 0,4 / 0,2 / 0,3 / 1,8 |
| `tripo:tunjuk_peta` | menunjuk peta di meja |  | 0,7 / 0,2 / 0,4 / 1,8 |
| `tripo:dorong_gerobak` | mendorong gerobak | 3 | 0,6 / 0,3 / 0,3 / 1,6 |
| `tripo:tarik_gerobak` | menarik gerobak |  | 0,4 / 0,3 / 0,5 / 1,7 |
| `tripo:angkat_peti_a` | mengangkat peti berdua (tokoh utama) |  | 0,6 / 0,2 / 0,4 / 1,8 |
| `tripo:angkat_peti_b` | mengangkat peti berdua (pasangan) |  | 0,2 / 0,6 / 0,4 / 1,8 |

### Kendaraan & hewan

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:naik_jip` | naik jip (sisi sopir) |  | 0,7 / 0,2 / 1,2 / 2,1 · berpindah 0,8 |
| `tripo:turun_jip` | turun dari jip (sisi sopir) |  | 0,7 / 0,2 / 1,4 / 2,1 · berpindah 0,8 |
| `tripo:menyetir` | menyetir jip |  | 0,7 / 0,2 / 0,4 / 1,8 |
| `tripo:berkuda` | berkuda (jalan) |  | 0,4 / 0,2 / 0,4 / 2,9 |
| `tripo:berunta` | naik unta (jalan) |  | 0,4 / 0,2 / 0,5 / 3,4 |
| `tripo:mendayung` | mendayung sampan |  | 0,8 / 0,2 / 0,3 / 1,6 |

### Ngobrol

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:mengangguk` | mengangguk |  | 0,2 / 0,2 / 0,4 / 1,8 |
| `tripo:menggeleng` | menggeleng | 10 | 0,2 / 0,2 / 0,4 / 1,8 |
| `tripo:berpikir` | berpikir | 10 | 0,4 / 0,2 / 0,3 / 1,8 |
| `tripo:berbisik` | berbisik |  | 0,6 / 0,2 / 0,4 / 1,8 |
| `tripo:berdebat` | berdebat |  | 0,6 / 0,2 / 0,3 / 1,7 |
| `tripo:menunjuk_arah` | menunjuk arah | 6 | 0,4 / 0,2 / 0,7 / 1,8 |
| `tripo:bicara_tangan` | bicara sambil berisyarat | 13 | 0,6 / 0,2 / 0,3 / 1,8 |

### Kerja

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:memalu` | memalu paku | 2 | 0,6 / 0,2 / 0,3 / 1,7 |
| `tripo:menggergaji` | menggergaji |  | 0,6 / 0,2 / 0,4 / 1,7 |
| `tripo:menimba` | menimba air |  | 0,6 / 0,2 / 0,2 / 1,7 |
| `tripo:memancing` | memancing |  | 0,6 / 0,2 / 0,3 / 1,8 |
| `tripo:shovel` | menyekop |  | 1,2 / 0,3 / 0,7 / 1,7 · berpindah 0,6 |
| `tripo:dig` | menggali |  | 0,9 / 0,3 / 0,4 / 0,9 |
| `tripo:chop` | membacok / menebang |  | 0,9 / 0,2 / 0,6 / 1,7 |
| `tripo:lift_heavy` | angkat beban berat |  | 3,5 / 0,4 / 0,9 / 1,8 · berpindah 3,2 |

### Gerak naskah (055–059 dan Bolt by Midnight 014)

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:gendong_a` | menggendong di punggung (tokoh utama) |  | 0,6 / 0,3 / 0,3 / 1,6 |
| `tripo:gendong_b` | digendong (pasangan) |  | 0,7 / 0,2 / 0,4 / 2,0 |
| `tripo:angkat_tangan` | berdiri mengangkat tangan | 6 | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:mengecat` | mengecat |  | 0,6 / 0,2 / 0,3 / 1,7 |
| `tripo:menahan_dahan` | menahan dahan |  | 0,4 / 0,2 / 0,3 / 1,7 |
| `tripo:bercukur` | bercukur |  | 0,4 / 0,2 / 0,4 / 1,8 |
| `tripo:balut_a` | membalut luka (tokoh utama) |  | 0,7 / 0,2 / 0,3 / 1,4 |
| `tripo:balut_b` | dibalut (pasangan) |  | 0,2 / 0,6 / 0,3 / 1,5 |
| `tripo:ambang_a` | melangkahi ambang pintu lalu ditarik balik (tokoh utama) |  | 1,0 / 0,2 / 0,5 / 1,8 · berpindah 0,4 |
| `tripo:ambang_b` | menarik balik (pasangan) |  | 0,7 / 0,3 / 0,4 / 1,8 |
| `tripo:tarik_air_a` | menarik orang dari air (tokoh utama) |  | 0,8 / 0,2 / 0,4 / 2,5 |
| `tripo:tarik_air_b` | ditarik dari air (pasangan) |  | 0,3 / 0,5 / 0,4 / 1,9 |
| `tripo:kemudi_a` | menarik kemudi bersama (pilot) |  | 0,6 / 0,2 / 0,2 / 1,7 |
| `tripo:kemudi_b` | ikut menarik kemudi (penolong kanan) |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:kemudi_c` | ikut menarik kemudi (penolong kiri) |  | 0,5 / 0,2 / 0,4 / 1,7 |
| `tripo:gerinda` | menggerinda baut engsel bagasi | 7 | 0,7 / 0,2 / 0,3 / 1,6 |
| `tripo:angkat_tutup_a` | mengangkat tutup bagasi berdua (tokoh utama) | 4 | 0,6 / 0,2 / 1,1 / 1,8 · berpindah 0,9 |
| `tripo:angkat_tutup_b` | mengangkat tutup bagasi berdua (pasangan) | 4 | 0,2 / 0,5 / 1,1 / 1,8 · berpindah 0,9 |
| `tripo:lari_tunggu` | lari masuk, tangan maju "Tunggu!" | 5 | 3,2 / 0,2 / 0,4 / 1,8 · berpindah 2,7 |
| `tripo:ukur_meteran` | menarik meteran di bibir bagasi | 4 | 0,7 / 0,2 / 0,6 / 1,6 |
| `tripo:tekan_bemper` | menekan bemper satu tangan | 5 | 0,7 / 0,2 / 0,3 / 1,4 |
| `tripo:bawa_per` | berjalan membawa per | 5 | 0,5 / 0,4 / 0,3 / 1,7 |
| `tripo:pamer_per` | memamerkan per | 7 | 0,5 / 0,2 / 0,3 / 1,8 |
| `tripo:pompa_dongkrak` | memompa tuas dongkrak | 5 | 0,7 / 0,2 / 0,3 / 1,7 |
| `tripo:pompa_derek` | memompa tuas derek | 8 | 0,5 / 0,2 / 0,4 / 1,8 |
| `tripo:copot_roda` | mencopot roda | 6 | 0,6 / 0,2 / 0,5 / 1,3 |
| `tripo:angkat_roda` | mengangkat roda dari lantai | 4 | 0,6 / 0,2 / 0,5 / 1,8 |
| `tripo:bawa_roda` | berjalan membawa roda | 5 | 0,4 / 0,3 / 0,5 / 1,7 |
| `tripo:pasang_per` | memasang per suspensi | 7 | 0,6 / 0,2 / 0,3 / 1,3 |
| `tripo:mengelas` | mengelas jongkok | 10 | 0,7 / 0,2 / 0,3 / 1,3 |
| `tripo:tuntun_oven` | menuntun beban tergantung | 6 | 0,6 / 0,2 / 0,3 / 1,7 |
| `tripo:turunkan_oven` | mengarahkan beban turun | 4 | 0,6 / 0,2 / 0,3 / 1,8 |
| `tripo:lihat_atas` | menengadah melongo | 16 | 0,2 / 0,2 / 0,4 / 1,8 |
| `tripo:tarik_teman_a` | menarik teman mundur (tokoh utama) | 5 | 0,7 / 1,2 / 0,4 / 1,8 · berpindah 1,1 |
| `tripo:tarik_teman_b` | ditarik mundur (pasangan) | 5 | 0,2 / 1,2 / 0,5 / 1,8 · berpindah 1,1 |
| `tripo:kencang_momen` | mengencangkan baut dengan kunci momen | 4 | 0,7 / 0,2 / 0,4 / 1,6 |
| `tripo:lihat_buntut` | membungkuk melihat buntut mobil | 7 | 0,5 / 0,2 / 0,5 / 1,8 |
| `tripo:wawancara` | duduk bicara ke kamera | 5 | 0,5 / 0,2 / 0,4 / 1,6 |
| `tripo:semprot_sabun` | menyemprot sabun ke sambungan gas | 4 | 0,7 / 0,2 / 0,3 / 1,6 |
| `tripo:jepit_aki` | menjepit kabel aki | 4 | 0,7 / 0,2 / 0,3 / 1,6 |
| `tripo:tekan_tombol` | menekan tombol pemantik | 5 | 0,6 / 0,2 / 0,4 / 1,7 |
| `tripo:kaget_semburan` | terkejut kena semburan | 11 | 0,3 / 0,5 / 0,4 / 1,8 · berpindah 0,4 |
| `tripo:bengong` | bengong | 7 | 0,3 / 0,2 / 0,4 / 1,7 |
| `tripo:lou_duduk_tepi` | duduk di tepi lantai van (Lou) |  | 0,4 / 0,3 / 0,6 / 1,8 |
| `tripo:dex_lompat_uji` | dua lompatan menguji lantai (Dex) | 2 | 0,5 / 0,6 / 0,7 / 2,0 |
| `tripo:tony_setir` | di belakang setir van (Tony) | 2 | 0,6 / 0,3 / 0,8 / 1,5 |
| `tripo:lou_kaget` | kaget sampai mundur (Lou) | 2 | 0,4 / 0,5 / 0,6 / 1,8 |
| `tripo:lou_tepuk` | bertepuk tangan mantap (Lou) | 2 | 0,5 / 0,2 / 0,5 / 1,8 |
| `tripo:lou_geleng` | menghela napas lalu menggeleng (Lou) | 2 | 0,3 / 0,3 / 0,4 / 1,8 |
| `tripo:lou_duduk_ringan` | duduk di tepi van yang sudah kuat (Lou) | 2 | 0,4 / 0,3 / 0,6 / 1,8 |
| `tripo:dex_baut` | mengencangkan baut setengah berlutut (Dex) | 2 | 0,3 / 0,2 / 0,6 / 1,3 |
| `tripo:lou_sabun` | menyemprot air sabun (Lou) | 2 | 0,4 / 0,2 / 0,6 / 1,3 |
| `tripo:lou_tutup_atap` | menaruh lembar atap (Lou) | 2 | 0,5 / 0,2 / 0,7 / 1,8 |
| `tripo:dex_gerinda` | menggerinda atap dari bangku (Dex) | 2 | 0,7 / 0,3 / 0,6 / 1,5 · berpindah 0,3 |
| `tripo:dex_las` | mengelas lantai sambil berlutut (Dex) | 2 | 0,2 / 0,2 / 0,7 / 1,1 |
| `tripo:dex_ganti_per` | mengganti per roda (Dex) | 2 | 0,6 / 0,2 / 0,7 / 1,2 |
| `tripo:dex_selang` | memasang selang gas (Dex) | 2 | 0,3 / 0,2 / 0,6 / 1,3 |
| `tripo:dex_kenop` | memutar kenop lewat jendela (Dex) | 2 | 0,5 / 0,3 / 0,8 / 1,5 |
| `tripo:dex_aba` | memberi aba-aba turun lalu kaget (Dex) | 2 | 0,4 / 0,4 / 0,5 / 1,7 |
| `tripo:dex_tutup_atap` | menaruh lembar atap (Dex) | 2 | 0,5 / 0,2 / 0,7 / 1,8 |
| `tripo:lou_terperosok` | terperosok ke lantai van (Lou) | 2 | 0,5 / 0,5 / 0,6 / 1,7 |
| `tripo:lou_duduk_tepi_halus` | duduk di tepi lantai van, siku halus (Lou) | 2 | 0,4 / 0,3 / 0,6 / 1,8 |

### Olahraga

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:warm_up` | pemanasan |  | 0,9 / 0,6 / 0,9 / 1,8 |
| `tripo:press-up` | push-up | 2 | 1,0 / 0,8 / 0,4 / 0,9 |
| `tripo:cross_body_crunch` | sit-up silang |  | 0,9 / 0,7 / 0,5 / 1,0 |
| `tripo:jump_rope_01` | lompat tali 1 |  | 0,5 / 0,5 / 1,0 / 1,9 · berpindah 0,4 |
| `tripo:jump_rope_02` | lompat tali 2 |  | 0,5 / 0,7 / 0,6 / 1,8 |
| `tripo:football_pass` | umpan bola |  | 0,9 / 0,2 / 1,9 / 1,8 · berpindah 1,3 |
| `tripo:football_save` | kiper menyelamatkan bola |  | 3,4 / 0,2 / 0,9 / 1,8 · berpindah 3,1 |
| `tripo:football_catch` | kiper menangkap bola |  | 0,8 / 0,2 / 0,8 / 2,1 · berpindah 0,6 |
| `tripo:dribble` | menggiring bola basket |  | 1,8 / 0,9 / 1,7 / 1,7 · berpindah 1,7 |
| `tripo:crossover_dribble` | giring silang basket |  | 0,8 / 0,3 / 0,8 / 1,7 · berpindah 0,6 |
| `tripo:basketball_shot` | tembakan basket |  | 2,6 / 0,2 / 0,5 / 1,9 · berpindah 2,2 |
| `tripo:volleyball` | voli |  | 1,9 / 1,0 / 0,6 / 2,0 · berpindah 1,2 |
| `tripo:pitch_baseball` | lempar bisbol |  | 1,1 / 0,6 / 0,6 / 1,8 · berpindah 0,4 |
| `tripo:golf` | golf |  | 0,5 / 0,5 / 0,6 / 1,8 |
| `tripo:surf` | berselancar |  | 0,8 / 0,5 / 0,7 / 1,5 |

### Tari & nyanyi

| Klip | Gerak | Dipakai | Ruang |
|---|---|---|---|
| `tripo:dance_01` | joget 1 |  | 1,2 / 0,9 / 1,4 / 1,8 |
| `tripo:dance_02` | joget 2 |  | 0,5 / 0,8 / 0,8 / 1,8 · berpindah 0,5 |
| `tripo:dance_03` | joget 3 |  | 0,8 / 0,6 / 1,0 / 1,8 |
| `tripo:dance_04` | joget 4 |  | 0,6 / 0,2 / 0,8 / 1,8 |
| `tripo:dance_05` | joget 5 |  | 0,6 / 0,3 / 0,6 / 1,7 |
| `tripo:dance_06` | joget 6 |  | 0,5 / 0,4 / 0,5 / 1,8 |
| `tripo:sing_01` | menyanyi 1 |  | 0,6 / 0,6 / 0,8 / 1,8 |
| `tripo:sing_02` | menyanyi 2 |  | 1,1 / 0,6 / 1,0 / 1,8 · berpindah 0,9 |
| `tripo:sing_03` | menyanyi 3 |  | 1,6 / 0,6 / 1,0 / 1,8 · berpindah 1,4 |
| `tripo:sing_04` | menyanyi 4 |  | 0,7 / 0,3 / 0,7 / 1,8 |

Kolom "Dipakai" = berapa kali muncul di `tentara.json` semua episode. Yang kosong belum pernah dicoba: periksa dulu di galeri sebelum memutar tulang sendiri.
