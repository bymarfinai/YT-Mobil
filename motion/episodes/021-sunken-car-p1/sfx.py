"""Suara 021 "The Sunken Car" Part 1. Pakai: PLAFON=.85 motion/tools/suara.sh 021-sunken-car-p1   ·   semua detik = detik layar. Semuanya disintesis sendiri, musiknya contoh yang sudah disetujui"""
import os, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import *
from racikan import *
from bahan import tarik_napas, _bentur
KATA = os.path.dirname(os.path.abspath(__file__)) + '/kata.js'; C = Campur(86.5); A_ = 3.4
air = lambda d, b, lo=500, hi=6000: tutup(saring(der(d, b), lo, hi, 1) * lambat(d, b + 1, 6, .55, 1), .05, .25)
lumpur = lambda b: tutup(saring(der(.16, b), 120, 900, 1) * turun(.16, .05, .004), .002, .04)
# alas: danau pagi, lalu bengkel yang makin sepi menjelang tengah malam
C(0, tutup(laut(6.0, 2, .5), .02, .05), .30, 0, .1, 'air danau'); C(0, tutup(angin(6.0, 3, .15), .1, .05), .12, 0, .2); burung(C, 3.3, .10, .3, 4, 4)
alas_bengkel(C, 6.0, 31.8, .8 * A_, 1); alas_bengkel(C, 31.8, 57.2, .6 * A_, 3, .3); alas_bengkel(C, 57.2, 75.6, .45 * A_, 5, .7); alas_bengkel(C, 75.6, 86.5, .22 * A_, 7, 1.)
# 1-2 danau: kepala mobil menembus air, derek mengerang, air tumpah
kepala_muncul(C, .02, 1.05, 0, 10); rantai_tegang(C, .05, .55, .1, 12, 1.2); C(1.0, tutup(pompa(4.9, 14, 1.6), .3, .2), .18, .3, .1, 'mesin derek'); C(.9, air(5.0, 16), .42, -.1, .12, 'air tumpah'); C(3.0, derit_baja(1.0, 18, 40), .32, .1, .2, 'rantai berderit')
desir_kamera(C, 2.9, .24, 0, 20, .25); [C(3.4 + .52 * i, lumpur(22 + i), .3, (-.3, .3)[i % 2], .1) for i in range(4)]; C(5.1, derit_baja(.8, 30, 34), .28, 0, .2)
# 3 BRUK: jatuh ke lantai bengkel
C(5.98, siul(.36, 31, 900, 420), .12, 0); mobil_amblas(C, 6.35, 1.15, 0, 32); C(6.35, gedebuk(36, 36, .5), 1.1, 0, .28, 'BRUK'); C(6.36, saring(der(.5, 37), 90, 1400, 1) * turun(.5, .14, .003), .8, 0, .14, 'lumpur pecah'); [C(6.5 + .09 * i, lumpur(38 + i), .36, (-.5, .5, .1)[i % 3], .1) for i in range(7)]
desir_kamera(C, 6.9, .22, 0, 46, .2); C(7.36, gedebuk(47, 52, .16), .34, 0, .14, 'zoom'); tetes(C, 8.0, .22, 48, 5, .6)
# 4-6
desir_kamera(C, 8.7, .24, -.2, 50, .2); tetes(C, 9.3, .2, 51, 4, .7); desir_kamera(C, 11.45, .26, .2, 52, .22); C(11.7, derit_engsel(.5, 53, 190), .22, .1, .1, 'bodi berderit'); desir_kamera(C, 13.24, .22, 0, 54, .2); C(13.62, gedebuk(55, 50, .2), .5, 0, .16, 'Scrap'); [C(13.95 + .42 * i, gedebuk(56 + i, 95, .05), .24, 0, .08) for i in range(2)]
# 7-8 semprot, lumpur rontok, garis merah
desir_kamera(C, 14.75, .22, 0, 60, .2); C(15.0, air(2.3, 61, 900, 9000), .62, 0, .08, 'semprotan'); C(15.0, tutup(motor_listrik(4.2, 62, 96.), .05, .2), .13, .2, .06); [C(15.5 + .28 * i, lumpur(63 + i), .42, (-.3, .3)[i % 2], .1) for i in range(6)]
C(17.2, air(1.3, 70, 900, 9000), .5, 0, .08); [C(17.32 + .13 * i, lumpur(72 + i), .5, (-.3, .2)[i % 2], .1) for i in range(9)]; desir_kamera(C, 18.3, .24, 0, 82, .2); C(18.52, gedebuk(83, 52, .16), .32, 0, .14, 'zoom')
# 9 Lou berbalik: musik putus
desir_kamera(C, 19.36, .2, 0, 84, .22); C(20.05, gedebuk(85, 46, .28), .6, 0, .2, 'Lou berbalik')
# 10 pelat, 11 usap
desir_kamera(C, 21.45, .22, 0, 90, .2); C(21.5, air(1.2, 91, 900, 9000), .5, 0, .08, 'pelat disemprot'); [C(21.9 + .16 * i, lumpur(92 + i), .4, 0, .1) for i in range(5)]; C(22.72, denting(98, (620, 1480, 2900), .3), .32, 0, .2, 'BIG LOU'); desir_kamera(C, 23.55, .24, 0, 99, .2); C(24.27, gedebuk(100, 52, .16), .3, 0, .14)
desir_kamera(C, 25.45, .18, 0, 102, .2); [C(25.85 + .32 * i, tutup(saring(der(.24, 104 + i), 400, 3200, 1), .05, .1), .24, 0, .06, '' if i else 'kain mengusap') for i in range(3)]; jantung_lambat(C, 27.9, 29.4, .30, 108)
# 12 kaget, 13 kunci
desir_kamera(C, 29.8, .26, 0, 110, .2); C(30.02, gedebuk(111, 52, .16), .36, 0, .14, 'zoom'); desir_kamera(C, 31.74, .2, 0, 112, .22); [C(32.25 + .11 * i, denting(113 + i, (2100 + 180 * i, 4200, 6100), .08), .15, .1, .14, '' if i else 'rantai kunci') for i in range(4)]
# 14 sisa lumpur rontok: mobil merah utuh
desir_kamera(C, 33.44, .28, 0, 118, .25); C(33.6, tutup(saring(der(1.2, 119), 90, 1600, 1) * turun(1.2, .5, .1), .05, .3), .85, 0, .14, 'lumpur rontok semua'); [C(33.6 + .1 * i, lumpur(120 + i), .5, (-.5, .5, 0)[i % 3], .1) for i in range(12)]; C(34.9, denting(134, (520, 1040, 1560, 2600), .7), .30, 0, .3, 'mobil merah')
# 15 kap, 16 sup
C(35.65, derit_engsel(.6, 140, 150), .42, 0, .12, 'kap dibuka'); C(36.26, _bentur(141, 260, 18, 30, .05, 1., .7), .5, 0, .14); desir_kamera(C, 37.45, .2, 0, 142, .2)
C(38.58, derit_engsel(.34, 145, 420), .22, 0, .06, 'tutup oli'); C(38.98, tutup(gelembung(1.6, 146, 26), .02, .3), .55, 0, .1, 'sup'); C(39.02, tutup(gemericik(.8, 147, 40), .02, .2), .40, 0, .08); desir_kamera(C, 39.76, .22, 0, 148, .18); coret_daftar(C, 40.78, 149)
# 17 tuas gigi, 18 kabel, 19 tanaman
desir_kamera(C, 40.9, .22, 0, 150, .2); [(C(x, _bentur(151 + i, 330, 16, 26, .04, 1., .7), .62, 0, .1, 'tuas macet'), C(x + .05, derit_baja(.3, 154 + i, 60), .34, 0, .08)) for i, x in enumerate((42.15, 42.5))]; desir_kamera(C, 42.86, .2, 0, 157, .18); coret_daftar(C, 44.0, 158)
desir_kamera(C, 44.1, .2, 0, 160, .18); C(44.7, derit_kayu(.9, 161, 80), .20, 0, .06, 'kabel ditarik'); C(46.0, _bentur(162, 900, 12, 20, .02, 1., .4), .7, 0, .1, 'PRET kabel putus'); C(46.01, tutup(saring(der(.2, 163), 2000, 9000, 1) * turun(.2, .04, .001), .001, .08), .4, 0, .08); coret_daftar(C, 46.25, 164)
desir_kamera(C, 46.56, .22, 0, 166, .18); gesek_daun(C, 46.7, .7, .55, 0, 167); gesek_daun(C, 48.7, .4, .3, .2, 169); coret_daftar(C, 50.15, 171)
# 20 Marv dan uang
desir_kamera(C, 50.45, .24, 0, 175, .2); C(50.62, denting(176, (1180, 2360, 3540), .3), .30, 0, .14, 'Marv muncul'); halaman(C, 50.95, .34, 0, 177); angka_uang(C, 51.25, .34, -.2, 178)
# 21 palu: dua bunyi beda. Pintu = busuk, rangka = TING
desir_kamera(C, 53.44, .22, 0, 180, .2); C(54.1, tutup(angin(.3, 181, .6), .1, .05), .5, 0, .05, 'ayunan'); C(54.4, sobek(.35, 182), .95, 0, .12, 'KRES pintu jebol'); C(54.41, _bentur(183, 140, 20, 32, .05, 1., .9), .95, 0, .14); C(54.5, derit_baja(.4, 184, 70), .4, .1, .1); C(54.72, _bentur(185, 380, 18, 30, .05, 1., .6), .6, .2, .14, 'panel jatuh'); desir_kamera(C, 54.76, .22, 0, 186, .16)
C(55.95, tutup(angin(.35, 187, .6), .12, .05), .5, 0, .05, 'ayunan'); C.redam(55.9, .28, .15); C(56.2, denting(188, (880, 1763, 2640, 3960, 5280), 1.9), 1.15, 0, .35, 'TING rangka'); C(56.2, denting(189, (440, 1320, 2200), 1.4), .7, 0, .3); C(56.2, gedebuk(190, 70, .1), .6, 0, .1); waktu_melambat(C, 56.24, .35, 191)
# 22 kap tertutup, 23 foto
C(57.5, tutup(tarik_napas(195, .25), .01, .1), .12, 0, .05); coret_daftar(C, 57.3, 196); desir_kamera(C, 58.25, .2, 0, 197, .2); desir_kamera(C, 60.25, .24, 0, 198, .2); halaman(C, 60.85, .36, 0, 199); C(62.9, gedebuk(200, 44, .3), .32, 0, .2, 'one left')
# 24 jam besar
desir_kamera(C, 64.94, .2, 0, 205, .2); C(65.35, gedebuk(206, 46, .24), .4, 0, .2, 'dead'); desir_kamera(C, 66.34, .26, 0, 207, .25); [C(66.5 + .5 * i, denting(208 + i, (1500, 3100), .05), .34, (-.15, .15)[i % 2], .16, '' if i else 'detak jam besar') for i in range(4)]; C(67.95, denting(214, (196, 392, 590, 980), 1.6), .34, 0, .35, 'midnight')
# 25 Dex, garis kapur
desir_kamera(C, 68.05, .22, 0, 220, .2); C(69.0, gedebuk(221, 52, .14), .22, 0, .12, 'zoom'); desir_kamera(C, 70.85, .22, 0, 222, .2); [C(x, tutup(saring(der(d, 223 + i), 1400, 7000, 1) * lambat(d, 230 + i, 30, .4, 1), .03, .08), .42, 0, .05, 'kapur di rangka') for i, (x, d) in enumerate([(71.1, .95), (72.35, .6)])]; C(72.5, gedebuk(226, 42, .35), .4, 0, .2, 'cut')
# 26-27 Lou, hampir hening
C(73.75, tutup(saring(der(.4, 240), 200, 1500, 1), .1, .2), .14, 0, .06, 'telapak di rangka'); jantung_lambat(C, 75.5, 78.9, .30, 241); desir_kamera(C, 75.54, .12, 0, 242, .2); desir_kamera(C, 77.84, .12, 0, 243, .2)
# 28-29 kunci, pilihan
C(79.5, tutup(angin(7.0, 250, .1), .6, 1.0), .08, 0, .2); [C(79.75 + .13 * i, denting(251 + i, (2000 + 200 * i, 4100, 6000), .09), .15, .1, .16, '' if i else 'kunci') for i in range(4)]
desir_kamera(C, 81.84, .18, 0, 256, .22); [C(81.95 + .1 * i, denting(257 + i, (2400, 4900), .07), .13, 0, .14) for i in range(3)]; C(82.35, gedebuk(260, 54, .2), .55, 0, .18, 'pilihan 1'); C(83.25, gedebuk(261, 48, .22), .6, 0, .18, 'pilihan 2'); [C(84.0 + .5 * i, denting(262 + i, (1500, 3100), .05), .30, (-.15, .15)[i % 2], .16) for i in range(5)]
# musik gaya reality show: tiap babak satu lagu, putus tepat sebelum hentakan atau kalimat kunci
[musik_potong(C, *m) for m in [('misteri', .2, 5.95, .12), ('jail', 8.6, 13.5, .12), ('pembuka', 14.7, 19.7, .12), ('misteri', 21.5, 24.9, .11), ('haru', 25.6, 29.7, .13), ('jail', 29.9, 31.7, .11), ('harapan', 33.5, 39.0, .14), ('jail', 40.9, 50.2, .12),
    ('uang', 50.5, 53.5, .12), ('tegang', 53.6, 55.85, .12), ('menang', 57.3, 60.2, .09), ('menunggu', 60.4, 68.0, .105), ('harapan', 68.3, 73.3, .11), ('haru', 74.4, 79.2, .12), ('menunggu', 82.2, 86.4, .14)]]
C.minggir(KATA); C.simpan(sys.argv[1])
