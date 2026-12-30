"""Racikan bunyi per KEJADIAN, dipanen 27 Des 2026 dari sfx.py episode 043–055 (dulu tertinggal di episodenya masing-masing, jadi tiap sesi membuat ulang).
Bedanya dengan suara.py (satu bunyi) dan suasana.py (bunyi latar): di sini satu fungsi = satu kejadian utuh, beberapa lapis sekaligus, ditaruh di meja campur C.
Pakai di sfx.py episode, sesudah `from suara import *`:
  from racikan import *
  bom_jatuh(C, t, v=.8, p=-.3, b=11)          # t = detik kejadiannya (bom kena, pintu jebol, peluru mental); v keras, p kiri-kanan (-1..1), b = benih, ganti supaya tidak kembar
  detak(C, a, z), pensil(C, a, z)             # yang punya a dan z berlangsung dari detik a sampai z
Angka tiap lapis disalin dari episodenya (nomor di keterangan); hanya waktu, keras, arah, dan benihnya jadi parameter. Asal 054 dan 055: branch-nya belum di main.
28 racikan yang dinilai user kurang (daftarnya motion/resep/nilai-suara.json) dibuat ulang dengan bahan.py; nama dan cara panggilnya sama.
Dengarkan dulu: halaman pratinjau dari motion/resep/pratinjau-suara.py. Cari: node katalog/katalog.cjs cari --jenis suara <kata>."""
from suara import *
from suasana import lonceng_baja, dalamair, rms
from bahan import tembus_pelat, derit_baja, derit_engsel, derit_kayu, seret, teriakan, gumam_orang, langkah_regu, _bentur, _pantul, _badan, _gesek, _butir, _ruang, _geser_baut, _lekat, _ban, _keramik, _KAIN   # bahan generasi kedua (sesudah penilaian user 27 Des)

# ---------- ledakan, tembakan, peluru ----------
def bom_jatuh(C, t, v=1., p=0., b=1, besar=1.3): v *= .64; C(t - .62, siul(.60, b), .20 * v, p); C(t, ledak(b + 1, besar), v, p, .18, 'bom jatuh'); C(t, gedebuk(b + 2, 46, .28), v * .6, p); C(t + .25, gemericik(1.3, b + 3, 30), .22 * v, p)   # 048: bom atau peluru meriam jatuh: siulan, ledakan, puing berjatuhan
def peluru_datang(C, t, v=.3, p=0., b=1, d=.75): C(t - d, saring(lintas(b, d + .35, 9, 260, 150, d / (d + .35)), 200, 3400), v, p, .1, 'peluru datang')   # 043: desing peluru meriam mendekat, berhenti tepat saat kena
def tiang_air(C, t, v=.9, p=0., b=1, besar=1.5): C(t, plume(b, .55 + .22 * besar), v, p, .22, 'tiang air'); C(t, gedebuk(b + 1, 44, .22), v * .75, p); C(t + .75, saring(der(1.3, b + 2), 700, 5200, 1) * turun(1.3, .5, .2), v * .16, p)   # 043: peluru meriam meleset, tiang air naik lalu jatuh
def ciprat(C, t, v=.5, p=0., b=1): C(t, tutup(saring(der(.3, b), 700, 6000, 1) * turun(.3, .06, .001), .001, .1), v, p, .05, 'ciprat')   # 054: satu peluru masuk air
def ciprat_rentet(C, t, v=.5, p=0., b=1, n=20, jeda=.07): [ciprat(C, t + jeda * i, v, p, b + i) for i in range(n)]   # 054: deret peluru menyapu air
def meriam_tank(C, t, v=1., p=0., b=1, besar=1.4): C(t, ledak(b, besar), 1.15 * v, p, .22, 'meriam tank'); C(t, gedebuk(b + 1, 46, .28), .8 * v, p)   # 047: tembakan meriam tank atau meriam antitank
def pantul_tank(C, t, v=1., p=0., b=1, f=1.): C(t, lonceng_baja(b, f), .85 * v, p, .2, 'peluru memantul'); C(t, ledak(b + 1, .8), .8 * v, p, .15); C(t + .02, kena(b + 2, 3), .5 * v, p, .1); C(t + .05, siul(.35, b + 3, 3200, 900), .16 * v, -p, .2)   # 047: peluru mental dari baja tank: dentang, ledakan kecil, desing pantulan
def pantul_dari_dalam(C, t, v=1., p=0., b=1): C(t, saring(lonceng_baja(b, .7), None, 1500), v, p, .35, 'hantaman dari dalam')   # 047: peluru kena, didengar dari dalam tank
def senapan_jauh(C, a, z, v=.4, p=0., b=1, laju=11, jauh=2200): C(a, saring(senapan(max(.3, z - a), b, laju), None, jauh), v, p, .22, 'senapan jauh')   # 045: senapan mesin di kejauhan, teredam
def pesawat_menembak(C, a, z, v=.7, b=1): C(a, meriam(b, max(3, int((z - a) / .09)), .09), v, -.1, .12, 'meriam pesawat'); C(a, senapan(z - a, b + 1, 13), v * .8, .15, .12)   # 052: pemburu lawan menembak dari dekat, meriam dan senapan bersamaan
def tertembak(C, a, z, v=.7, b=1, n=8):  # 052: pesawat kita ditembaki, pelatnya kena bertubi-tubi
    for i in range(n): C(a + .06 + (z - a) * i / n, tembus_pelat(b * 7 + i, 2 + i % 3, .07), v * (.7 + .3 * ((i * 7) % 3) / 2), (-.4, .3, 0, .5)[i % 4], .10, '' if i else 'peluru kena')
def peluru_meletus(C, t, v=.55, b=1, n=9):  # 055: peluru di peti meletus sendiri karena api, tidak beraturan
    g = rg(b); s = 0.
    for i in range(n):
        q = .35; x = saring(der(q, b * 31 + i), 180, 7500, 1) * turun(q, .012 + .012 * g.random(), .0002) + .5 * nada(150 + 60 * g.random(), q) * turun(q, .02, .001)
        C(t + s, _ruang(norm(np.tanh(2.5 * norm(x))), b + i, .09, .4), v * (.55 + .6 * g.random()), (-.4, .3, -.1)[i % 3], .1, 'peluru meletus'); C(t + s + .004, _bentur(b * 37 + i, 420, 14, 22, .03, .8), .3 * v, (.3, -.4, .1)[i % 3], .1)
        s += (.06 if g.random() < .35 else .18 + .42 * g.random())
def kena_besar(C, t, v=1., p=0., b=1): C(t, ledak(b, 1.45), 1.30 * v, p, .2, 'kena telak'); C(t + .04, sobek(.55, b + 1), .42 * v, p, .15); C(t + .12, kena(b + 2, 9), .45 * v, p * .8 + .1, .12, 'serpihan')   # 043: peluru besar menembus kapal: ledakan, pelat sobek, serpihan
def meledak_dari_dalam(C, t, v=1., b=1): C(t, saring(ledak(b, 1.8), None, 520), 1.6 * v, 0, .25, 'ledakan di dalam'); C(t + .15, saring(lonceng_baja(b + 1, .7), None, 1700), .5 * v, 0, .3)   # 047: granat meledak di dalam tank, teredam baja
# ---------- senjata di tangan ----------
def kokang(C, t, v=.55, p=.1, b=1): C(t, _geser_baut(b, .10), .5 * v, p, .05, 'kokang'); C(t + .09, _bentur(b, 520, 14, 26, .022, .8, .35), .9 * v, p, .06); C(t + .25, _geser_baut(b + 1, .06), .5 * v, p, .05); C(t + .30, _bentur(b + 1, 380, 16, 30, .028, 1., .6), 1.1 * v, p, .06)   # 044: senapan mesin dikokang: baut ditarik, mentok, lalu menghantam maju
def klik_kosong(C, t, v=1., p=.05, b=1): C(t, _bentur(b, 900, 10, 20, .012, 1., .2), v, p, .10, 'klik kosong'); C(t + .012, _bentur(b + 2, 2100, 5, 9, .02, .6), .25 * v, p, .1); C(t + .30, _bentur(b + 1, 780, 10, 20, .012, 1., .2), .9 * v, p, .10)   # 044: pelatuk ditarik, pelurunya habis
def pita_peluru(C, t, v=.5, p=.1, b=1, n=16):  # 044: pita peluru ditarik dari peti lalu dipasang
    g = rg(b); [C(t + .085 * i + .02 * g.random(), _pantul(b * 11 + i, lambda s: _bentur(s, 1300 + 500 * g.random(), 7, 14, .013, .6), 2, .022), (.35 + .3 * g.random()) * v, p, .07, 'pita peluru') for i in range(n)]
    C(t, seret(.085 * n, b + 3, 'logam', .8), .5 * v, p, .05); C(t + .085 * n + .05, _bentur(b + 40, 420, 15, 28, .025, .9, .5), 1.1 * v, p, .06, 'pita masuk')
