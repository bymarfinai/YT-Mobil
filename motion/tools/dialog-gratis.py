#!/usr/bin/env python3
"""Suara dialog gratis untuk Bolt by Midnight (Kokoro, jalan di mesin sendiri, tanpa kredit): tiap tokoh suaranya sendiri.
Pengganti vo-gratis.py + sejajar-vo.py untuk acara berdialog (YT-Perang memakai satu narator).
Siapkan sekali, DI LUAR repo:  motion/tools/siap-alat.sh --narator  lalu  ~/kokoro/v/bin/pip install pocketsphinx  (ffmpeg wajib ada)
Pakai (dari root repo):  ~/kokoro/v/bin/python motion/tools/dialog-gratis.py <EP> [--model ~/kokoro] [--jarak .35]
Baca   episodes/<EP>/dialog.txt   satu baris = satu kalimat: `<detik rencana> SIAPA: kalimat`  (baris berawalan # dilewati)
         detik rencana diambil dari kolom "Bagian · detik" naskah; kalau kalimat sebelumnya belum selesai, kalimat ini digeser mundur
         (sekurang-kurangnya --jarak detik sesudahnya) dan pergeserannya dicetak. Naskah tidak diubah alat ini.
       motion/suara-tokoh.json   SIAPA → {suara, laju, nada?, seru?, ucap?: {kata: IPA}}; tokoh yang tidak ada di sana = berhenti.
         suara = satu nama ("am_eric") atau campuran {"am_liam": .7, "bm_fable": .3}; nada = geser nada dalam semitone (−4..+4, durasi tetap);
         seru = true: titik di akhir kalimat dibaca sebagai tanda seru (hanya cara baca; subtitle dan words.json tetap ejaan naskah).
Tulis  episodes/<EP>/voice.mp3     semua kalimat di tempatnya, sela diisi hening; volume disamakan dengan vo-gratis.py (patokan 042)
       episodes/<EP>/words.json    [[kata, mulai, selesai], …] untuk kata-ep.py (subtitle); waktu kata dicocokkan per kalimat (pocketsphinx)
       episodes/<EP>/giliran.json  [{siapa, mulai, selesai, teks}, …]: siapa bicara kapan (mulut `lirik: 1`, kamera ke pembicara)
       episodes/<EP>/narasi.txt    semua kalimat berurutan, satu paragraf per kalimat (dibaca alat lain yang mengharapkan narator)
Kata yang tidak dikenal pocketsphinx dicetak; beri cara bacanya: --fonem "kata=F AA N EH M" (boleh berulang)."""
import argparse, json, os, re, subprocess, tempfile
import numpy as np, soundfile as sf
from kokoro_onnx import Kokoro
from pocketsphinx import Decoder
a = argparse.ArgumentParser(); a.add_argument('ep'); a.add_argument('--model', default='~/kokoro'); a.add_argument('--jarak', type=float, default=.35)
a.add_argument('--fonem', action='append', default=[]); o = a.parse_args()
D = f'episodes/{o.ep}'; ST = json.load(open('motion/suara-tokoh.json', encoding='utf8'))
B = []
for n, l in enumerate(open(f'{D}/dialog.txt', encoding='utf8'), 1):
    l = l.strip()
    if not l or l.startswith('#'): continue
    m = re.match(r'([\d.]+)\s+([A-Z][A-Z ]*?):\s*(.+)$', l); assert m, f'dialog.txt baris {n}: bentuknya "<detik> SIAPA: kalimat"'
    assert m[2] in ST, f'dialog.txt baris {n}: {m[2]} belum ada di motion/suara-tokoh.json'
    B.append((float(m[1]), m[2], m[3].strip()))
k = Kokoro(f'{os.path.expanduser(o.model)}/kokoro-v1.0.onnx', f'{os.path.expanduser(o.model)}/voices-v1.0.bin'); SR = 24000
dec = Decoder(samprate=16000, loglevel='FATAL', beam=1e-80, wbeam=1e-60, pbeam=1e-80)
for f in o.fonem:
    w, p = f.split('=', 1)
    if dec.lookup_word(w) is None: dec.add_word(w, p, True)
norm = lambda w: re.sub(r"[^a-z']", '', w.lower().replace('’', "'"))

def geser(x, n):   # nada naik/turun n semitone, panjang tetap (rubberband di ffmpeg)
    with tempfile.TemporaryDirectory() as t:
        sf.write(f'{t}/a.wav', x, SR); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{t}/a.wav', '-af', f'rubberband=pitch={2 ** (n / 12):.5f}:formant=preserved', f'{t}/b.wav'], check=True)
        return sf.read(f'{t}/b.wav', dtype='float32')[0]

