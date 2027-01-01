"""Suara 014 "Thirty-Five Inches". Pakai: PLAFON=.85 motion/tools/suara.sh 014-tiga-lima-inci   ·   semua detik = detik layar. Semuanya disintesis sendiri, musiknya contoh yang sudah disetujui"""
import os, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import *
from racikan import *
from bahan import sorai, tarik_napas, _bentur
KATA = os.path.dirname(os.path.abspath(__file__)) + '/kata.js'; C = Campur(73.6); A_ = 3.4
def merosot(t, v=1., b=1):  # KREK: silinder menyerah sedikit, rantai menghentak, debu rontok
    C(t - .06, derit_baja(.30, b, 74), .55 * v, 0, .12, 'KREK'); C(t + .10, _bentur(b + 1, 190, 20, 32, .06, 1., .9), .85 * v, 0, .16, 'oven merosot'); C(t + .11, denting(b + 2, (520, 1240, 2350), .16), .34 * v, .15, .16); C(t + .22, tutup(saring(der(.9, b + 3), 900, 5200, 1) * turun(.9, .28, .02), .01, .2), .16 * v, 0, .1, 'debu rontok')
# alas: ramai sore, sepi menjelang tengah malam, hening sebelum api, gelap sesudah lampu padam
alas_bengkel(C, 0, 20.6, .9 * A_, 1); alas_bengkel(C, 20.6, 25.1, .3 * A_, 3, .6); alas_bengkel(C, 25.1, 35.4, .85 * A_, 5); alas_bengkel(C, 38.2, 46, .6 * A_, 9, .5); alas_bengkel(C, 46, 56.3, .55 * A_, 17, .7); alas_bengkel(C, 56.3, 59.5, .22 * A_, 25, .9); alas_bengkel(C, 61.5, 69.1, .5 * A_, 33, .7)
# 1 oven merosot ke arah lensa
merosot(.42, 1.1, 10); C(.62, tutup(tarik_napas(14, .5), .01, .1), .3, -.3, .05, 'Dex kaget'); C(1.7, derit_baja(1.0, 15, 36), .22, .1, .16)
# 2 Dex diseret keluar; 3 oli
desir_kamera(C, 3.2, .34, 0, 20); C(3.5, langkah(6, .26, 21), .4, 0, .1, 'terseret'); C(3.7, seret(1.3, 22, 'tanah', .5), .28, 0, .06)
[C(6.1 + .74 * i, denting(30 + i, (900, 1650), .035), .36, (-.1, .15)[i % 2], .2, 'tetes oli') for i in range(4)]; dongkrak_pompa(C, 6.1, .36, .3, 34, 4, .52)
# 4 van didorong, tidak bergerak
C(8.5, seret(1.1, 40, 'tanah', .5), .28, 0, .08, 'sepatu tergelincir'); C(9.7, derit_baja(1.4, 41, 44), .28, 0, .14, 'van berderit')
# 5 zoom ke muka Dex
desir_kamera(C, 13.68, .5, 0, 50, .3); C(13.8, gedebuk(51, 58, .2), .5, 0, .14, 'zoom')
# 6 meteran: satu inci
C(16.14, seret(.42, 60, 'logam', .3), .3, .1, .06, 'pita meteran'); C(16.72, derit_baja(.24, 61, 70), .3, .1, .12); C(16.86, _bentur(62, 240, 18, 28, .04, 1., .7), .5, .1, .12, 'turun satu inci')
# 7 jam panggung: detak, lalu busur sampai 12
detak(C, 18.8, 20.5, .16, .26, .25); C(19.98, denting(70, (330, 662, 1010), .8), .36, 0, .4, 'dentang')
# 8 tangan di bodi van; 9 surat; oven merosot lagi
haru = rekaman_musik('haru', 6.1); C(20.7, haru * np.interp(T(6.1)[:len(haru)], [0, .5, 5.6, 6.1], [0, 1, 1, 0]), .06, 0, .05, 'musik haru')
[C(20.75 + 1.05 * i, tutup(saring(der(.7, 80 + i), 700, 3600, 1) * np.sin(np.linspace(0, np.pi, N(.7))) ** 2, .02, .1), .05, .1, .05, 'telapak di bodi') for i in range(3)]; halaman(C, 25.2, .36, 0, 90); merosot(26.9, .55, 92); halaman(C, 26.1, .26, 0, 94)
# 10 per ke lensa; 11 oven merosot, harga naik
C(28.45, langkah(4, .5, 100), .3, .2, .1, 'Marv datang'); desir_kamera(C, 30.7, .42, 0, 101, .45); C(31.05, tutup(norm(sum(nada(f * (1 + .035 * np.sin(2 * np.pi * 11 * T(.9)) * np.exp(-T(.9) * 3))) / (i + 1) for i, f in enumerate((310, 655, 990)))) * turun(.9, .25, .002), .002, .1), .32, 0, .1, 'per bergetar')
merosot(32.36, 1.2, 110); desir_kamera(C, 33.0, .42, 0, 113, .3); angka_uang(C, 34.58, .42, -.3, 114)
# 12-15 montase: per, las, rangka
musik_montase(C, 35.4, 45.9, .26); C(35.55, derit_baja(.7, 120, 60), .4, .1, .1, 'per tua keluar'); C(36.35, denting(121, (420, 980, 2100, 3300), .3), .4, .2, .14); C(37.74, _bentur(122, 210, 18, 30, .05, 1., .8), .8, .1, .14, 'per tebal masuk')
kamera_cctv(C, 38.2, 40.9, .18, 0, 125); [kunci_angin(C, x, .34, .1, 126 + i, .28) for i, x in enumerate((38.75, 39.7, 40.35))]
las_listrik(C, 40.92, 43.15, .42, 0, 130); C(43.75, seret(1.55, 131, 'logam', .7), .5, .2, .12, 'rangka digeser'); C(45.36, _bentur(132, 160, 20, 32, .06, 1., .9), .95, 0, .16, 'rangka duduk'); C(45.42, denting(133, (310, 760, 1500), .2), .4, 0, .16)
# 16 kunci hilang, ada di bawah oven
[C(46.15 + .3 * i, tutup(saring(der(.16, 140 + i), 500, 3800, 1) * turun(.16, .06, .005), .002, .04), .3, .1, .05, '' if i else 'meraba saku') for i in range(5)]
teg = rekaman_musik('tegang', 10.4); C(48.55, teg * np.interp(T(10.4)[:len(teg)], [0, 1.2, 10.1, 10.4], [0, 1, 1, 0]), .09, 0, .05, 'musik tegang'); desir_kamera(C, 48.5, .4, 0, 146, .35); C(48.72, denting(147, (1180, 2470, 3910), .3), .26, -.1, .2, 'kunci berkilat')
C(50.1, derit_baja(1.0, 148, 34), .24, 0, .18, 'rantai berderit'); C(51.5, tutup(tarik_napas(149, .4), .01, .1), .3, 0, .05, 'napas Tony'); C(53.0, derit_baja(.9, 150, 36), .24, 0, .18); jantung_lambat(C, 51.6, 56.2, .30, 151)
# 19 menyentuh, menggenggam, menarik
jantung_lambat(C, 56.3, 59.4, .52, 160); C(57.15, denting(161, (1500, 2900), .05), .3, 0, .1, 'jari menyentuh'); C(57.62, denting(162, (1180, 2470, 3910), .10), .34, 0, .1, 'menggenggam'); C(58.1, seret(.5, 163, 'logam', .8), .62, .2, .08, 'kunci ditarik'); C(58.42, derit_baja(.4, 164, 70), .45, 0, .14); C(58.62, _bentur(165, 210, 20, 30, .05, 1., .8), .75, 0, .14, 'dua inci')
# 20 jatuh: hening sekejap, dentum, per mengerang
oven_mendarat(C, 59.68, 1.25, 0, 170); mobil_amblas(C, 59.70, .8, 0, 172); waktu_melambat(C, 59.8, .6, 174); C(60.0, derit_baja(1.3, 175, 30), .42, -.1, .22, 'per tertekan'); C(60.7, tutup(saring(der(1.1, 176), 500, 3600, 1) * turun(1.1, .45, .05), .02, .3), .18, 0, .1, 'debu'); C.redam(59.46, .2, .15)
C(61.35, tutup(tarik_napas(178, .3), .01, .1), .24, .1, .05, 'napas ditahan')
# 22 klik, api, sorak
pemantik(C, 63.93, .62, -.1, 180); semburan_api(C, 64.02, 1.15, 181, 2.1); C(64.85, sorai(1.7, 183), .55, 0, .14, 'sorak')
# 23 api saja, lampu van berkedip lalu mati
bakar(C, 64.6, 73.6, .26, 190, .5); [C(66.7 + .37 * i, denting(192 + i, (1500, 3300), .02), .2, .2, .06, 'lampu berkedip') for i in range(6)]; lampu_padam(C, 69.12, .95, 200); C(69.2, gedebuk(201, 50, .3), .55, 0, .2, 'listrik mati'); C(70.5, derit_baja(1.0, 202, 38), .24, -.1, .2, 'van berderit'); C(69.6, tutup(angin(3.9, 203, .12), .5, 1.0), .08, 0, .2)
C.minggir(KATA); C.simpan(sys.argv[1])