def selongsong(C, t, v=.22, b=1, n=8, jeda=.12):  # 044: selongsong kuningan berjatuhan dan memantul di geladak atau baja
    g = rg(b)
    for i in range(n): f = 2300 + 700 * g.random(); C(t + jeda * i + .03 * g.random(), _pantul(b * 13 + i, lambda s: _bentur(s, f, 4.5, 9, .045, .55, 0, .9), 4, .10 + .05 * g.random(), .62, .55), v * (.6 + .5 * g.random()), (-.25, .2, 0)[i % 3], .12, 'selongsong')
def selongsong_meriam(C, t, v=.30, p=.2, b=1): C(t, denting(b, (310, 740, 1300, 2200), .22), v, p, .1, 'selongsong meriam')   # 048: satu selongsong meriam besar jatuh berdentang
def isi_meriam(C, t, v=.5, p=.2, b=1): C(t, seret(.24, b, 'logam', .3) * np.linspace(.4, 1, N(.24)), 1.1 * v, p, .15, 'peluru masuk laras'); C(t + .22, _bentur(b, 170, 20, 34, .07, .5, 1.), 1.1 * v, p, .14); C(t + .46, _geser_baut(b + 2, .09), .5 * v, p, .1); C(t + .55, _bentur(b + 1, 130, 28, 40, .10, .9, 1.), 1.4 * v, p, .16, 'kunci laras menutup')   # 047: peluru didorong masuk laras, lalu kuncinya menutup
# ---------- tank, meriam, bangunan ----------
def putar_menara(C, a, z, v=.55, b=1): C(a, erang(z - a, b, 66, 1.3), v, 0, .2, 'menara berputar'); C(z - .05, gedebuk(b + 1, 72, .14), 1.4 * v, 0, .12, 'terkunci')   # 047/043: menara atau tabung berputar lalu terkunci
def menara_macet(C, a, z, v=.9, b=1): C(a, erang(z - a, b, 72, 2.0), v, 0, .2, 'menara macet'); C(a + .45, sobek(max(.3, z - a - .45), b + 1), .6 * v, .1, .15, 'cincin menara menggesek')   # 047: menara rusak dipaksa berputar, cincinnya menggesek
def dorong_meriam(C, a, z, v=.42, p=-.2, b=1): C(a, seret(z - a, b, 'tanah', .5), 1.3 * v, p, .08, 'roda meriam di tanah'); C(a + .15, derit_kayu(z - a - .15, b + 1, 26), .7 * v, p, .1, 'as roda berderit'); C(a, langkah_regu(max(2, int((z - a) / .55)), .55, b + 2, 4), .9 * v, p, .08)   # 047: beberapa orang mendorong meriam atau benda beroda berat
def tutup_tangki(C, t, v=1., p=.1, b=1): C(t - .02, ledak(b, 1.3, 0), v, p, .15, 'tutup tangki terlempar'); C(t, denting(b + 1, (420, 980, 2100), .22), .9 * v, p, .15); C(t, api(1.0, b + 2, 2.4) * turun(1.0, .35, .02), 1.3 * v, p, .1); C(t + .74, denting(b + 3, (380, 860, 1700), .12), .8 * v, .2, .12, 'tutup jatuh'); C(t + .95, denting(b + 4, (400, 900, 1800), .08), .4 * v, .2, .12)   # 044: tangki bensin meletup, tutupnya terbang lalu jatuh di baja
def tembok_runtuh(C, t, v=1., b=1):                                                                 # 051: bom kena tembok: dentuman, bata berjatuhan satu-satu, debu puing
    C(t, ledak(b, 1.9), 1.6 * v, 0, .25, 'tembok runtuh'); C(t, gedebuk(b + 1, 40, .42), 1.1 * v, 0, .2); C(t + .05, kena(b + 2, 7), .5 * v, .1)
    [C(t + .55 + .085 * i, gedebuk(b + 7 + i, 95 + 11 * (i % 7), .05), .42 * v * (1 - i / 26), (-.5, .3, 0, .5, -.2)[i % 5], .08, 'bata jatuh') for i in range(22)]; C(t + .3, saring(der(1.9, b + 32), 700, 4200, 1) * turun(1.9, .8, .2), .30 * v, 0, .15, 'debu puing')
def bata_jatuh(C, t, v=.4, b=1, n=14): [C(t + .085 * i, gedebuk(b + i, 95 + 11 * (i % 7), .05), v * (1 - i / (n * 1.2)), (-.5, .3, 0, .5, -.2)[i % 5], .08, 'bata jatuh') for i in range(n)]   # 051: bata atau batu berjatuhan
def pintu_jebol(C, t, v=1., b=1): C(t, ledak(b, 1.1), 1.15 * v, 0, .3, 'pintu jebol'); C(t, sobek(.4, b + 1), .5 * v, .2, .2); C(t + .10, denting(b + 3, (150, 340, 690, 1240), .3), .7 * v, -.3, .3); C(t + .55, denting(b + 4, (130, 300, 610), .34), .95 * v, .2, .3, 'pintu jatuh'); C(t + .55, gedebuk(b + 7, 60, .16), .8 * v, 0, .2)   # 051: pintu baja jebol, engsel sobek, daun pintu jatuh
def benturan_baja(C, t, v=1., b=1):                                                                 # 045: kapal menabrak gerbang baja: dentuman, gerbang berdentang, haluan remuk, air tersibak
    C(t, ledak(b, 1.8), 1.1 * v, 0, .22, 'benturan'); C(t, gedebuk(b + 1, 36, .55), .95 * v); C(t + .01, denting(b + 2, (92, 176, 311, 540, 870), .55), .8 * v, 0, .25, 'baja berdentang'); C(t + .04, sobek(1.0, b + 3), .62 * v, -.1, .15); C(t + .2, erang(2.3, b + 4, 58, 1.6), .42 * v, .1, .2)
    C(t + .05, plume(b + 5, 1.), .9 * v, .4, .15); C(t + .12, plume(b + 6, .9), .8 * v, -.4, .15); [C(t + .16 * i + .1, kena(b + 7 + i, 2), .5 * v, (-1) ** i * .3, .12) for i in range(8)]
def ledakan_raksasa(C, t, v=1., b=1): C(t, ledak(b, 2.6), 1.15 * v, 0, .3, 'ledakan raksasa'); C(t, gedebuk(b + 1, 30, .8), v); C(t + .06, ledak(b + 2, 1.6, .5), v, -.2, .3); C(t + .1, plume(b + 3, 1.5), v, -.3, .2); C(t + .2, plume(b + 4, 1.3), .9 * v, .3, .2); C(t + .35, sobek(.8, b + 5), .4 * v, .2, .3); C(t + 1.0, gemericik(1.8, b + 6, 40), .5 * v, 0, .2, 'puing jatuh')   # 045: gudang peledak atau dok meledak, ledakan terbesar di episode
def jeruji(C, t, v=.5, p=-.1, b=1): C(t, denting(b, (210, 480, 900), .12), v, p, .25, 'jeruji')     # 051: jeruji atau palang besi penjara beradu
def tutup_palka(C, t, v=.55, p=0., b=1): C(t - .32, derit_engsel(.3, b, 95), .4 * v, p, .2); C(t, _ruang(_bentur(b, 74, 42, 46, .20, .7, 1.), b, .25, .45, 3200), 1.5 * v, p, .2, 'palka ditutup'); C(t + .34, _bentur(b + 1, 260, 20, 30, .045, .9, .4), .6 * v, p, .22, 'pengunci palka')   # 050: pintu sekat atau palka baja ditutup lalu dikunci
def sakelar(C, t, v=.8, p=-.1, b=1): C(t, _bentur(b, 340, 18, 26, .018, 1., .5), v, p, .14, 'sakelar'); C(t + .035, _bentur(b + 1, 620, 12, 18, .014, .8), .5 * v, p, .14); C(t + .05, tutup(np.tanh(4 * sum(nada(100 * k, .5) / k ** .5 for k in range(1, 14))) * turun(.5, .13, .01), .005, .1), .06 * v, p, .1, 'dengung listrik')   # 045: sakelar besar, lampu sorot menyala
def lampu_padam(C, t, v=.4, b=1): [C(t + .10 * i + .02, denting(b + i, (1500, 3300, 5200), .02), .85 * v, (0, -.3, .3)[i], .05, 'lampu padam') for i in range(3)]; C(t, nada(np.linspace(180, 38, N(.9))) * turun(.9, .45, .005), v, 0, .1, 'dengung turun')   # 043: lampu putus satu-satu, dengung listrik turun lalu mati
# ---------- kapal dan laut ----------
def perahu(C, a, z, v=1., b=1, rpm=lambda u: 1. + 0 * u): C(a - .05, mesin(z - a + .1, b, rpm), .55 * v, 0, .06); C(a, belah(z - a, b + 1), .55 * v, .1); C(a, laut(z - a, b + 2, 1.), .45 * v)   # 054: kapal kecil berjalan: mesin, haluan membelah air, laut
def mesin_dari_dalam(C, a, z, v=1., b=1): C(a, saring(mesin(z - a + .1, b), None, 330), v, 0, .06)  # 045: mesin kapal didengar dari ruang dalam
def dermaga(C, a, z, v=1., b=1): C(a, laut(z - a, b, .5), .35 * v); C(a, angin(z - a, b + 1, .2), .3 * v); [C(a + .8 + 1.7 * i, camar(b + 2 + i), .12 * v, (-1) ** i * .5, .3, 'camar') for i in range(int(max(0, z - a - .8) / 1.7) + 1)]   # 054: dermaga tenang: riak, angin, camar
def torpedo_lepas(C, t, v=1., p=0., b=1, k=1.):  # 043: torpedo ditendang udara mampat dari tabung geladak
    d = 1.3 / k; u = T(d) * k; r = der(d, b); udara = saring(r, 700 * k, 6500 * k, 1) * np.exp(-u / .10) + 1.4 * saring(der(d, b + 1), 180 * k, 1100 * k) * np.exp(-u / .24) + .5 * saring(der(d, b + 2), 1200 * k, 5000 * k, 1) * np.exp(-((u - .35) / .22) ** 2) * .5
    C(t, .7 * tutup(norm(np.tanh(1.6 * norm(udara)) * np.minimum(1, u / .006) + .9 * nada((62 + 80 * np.exp(-u * 16)) * k) * np.exp(-u / .14)), .001, .15), v, p, .15, 'torpedo lepas'); C(t + .01 / k, _bentur(b + 3, 150 * k, 22, 32, .06 / k, .6, .6), .55 * v, p, .15); C(t + .03 / k, seret(.38 / k, b + 4, 'logam', .4), .5 * v, p, .1, 'badan torpedo keluar')
