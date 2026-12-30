"""Pustaka musik per suasana (tegang, menunggu, menang, kalah, haru, kilas balik, misteri, harapan) dan 3 musik bengkel (pembuka, jail, uang) dari alat musik sungguhan, panjangnya bisa diatur.
   Disalin dari YT-Ronaldo resep/musik.py (f744c69, disetujui user 27 Des 2026); not dan susunannya tidak diubah. Not karangan sendiri; alatnya SoundFont MuseScore (lisensi MIT).
   Pasang sekali: apt-get install -y fluidsynth musescore-general-soundfont-lossless
     import musik; C(12.0, musik.untuk_campur('haru', 20), .5)   # di sfx.py episode: mono 24/44/48 kHz mengikuti suara.SR
     x = musik.potong('haru', 20, kunci_nada=57, keras=0)         # array stereo 48 kHz, masuk dan keluar pelan
     python3 motion/kit/musik.py pratinjau motion/musik           # satu mp3 12 detik per potongan
   Musik bengkel dibuat 30 Des 2026 untuk Bolt by Midnight: mulai langsung di ketukan dan ditutup satu pukulan, jadi tidak perlu dipudarkan.
   Satu video pakai satu nada dasar (kunci_nada sama). Ketukan montase bengkel: racikan.musik_montase."""
import os, sys, subprocess, numpy as np
from scipy.signal import fftconvolve, butter, sosfilt
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from orkes import Orkes, SR

# nama: (keterangan, tempo ketuk per menit, alat, minor?)
POTONGAN = {
    'tegang':   dict(nama='Tegang', ket='Cello rendah berdenyut pelan, biola tinggi menahan nada, timpani lembut tiap dua birama. Detik-detik penentuan, laga malam', tempo=60, alat=['cello', 'biola', 'timpani'], minor=True),
    'menunggu': dict(nama='Menunggu hasil', ket='Satu nada piano berulang seperti jam, gesek panjang di bawahnya. Menunggu keputusan, pengumuman, adu penalti', tempo=50, alat=['piano', 'biola2', 'cello'], minor=True),
    'menang':   dict(nama='Menang', ket='Akor gesek naik ke nada mayor, piano membawa tema, timpani menggulung pelan. Gol, juara, akhirnya berhasil', tempo=72, alat=['biola', 'viola', 'piano', 'timpani'], minor=False),
    'kalah':    dict(nama='Kalah', ket='Piano minor jarang dan cello turun panjang. Kalah, dicadangkan, cedera', tempo=52, alat=['piano', 'cello'], minor=True),
    'haru':     dict(nama='Haru', ket='Piano berpetik pelan dan biola sendirian membawa tema. Keluarga, pelukan, terima kasih', tempo=56, alat=['piano', 'biolaSendiri', 'cello'], minor=False),
    'kilas-balik': dict(nama='Kilas balik', ket='Harpa berpetik dan piano tinggi yang samar seperti ingatan. Masa kecil, kenangan', tempo=64, alat=['harpa', 'pianoTerang', 'viola'], minor=False),
    'misteri':  dict(nama='Misteri dan rumor', ket='Gesek bergetar di akor yang belum selesai, nada piano rendah sesekali. Kabar yang belum pasti, rapat tertutup', tempo=54, alat=['getar', 'piano', 'harpa'], minor=True),
    'harapan':  dict(nama='Harapan', ket='Piano berpetik mayor dan gesek yang pelan naik. Pagi baru, kesempatan kedua, mulai lagi', tempo=66, alat=['piano', 'viola', 'biola2'], minor=False),
}
POTONGAN.update({
    'pembuka':  dict(nama='Pembuka acara', ket='Riff gitar blues-rock, bas, drum, dan organ, dibuka pukulan drum dan ditutup satu hentakan. Judul acara, mobil masuk garasi', tempo=116, alat=['gitarKotor', 'gitarRedam', 'basJari', 'organ', 'drum'], minor=True, band=True),
    'jail':     dict(nama='Lucu dan jail', ket='Bas besar berjalan, senar dipetik mengendap-endap, klarinet dan fagot saling sahut. Ide konyol, Dex berulah', tempo=108, alat=['basBesar', 'petik', 'klarinet', 'fagot', 'drum'], minor=True, band=True),
    'uang':     dict(nama='Uang dan tawar-menawar', ket='Funk santai: gitar bersih memotong ketukan, bas, piano listrik, tiup logam pendek. Marv berjualan, hitung biaya, roda bonus', tempo=98, alat=['gitarBersih', 'basJari', 'pianoListrik', 'tiupBand', 'drum'], minor=True, band=True),
})
# resep/suasana.js → potongan
SUASANA = {'pagi': 'harapan', 'siang': 'harapan', 'sore': 'haru', 'senja': 'kalah', 'malam': 'misteri', 'lampu-stadion': 'tegang', 'hujan-stadion': 'kalah', 'kabut-pagi': 'misteri',
           'salju': 'menunggu', 'keluarga': 'haru', 'dibuang': 'kalah', 'ruang-ganti': 'menunggu', 'laga': 'tegang', 'kantor': 'misteri', 'kilas-balik': 'kilas-balik'}
