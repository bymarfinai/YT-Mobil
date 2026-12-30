"""Suara 014 (EP001 Part 4). Pakai: PLAFON=.85 motion/tools/suara.sh 014-pizza-car-p4   ·   semua detik = detik layar"""
import os, sys, subprocess
R = os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../..')); sys.path.insert(0, R + '/motion/kit')
from suara import *
from suasana import *
from racikan import *
from bahan import sorai, tarik_napas
from bahan import _bentur
KATA = os.path.dirname(os.path.abspath(__file__)) + '/kata.js'; C = Campur(90)
def rekaman(nama, detik):  # contoh musik yang sudah disetujui, dipotong pendek
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{R}/motion/musik/{nama}.mp3', '-t', str(detik), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, dtype=np.float32).astype(float); return x / np.abs(x).max()
def desir(t, v=.3, p=0., b=1, d=.4): C(t, saring(der(d, b), 300, 4200, 1) * np.sin(np.linspace(0, np.pi, N(d))) ** 2, v, p, .06, 'desir')
A_ = 3.6
# alas: ramai sore, sepi menjelang tengah malam, hening sebelum api, gelap sesudah lampu padam
alas_bengkel(C, 0, 25.8, 1. * A_, 1); alas_bengkel(C, 35.7, 40.9, .6 * A_, 9, .5); alas_bengkel(C, 40.9, 50.5, .8 * A_, 17, .4); alas_bengkel(C, 53.1, 62.4, .8 * A_, 25, .5); alas_bengkel(C, 62.4, 67, .35 * A_, 33, .8); alas_bengkel(C, 67, 74.6, .7 * A_, 41, .8); alas_bengkel(C, 82, 90, .28 * A_, 49, 1.)
# 1 gerinda di engsel, baut putus
gerinda(C, 0, 5.35, .45, -.15, 1, tekan=[(.02, 4.95)]); C(1.0, langkah(5, .24, 11), .34, .35, .12, 'Tony lari'); C(4.95, _bentur(12, 520, 14, 26, .045, 1., .6), .7, -.1, .14, 'baut putus'); C(5.45, denting(13, (1900, 3600, 5200), .12), .34, .1, .14, 'baut jatuh')
# 2 tutup bagasi diangkat utuh; zoom ke muka Tony
bagasi_lepas(C, 5.98, .75, 0, 20); desir(8.72, .34, 0, 23)
# 3 meteran ditarik lalu berhenti di dinding
C(9.35, seret(1.35, 30, 'logam', .35) * np.linspace(.5, 1, N(1.35)), .34, 0, .06, 'pita meteran'); C(10.62, _bentur(31, 900, 9, 15, .02, .9, .3), .5, .1, .1, 'ujung meteran')
# 4 bemper ditekan: NGIIK
ngiik_per(C, 13.42, .34, 0, 40, .62, .45); derit = derit_baja(.5, 43, 52); C(15.62, derit, .2, .1, .1, 'bemper kembali')
# 5 per Marv ke lensa; uang keluar
desir(18.55, .4, .1, 50, .7); C(20.02, tutup(norm(sum(nada(f * (1 + .035 * np.sin(2 * np.pi * 11 * T(.9)) * np.exp(-T(.9) * 3))) / (i + 1) for i, f in enumerate((310, 655, 990)))) * turun(.9, .25, .002), .002, .1), .3, .1, .1, 'per bergetar'); angka_uang(C, 23.36, .26, -.35, 52)
# 6 montase: dongkrak, roda, per
musik_montase(C, 25.8, 40.9, .27)
dongkrak_pompa(C, 25.95, .5, .1, 60, 3, .46); kunci_angin(C, 27.66, .5, .1, 61, .3); C(28.45, seret(.55, 62, 'logam', .7), .5, .1, .1, 'roda ditarik'); C(29.12, gedebuk(63, 84, .12), .7, .1, .12, 'roda lepas')
C(29.75, derit_baja(.8, 64, 60), .42, .1, .1, 'per tua keluar'); C(30.72, denting(65, (420, 980, 2100, 3300), .3), .5, .2, .14, 'per tua'); C(31.45, seret(.4, 66, 'logam', .5), .4, .1, .08); C(32.35, _bentur(67, 210, 18, 30, .05, 1., .8), .75, .1, .14, 'per tebal mengunci')
# 7 matahari terbenam, jendela menyala, las, rangka turun
jangkrik(C, 34.2, 35.7, .05); [C(34.35 + .17 * i, _bentur(70 + i, 620, 12, 18, .014, .8), .32, (-.4, .4)[i % 2], .14, '' if i else 'lampu jendela') for i in range(6)]
las_listrik(C, 35.72, 38.28, .42, 0, 76); C(38.6, derit_baja(1.6, 77, 46), .3, 0, .12, 'rangka diturunkan'); C(40.5, _bentur(78, 160, 20, 32, .06, 1., .9), .8, 0, .16, 'rangka duduk')
# 8 rantai menegang, oven naik
rantai_tegang(C, 40.92, .36, 0, 80, .4); [C(43.3 + .5 * i, _bentur(82 + i, 420, 12, 20, .02, .9, .4), .4, .1, .12, '' if i else 'derek dipompa') for i in range(4)]; C(43.4, derit_baja(1.5, 86, 38), .3, 0, .14)
# 9 Dex di bawah oven: rantai berderit, lalu ditarik
C(46.6, derit_baja(1.1, 90, 34), .34, 0, .16, 'rantai berderit'); C(47.7, denting(91, (620, 1450, 2700), .10), .24, 0, .16); desir(48.92, .5, 0, 92, .45); C(49.35, langkah(3, .2, 93), .42, 0, .1, 'terseret'); C(49.95, tutup(tarik_napas(94, .5), .01, .1), .3, 0, .06, 'napas Dex')
# 10 CCTV, lalu oven mendarat
kamera_cctv(C, 50.5, 53.1, .2, 0, 100); C(51.4, derit_baja(1.7, 101, 36), .28, 0, .16, 'oven turun'); oven_mendarat(C, 53.45, 1.05, 0, 102); C(54.35, langkah(3, .22, 104), .3, .2, .1, 'mundur selangkah')
# 11 Rico; 12 kunci momen: KLIK
desir(57.95, .34, 0, 110); C(55.6, derit_baja(.5, 111, 55), .2, -.2, .1); kunci_momen(C, 59.68, .55, -.1, 112); kunci_momen(C, 61.75, .6, -.1, 114, 7, .5)
# 13 wawancara: haru, berhenti waktu "police"
hr = rekaman('haru', 3.55); C(62.45, hr * np.interp(T(3.55)[:len(hr)], [0, .3, 3.3, 3.55], [0, 1, 1, 0]), .13, 0, .05, 'musik haru')
# 14 jepit aki, sabun
C(67.75, _bentur(120, 700, 12, 18, .02, .9, .3), .45, .1, .1, 'jepit aki'); las_listrik(C, 67.8, 67.98, .34, .1, 121); C(68.7, _bentur(122, 720, 12, 18, .02, .9, .3), .45, .1, .1, 'jepit kedua'); semprot_botol(C, 69.28, .34, 0, 123, 3, .35)
# 15 semua menahan napas; suara bengkel habis
C(73.1, langkah(2, .4, 130), .16, -.3, .1); C(74.45, tutup(angin(3.0, 131, .1), .2, .3), .05); jantung_lambat(C, 75.2, 77.0, .42, 132); C(76.35, tutup(tarik_napas(133, .3), .01, .1)[:N(.55)], .24, 0, .05, 'menahan napas')
# 16 KLIK, api, gelap: gerak lambat 77.35–79.6, normal lagi bersama dentuman
pemantik(C, 77.06, .6, .1, 140); semburan_api(C, 77.42, 1.05, 141, 2.2); waktu_melambat(C, 77.62, .8, 142); jantung_lambat(C, 77.8, 79.5, .5, 143); dentuman_puncak(C, 79.68, .45, 144)
C(80.0, sorai(1.75, 145), .5, 0, .14, 'sorak'); lampu_padam(C, 81.66, .85, 146)
# 17 api saja; 18 naik, memudar
bakar(C, 80.2, 90, .30, 150, .7); C(82.35, derit_baja(.9, 151, 40), .2, -.2, .2, 'mobil diam berderit'); C(87.3, tutup(angin(2.7, 152, .15), .6, 1.0), .10, 0, .2)
C.minggir(KATA); C.simpan(sys.argv[1])