def torpedo_kena(C, t, v=1., b=1):                                                                  # 050: torpedo menghantam lambung: dentuman, tiang air, pelat sobek, kapal mengerang
    C(t, ledak(b, 2.0), 1.9 * v, 0, .25, 'torpedo kena'); C(t, gedebuk(b + 1, 36, .6), 1.6 * v); C(t, plume(b + 2, 1.7), 1.15 * v, .1, .2); C(t + .04, sobek(1.0, b + 3), .7 * v, .3, .15); C(t + .35, erang(1.6, b + 4, 58, 1.6), .6 * v); [C(t + .5 + .23 * i, plume(b + 6 + i, .3), .28 * v, (-1) ** i * .5, .15) for i in range(5)]
def dentuman_bawah_air(C, t, v=1., b=1): C(t, plume(b, 1.6), 1.5 * v, 0, .35, 'dentuman bawah air'); C(t, saring(ledak(b + 1, 1.9), None, 900), 1.35 * v, 0, .30); C(t, gedebuk(b + 2, 36, .5), 1.1 * v); C(t + .12, plume(b + 3, 1.), .6 * v, .3, .4)   # 046: ledakan di dalam air, didengar dari kapal selam lain
def haluan_patah(C, t, v=1., b=1):                                                                  # 043: haluan kapal putus lalu jatuh ke laut, ledakan susul-menyusul
    C(t, ledak(b, 1.9), 1.55 * v, 0, .25, 'haluan patah'); C(t + .02, plume(b + 2, 1.6), v, -.2, .25); C(t + .10, sobek(1.1, b + 3), .60 * v, -.2, .2); C(t + .35, erang(1.9, b + 4, 44, 1.8), .42 * v, 0, .25)
    [C(t + d, ledak(b + 5 + i, s), q * v, .3, .2) for i, (d, s, q) in enumerate(((.55, 1.1, .85), (.9, .8, .55), (1.7, .8, .5)))]; C(t + 1.35, plume(b + 9, 1.4), .85 * v, -.35, .25, 'haluan jatuh ke laut')
def bom_laut(C, t, v=1., p=-.2, b=1): C(t - 2.4, saring(coklat(.8, b, 320) * lambat(.8, b + 1, 14, .3, 1), 60), .62 * v, p, .1, 'tong bergulir'); C(t - 1.35, plume(b + 2, .3), .5 * v, p, .1, 'tong masuk air'); C(t, plume(b + 3, 1.8), 1.35 * v, p, .25, 'bom laut')   # 049: tong bom laut bergulir, masuk air, lalu meledak di bawah
def asdic(C, t, v=.13, p=.4, b=1): C(t, denting(b, (1420, 1480), .5), v, p, .5, 'asdic')            # 049: ping sonar pemburu kapal selam
def lonceng_selam(C, t, v=.5, p=.2, b=1, n=4): [C(t + .17 * i, denting(b + i, (1650, 2480, 3900), .16), v, p, .12, 'lonceng selam') for i in range(n)]   # 050: lonceng tanda menyelam atau bahaya, cepat
def lonceng_kapal(C, t, v=.42, p=0., b=1): C(t, denting(b, (330, 662, 1010), 1.0), v, p, .6, 'lonceng')   # 049: satu dentang lonceng, panjang; untuk penutup atau kabar duka
def peluit_kapal(C, t, v=.35, p=.1, d=1.3): C(t, nada(np.full(N(d), 88.)) * np.minimum(1, T(d) * 5) * np.minimum(1, (d - T(d)) * 4), v, p, .35, 'peluit kapal')   # 053: peluit atau klakson kapal di kejauhan
def periskop(C, t, v=.8, p=.1, b=1): C(t, belah(1.3, b), .9 * v, p, .1, 'periskop memecah air'); C(t + .22, gemericik(1.6, b + 1, 70), 1.05 * v, p, 0, 'air mengalir turun')   # 046: periskop muncul, air menetes dari lensanya
def motor_padam(C, t, v=.8, d=2.1): C(t, tutup(rms(nada(np.linspace(124, 40, N(d))) + .5 * nada(np.linspace(248, 80, N(d))), .04), .05, .3), v, 0, .1, 'motor listrik mati')   # 046: motor listrik melambat lalu mati, baterai habis
def pipa_pecah(C, a, z, v=.8, p=-.35, b=1):  # 049: pipa pecah lalu air menyembur di ruangan
    d = z - a; e = np.geomspace(1.2, .6, N(d)) * lambat(d, b + 5, 9, .75, 1); C(a - .02, _bentur(b, 210, 24, 36, .07, 1., .7), .9 * v, p, .2, 'pipa pecah')
    s = norm(saring(der(d, b + 1), 1500, 9000, 1)) + .9 * norm(saring(der(d, b + 2), 260, 900, 1) * lambat(d, b + 3, 22, .2, 1)) + .8 * norm(fftconvolve(_butir(d, b + 4, 420), saring(der(.02, b + 6), 500, 4200, 1) * turun(.02, .004, .0004))[:N(d)]); C(a, tutup(norm(s) * e, .004, .2), .42 * v, p, .14, 'semburan pipa')
