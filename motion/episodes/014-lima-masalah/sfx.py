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
desir_kamera(C, 6.72, .16, 0, 30, .3); C(8.32, gedebuk(31, 52, .2), .5, 0, .14, 'tonight')
# 5 surat, 6 zoom, 7 lima
halaman(C, 9.4, .36, 0, 34); halaman(C, 12.15, .24, 0, 36); desir_kamera(C, 13.6, .3, 0, 38); desir_kamera(C, 14.80, .20, 0, 39, .2); C(14.80, gedebuk(40, 58, .12), .22, 0, .12, 'zoom')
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
# 20 oven naik, 21 turun lewat atap: tegang
dongkrak_pompa(C, 50.3, .22, -.3, 124, 5, .52); rantai_tegang(C, 50.4, .34, .2, 126, 1.5); musik_potong(C, 'tegang', 52.7, 57.3, .10); C(53.2, derit_baja(1.0, 130, 34), .26, 0, .18, 'rantai berderit'); C(54.7, derit_baja(.9, 131, 38), .26, .1, .18); jantung_lambat(C, 53.4, 56.2, .34, 132); C(55.9, tutup(tarik_napas(134, .4), .01, .1), .24, 0, .05, 'napas ditahan')
# 22 mendarat (sentuh 56.45 di layar, gerak lambat), 23 "It's holding"
C.redam(56.24, .2, .15); oven_mendarat(C, 56.46, 1.2, 0, 140); mobil_amblas(C, 56.48, .7, 0, 142); waktu_melambat(C, 56.6, .6, 144); C(56.8, derit_baja(1.0, 145, 30), .40, -.1, .22, 'per menahan'); C(57.3, tutup(saring(der(.8, 146), 500, 3600, 1) * turun(.8, .35, .05), .02, .2), .16, 0, .1, 'debu'); [C(58.9 + .30 * i, gedebuk(147 + i, 130, .05), .34, .1, .08, '' if i else 'Lou menepuk van') for i in range(1)]
# 24 kunci momen, 25 atap dan cerobong
kunci_momen(C, 59.57, .62, 0, 150, 6, .4); kunci_momen(C, 60.17, .62, 0, 152, 6, .4)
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
C.minggir(KATA); C.simpan(sys.argv[1])
