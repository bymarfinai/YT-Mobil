"""Twist lengan atas + corrective siku dan bahu. Disetujui user 1 Jan 2027 untuk 014. Dipasang per episode sesudah dirakit; belum masuk motion/kit/tentara.js supaya episode lain tidak ikut berubah.
Pakai (uji di salinan): python3 tools/tripo/sendi-lengan/pasang.py output/mf/<EP>/scene.html output/mf/<EP>/index.html
Fungsi SENDI(true/false) di sendi.js hanya pembanding lama/baru; buang waktu dipasang tetap."""
import pathlib, sys
kit = (pathlib.Path(__file__).parent / 'sendi.js').read_text()
def pasang(s):
    def satu(a,b):
        nonlocal s
        assert s.count(a)==1,(a,s.count(a)); s=s.replace(a,b)
    satu("function _paketTentara(id) {",kit+"function _paketTentara(id) {")
    satu("pg = _kulitPergelangan(d, inv, [gB, gP]);","pg = _kulitSendi(d, inv, [gB, gP], _kulitPergelangan(d, inv, [gB, gP]));")
    satu("total = nt + K.lengan.length * _PG.n,","total = nt + K.lengan.length * _PG.n + K.sendi.length * _SD.per,")
    satu("T.toArray(B, (nt + k * _PG.n + i) * 16); } });","T.toArray(B, (nt + k * _PG.n + i) * 16); } }); _matriksSendi(B, K, nt);")
    return s
if __name__=='__main__':
    for f in sys.argv[1:]: t=pasang(open(f).read()); open(f,'w').write(t)