def masuk_air(C, t, v=.95, p=0., b=1): C(t, plume(b, .25), v, p, .15, 'ceburan')                    # 049: orang terjun ke air
def kepala_muncul(C, t, v=1., p=0., b=1): C(t, plume(b, .7), 1.2 * v, p, .15, 'kepala menembus air'); C(t + .15, gemericik(1.0, b + 1, 60), .5 * v, p, .1)   # 049: orang muncul ke permukaan
def langkah_air(C, t, v=.55, p=-.2, b=1, n=4, jeda=.9): [C(t + jeda * i, gemericik(.6, b + i, 70), v, p, .15, 'langkah di air') for i in range(n)]   # 049: berjalan di ruangan yang tergenang
def sekat_jebol(C, t, v=1., b=1): C(t, ledak(b, 1.8), 1.5 * v, 0, .25, 'sekat jebol'); C(t, sobek(.7, b + 2), .55 * v, -.3, .25); [C(t + d, denting(b + 7 + i, (240, 560, 990, 1700), .16), .5 * v, q, .35, 'baut putus') for i, (d, q) in enumerate(((.35, .5), (.8, -.5), (1.35, .4), (1.95, -.2)))]; [C(t + d, kaca(b + 12 + i, .7), .28 * v, q, .25, 'lampu pecah') for i, (d, q) in enumerate(((1.0, .4), (1.7, -.4)))]   # 049: sekat kapal jebol, baut putus satu-satu, lampu pecah
def kantong_napas(C, t, v=.75, b=1, n=4): [(C(t + 1.05 * i, norm(saring(der(1.5, b + i), 380, 2100, 1) * (np.exp(-((T(1.5) - .35) / .20) ** 2) + .8 * np.exp(-((T(1.5) - 1.05) / .22) ** 2))), v, 0, .08, 'tiup'), C(t + 1.05 * i + .40, saring(der(.5, b + 4 + i), 300, 1500 + 500 * i, 1) * np.hanning(N(.5)), .6 * v, 0, .08, 'kantong mengembang')) for i in range(n)]   # 050: meniup kantong udara, makin kencang tiap tiupan
# ---------- pesawat ----------
def pesawat_lewat(C, t, v=.8, p=0., b=1, lama=1.6, laju=150, f=104, dekat=8): C(t - lama / 2, lintas(b, lama, dekat, laju, f), v, p, .1, 'pesawat lewat')   # 048/051: pesawat melintas dekat, dari jauh lalu menjauh
def menukik(C, a, z, v=1.25, b=1): d = z - a; C(a, radial(d, b, 80, rpm=lambda u: 1 + .9 * u ** 1.5, kasar=.9) * np.linspace(.15, 1.2, N(d)), v, 0, .15, 'menukik')   # 052: pesawat menukik, raungnya naik
def mesin_batuk(C, t, v=.28, p=.2, b=1): [C(t + d, ledak(b + i, .3), v * (1, 1, .85, .35, .35)[i], p, .1, 'mesin batuk') for i, d in enumerate((0, .55, .9, 1.4, 1.85))]   # 052: mesin pesawat meletup-letup lalu lemah
def mesin_mati(C, a, z, v=1.35, b=1, f=56): d = z - a; C(a, radial(d, b, f, rpm=lambda u: np.clip(1 - .86 * u, .14, 1)) * np.clip(np.linspace(1.3, -.05, N(d)), 0, 1.2), v, 0, .06, 'mesin mati'); [C(z - .55 + .16 * i, gedebuk(b + 2 + i, 84 - 10 * i, .06), .37 * v, 0, .1, 'baling berhenti') for i in range(3)]   # 053: mesin dimatikan, baling-baling melambat lalu berhenti
def kanopi_macet(C, t, v=.7, b=1):  # 052: kanopi pesawat ditarik paksa lalu tangannya terlepas
    for i, (s, k) in enumerate(((0, .7), (.34, .85), (.62, 1.))): C(t + s, _bentur(b + i, 260, 18, 26, .03, .5, .5), .6 * k * v, .1, .1, 'tarik'); C(t + s + .02, derit_engsel(.24, b + 10 + i, 210 + 40 * i), .9 * k * v, .1, .08, 'rel kanopi mencicit')
    C(t + .92, gedebuk(b + 6, 96, .06), 1.0 * v, 0, .1, 'terlepas'); C(t + .93, _pantul(b + 7, lambda s: _bentur(s, 330, 16, 24, .03, .6, .2), 3, .05), .6 * v, .1, .1)
def pukul_kaca(C, t, v=.75, b=1, n=5, jeda=.57): [C(t + jeda * i, gedebuk(b + i, 84, .08), v, (-.2, .2)[i % 2], .1, 'pukul kanopi') for i in range(n)]   # 052: tangan memukul kaca kanopi berulang
def oli_menyembur(C, t, v=1., p=0., b=1): C(t, saring(angin(1.1, b, 1.), 900) * np.interp(T(1.1), [0, .06, .5, 1.1], [0, 1, .5, 0]), v, p, .1, 'oli menyembur')   # 052: oli panas menyembur ke kaca
def palka_bom(C, t, v=.7, b=1):  # 051: pintu palka bom terbuka, terkunci, angin masuk
    d = .9; u = T(d) / d; f = 118 * np.minimum(1, u * 5) ** .6 * (1 + .01 * lambat(d, b, 30, -1, 1)); m = sum(nada(f * k, fase=k) / k ** .7 for k in (1, 2, 3, 5, 8, 11, 16)) + .8 * saring(der(d, b), 600, 3600, 1) * (.5 + .5 * np.cos(TAU * np.cumsum(f * .25) / SR))
    C(t - .05, _bentur(b + 2, 300, 16, 26, .03, .8, .4), .8 * v, 0, .08); C(t, tutup(norm(saring(m, 150, 4200, 1)), .03, .04), .35 * v, 0, .06, 'motor palka'); C(t + .1, derit_baja(.75, b + 4, 48, .5), .5 * v, 0, .06); C(t + .87, _bentur(b + 1, 110, 26, 38, .08, .8, 1.), 1.2 * v, 0, .12, 'palka terkunci'); C(t + .6, angin(1.9, b + 3, .6) * np.minimum(1, T(1.9) / .5), 1.3 * v, 0, .05, 'angin masuk')
def mendarat_darurat(C, t, v=1., b=1):  # 055: pesawat rusak menyentuh landasan, ban berdecit, badan bergesek
    C(t, gedebuk(b, 50, .16), .9 * v, 0, .12, 'roda menyentuh'); C(t + .01, _ban(.32, b + 1), .55 * v, -.15, .1, 'ban'); C(t + .42, gedebuk(b + 5, 58, .14), .8 * v, 0, .12, 'badan jatuh'); d = 2.2; C(t + .44, seret(d, b + 2, 'logam', 1.) * np.linspace(1, .3, N(d)), 1.2 * v, 0, .1, 'gesek landasan'); C(t + .5, derit_baja(1.7, b + 3, 85, .3), .5 * v, .1, .1)
    g = rg(b); [C(t + .44 + 1.8 * g.random(), _bentur(b * 17 + i, 240 + 300 * g.random(), 18, 24, .035, .8, .3), .5 * v * g.random(), g.random() - .5, .1) for i in range(14)]
def pesawat_patah(C, t, v=1., b=1): C(t, sobek(1.1, b), .9 * v, 0, .15, 'badan patah'); C(t, ledak(b + 1, 1.1, .2), .9 * v, 0, .2); C(t + .05, gedebuk(b + 2, 40, .4), v); C(t + .2, kaca(b + 3, .8), .5 * v, .2); C(t + .6, erang(2.0, b + 4, 70, 1.0), .4 * v, -.2)   # 055: badan pesawat patah dua di landasan
def heli_jatuh(C, t, v=1., b=1): C(t, plume(b, 1.6), 1.55 * v, 0, .2, 'helikopter hantam laut'); C(t, gedebuk(b + 1, 40, .4), 1.25 * v); C(t + .03, sobek(.6, b + 2), .5 * v, .2, .2); C(t + .05, kaca(b + 3, 1.1), .5 * v, -.2, .2); C(t + .5, gemericik(1.6, b + 4, 60), .7 * v)   # 053: helikopter dibuang ke laut, menghantam air
def roda_pantul(C, t, v=1., b=1):  # 053: roda pesawat menghantam geladak, ban berdecit, lalu memantul sekali
    for s, k in ((0, 1.), (.62, .45)): C(t + s, gedebuk(b + int(s * 9), 46, .17), 1.3 * k * v, 0, .14, 'roda menghantam dek'); C(t + s + .008, _ban(.26 if k == 1 else .16, b + 2 + int(s * 9)), .6 * k * v, .1, .12, 'ban'); C(t + s + .015, _pantul(b + 3 + int(s * 9), lambda q: _bentur(q, 210, 20, 30, .045, .7, .4), 4, .045), .55 * k * v, -.1, .12, 'kaki roda berderak'); C(t + s + .03, saring(der(.3, b + 4), 900, 5000, 1) * turun(.3, .07, .02), .08 * k * v)
def parasut(C, t, v=.5, p=-.4, b=1):  # 055: kain parasut keluar berkibar, mengembang dengan hentakan, lalu talinya menegang
    d = .55; e = np.abs(np.sin(PI_ * np.cumsum(np.linspace(34, 15, N(d))) / SR)) ** 2.5 * np.linspace(.25, 1, N(d)); C(t - .38, tutup(norm(saring(der(d, b), 350, 5000, 1) * e), .05, .02), .5 * v, p, .06, 'kain berkibar')
    q = .7; C(t + .12, norm(1.2 * saring(der(q, b + 1), 90, 520) * turun(q, .10, .006) + .6 * saring(der(q, b + 2), 500, 3600, 1) * turun(q, .035, .003)), 1.3 * v, p, .14, 'parasut mengembang'); C(t + .15, _pantul(b + 4, lambda s: _KAIN(s), 4, .07, .9, .7), .5 * v, p, .1); C(t + .2, saring(der(1.2, b + 3), 260, 1500, 1) * lambat(1.2, b + 5, 13, .1, 1) ** 2 * turun(1.2, .5, .1), .16 * v, p, .1)
