"""Suara 011 (EP001 Part 1). Pakai: PLAFON=.88 motion/tools/suara.sh 011-pizza-car-p1   ·   semua detik = detik layar"""
import os, sys
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import *
from racikan import *
from bahan import _bentur
KATA = os.path.dirname(os.path.abspath(__file__)) + '/kata.js'; C = Campur(66.4)
# alas: siang ramai, malam sepi; hening sebelum oven menyala
A_ = 3.6   # alas dikeraskan supaya bengkelnya terdengar di bawah dialog
alas_bengkel(C, 0, 32.8, 1. * A_, 1); alas_bengkel(C, 32.8, 36.3, .5 * A_, 9, .6); alas_bengkel(C, 36.3, 44.2, 1. * A_, 17); alas_bengkel(C, 44.2, 48.2, .5 * A_, 25, .8); alas_bengkel(C, 48.2, 57.3, 1. * A_, 33, .7); alas_bengkel(C, 60.5, 66.4, .55 * A_, 41, 1.)
# 1 pembuka: las berhenti mendadak, kunci pas jatuh dan memantul sampai ke lensa
las_listrik(C, 0, 2.35, .34, -.3, 2); kunci_jatuh(C, 3.33, .95, -.1, 4); C(4.72, seret(.55, 6, 'logam', .4), .30, .1, .08, 'kunci meluncur ke lensa')
# 2 roda: tiap paku yang lewat dihitung dari putaran yang sama dengan gambarnya
A = 4.5 * 22.5 + 1080; g = np.linspace(7.15, 9.9, 20000); r = A * (1 - (1 - np.clip((g - 7.15) / 2.75, 0, 1)) ** 3); q = np.floor(r / 22.5); L = g[1:][np.diff(q) > 0]; L = [t for i, t in enumerate(L) if i == 0 or t - L[i - 1] > .012]
C(7.02, kertas(3, .3), .3, .2, .08, 'tarik roda'); klik_roda(C, L, .62, 0, 3); C(9.92, denting(8, (1318, 2637, 3951), .5), .42, 0, .25, 'roda berhenti'); C(10.02, denting(9, (1760, 3520, 5274), .6), .36, 0, .25)
# 3 jam mulai jalan: tali ditarik, sakelar, detak
sakelar(C, 10.86, .55, .15, 5); detak(C, 11.0, 13.2, .10, .16); C(10.9, gedebuk(6, 92, .10), .5, 0, .2, 'jam mulai')
# 4 surat, 5 ayo
C(13.25, kertas(11, .35), .45, 0, .06, 'surat'); C(14.8, kertas(12, .5), .40, 0, .06, 'surat turun'); regu = langkah_regu(6, .28, 5, 3, 'keras') if 'keras' in open(R + '/motion/kit/bahan.py').read() else langkah_regu(6, .28, 5, 3)
C(16.95, regu, .42, .3, .15, 'montir berlari'); C(18.28, _bentur(7, 220, 14, 22, .03, .7, .7), .55, 0, .1, 'atap ditepuk')
# 6 papan
for t, n in ((19.2, 1), (19.62, 2), (20.05, 3), (20.5, 4)): C(t, saring(der(.36, 60 + n), 1600, 5200, 1) * turun(.36, .22, .03) * lambat(.36, 70 + n, 60, .4, 1), .34, -.1, .06, 'kapur melingkar')
C(22.15, _bentur(13, 260, 9, 16, .02, .6, .5), .5, 0, .1, 'papan ditepuk')
# 7 struk: jok lama dicabut, struk jatuh, bunyi di sekitarnya mengecil
C(24.42, seret(.5, 15, 'logam', .6), .5, 0, .1, 'jok dicabut'); C(24.48, _bentur(16, 210, 18, 26, .04, .9, .7), .7, 0, .12); C(25.02, kertas(17, .6), .34, .1, .06, 'struk melayang'); C(24.7, langkah(3, .38, 18), .25, -.2, .1); C(26.35, kertas(19, .35), .42, 0, .06, 'struk dipungut')
# 8 bersih: timelapse
sedot_debu(C, 29.4, 32.7, .22, .4, 20); C(29.85, kertas(22, .7), .3, -.2, .08, 'karpet diangkat'); [C(30.4 + .24 * i, langkah(1, .2, 23 + i), .30, -.35, .1) for i in range(9)]; angka_uang(C, 31.62, .34, -.35, 24)
# 9 kartu jok, 10 pasang jok
C(33.0, kertas(30, .3), .4, -.3, .08, 'kartu A'); C(33.25, kertas(31, .3), .4, .3, .08, 'kartu B'); C(34.9, denting(32, (1568, 3136, 4704), .35), .34, -.2, .2, 'pilih A'); C(37.0, gedebuk(33, 120, .06), .45, 0, .08, 'jok ditepuk'); angka_uang(C, 38.72, .34, -.35, 34)
C(40.32, _bentur(35, 180, 20, 30, .05, 1., .8), .55, 0, .12, 'rel jok masuk'); [kunci_angin(C, 40.6 + .30 * i, .36, (-.3, .3)[i % 2], 36 + i, .2) for i in range(5)]; C(41.45, _bentur(45, 150, 20, 30, .05, 1., .9), .8, 0, .12, 'jok terpasang'); C(42.82, gedebuk(42, 80, .12), .7, 0, .1, 'Tony duduk'); C(42.9, derit_engsel(.3, 43, 260), .2, 0, .08)
# 11 kartu oven: kartu B dilempar
C(45.4, kertas(50, .3), .4, -.3, .08, 'kartu A'); C(45.55, kertas(51, .3), .4, .3, .08, 'kartu B'); C(46.42, saring(lintas(52, .5, 3, 30, 200, .3), 300, 5000), .5, .5, .1, 'kartu B dilempar'); C(47.02, denting(53, (1568, 3136, 4704), .35), .3, -.2, .2, 'pilih oven'); C(47.75, _bentur(54, 300, 12, 20, .03, .8, .5), .45, .7, .3, 'kotak jatuh jauh')
# 12 berat, 13 dorong
C(48.5, derit_kayu(.7, 55, 44), .3, 0, .1, 'troli mengerang'); C(49.55, derit_baja(.6, 56, 52), .4, .1, .12); troli_berat(C, 50.2, 53.4, .55, .5, .1, 57); C(53.42, seret(.42, 58, 'tanah', .9), .7, 0, .1, 'oven digeser'); mobil_amblas(C, 53.95, 1.15, 0, 60); angka_uang(C, 54.75, .34, -.35, 66)
# 14 kabel: percik di aki; bengkel dan suara lain habis sebelum api
C(55.3, kertas(70, .25), .2, -.2, .06, 'kabel diangkat'); las_listrik(C, 56.15, 56.5, .55, -.15, 71); C(56.15, _bentur(72, 700, 12, 18, .02, .9, .3), .6, -.15, .1, 'jepit menggigit'); C(56.55, tutup(saring(nada(np.linspace(70, 110, N(1.4))) + .4 * nada(np.linspace(140, 220, N(1.4))), None, 600), .5, .05), .16, 0, .1, 'arus naik')
[C(57.35 + .17 * i, _bentur(74 + i, 1100, 9, 12, .01, .9, .2), .5, .15, .1, 'pemantik') for i in range(3)]
# 15 WHOOMP: puncak, gerak lambat, lalu listrik mobil mati tepat MIDNIGHT
semburan_api(C, 58.02, 1.1, 80, 2.6); waktu_melambat(C, 58.22, .8, 84); jantung_lambat(C, 58.4, 60.0, .5, 85); dentuman_puncak(C, 60.1, .4, 88); lampu_padam(C, 60.16, .75, 89)
# 16 mati: hanya api kecil di oven; tetes dan detik; memudar
bakar(C, 60.6, 66.4, .26, 90, .7); C(63.3, derit_baja(.9, 91, 40), .22, -.3, .2, 'mobil diam berderit'); detak(C, 63.0, 66.0, .06, .03, 1.)
C.minggir(KATA); C.simpan(sys.argv[1])
