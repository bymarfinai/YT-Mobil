"""Suara 014 "Five Problems". Pakai: PLAFON=.85 motion/tools/suara.sh 014-lima-masalah   ·   semua detik = detik layar. Semuanya disintesis sendiri, musiknya contoh yang sudah disetujui"""
import os, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import *
from racikan import *
from bahan import sorai, tarik_napas, _bentur
KATA = os.path.dirname(os.path.abspath(__file__)) + '/kata.js'; C = Campur(84.6); A_ = 3.4
# alas: ramai sore, makin sepi menjelang tengah malam, gelap sesudah studio padam
alas_bengkel(C, 0, 33.4, .85 * A_, 1); alas_bengkel(C, 33.4, 36.9, .5 * A_, 3); alas_bengkel(C, 39.1, 52.9, .65 * A_, 5, .4); alas_bengkel(C, 52.9, 57.9, .22 * A_, 9, .8); alas_bengkel(C, 57.9, 69.9, .5 * A_, 13, .7); alas_bengkel(C, 69.9, 71.0, .15 * A_, 17, 1.); alas_bengkel(C, 72.1, 78.8, .4 * A_, 21, .8)
# 1 KRAK: lantai jebol, sepatu menembus
C(.0, derit_baja(.16, 10, 90), .5, 0, .08); C(.12, sobek(.45, 11), .95, 0, .12, 'KRAK lantai jebol'); C(.13, _bentur(12, 170, 20, 32, .06, 1., .9), .95, 0, .14); C(.14, gedebuk(13, 48, .22), .8, 0, .12)
[C(.42 + .13 * i, denting(14 + i, (1100 + 210 * i, 2600 + 300 * i), .05), .24, (-.3, .3)[i % 2], .15, '' if i else 'serpihan jatuh') for i in range(6)]; C(1.2, derit_baja(.4, 20, 60), .2, .1, .1)
# 2 muka Lou; 3 oven
desir_kamera(C, 2.0, .3, 0, 22, .3); C(3.35, tutup(tarik_napas(23, .3), .01, .1), .16, 0, .05); desir_kamera(C, 3.36, .22, 0, 24, .3); [C(5.22 + .698 * i, gedebuk(25 + i, 120, .06), .42, .1, .08, '' if i else 'telapak menepuk oven') for i in range(2)]; rantai_tegang(C, 4.3, .20, .3, 28, 1.2)
desir_kamera(C, 6.72, .09, 0, 30, .3); C(8.32, gedebuk(31, 52, .2), .5, 0, .14, 'tonight')
# 5 surat, 6 zoom, 7 lima
halaman(C, 9.4, .36, 0, 34); halaman(C, 12.15, .24, 0, 36); desir_kamera(C, 13.6, .3, 0, 38); desir_kamera(C, 14.66, .12, 0, 39, .2); C(14.72, gedebuk(40, 58, .12), .12, 0, .12, 'zoom')
desir_kamera(C, 16.0, .34, 0, 41); C(17.3, gedebuk(42, 46, .3), .7, 0, .18, 'lima')
# 8 kilasan lima masalah
[nada_masalah(C, 17.5 + .6 * i, i) for i in range(5)]; C(18.2, derit_baja(.35, 50, 70), .36, .1, .1, 'per berderit'); C(18.8, denting(51, (900, 2100), .06), .3, 0, .1); C(19.35, tutup(saring(der(.5, 52), 300, 2400, 1) * turun(.5, .2, .1), .05, .1), .3, 0, .1, 'asap'); C(19.95, tutup(saring(der(.5, 53), 3000, 9000, 1), .03, .1), .16, .1, .06, 'desis gas')
# 9 oven membentur kusen pintu
rantai_tegang(C, 20.6, .24, .2, 60, .9); C(21.75, _bentur(62, 110, 26, 40, .10, .9, 1.), 1.0, 0, .18, 'oven membentur pintu'); C(21.76, denting(63, (180, 420, 960), .25), .5, .1, .2); C(21.9, derit_baja(.5, 64, 44), .3, 0, .14); C(22.15, gedebuk(65, 90, .08), .4, 0, .1); C(22.38, gedebuk(66, 90, .07), .3, 0, .1)
# 10 gerinda, 11 atap diangkat
gerinda(C, 24.36, 26.1, .50, 0, 70, [(24.45, 26.05)]); bagasi_lepas(C, 26.15, .8, 0, 74); C(26.5, saring(tutup(der(.6, 76), .1, .2), 200, 1800), .14, 0, .2); coret_daftar(C, 26.55, 77)
# 12 per tua, 13 Lou duduk
nada_masalah(C, 27.1, 1); [C(28.0 + .30 * i, denting(80 + i, (420, 1010), .06), .22, .2, .1, '' if i else 'per diketuk') for i in range(2)]; C(28.95, seret(.3, 82, 'tanah', .3), .2, 0, .05); C(29.45, gedebuk(83, 62, .14), .7, 0, .12, 'Lou duduk'); ngiik_per(C, 29.48, .85, 0, 84, .55, .5); C(29.75, derit_baja(.7, 85, 34), .34, 0, .14, 'van ambles')
# 14 Marv, 15 ganti per
desir_kamera(C, 33.5, .32, 0, 90); C(34.5, denting(91, (310, 655, 990), .4), .22, 0, .1, 'per dipegang'); angka_uang(C, 36.0, .42, -.3, 92)
musik_montase(C, 36.9, 39.1, .30, 94); C(37.05, derit_baja(.5, 95, 60), .42, .1, .1, 'per tua keluar'); C(37.6, denting(96, (420, 980, 2100, 3300), .25), .36, .2, .14); C(38.42, _bentur(97, 210, 18, 30, .05, 1., .8), .85, .1, .14, 'per baru masuk'); kunci_angin(C, 38.7, .36, .1, 98, .28)
# 16 Lou duduk lagi: per kuat, cuma mendep sedikit
C(39.55, gedebuk(100, 70, .12), .75, 0, .12, 'Lou duduk lagi'); C(39.58, denting(101, (210, 330, 640), .35), .36, 0, .14, 'per kuat'); coret_daftar(C, 40.3, 102)
# 17 rangka turun, 18 las, 19 lompat
nada_masalah(C, 41.1, 2); rantai_tegang(C, 42.1, .22, 0, 109, .9); C(43.3, _bentur(110, 150, 20, 34, .07, 1., .9), 1.0, 0, .18, 'rangka duduk'); C(43.32, denting(111, (310, 760, 1500), .28), .45, .1, .2)
las_listrik(C, 44.0, 46.55, .40, 0, 112); [(C(x, gedebuk(114 + i, 60, .15), .95, 0, .14, 'Dex mendarat'), C(x, denting(117 + i, (260, 610, 1300), .18), .5, .1, .16)) for i, x in enumerate((47.37, 48.07))]; coret_daftar(C, 48.3, 120)
# 20-23 bagian berat, gaya reality show: musik tegang dari awal, tiap ganti gambar ada sapuan, semuanya putus sebelum oven duduk
musik_potong(C, 'tegang', 49.9, 56.3, .13); dongkrak_pompa(C, 50.3, .20, -.3, 124, 2, .52); rantai_tegang(C, 50.4, .40, .2, 126, 1.6); desir_kamera(C, 51.5, .16, 0, 127, .22); C(51.6, gedebuk(128, 46, .3), .75, 0, .2, 'heavy')
desir_kamera(C, 51.95, .34, 0, 129, .25); C(52.05, derit_baja(.7, 130, 34), .36, .2, .2, 'rantai berderit'); C(52.75, tutup(tarik_napas(133, .35), .01, .1), .30, -.1, .05, 'Tony tarik napas'); jantung_lambat(C, 52.8, 56.2, .34, 132)
C(53.4, gedebuk(135, 40, .35), .3, 0, .2); C(53.5, derit_baja(1.0, 131, 38), .26, .1, .2); desir_kamera(C, 54.42, .30, .2, 136, .2); desir_kamera(C, 55.02, .30, -.2, 137, .2); C(55.15, derit_baja(.5, 138, 44), .32, 0, .16); desir_kamera(C, 55.52, .34, 0, 139, .22); C(55.75, denting(141, (90, 180, 271), .8), .30, 0, .25, 'nada naik')
C.redam(56.24, .2, .10); oven_mendarat(C, 56.46, 1.3, 0, 140); mobil_amblas(C, 56.48, .9, 0, 142); C(56.47, gedebuk(143, 34, .7), 1.1, 0, .3, 'DUM'); waktu_melambat(C, 56.6, .5, 144); C(56.7, tutup(saring(der(.9, 146), 500, 3600, 1) * turun(.9, .35, .05), .02, .2), .28, 0, .12, 'debu')
C(57.08, derit_baja(.4, 145, 30), .55, -.1, .2, 'per menahan'); C(57.12, denting(148, (150, 240, 410), .4), .45, 0, .2, 'per memantul'); C.redam(57.42, 1.42, .06)   # 57,6-58,3 hening: semua menahan napas
C(58.84, sorai(1.6, 191), .52, 0, .16, 'kru meledak'); C(58.86, sorai(1.4, 192), .36, .3, .16); musik_potong(C, 'menang', 58.8, 61.2, .15)
# 24 kunci momen
kunci_momen(C, 59.85, .62, 0, 150, 6, .4)
nada_masalah(C, 60.36, 3); C(61.0, tutup(saring(der(1.2, 160), 200, 1600, 1) * lambat(1.2, 161, 4, .3, 1), .1, .2), .18, 0, .14, 'lembaran bergoyang'); C(63.2, _bentur(162, 230, 18, 30, .06, 1., .8), .85, 0, .16, 'atap duduk'); C(63.21, denting(163, (240, 520, 1180), .3), .42, 0, .2); coret_daftar(C, 63.45, 164); [kunci_angin(C, 63.85 + .42 * i, .30, .2, 166 + i, .26) for i in range(2)]
# 26 gas, 27 sabun
nada_masalah(C, 64.9, 4); C(65.35, seret(.8, 170, 'tanah', .3), .24, 0, .06, 'selang ditarik'); C(66.3, _bentur(171, 620, 14, 22, .02, 1., .5), .55, 0, .1, 'selang masuk'); klik_roda(C, [66.6 + .13 * i for i in range(6)], .34, 0, 172); semprot_botol(C, 67.6, .50, 0, 174, 2, .28); C(68.2, tutup(saring(der(.5, 176), 3000, 9000, 1), .05, .2), .05, 0, .05); coret_daftar(C, 69.72, 178)
# 28 hening, pemantik, api
C(70.05, tutup(tarik_napas(180, .35), .01, .1), .18, 0, .05, 'semua menahan napas'); pemantik(C, 70.98, .62, -.1, 182); semburan_api(C, 71.12, 1.05, 184, 2.0)
# 29 sorak
C(72.1, sorai(2.1, 190), .62, 0, .14, 'sorak'); bakar(C, 71.9, 84.4, .20, 192, .5)
# 30-31 setir, kunci: klik, lampu dasbor mati
desir_kamera(C, 74.2, .26, 0, 200); klik_kosong(C, 76.85, .75, 0, 202); C(76.95, derit_baja(.22, 203, 80), .26, 0, .08, 'starter lemah'); klik_kosong(C, 77.55, .9, 0, 204); C(77.62, tutup(nada(np.linspace(150, 46, N(.55))) * turun(.55, .2, .01), .01, .15), .22, 0, .12, 'tenaga habis')
# 32 studio padam, tinggal api
lampu_padam(C, 79.0, .7, 210); C(81.25, gedebuk(212, 50, .3), .6, 0, .2, 'gelap'); C(80.95, gedebuk(213, 110, .08), .4, .2, .08, 'dahi Tony ke setir'); C(81.6, tutup(angin(3.0, 214, .12), .5, 1.0), .10, 0, .2); C(82.4, derit_baja(.9, 215, 38), .22, -.1, .2, 'van berderit')
# musik sepanjang acara (gaya reality show): tiap babak satu lagu, putus tepat sebelum hentakan
[musik_potong(C, *m) for m in [('pembuka', 3.4, 9.3, .11), ('haru', 9.4, 13.6, .13), ('tegang', 13.7, 17.4, .12), ('misteri', 20.5, 21.7, .13), ('jail', 22.6, 24.3, .11), ('jail', 27.1, 30.25, .12), ('jail', 31.75, 36.1, .12),
    ('menang', 39.6, 41.0, .13), ('harapan', 41.1, 43.25, .13), ('jail', 46.6, 49.8, .11), ('harapan', 61.3, 64.8, .12), ('menunggu', 64.9, 69.9, .12), ('menang', 72.1, 74.1, .15), ('misteri', 74.3, 76.8, .11), ('kalah', 80.4, 84.5, .14)]]
# sapuan kecil di potongan gambar baru dan di zoom mendadak
[desir_kamera(C, t - .06, .20, (-.25, .25)[i % 2], 300 + i, .2) for i, t in enumerate([4.75, 6.2, 7.9, 8.42, 10.75, 12.1, 21.55, 22.65, 25.25, 25.8, 29.85, 30.3, 31.75, 32.55, 34.72, 35.25, 36.15, 40.2, 42.25, 44.95, 45.6, 47.95, 49.25, 61.3, 63.6, 65.9, 68.5, 69.12, 73.25, 79.6, 81.15])]
[C(t, gedebuk(340 + i, 52, .16), .34, 0, .14, 'zoom') for i, t in enumerate([5.27, 7.42, 12.68, 16.62, 35.78, 65.42, 80.50])]
C(36.2, sorai(.5, 350), .10, 0, .1); C(49.3, sorai(.7, 351), .16, 0, .12, 'tepuk tangan kru')
C.minggir(KATA); C.simpan(sys.argv[1])