# ---------- orang dan benda kecil ----------
def detak(C, a, z, v=.12, v1=None, dt=.5): n = int((z - a) / dt); v1 = v if v1 is None else v1; [C(a + i * dt, denting(700 + i % 2, ((2600, 4300), (2200, 3700))[i % 2], .014), v + (v1 - v) * i / max(1, n), .15, .05, 'detik') for i in range(n)]   # 051: jam berdetak; bisa makin keras untuk hitung mundur
def pensil(C, a, z, v=.3, b=1, f=9):  # 051: pensil menggores kertas atau peta, goresan demi goresan; f = goresan per 2 detik
    d = z - a; g = rg(b); x = np.zeros(N(d)); t = .02; meja = _badan(b, 170, 12, 16, .010, .3, .3)
    while t < d - .1:
        L = min((.10 + .22 * g.random()) * 9 / f, d - t - .02); n = N(L); u = np.linspace(0, 1, n); e = np.sin(PI_ * u ** .8) ** .6 * (.7 + .3 * g.random()); q = _butir(L, int(g.integers(1e6)), 7000, e); s = norm(saring(q, 1300 + 500 * g.random(), 6500, 1) + .30 * fftconvolve(q, meja)[:n]) * e; i = N(t); x[i:i + n] += s[:len(x) - i] * (.6 + .4 * g.random()); t += L + (.03 + .07 * g.random()) * 9 / f + (.22 if g.random() < .15 else 0)
    C(a, x, 1.8 * v, .1, .03, 'pensil')
def kapur(C, t, v=.22, b=1, n=4): [C(t + .44 * i + .16 * j, saring(der(.14, b + 2 * i + j), 1800, 5200, 1) * turun(.14, .1, .01), v, -.1, .06, 'kapur mencoret') for i in range(n) for j in (0, 1)]   # 052: kapur mencoret papan tulis
def halaman(C, t, v=.34, p=0., b=1):  # 049: halaman buku dibalik: diangkat, menyapu udara, lalu jatuh
    d = .62; u = T(d) / d; e = np.exp(-((u - .12) / .07) ** 2) * .6 + np.exp(-((u - .48) / .19) ** 2); r = saring(_butir(d, b, 1500, np.clip(e, 0, 1)), 900, 8500, 1); s = saring(der(d, b + 1), 500, 3000, 1) * np.exp(-((u - .5) / .16) ** 2)
    C(t, tutup(norm(norm(r) + .45 * norm(s)), .01, .04), 1.1 * v, p, .06, 'halaman'); C(t + .50, norm(saring(der(.1, b + 2), 180, 2600, 1) * turun(.1, .014, .002)), .6 * v, p, .08)
def cangkir(C, t, v=.3, p=-.2, b=1): C(t, _gesek(.32, b, _badan(b, 900, 7, 14, .010, .4), 1800, np.sin(np.linspace(0, PI_, N(.32)))), .5 * v, p, .06, 'cangkir digeser'); C(t + .5, _keramik(b + 2), 1.2 * v, p, .10, 'cangkir'); C(t + .84, _keramik(b + 3, 1.13), .8 * v, -p, .10); C(t + .93, _keramik(b + 4, 1.09), .3 * v, -p, .10)   # 049: cangkir digeser lalu beradu
def laci(C, t, v=.7, p=.15, b=1): d = .5; C(t, seret(d, b, 'logam', .5) * np.linspace(.5, 1, N(d)), 1.0 * v, p, .1, 'laci digeser'); C(t + .5, _ruang(_bentur(b + 1, 150, 24, 36, .05, .7, .8), b, .08, .4), 1.1 * v, p, .12, 'laci mentok'); C(t + .53, _pantul(b + 5, lambda s: _bentur(s, 700, 9, 14, .02, .5), 4, .06, .7), .35 * v, p, .1, 'isi laci bergeser')   # 049: laci besi ditarik sampai mentok
def roda_katup(C, t, v=.36, p=-.35, b=1, n=3): [(C(t + .62 * i, derit_engsel(.46, b + i, 120 + 25 * (i % 2)), .8 * v, p, .14, 'roda katup'), C(t + .62 * i, seret(.5, b + 20 + i, 'logam', .1), .35 * v, p, .12)) for i in range(n)]   # 049: roda katup diputar, berderit tiap putaran
def tetes(C, t, v=.3, b=1, n=6, jeda=.62): [C(t + jeda * i, denting(b + i, (1500, 2700), .025), v, .4, .2, 'tetes') for i in range(n)]   # 050: air menetes di ruang besi
def ketuk_kaca(C, t, v=.42, p=.1, b=1, n=4): [C(t + .3 * i, denting(b + i, (1500, 2700, 4100), .018), v, p, .05, 'ketuk kaca') for i in range(n)]   # 053: jari mengetuk kaca jarum bensin
def radio(C, a, z, v=.34, b=1): d = z - a; C(a, tutup(saring(der(d, b), 500, 4200, 1) * lambat(d, b + 1, 9, .35, 1), .03, .06), v, 0, .05, 'desis radio'); C(a + .3, corong(min(1.0, d - .3), b + 5), .6 * v, 0, .05, 'suara operator')   # 053: radio berdesis lalu suara operator tanpa kata
def kabel_seret(C, t, v=.55, p=.3, b=1): g = rg(b); C(t, seret(1.3, b, 'logam', .9), .8 * v, p, .1, 'kabel diseret'); [C(t + 1.2 * i / 22 + .03 * g.random(), _bentur(b * 19 + i, 480 + 700 * g.random(), 12, 18, .022, .7), .28 * v * g.random(), p, .1) for i in range(22)]   # 053: kabel baja atau rantai diseret di geladak
def seret_besi(C, a, z, v=.62, b=1): d = z - a; C(a, seret(d, b, 'logam', .4), 1.3 * v, 0, .12, 'besi diseret'); C(a + .1, derit_baja(d - .1, b + 2, 40), .9 * v, 0, .12); C(a, teriakan(d, b + 1, max(3, int(d * 1.4))), .45 * v, 0, .10, 'aba-aba')   # 053: banyak orang mendorong benda besi berat sambil berteriak
def geser_kayu(C, t, v=.5, b=1): [C(t + .10 * i, seret(1.4 - .06 * i, b + i, 'kayu', .7) * .7 * np.linspace(1, .5, N(1.4 - .06 * i)), .55 * v, (-.3, .3)[i % 2], .05, 'balok bergeser') for i in range(6)]; [C(t + 1.55 + .08 * i, _bentur(b + 10 + i, 330 + 60 * (i % 3), 9, 16, .012, .4, .35, .4), .9 * v, (-.2, .2)[i % 2], .06, 'balok berhenti') for i in range(6)]   # 044: deret balok kayu didorong di peta lalu berhenti
def kayu_derit(C, t, v=.7, p=0., b=1): C(t, derit_kayu(1.1, b, 38), 1.1 * v, p, .1, 'kayu berderit'); C(t + 1.25, derit_kayu(.5, b + 1, 62), .6 * v, p, .1)   # 054: papan kapal atau roda kemudi kayu berderit
def peluit(C, t, v=.10, p=.3): C(t, tutup(nada(2350 + 90 * np.sin(TAU * 34 * T(.5))), .02, .1), v, p, .3, 'peluit')   # 051: peluit penjaga atau perwira
def teriak(C, t, v=.28, p=0., b=1, d=1.8): C(t, teriakan(d, b, 4), .85 * v, p, .12, 'orang berteriak')   # 051: beberapa orang berteriak, katanya tidak jelas
def gumam(C, a, z, v=.22, b=1): C(a, gumam_orang(z - a, b), v, 0, .12, 'gumam')   # 054: kerumunan bergumam rendah
def burung(C, t, v=.12, p=.3, b=1, n=4):                                                            # 052: kicau burung pendek, tanda aman kembali
    for i in range(n): t0 = T(.16); C(t + .2 * i, tutup(nada(3300 + 900 * np.sin(TAU * (7 + (b + i) % 4) * t0), .16), .01, .06), v, p, .3, 'burung')
def jangkrik(C, a, z, v=.045, p=.3): d = z - a; C(a, tutup(sum(nada(f, d) * (np.sin(TAU * r * T(d) + r) > .2) for f, r in ((4150, 13), (4420, 11.3))) * .5, .1, .1), v, p, .2, 'jangkrik')   # 047: jangkrik malam
def merayap(C, a, z, v=.22, p=.2, b=1): C(a, tutup(saring(der(z - a, b), 900, 4200, 1) * lambat(z - a, b + 1, 3, 0, 1) ** 2, .1, .1), v, p, .05, 'merayap di rumput')   # 047: orang merayap di rumput
# ---------- puncak gerak lambat ----------
def waktu_melambat(C, t, v=1.1, b=1): C(t, gedebuk(b, 34, .7), v, 0, .4, 'waktu melambat'); C(t - .05, saring(der(.5, b + 1), 60, 900) * turun(.5, .3, .02), .45 * v, 0, .2)   # 047/044: tanda masuk gerak lambat
def jantung_lambat(C, a, z, v=.66, b=1): [C(a + .22 + .62 * i, jantung(b), v + .06 * i, 0, .08, 'jantung') for i in range(max(1, int((z - a - .3) / .62)))]   # 042–053: detak jantung selama gerak lambat, makin keras
def dentuman_puncak(C, t, v=1., b=1): C.redam(t - .16, .15, .15); C(t, ledak(b, 1.8), 1.5 * v, 0, .25, 'DENTUMAN'); C(t, gedebuk(b + 1, 36, .5), 1.1 * v)   # 042–050: waktu kembali normal: sunyi sekejap lalu dentuman