def jajar(x, teks):   # waktu tiap kata satu kalimat (detik dari awal potongan)
    asli = teks.split(); nw = [norm(w) for w in asli]; pas = [(w, q) for w, q in zip(asli, nw) if q]
    asing = sorted({q for _, q in pas if dec.lookup_word(q) is None})
    if asing: raise SystemExit('kata tidak dikenal, beri cara bacanya dengan --fonem: ' + ', '.join(asing))
    with tempfile.TemporaryDirectory() as t:
        sf.write(f'{t}/a.wav', x, SR)
        raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', f'{t}/a.wav', '-ar', '16000', '-ac', '1', '-f', 's16le', '-'], capture_output=True, check=True).stdout
    dec.set_align_text(' '.join(q for _, q in pas)); dec.start_utt(); dec.process_raw(raw, full_utt=True); dec.end_utt()
    seg = [(re.sub(r'\(\d+\)', '', s.word), s.start_frame / 100, (s.end_frame + 1) / 100) for s in dec.seg() if s.word[0] not in '<[']
    if [s[0] for s in seg] == [q for _, q in pas][:-1]: w, x0, y = seg[-1]; m = x0 + (y - x0) * .55; seg[-1] = (w, x0, m); seg.append((pas[-1][1], m, y + .12))
    if [s[0] for s in seg] != [q for _, q in pas]: raise SystemExit(f'tidak cocok di "{teks}": {len(seg)} kata terdengar, {len(pas)} kata di naskah')
    return [[w, s[1], s[2]] for (w, _), s in zip(pas, seg)]

trek, kata, gil, ujung = [], [], [], 0.
for mulai, siapa, teks in B:
    s = ST[siapa]; baca = re.sub(r'\.(?=\s|$)', '!', teks) if s.get('seru') else teks; f = k.tokenizer.phonemize(baca, 'en-us')
    for w, ipa in (s.get('ucap') or {}).items():
        if w in teks: lama = k.tokenizer.phonemize(w, 'en-us').strip(); assert lama in f, f'{w}: {lama} tidak ada di {f}'; f = f.replace(lama, ipa)
    v = s['suara'] if isinstance(s['suara'], str) else sum(k.get_voice_style(n) * b for n, b in s['suara'].items()) / sum(s['suara'].values())
    x, sr = k.create(f, voice=v, speed=s.get('laju', 1.0), lang='en-us', is_phonemes=True); assert sr == SR
    if s.get('nada'): x = geser(x, s['nada'])
    x = np.trim_zeros(x)
    t0 = max(mulai, ujung + o.jarak if gil else mulai); d = len(x) / SR
    if t0 > mulai + .01: print(f'  geser {siapa} "{teks[:30]}": rencana {mulai:.2f} → {t0:.2f} (kalimat sebelumnya belum selesai)')
    trek.append((t0, x)); W = jajar(x, teks); kata += [[w, round(t0 + p, 3), round(t0 + q, 3)] for w, p, q in W]
    gil.append({'siapa': siapa.lower(), 'mulai': round(t0, 3), 'selesai': round(t0 + d, 3), 'teks': teks}); ujung = t0 + d
    print(f'{t0:6.2f}–{t0 + d:6.2f}  {siapa:<5} {teks}')
y = np.zeros(int((ujung + .3) * SR), dtype=np.float32)
for t0, x in trek: i = int(t0 * SR); y[i:i + len(x)] += x
with tempfile.TemporaryDirectory() as t:
    sf.write(f'{t}/v.wav', y, SR); e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f'{t}/v.wav', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    g = -19.3 - float(e.rsplit('I:', 1)[1].split('LUFS')[0])
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-i', f'{t}/v.wav', '-af', f'volume={g:.1f}dB,alimiter=limit=.68:attack=3:release=60:level=0', '-codec:a', 'libmp3lame', '-b:a', '160k', f'{D}/voice.mp3'], check=True)
json.dump(kata, open(f'{D}/words.json', 'w', encoding='utf8'), ensure_ascii=False)
json.dump(gil, open(f'{D}/giliran.json', 'w', encoding='utf8'), ensure_ascii=False, indent=1)
open(f'{D}/narasi.txt', 'w', encoding='utf8').write('\n\n'.join(b[2] for b in B) + '\n')
print(f'{D}/voice.mp3 {ujung + .3:.1f} dtk, {len(kata)} kata, {len(gil)} kalimat')