# letak kiri-kanan dan besar tiap alat dalam campuran
PAN = dict(piano=-.15, pianoTerang=.2, biola=-.45, biola2=-.35, viola=.35, cello=.3, bas=.1, harpa=-.3, tiup=.1, timpani=0., getar=.15, biolaSendiri=-.1, paduan=0.)
PAN.update(drum=0., gitarKotor=-.35, gitarRedam=.4, gitarBersih=.4, basJari=0., basBesar=0., organ=.25, pianoListrik=-.35, petik=-.3, klarinet=.3, fagot=-.15, trompetRedam=.2, tiupBand=.15)
BESAR = dict(piano=1., pianoTerang=.8, biola=.6, biola2=.6, viola=.65, cello=.8, bas=.7, harpa=.85, timpani=.5, getar=.45, biolaSendiri=.75)
BESAR.update(drum=.85, gitarKotor=1.25, gitarRedam=1.1, gitarBersih=.9, basJari=.42, basBesar=.36, organ=1.3, pianoListrik=.8, petik=1.3, klarinet=1.5, fagot=1.2, tiupBand=.8)   # bas ditahan supaya gitar dan melodi tetap terdengar di speaker HP

MAYOR, MINOR = [0, 2, 4, 5, 7, 9, 11], [0, 2, 3, 5, 7, 8, 10]
def _nada(akar, tangga, deg, okt=0):   # deg = tingkat tangga nada (0 = do), boleh lebih dari 6 atau negatif
    return akar + tangga[deg % 7] + 12 * (deg // 7 + okt)
def _akor(akar, tangga, deg, n=3, okt=0): return [_nada(akar, tangga, deg + 2 * i, okt) for i in range(n)]
def _halus(a, b, t): u = np.clip((t - a) / (b - a), 0, 1); return u * u * (3 - 2 * u)

def _gema(x, detik=2.2, basah=.28):
    n = int(detik * SR); t = np.arange(n) / SR; r = np.random.default_rng(11); I = r.standard_normal((n, 2)) * np.exp(-6.9 * t / detik)[:, None] * _halus(0, .03, t)[:, None]
    I = sosfilt(butter(2, 5200, 'low', fs=SR, output='sos'), I, axis=0); I /= np.sqrt((I ** 2).sum(0))
    w = np.stack([fftconvolve(x[:, i], I[:, i])[:len(x)] for i in range(2)], 1); return x * (1 - basah) + w * basah * 1.6

def _susun(nama, detik, akar, rng):
    p = POTONGAN[nama]; tg = MINOR if p['minor'] else MAYOR; k = 60 / p['tempo']; bir = 4 * k; O = Orkes(detik + 4); main = O.main
    jam = lambda: rng.normal(0, .01)
    def ulang(siklus, f):   # f(t0, ke) mengisi satu siklus; diulang sampai akhir
        t, i = 0., 0
        while t < detik: f(t, i); t += siklus; i += 1
    if nama == 'tegang':
        prog = [0, 0, 5, 4]   # i i VI v
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; r = _nada(akar, tg, d, -2)
                for e in range(8): main('cello', t + e * k / 2 + jam(), r if e % 4 else r, k * .42, 40 + (8 if e % 4 == 0 else 0))
                if b % 2 == 0: main('timpani', t + jam(), _nada(akar, tg, 0, -2), k, 34)
            main('biola', t0 + .05, [_nada(akar, tg, 4, 1), _nada(akar, tg, 5, 1)][i % 2], 4 * bir - .2, 46)
        ulang(4 * bir, f); O.napas('biola', [(0, .25), (detik * .5, .45), (detik, .35)]); O.napas('cello', [(0, .5), (detik, .55)])
    elif nama == 'menunggu':
        prog = [0, 5, 3, 4]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir
                for e in range(4): main('piano', t + e * k + jam(), _nada(akar, tg, 4, 1), k * .9, 30 + (6 if e == 0 else 0))
                main('biola2', t + .02, _akor(akar, tg, d, 3, 0), bir * .98, 40); main('cello', t, _nada(akar, tg, d, -2), bir * .98, 36)
        ulang(4 * bir, f); O.napas('biola2', [(0, .2), (detik, .4)]); O.napas('cello', [(0, .3), (detik, .4)])
    elif nama == 'menang':
        prog = [0, 4, 5, 3]   # I V vi IV
        tema = [(4, 1), (5, 1), (6, 2), (4, 2), (7, 3), (6, 1), (4, 4), (2, 2)]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; main('viola', t + .02, _akor(akar, tg, d, 3, 0), bir * .98, 46); main('biola', t + .03, [_nada(akar, tg, d + 4, 1)], bir * .98, 42)
                main('piano', t + jam(), _nada(akar, tg, d, -1), bir * .9, 42)
            if i % 2 == 0: main('timpani', t0, _nada(akar, tg, 0, -2), k * 2, 30)
            t = t0
            for d, l in tema: main('piano', t + jam(), _nada(akar, tg, d, 1), l * k * 1.02, 50); t += l * k
        ulang(4 * bir, f); O.napas('viola', [(0, .3), (detik, .6)]); O.napas('biola', [(0, .2), (detik, .55)])
    elif nama == 'kalah':
        prog = [0, 5, 3, 4]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; c = _akor(akar, tg, d, 3, -1)
                for e, m in enumerate([c[0], c[2], c[1], c[2]]): main('piano', t + e * k + jam(), m, k * 1.6, 34 - 3 * (e % 2))
                main('cello', t, _nada(akar, tg, [0, -1, -2, -3][b], -2), bir * .99, 38)
        ulang(4 * bir, f); O.pedal('piano', 0, detik + 4); O.napas('cello', [(0, .35), (detik, .45)])
    elif nama == 'haru':
        prog = [5, 3, 0, 4]   # vi IV I V
        tema = [(2, 2), (4, 1), (2, 1), (1, 2), (0, 2), (5, 3), (4, 1), (2, 4)]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; c = _akor(akar, tg, d, 3, -1)
                for e, m in enumerate([c[0], c[1], c[2], c[1] + 12, c[2], c[1]]): main('piano', t + e * k * 2 / 3 + jam(), m, k * 1.4, 30 + (5 if e == 0 else 0))
                main('cello', t, _nada(akar, tg, d, -2), bir * .99, 30)
            # biola masuk pelan: di siklus pertama baru separuh tema mulai birama ketiga, sesudahnya penuh (temanya tumbuh, bukan langsung penuh)
            t = t0 + (2 * bir if i == 0 else 0)
            for d, l in (tema[:4] if i == 0 else tema): main('biolaSendiri', t + jam(), _nada(akar, tg, d, 1), l * k * 1.03, 40 if i == 0 else 44); t += l * k
        ulang(4 * bir, f); O.pedal('piano', 0, detik + 4); O.napas('biolaSendiri', [(0, .4), (detik, .5)]); O.napas('cello', [(0, .25), (detik, .3)])
    elif nama == 'kilas-balik':
        prog = [0, 3, 5, 3]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; c = _akor(akar, tg, d, 4, 0)   # akor bertujuh: lebih samar
                for e, m in enumerate(c + [c[2] + 12, c[1] + 12]): main('harpa', t + e * k / 2 + jam(), m, k * 2.5, 40 - 2 * e)
                if b % 2 == 0: main('pianoTerang', t + k * 2 + jam(), _nada(akar, tg, d + 4, 1), k * 3, 40)
                main('viola', t, _nada(akar, tg, d, -1), bir * .98, 36)
        ulang(4 * bir, f); O.napas('viola', [(0, .2), (detik, .3)])
    elif nama == 'misteri':
        def f(t0, i):
            for b, d in enumerate([0, 5, 1, 4]):
                t = t0 + b * bir; c = [_nada(akar, tg, d, 0), _nada(akar, tg, d + 2, 0), _nada(akar, tg, d + 3, 0)]   # akor tanpa penyelesaian
                main('getar', t + .03, c, bir * .98, 38)
                if b % 2 == 1: main('piano', t + k * 1.5 + jam(), _nada(akar, tg, d, -2), k * 3, 34)
                main('harpa', t + k * 3 + jam(), _nada(akar, tg, d + 6, 1), k * 2, 32)
        ulang(4 * bir, f); O.napas('getar', [(0, .2), (detik * .5, .35), (detik, .25)])
    elif nama == 'harapan':
        prog = [0, 4, 5, 3]
        def f(t0, i):
            for b, d in enumerate(prog):
                t = t0 + b * bir; c = _akor(akar, tg, d, 3, 0)
                for e, m in enumerate([c[0] - 12, c[2] - 12, c[0], c[1], c[2], c[1], c[0], c[2] - 12]): main('piano', t + e * k / 2 + jam(), m, k * .9, 34 + (6 if e == 0 else 0))
                main('viola', t + .02, c[1], bir * .98, 34)
                if i >= 1: main('biola2', t + .03, c[2] + 12, bir * .98, 32)
        ulang(4 * bir, f); O.pedal('piano', 0, detik + 4); O.napas('viola', [(0, .25), (detik, .45)]); O.napas('biola2', [(0, .2), (detik, .45)])
    return O

def _susun_band(nama, detik, akar, rng):
    """Musik bengkel: semua not di petak ketukan, berhenti tepat di birama terakhir yang muat lalu satu pukulan penutup."""
    k = 60 / POTONGAN[nama]['tempo']; bir = 4 * k; O = Orkes(detik + 4); nb = max(1, int((detik - 1.3) / bir)); tutup = nb * bir
    r = lambda a=3: float(rng.normal(0, a)); g = lambda: float(rng.normal(0, .004))
    def M(alat, t, nada, lama, keras):
        if t < tutup - .02: O.main(alat, max(0, t + g()), nada, min(lama, max(.05, tutup - t - .02)), keras + r())
    D = lambda t, n, v: M('drum', t, n, .1, v); e = k / 4
    if nama == 'pembuka':   # i pentatonis: riff dua birama, birama 3-4 naik ke bVII dan IV
        A = akar - 12; riff = [(0, 0, 3), (4, 0, 1), (6, 3, 2), (8, 5, 2), (10, 6, 1), (11, 5, 1), (12, 3, 2), (14, 0, 2)]; jawab = [(0, 0, 3), (4, 0, 1), (6, 3, 2), (8, 5, 2), (10, 7, 2), (12, 10, 3), (15, 7, 1)]
        for b in range(nb):
            t = b * bir; ujung = b == nb - 1; q = b % 4; geser = [0, 0, -2, 5][q] if b >= 2 else 0
            if b == 0 and nb > 2:   # pukulan pembuka: snare dan tom turun
                for i, n in enumerate([38, 38, 48, 48, 47, 47, 45, 41]): D(t + bir / 2 + i * e, n, 78 + 5 * i)
                D(t, 49, 100); D(t, 36, 110); M('gitarKotor', t, [A, A + 7, A + 12], bir * .48, 92); M('basJari', t, A - 12, bir * .48, 100); continue
            for s, d, l in (jawab if q == 1 else riff):
                n = A + d + geser; M('gitarKotor', t + s * e, [n, n + 7], l * e * .85, 88 if s % 4 == 0 else 78); M('basJari', t + s * e, n - 12, l * e * .9, 98 if s % 4 == 0 else 86)
            for s in range(0, 16, 2): M('gitarRedam', t + s * e, A + 12 + geser, e * .8, 70 if s % 4 else 82)
            if b >= 4 or nb <= 4: M('organ', t, [A + 12 + geser, A + 19 + geser, A + 22 + geser], bir * .95, 62)
            for s in range(0, 16, 2): D(t + s * e, 42 if s != 14 or q != 3 else 46, 74 if s % 4 == 0 else 58)
            for s in (0, 7, 8, 10) if q % 2 else (0, 6, 8): D(t + s * e, 36, 106 if s in (0, 8) else 90)
            D(t + 4 * e, 38, 104); D(t + 12 * e, 38, 106)
            if b % 4 == 1 and b > 1 or b == 1: D(t, 49, 96)
            if ujung:
                for i, n in enumerate([38, 48, 45, 41]): D(t + (12 + i) * e, n, 92 + 4 * i)
        O.main('gitarKotor', tutup, [A, A + 7, A + 12], 1.1, 104); O.main('basJari', tutup, A - 12, 1.1, 112); O.main('organ', tutup, [A + 12, A + 19, A + 24], 1.0, 78); D2 = [(36, 118), (49, 112), (38, 104)]
    elif nama == 'jail':   # ketukan berayun: not kedua tiap ketuk jatuh di 2/3
        A = akar - 12; ay = lambda i: (i // 2) * k + (k * 2 / 3 if i % 2 else 0); prog = [0, 0, 5, 7]
        jalan = {0: [0, 3, 7, 6], 5: [5, 8, 12, 10], 7: [7, 11, 14, 11]}
        lagu = [[(0, 12), (1, 15), (3, 12), (4, 18), (6, 17)], [(1, 15), (2, 12), (5, 11), (6, 12)], [(0, 17), (1, 20), (3, 17), (4, 23), (6, 24)], [(0, 19), (2, 23), (3, 22), (4, 21), (5, 20), (6, 19)]]
        for b in range(nb):
            t = b * bir; q = b % 4; p = prog[q]
            for i, d in enumerate(jalan[p]): M('basBesar', t + i * k, A - 12 + d, k * .8, 96 if i % 2 == 0 else 86)
            for i in range(1, 8, 2): M('petik', t + ay(i), [A + 12 + p, A + 15 + p if p != 7 else A + 23], k * .3, 74)
            if b >= 1 or nb <= 2:
                alat, okt = ('klarinet', 12) if (b // 4) % 2 == 0 or q < 2 else ('fagot', -12)
                for j, (i, d) in enumerate(lagu[q]): M(alat, t + ay(i), A + d + okt, k * (.32 if j < len(lagu[q]) - 1 else .8), 80 if i % 2 == 0 else 72)
            for i in (2, 6): D(t + ay(i), 37, 74)
            D(t, 36, 70); [D(t + ay(i), 42, 48 if i % 2 else 40) for i in (0, 2, 3, 4, 6, 7)]
            if q == 3: D(t + ay(6), 76, 88); D(t + ay(7), 77, 92)
        O.main('basBesar', tutup, A - 12, .5, 108); O.main('petik', tutup, [A + 12, A + 15, A + 19], .4, 100); O.main('klarinet', tutup, A + 24, .22, 92); O.main('fagot', tutup, A, .25, 96); D2 = [(36, 92), (76, 96), (55, 70)]
    else:   # uang: i7 dan IV7 (dorian), gitar memotong di not seperenambelas
        A = akar - 12; akor = [[12, 15, 19, 22], [12, 15, 19, 22], [17, 21, 24, 27], [17, 21, 24, 27]]
        bas = [[(0, 0, 3), (3, 0, 1), (6, 10, 1), (7, 12, 2), (10, 7, 2), (13, 10, 1), (14, 12, 2)], [(0, 0, 3), (3, 0, 1), (6, 3, 1), (7, 5, 2), (10, 7, 2), (14, 3, 1), (15, 4, 1)], [(0, 5, 3), (3, 5, 1), (6, 15, 1), (7, 17, 2), (10, 12, 2), (13, 15, 1), (14, 12, 2)], [(0, 5, 3), (3, 5, 1), (6, 9, 1), (7, 12, 2), (10, 10, 2), (12, 7, 1), (13, 5, 1), (14, 3, 2)]]
        for b in range(nb):
            t = b * bir; q = b % 4; c = akor[q]
            for s, d, l in bas[q]: M('basJari', t + s * e, A - 12 + d, l * e * .75, 102 if s == 0 else 88)
            for s in (2, 3, 6, 10, 11, 14): M('gitarBersih', t + s * e, [A + n for n in c[1:]], e * .55, 84 if s in (2, 6, 10, 14) else 64)
            if b >= 1: M('pianoListrik', t + (0 if q % 2 == 0 else 6) * e, [A + n for n in c], 5 * e, 66); M('pianoListrik', t + 11 * e, [A + n + 12 for n in c[1:3]], 2 * e, 56)
            if b >= 2 and q in (1, 3):
                for s, l in ((8, 1), (11, 1), (12, 2)): M('tiupBand', t + s * e, [A + n + 12 for n in c[:3]], l * e * .7, 92)
            for s in range(16): D(t + s * e, 46 if s == 14 and q % 2 else 42, 70 if s % 4 == 0 else 54 if s % 2 == 0 else 40)
            for s in (0, 3, 10): D(t + s * e, 36, 104 if s == 0 else 88)
            for s in (4, 12): D(t + s * e, 38, 98)
            D(t + 7 * e, 38, 34); D(t + 9 * e, 38, 34); [D(t + s * e, n, 62) for s, n in ((6, 63), (7, 63), (14, 64), (15, 64))]
            if b % 4 == 0: D(t, 49, 74)
        O.main('basJari', tutup, A - 12, .5, 112); O.main('gitarBersih', tutup, [A + 15, A + 19, A + 22], .3, 98); O.main('tiupBand', tutup, [A + 24, A + 27, A + 31], .4, 106); O.main('pianoListrik', tutup, [A + 12, A + 15, A + 19, A + 22], .9, 82); D2 = [(36, 112), (49, 92), (38, 98)]
    for n, v in D2: O.main('drum', tutup, n, .1, v)
    return O

def ketukan(nama, detik):
    """Musik bengkel: (jarak ketuk, [detik awal tiap birama], detik pukulan penutup) untuk memotong gambar tepat di ketukan."""
    k = 60 / POTONGAN[nama]['tempo']; nb = max(1, int((detik - 1.3) / (4 * k))); return k, [round(b * 4 * k, 3) for b in range(nb)], round(nb * 4 * k, 3)

def potong(nama, detik, kunci_nada=57, keras=0., benih=3):
    """Satu potongan musik `detik` detik → array stereo (n, 2) 48 kHz. kunci_nada = nada dasar MIDI (57 = A3); keras dalam dB (0 = keras baku, rata-rata ±-22 dBFS)."""
    if nama not in POTONGAN: raise KeyError(f'potongan tidak ada: {nama} (ada: {", ".join(POTONGAN)})')
    rng = np.random.default_rng(benih); band = POTONGAN[nama].get('band'); O = (_susun_band if band else _susun)(nama, detik, kunci_nada, rng); H = O.bunyi(ekor=3.); n = int(detik * SR); x = np.zeros((n, 2))
    for a, y in H.items():
        y = y[:n].mean(1); p = PAN.get(a, 0.); x += np.stack([y * np.sqrt(.5 * (1 - p)), y * np.sqrt(.5 * (1 + p))], 1) * 1.41 * BESAR.get(a, .7)
    if band: x = _gema(x, .9, .12); t = np.arange(n) / SR; x *= (1 - _halus(detik - .4, detik, t))[:, None]
    else: x = _gema(x); t = np.arange(n) / SR; x *= (_halus(0, min(1.5, detik * .2), t) * (1 - _halus(detik - min(2.5, detik * .3), detik, t)))[:, None]
    r = np.sqrt((x ** 2).mean()) + 1e-9; x *= 10 ** ((-22 + keras) / 20) / r; pk = np.abs(x).max()
    if pk > .89: x *= .89 / pk   # puncak di bawah -1 dBFS
    return x

def untuk_campur(nama, detik, **o):
    """Potongan mono di laju suara.SR, puncak 1, siap dipanggil lewat C(...) milik suara.Campur."""
    from math import gcd; from scipy.signal import resample_poly; import suara
    x = potong(nama, detik, **o).mean(1); g = gcd(SR, suara.SR); x = resample_poly(x, suara.SR // g, SR // g); return x / np.abs(x).max()

def untuk_suasana(kunci, detik, **o):
    """Potongan yang cocok untuk satu resep suasana (resep/suasana.js)."""
    if kunci not in SUASANA: raise KeyError(f'suasana tidak ada: {kunci} (ada: {", ".join(SUASANA)})')
    return potong(SUASANA[kunci], detik, **o)

def ukur(x):
    db = lambda v: 20 * np.log10(v + 1e-12); n = SR // 2; blok = [np.sqrt((x[i:i + n] ** 2).mean()) for i in range(0, len(x) - n, n)]
    return dict(puncak=round(db(np.abs(x).max()), 1), rata=round(db(np.sqrt((x ** 2).mean())), 1), hening=round(float(np.mean([db(b) < -50 for b in blok])), 2), potong=int((np.abs(x) >= .999).sum()))

if __name__ == '__main__':
    if len(sys.argv) >= 3 and sys.argv[1] == 'pratinjau':
        d = sys.argv[2]; os.makedirs(d, exist_ok=True); detik = float(sys.argv[3]) if len(sys.argv) > 3 else 12
        for k, p in POTONGAN.items():
            x = potong(k, detik); u = ukur(x); f = os.path.join(d, k + '.mp3')
            subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-b:a', '96k', f], input=x.astype('<f4').tobytes(), check=True)
            print(f"{k:12s} puncak {u['puncak']:6.1f} dB  rata {u['rata']:6.1f} dB  hening {u['hening']:.2f}  terpotong {u['potong']}  {os.path.getsize(f) // 1024} KB  {p['tempo']} ketuk/menit  {', '.join(p['alat'])}")
    else:
        for k, p in POTONGAN.items(): print(f"{k:12s} {p['nama']:18s} {p['tempo']:3d} ketuk/menit  {', '.join(p['alat']):30s} {p['ket']}")
        print('suasana → potongan:', ', '.join(f'{a}={b}' for a, b in SUASANA.items()))