RACIKAN = {k: v for k, v in globals().items() if callable(v) and getattr(v, '__module__', '') == __name__}
if __name__ == '__main__': print(len(RACIKAN), 'racikan:', ', '.join(sorted(RACIKAN)))

# ---------- bengkel (011, 29 Des 2026) ----------
def alas_bengkel(C, a, z, v=1., b=1, malam=0.):  # 011: alas bengkel: kipas besar, dengung lampu neon, kompresor jauh; malam 0..1 = lebih sepi, neon lebih terdengar
    d = z - a; t = T(d); k = .75 + .25 * np.sin(TAU * 3.1 * t); C(a, tutup(norm(coklat(d, b, 420) * k + .25 * saring(der(d, b + 1), 300, 1800, 1) * k), .3, .3), .10 * v * (1 - .45 * malam), -.2, .10, 'kipas bengkel')
    C(a, tutup(norm(sum(nada(100 * n, d) / n for n in (1, 2, 3, 5))) * lambat(d, b + 2, 3, .8, 1), .3, .3), (.018 + .02 * malam) * v, .3, .08, 'dengung neon'); C(a, tutup(saring(pompa(d, b + 3, 3.4), None, 900), .4, .4), .05 * v * (1 - .7 * malam), .5, .3, 'kompresor jauh')
def las_listrik(C, a, z, v=.4, p=0., b=1):  # 011: las menyala: derak listrik rapat dan dengung trafo, berhenti dengan letup kecil
    d = z - a; g = rg(b); x = saring(der(d, b), 1800, 9000, 1) * (lambat(d, b + 1, 70, 0, 1) ** 2.2) + .35 * np.tanh(3 * nada(100, d)) * lambat(d, b + 2, 25, .3, 1); C(a, tutup(norm(x), .02, .04), v, p, .12, 'las'); C(z, _bentur(b + 3, 900, 8, 12, .02, .6), .35 * v, p, .1)
def kunci_jatuh(C, t, v=.7, p=0., b=1): [C(t + dt, denting(b + i, (1180 * k, 2470 * k, 3910 * k, 5230 * k), .10 + .05 * (i == 0)), v * q, p, .16, '' if i else 'kunci jatuh') for i, (dt, q, k) in enumerate(((0, 1, 1), (.32, .7, 1.06), (.60, .5, .97), (.82, .34, 1.1), (.98, .22, 1.02), (1.08, .14, 1.08)))]; C(t, _bentur(b + 9, 420, 12, 20, .02, .8, .4), .6 * v, p, .1)   # 011: kunci pas jatuh memantul di lantai beton
def klik_roda(C, L, v=.5, p=0., b=1): [C(t, _bentur(b + i % 5, 760 + 40 * (i % 3), 10, 16, .012, .9, .25), v * (.75 + .25 * (i % 2)), p, .08, '' if i else 'klik roda') for i, t in enumerate(L)]   # 011: jarum roda undian memukul paku; L = daftar detik tiap paku lewat
def kunci_angin(C, t, v=.6, p=0., b=1, d=.32):  # 011: kunci angin mengencangkan baut: desing udara dan pukulan rapat
    q = T(d); C(t, tutup(norm(np.tanh(3 * saring(der(d, b), 500, 6000, 1) * (.35 + .65 * (np.sin(TAU * 38 * q) > .2))) + .5 * nada(np.linspace(260, 190, N(d))) + .5 * reso(der(d, b + 1), [1700, 2900, 4300], 18) * (np.sin(TAU * 38 * q) > .2)), .004, .03), v, p, .1, 'kunci angin'); C(t + d, saring(desis(.18, b + 2), 1500), .25 * v, p, .1)
def sedot_debu(C, a, z, v=.3, p=0., b=1): d = z - a; t = T(d); f = 210 * np.minimum(1, .5 + t / .5); C(a, tutup(norm(.5 * saring(der(d, b), 250, 5000, 1) + sum(nada(f * n) / n ** 1.2 for n in (1, 2, 4))), .15, .25), v, p, .08, 'penyedot debu'); [C(a + .5 + .37 * i, _bentur(b + i, 1500, 8, 8, .008, .7), .3 * v, p, .05) for i in range(int((d - .6) / .37))]   # 011: penyedot debu, kerikil berdetak di pipanya
def troli_berat(C, a, z, v=.5, p0=.5, p1=0., b=1):  # 011: troli besi bermuatan berat: roda bergemuruh di beton, rangkanya berderit
    d = z - a; C(a, tutup(saring(seret(d, b, 'tanah', .5), 60, 1500) * np.linspace(.5, 1, N(d)), .1, .1), v, (p0 + p1) / 2, .1, 'roda troli'); [C(a + .35 + .75 * i, derit_engsel(.34, b + i, 230 + 30 * (i % 3)), .30 * v, p0 + (p1 - p0) * i * .75 / d, .1, 'derit troli') for i in range(int((d - .5) / .75))]
def semburan_api(C, t, v=1., b=1, d=2.):  # 011: gas menyala sekaligus (WHOOMP): udara tersedot, dentum lembut, lalu gemuruh api
    C(t - .16, tutup(saring(der(.16, b), 300, 3000, 1) * np.linspace(0, 1, N(.16)) ** 2, .01, .01), .35 * v, 0, .1, 'gas tersedot'); C(t, ledak(b + 1, .9, .55), v, 0, .25, 'WHOOMP'); C(t, gedebuk(b + 2, 44, .35), .9 * v); C(t + .05, tutup(np.tanh(2 * coklat(d, b + 3, 700)) * lambat(d, b + 4, 12, .5, 1), .08, .5), .42 * v, 0, .15, 'gemuruh api')
def mobil_amblas(C, t, v=.9, p=0., b=1): C(t, gedebuk(b, 52, .24), v, p, .15, 'oven jatuh ke bagasi'); C(t, _bentur(b + 1, 170, 22, 36, .06, 1., .8), .8 * v, p, .15); C(t + .05, derit_baja(.9, b + 2, 46), .55 * v, p, .12, 'per berderit'); C(t + .28, gedebuk(b + 3, 70, .12), .45 * v, p, .1); bata_jatuh(C, t + .15, .16 * v, b + 4, 5)   # 011: oven bata jatuh ke bagasi, buntut mobil turun
def angka_uang(C, t, v=.3, p=-.3, b=1): C(t, denting(b, (2090, 4180, 6270), .10), v, p, .12, 'uang keluar'); C(t + .09, denting(b + 1, (2790, 5580), .22), .9 * v, p, .16); C(t, _bentur(b + 2, 900, 9, 12, .012, .7), .4 * v, p, .06)   # 011: angka uang di layar berkurang

# ---------- bengkel dan studio (014, 30 Des 2026) ----------
def gerinda(C, a, z, v=.45, p=0., b=1, tekan=None):  # 014: gerinda tangan memotong besi: motor melengking, piringan menggigit, percikan berhamburan; tekan = [(mulai, selesai)] detik piringan menempel di besi
    d = z - a; t = T(d); tekan = [(a + .35, z - .35)] if tekan is None else tekan; m = np.zeros(N(d))
    for q, r in tekan: m[N(max(0, q - a)):N(max(0, r - a))] = 1
    w = N(.05); m = np.convolve(m, np.hanning(w) / np.hanning(w).sum(), 'same'); naik = np.clip(t / .30, 0, 1) ** .6 * np.clip((d - t) / .30, 0, 1) ** .5; f = 410 * (.25 + .75 * naik) * (1 - .17 * m * lambat(d, b, 6, .6, 1)); f = np.maximum(20, f)
    motor = np.tanh(1.6 * sum(nada(f * k, fase=k) / k ** .8 for k in (1, 2, 3, 5, 7, 11))) * naik; gigit = saring(der(d, b + 1), 1700, 9500, 1) * (.65 + .35 * np.sin(TAU * np.cumsum(f * .25) / SR)) * lambat(d, b + 2, 24, .45, 1); badan = reso(der(d, b + 3), [640, 1130, 1980, 3150, 4700], 14) * lambat(d, b + 4, 17, .3, 1)
    C(a, tutup(norm(.30 * norm(motor) + m * (.62 * norm(gigit) + .55 * norm(badan))), .01, .04), v, p, .12, 'gerinda'); C(a, tutup(norm(saring(_butir(d, b + 5, 260, m), 2600, 12000, 1)), .01, .05), .34 * v, p * .5, .1, 'percikan')
    for i, (q, r) in enumerate(tekan): C(q, _bentur(b + 9 + i, 950, 9, 16, .02, 1.), .5 * v, p, .1)
def baut_karatan(C, t, v=.6, p=0., b=1, n=3):  # 014: baut karatan dipaksa: berderit tersangkut-sangkut, KRAK, lalu berputar lepas dan jatuh berdenting
    for i in range(n): C(t + .42 * i, tutup(norm(_lekat(.30, b + i, 95 + 25 * i, _badan(b + 3, 430, 11, 24, .030), .5, .9)), .01, .04), (.45 + .15 * i) * v, p, .1, '' if i else 'baut karatan')
    k = t + .42 * n; C(k, _bentur(b + 20, 520, 14, 26, .045, 1., .6), v, p, .12, 'KRAK baut lepas'); [C(k + .16 + .085 * i, _geser_baut(b + 30 + i, .05), .26 * v, p, .06) for i in range(4)]
    C(k + .66, _pantul(b + 40, lambda s: _bentur(s, 1900, 5, 10, .05, .7, 0, .9), 4, .13, .62, .55), .42 * v, p + .1, .14, 'baut jatuh')
def bagasi_lepas(C, t, v=.75, p=0., b=1):  # 014: tutup bagasi terangkat utuh: seal lengket lepas, engsel berderit sebentar, pelat lebar bergoyang wob-wob
    C(t, tutup(norm(saring(_butir(.28, b, 900, np.linspace(.3, 1, N(.28))), 250, 4200, 1)), .01, .02), .40 * v, p, .08, 'karet pintu lepas'); C(t + .02, derit_engsel(.26, b + 1, 120), .55 * v, p, .1); C(t + .27, _bentur(b + 2, 190, 20, 34, .11, .9, .8), .85 * v, p, .16, 'tutup bagasi lepas')
    d = 1.5; u = T(d); f = 74 * (1 + .16 * np.sin(TAU * 3.1 * u) * np.exp(-u / .8)); pelat = sum(nada(f * k, fase=k * 1.3) / k ** .55 for k in (1, 2.31, 3.9, 5.2, 7.7, 11.3)) * (.35 + .65 * np.abs(np.sin(TAU * 3.1 * u))) * turun(d, .48, .03); C(t + .30, norm(saring(pelat, 60, 2600, 1)), .60 * v, p, .14, 'pelat bergoyang')
def ngiik_per(C, t, v=.6, p=0., b=1, d=.75, lepas=.55):  # 014: NGIIK: per tua ditekan (nada naik), ditahan sebentar, lalu kembali (nada turun dan lebih pelan); d = lama menekan
    for i, (s, L, f0, f1, k) in enumerate(((0, d, 330, 760, 1.), (d + .18, lepas, 640, 300, .6))):
        u = T(L) / L; f = f0 * (f1 / f0) ** (u ** .8) * (1 + .035 * lambat(L, b + i, 14, -1, 1)); s1 = np.tanh(1.8 * sum(nada(f * h, fase=h) / h ** .9 for h in (1, 2, 3, 4, 6))) * (.35 + .65 * lambat(L, b + 5 + i, 34, 0, 1)); s2 = _lekat(L, b + 9 + i, 58, _badan(b + 3, 260, 12, 26, .05), .4, .6)
        C(t + s, tutup(norm(.75 * norm(saring(s1, 280, 4800, 1)) + .5 * s2) * np.sin(PI_ * np.clip(u, 0, 1) ** .7) ** .5, .03, .06), k * v, p, .12, '' if i else 'NGIIK per tua')
    C(t + d + .02, gedebuk(b + 20, 92, .05), .30 * v, p, .08)
def dongkrak_pompa(C, t, v=.5, p=0., b=1, n=4, jeda=.46):  # 014: dongkrak buaya dipompa: tuas berdecit turun, klek katup, minyak terdorong, beban naik sedikit; jeda = detik antar pompa
    for i in range(n):
        q = t + jeda * i; r = 1 + .04 * i; C(q, derit_engsel(.15, b + i, 210 * r), .45 * v, p, .08, '' if i else 'dongkrak dipompa'); C(q + .04, tutup(saring(der(.17, b + 20 + i), 260 * r, 1500 * r, 1) * np.hanning(N(.17)), .01, .02) * 1.2, .35 * v, p, .06)
        C(q + .19, _bentur(b + 40 + i, 300 * r, 15, 26, .035, .9, .5), .85 * v, p, .1); C(q + .22, _lekat(.16, b + 60 + i, 38, _badan(b + 5, 130, 16, 26, .06), .4, .5), .28 * v, p, .1); C(q + .19 + jeda * .5, _bentur(b + 80 + i, 720, 8, 14, .014, .7), .30 * v, p, .08)
def roda_lepas(C, t, v=.7, p=0., b=1):  # 014: roda dicopot: pelek bergeser dari tromol, ban jatuh berat dan memantul dua kali, dop bergetar
    C(t, seret(.36, b, 'logam', .6) * np.linspace(.4, 1, N(.36)), .75 * v, p, .08, 'roda ditarik'); C(t + .35, _bentur(b + 1, 240, 17, 28, .06, .8, .4), .55 * v, p, .1)
    for i, (s, k) in enumerate(((.72, 1.), (1.06, .5), (1.26, .24))): C(t + s, gedebuk(b + 3 + i, 78 + 10 * i, .085), k * v, p, .12, '' if i else 'ban jatuh'); C(t + s, tutup(saring(der(.12, b + 8 + i), 180, 900, 1) * turun(.12, .03, .002), .001, .03), 1.4 * k * v, p, .1); C(t + s + .004, _bentur(b + 12 + i, 330, 12, 22, .07, .6), .26 * k * v, p, .12)
def rantai_tegang(C, t, v=.6, p=0., b=1, d=1.5):  # 014: rantai derek menegang: mata rantai bergemerincing makin rapat, KLANG kencang, lalu mengerang menahan beban; d = detik sampai kencang
    g = rg(b); s = 0.; i = 0
    while s < d - .05: C(t + s, _bentur(b * 7 + i, 900 + 700 * g.random(), 8, 14, .03, .7, 0, .8), (.22 + .35 * s / d) * v * (.7 + .5 * g.random()), p + .2 * (g.random() - .5), .1, '' if i else 'rantai derek'); s += (.15 - .10 * s / d) * (.7 + .6 * g.random()); i += 1
    C(t + d, _bentur(b + 50, 230, 18, 32, .13, 1., .7), v, p, .2, 'rantai kencang'); C(t + d + .08, derit_baja(1.3, b + 51, 27), .85 * v, p, .16, 'derek menahan beban')
def oven_mendarat(C, t, v=.95, p=0., b=1):  # 014: oven 270 kilo turun ke rangka: besi bertemu besi, buntut mobil amblas, per tebal mengerang, memantul sekali, berhenti
    C(t, _bentur(b, 150, 22, 38, .09, 1., .9), .75 * v, p, .16, 'oven menyentuh rangka'); C(t + .02, gedebuk(b + 1, 46, .22), v, p, .16, 'OVEN MENDARAT'); C(t + .05, _lekat(.62, b + 2, np.linspace(78, 34, N(.62)), _badan(b + 3, 120, 18, 34, .10), .3, .5), .60 * v, p, .12, 'buntut amblas')
    C(t + .62, _lekat(.34, b + 4, np.linspace(40, 70, N(.34)), _badan(b + 3, 130, 18, 30, .08), .3, .5), .32 * v, p, .1, 'memantul'); C(t + .98, gedebuk(b + 5, 62, .12), .48 * v, p, .12); C(t + 1.0, derit_baja(.7, b + 6, 30), .34 * v, p, .12, 'diam'); [C(t + .10 + .07 * i, _bentur(b + 10 + i, 620 + 90 * i, 9, 14, .03, .5), .16 * v, p + (-.2, .2)[i % 2], .1) for i in range(5)]
def kunci_momen(C, t, v=.6, p=0., b=1, n=7, d=.62):  # 014: kunci momen: gigi berderik sebentar, seret mengencang, KLIK tegas; t = detik KLIK-nya, derik mulai d detik sebelumnya
    [C(t - d + .055 * i, _bentur(b + i, 1500, 7, 12, .010, .8), .26 * v, p, .06, '' if i else 'gigi kunci') for i in range(n)]; L = d - .055 * n; C(t - L, _lekat(L - .01, b + 20, np.linspace(45, 95, N(L - .01)), _badan(b + 21, 380, 10, 20, .02), .2, .1), .22 * v, p, .06)
    C(t, _bentur(b + 30, 840, 13, 26, .030, 1., .45), v, p, .13, 'KLIK kunci momen'); C(t + .028, _bentur(b + 31, 1350, 9, 16, .022, 1.), .55 * v, p, .12)
def semprot_botol(C, t, v=.35, p=0., b=1, n=3, jeda=.42):  # 014: botol semprot: pelatuk plastik, kabut air, pelatuk kembali
    for i in range(n): q = t + jeda * i; C(q, _bentur(b + i, 620, 8, 12, .008, .5, .1), .45 * v, p, .05, '' if i else 'semprot sabun'); e = np.interp(T(.21), [0, .025, .12, .21], [0, 1, .7, 0]); C(q + .02, norm(saring(der(.21, b + 20 + i), 1900, 10500, 1) + .35 * saring(_butir(.21, b + 30 + i, 900), 1200, 5000, 1)) * e, .85 * v, p, .06); C(q + .25, _bentur(b + 40 + i, 900, 7, 10, .007, .4), .28 * v, p, .05)
def pemantik(C, t, v=.55, p=0., b=1, n=1, jeda=.34):  # 014: tombol pemantik gas: per ditekan, KLIK, percik listrik kecil; n kali
    for i in range(n): q = t + jeda * i; C(q - .07, _geser_baut(b + i, .05), .20 * v, p, .05); C(q, _bentur(b + 10 + i, 1150, 10, 18, .014, 1., .3), v, p, .14, '' if i else 'klik pemantik'); C(q + .006, tutup(norm(saring(der(.035, b + 20 + i), 3500, 14000, 1)) * turun(.035, .006, .0003), .0002, .01), .5 * v, p, .12)
def kamera_cctv(C, a, z, v=.16, p=0., b=1, geser=True):  # 014: gambar CCTV: dengung listrik dan desis tipis, klik pindah gambar di awal; geser = motor kecil kameranya berputar
    d = z - a; C(a, tutup(norm(np.tanh(1.4 * sum(nada(120 * k, d) / k ** .9 for k in (1, 2, 3, 4, 6, 9))) + .35 * saring(der(d, b), 1200, 6500, 1)), .02, .04), v, p, .02, 'dengung CCTV'); C(a, _bentur(b + 1, 1700, 6, 10, .008, .9), 1.6 * v, p, .03, 'klik CCTV')
    if geser and d > .9: L = min(1.2, d - .4); u = T(L) / L; f = 345 * np.minimum(1, np.minimum(u, 1 - u) * 9 + .35); C(a + .25, tutup(norm(sum(nada(f * k, fase=k) / k for k in (1, 2, 3, 5)) + .3 * saring(der(L, b + 2), 900, 4000, 1) * (.5 + .5 * np.sin(TAU * np.cumsum(f * .2) / SR))), .04, .05), .75 * v, p, .04, 'motor kamera')
# ---------- musik (014) ----------
def ketukan_montase(a, z, laju=150.):  # 014: jarak satu ketuk (detik) dan daftar detik tiap ketuk musik_montase, untuk memotong gambar tepat di ketukan
    bar = max(2, round((z - a) * laju / 240)); q = (z - a) / (bar * 4); return q, [a + q * i for i in range(bar * 4 + 1)]
def _senar(f, d, b):  # senar gitar dipetik (Karplus-Strong)
    from scipy.signal import lfilter
    m = max(2, int(round(SR / f))); x = np.zeros(N(d)); k = min(m, len(x)); x[:k] = saring(rg(b).standard_normal(m), None, 5200, 1)[:k]; c = np.zeros(m + 2); c[0] = 1; c[m] = -.498; c[m + 1] = -.498; return lfilter([1.], c, x)
def musik_montase(C, a, z, v=.5, b=1, laju=150.):  # 014: musik montase: tendangan drum, bas kasar, gitar bertumpuk, dan besi bengkel sebagai ketukan; makin penuh, isian sebelum akhir, pukulan penutup tepat di z. Karangan sendiri, bebas hak cipta
    q, K = ketukan_montase(a, z, laju); bar = (len(K) - 1) // 4; s = q / 4; D = N(z - a + 1.6); lap = {k: np.zeros(D) for k in ('kick', 'snare', 'hat', 'besi', 'bas', 'gitL', 'gitR', 'naik')}
    def ta(k, t, y, g=1.): i = N(t) if t > 0 else 0; y = y[:max(0, D - i)]; lap[k][i:i + len(y)] += y * g
    tt = T(.32); kick = norm(np.tanh(2.2 * np.sin(TAU * np.cumsum(47 + 150 * np.exp(-tt / .022)) / SR) * np.exp(-tt / .11)) + .25 * saring(der(.32, b), 1800, 7000, 1) * np.exp(-tt / .004))
    sn = [norm(.55 * (nada(190, .3) + .6 * nada(287, .3)) * turun(.3, .05, .001) + saring(der(.3, b + 1 + i), 900, 9000, 1) * turun(.3, .085, .001)) for i in range(4)]; hat = [norm(saring(der(.09, b + 9 + i), 7000, 16000, 1) * turun(.09, .016 + .02 * (i == 3), .0005)) for i in range(4)]
    besi = [_bentur(b + 20 + i, f, 9, 18, .05, 1., .2) for i, f in enumerate((640, 860, 720, 1180))]; E1 = 41.2; AKOR = (0, 0, 3, 5, 0, 0, 7, 5); RIF = {0: 0, 3: 0, 6: 12, 8: 0, 10: 3, 11: 0, 14: 10}
    for m in range(bar):
        o = m * 4 * q; akhir = m == bar - 1; ramai = m >= 2; penuh = m >= bar // 2; r = AKOR[m % 8]
        for i in range(16):
            t = o + i * s
            if i in ((0, 4, 8, 12) if not penuh else (0, 3, 4, 8, 11, 12)) and not (akhir and i >= 8): ta('kick', t, kick, 1. if i % 4 == 0 else .7)
            if ramai and i in (4, 12) and not (akhir and i >= 8): ta('snare', t, sn[i // 4 % 4])
            if akhir and i >= 8: ta('snare', t, sn[i % 4], .45 + .07 * (i - 8)); ta('besi', t, besi[i % 4], .4 + .05 * (i - 8))
            if ramai: ta('hat', t, hat[3 if i % 4 == 2 else i % 3], (.55, .25, .8, .3)[i % 4])
            if i in ((2, 7, 10, 15) if m % 2 else (2, 6, 10)): ta('besi', t, besi[(i + m) % 4], .8 if i % 4 == 2 else .45)
            if i in RIF: L = s * 1.9; f = E1 * 2 ** ((r + RIF[i]) / 12); y = np.tanh(2.4 * (nada(f, L) + .6 * nada(2 * f, L) + .45 * nada(3 * f, L) + .2 * nada(5 * f, L))) * turun(L, .16, .003); ta('bas', t, tutup(y, .002, .015))
        if ramai:
            for i, L in (((0, 2.8), (3, 2.8), (6, 1.8), (8, 5.5), (14, 1.8)) if penuh else ((0, 7.), (8, 3.), (11, 4.))):
                for k, j in (('gitL', 0), ('gitR', 50)):
                    n = L * s; x = sum(_senar(E1 * 2 * 2 ** ((r + h) / 12) * (1 + .0015 * (j > 0)), n, b + m * 31 + i + h + j) for h in (0, 7, 12)); ta(k, o + i * s, tutup(saring(np.tanh(9 * norm(saring(x, 90))), 110, 4300, 1), .002, .03))
    e = z - a; L = min(2 * q * 4, e); ta('naik', e - L, tutup(norm(saring(der(L, b + 60), 1200, 9000, 1) * np.linspace(0, 1, N(L)) ** 2.5), .01, .01))
    ta('kick', e, kick, 1.2); ta('snare', e, sn[0]); ta('besi', e, _bentur(b + 70, 210, 20, 36, .22, 1., .8), 1.2); f = E1; y = sum(_senar(E1 * 2 * 2 ** (h / 12), 1.5, b + 71 + h) for h in (0, 7, 12)); y = tutup(saring(np.tanh(9 * norm(y)), 110, 4300, 1) * np.exp(-T(1.5) / .5), .002, .3); ta('gitL', e, y); ta('gitR', e, y); ta('bas', e, np.tanh(2 * nada(f, 1.) + nada(2 * f, 1.)) * turun(1., .3, .003))
    pompa_ = np.ones(D)   # bas dan gitar menunduk sekejap tiap tendangan, supaya ketukannya menonjol
    for t in K: i = N(t - a) if t > a else 0; w = np.linspace(.35, 1, N(.12))[:D - i]; pompa_[i:i + len(w)] = np.minimum(pompa_[i:i + len(w)], w)
    for k, g, p in (('kick', .60, 0), ('snare', .72, .05), ('hat', .30, .3), ('besi', .50, -.3), ('bas', .26, 0), ('gitL', .34, -.7), ('gitR', .34, .7), ('naik', .26, 0)): C(a, lap[k] * (pompa_ if k in ('bas', 'gitL', 'gitR') else 1), g * v, p, .05 if k in ('kick', 'bas') else .09, 'musik montase' if k == 'kick' else '')
