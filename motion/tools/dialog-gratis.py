#!/usr/bin/env python3
"""Suara dialog gratis untuk Bolt by Midnight (Supertonic atau Kokoro, jalan di mesin sendiri, tanpa kredit): tiap tokoh suaranya sendiri.
Pengganti vo-gratis.py + sejajar-vo.py untuk acara berdialog (YT-Perang memakai satu narator).
Siapkan sekali, DI LUAR repo:  motion/tools/siap-suara.sh  (ffmpeg wajib ada)
Pakai (dari root repo):  ~/kokoro/v/bin/python motion/tools/dialog-gratis.py <EP> [--model ~/kokoro] [--jarak .35] [--ulang RICO,DEX]
         --ulang: hanya kalimat tokoh itu yang dibuat baru; yang lain memakai potongan terakhir di output/suara/<EP>/ (tidak di repo).
Baca   episodes/<EP>/dialog.txt   satu baris = satu kalimat: `<detik rencana> SIAPA: kalimat`  (baris berawalan # dilewati)
         detik rencana diambil dari kolom "Bagian · detik" naskah; kalau kalimat sebelumnya belum selesai, kalimat ini digeser mundur
         (sekurang-kurangnya --jarak detik sesudahnya) dan pergeserannya dicetak. Naskah tidak diubah alat ini.
       motion/suara-tokoh.json   SIAPA → {suara, laju, nada?, seru?, ucap?: {kata: IPA}}; tokoh yang tidak ada di sana = berhenti.
         mesin = "supertonic": suara = nomor suara bawaan (pria: 5–9). Hasilnya acak dan kadang menelan kata, jadi tiap kalimat dibuat berkali-kali,
           hanya yang semua katanya terdengar (Whisper) dan bisa dicocokkan waktunya yang dipakai; dari situ seru = yang naik-turunnya termasuk teratas, selain itu yang tengah.
           sela = jeda terpanjang di dalam kalimat (detik). seru = 1 atau 3: jumlah tanda seru yang dibacakan (3 lebih naik-turun tapi molor, imbangi dengan laju). Suara 9 bawaannya lembek walau disuruh berseru; 5 paling hidup.
         mesin = "elevenlabs": tidak dibuat di sini (kredit, izin user). Dibaca dari episodes/<EP>/rekaman/<nn>-<SIAPA>.mp3, satu berkas per kalimat,
           nn = urutan di dialog.txt mulai 00. Berkasnya belum ada = memakai setelan `cadangan` tokoh itu dan dicetak.
         tanpa mesin = Kokoro: suara = satu nama ("am_eric") atau campuran {"am_liam": .7, "bm_fable": .3}; nada = geser nada dalam semitone (−4..+4, durasi tetap);
         seru = true: titik di akhir kalimat dibaca sebagai tanda seru (hanya cara baca; subtitle dan words.json tetap ejaan naskah).
Tulis  episodes/<EP>/voice.mp3     semua kalimat di tempatnya, sela diisi hening; volume disamakan dengan vo-gratis.py (patokan 042)
       episodes/<EP>/words.json    [[kata, mulai, selesai], …] untuk kata-ep.py (subtitle); waktu kata dicocokkan per kalimat (pocketsphinx)
       episodes/<EP>/giliran.json  [{siapa, mulai, selesai, teks}, …]: siapa bicara kapan (mulut `lirik: 1`, kamera ke pembicara)
       episodes/<EP>/narasi.txt    semua kalimat berurutan, satu paragraf per kalimat (dibaca alat lain yang mengharapkan narator)
Kata yang tidak dikenal pocketsphinx dicetak; beri cara bacanya: --fonem "kata=F AA N EH M" (boleh berulang)."""
import argparse, glob, json, os, re, subprocess, tempfile, threading
from concurrent.futures import ThreadPoolExecutor
from functools import cache
import numpy as np, soundfile as sf
from scipy.signal import resample_poly
from pocketsphinx import Decoder
a = argparse.ArgumentParser(); a.add_argument('ep'); a.add_argument('--model', default='~/kokoro'); a.add_argument('--jarak', type=float, default=.35)
a.add_argument('--ulang', default=''); a.add_argument('--sherpa', default='~/sherpa'); a.add_argument('--fonem', action='append', default=[]); o = a.parse_args()
D = f'episodes/{o.ep}'; ST = json.load(open('motion/suara-tokoh.json', encoding='utf8'))
B = []
for n, l in enumerate(open(f'{D}/dialog.txt', encoding='utf8'), 1):
    l = l.strip()
    if not l or l.startswith('#'): continue
    m = re.match(r'([\d.]+)\s+([A-Z][A-Z ]*?):\s*(.+)$', l); assert m, f'dialog.txt baris {n}: bentuknya "<detik> SIAPA: kalimat"'
    assert m[2] in ST, f'dialog.txt baris {n}: {m[2]} belum ada di motion/suara-tokoh.json'
    B.append((float(m[1]), m[2], m[3].strip()))
SR = 44100; M = os.path.expanduser(o.model); SH = os.path.expanduser(o.sherpa)
@cache
def kokoro():
    from kokoro_onnx import Kokoro
    return Kokoro(f'{M}/kokoro-v1.0.onnx', f'{M}/voices-v1.0.bin')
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

ANGKA = set('zero one two three four five six seven eight nine ten twenty thirty forty fifty hundred thousand dollar dollars'.split())   # Whisper menulisnya sebagai angka
isi = lambda t: [w for w in map(norm, re.sub(r'[-–,.!?]', ' ', t).split()) if w and w not in ANGKA]
L = threading.local()
def alat():   # satu Supertonic + satu Whisper per pekerja
    if not hasattr(L, 't'):
        import sherpa_onnx as so
        d = glob.glob(f'{SH}/supertonic/*/tts.json')[0][:-8]; c = so.OfflineTtsConfig(); c.model.num_threads = 1
        c.model.supertonic = so.OfflineTtsSupertonicModelConfig(*[d + n for n in ('duration_predictor.int8.onnx', 'text_encoder.int8.onnx', 'vector_estimator.int8.onnx', 'vocoder.int8.onnx', 'tts.json', 'unicode_indexer.bin', 'voice.bin')])
        w = glob.glob(f'{SH}/whisper/*/base.en-tokens.txt')[0][:-10]; L.t = so.OfflineTts(c); L.so = so
        L.w = so.OfflineRecognizer.from_whisper(encoder=w + 'encoder.int8.onnx', decoder=w + 'decoder.int8.onnx', tokens=w + 'tokens.txt', num_threads=1)
    return L

def rapikan(x):   # buang hening di ujung, samakan keras tiap kalimat
    i = np.where(np.abs(x) > .02 * np.abs(x).max())[0]; x = x[max(0, i[0] - SR // 50):i[-1] + SR // 10].astype(np.float32)
    h = SR // 200; x[:h] *= np.linspace(0, 1, h); x[-h * 4:] *= np.linspace(1, 0, h * 4); return x * .1 / np.sqrt(np.mean(x[np.abs(x) > .02 * np.abs(x).max()] ** 2))

def rapat(x, maks):   # hening di dalam kalimat dipendekkan jadi paling lama maks detik
    h = SR // 100; e = np.array([np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(0, len(x), h)]); d = e < .05 * np.percentile(e, 95); out = []; n = 0
    for i, sepi in enumerate(d):
        n = n + 1 if sepi else 0
        if n <= maks * 100: out.append(x[i * h:(i + 1) * h])
    return np.concatenate(out)

def dekode(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', f, '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'], capture_output=True, check=True).stdout, dtype=np.float32)

def nada(x):   # (nada tengah, naik-turun) dalam Hz
    x = resample_poly(x, 160, 441); n = 640; r = np.sqrt(np.mean(x ** 2)); f = []
    for i in range(0, len(x) - n, 160):
        w = x[i:i + n]
        if np.sqrt(np.mean(w ** 2)) < r * .4: continue
        c = np.correlate(w * np.hanning(n), w * np.hanning(n), 'full')[n - 1:]; c = c / (c[0] + 1e-9) / (1 - np.arange(n) / n * .9); q = 40 + np.argmax(c[40:230])
        if c[q] > .5: f.append(16000 / q)
    return (np.median(f), np.percentile(f, 90) - np.percentile(f, 10)) if f else (0, 0)

kunci = threading.Lock()
def ambil(s, teks):   # satu percobaan Supertonic; None kalau ada kata yang hilang
    a = alat(); g = a.so.GenerationConfig(); g.sid = s['suara']; g.speed = s.get('laju', 1.0); g.num_steps = 16; g.extra = {'lang': 'en'}
    r = a.t.generate(re.sub(r'(?<!\.)[.!](?=\s|$)', '!' * int(s['seru']), teks) if s.get('seru') else teks, g); assert r.sample_rate == SR; x = np.array(r.samples, dtype=np.float32); x = rapikan(rapat(x, s['sela']) if s.get('sela') else x)
    z = np.zeros(8000, dtype=np.float32); q = a.w.create_stream(); q.accept_waveform(16000, np.concatenate([z, resample_poly(x, 160, 441).astype(np.float32), z])); a.w.decode_stream(q)
    if isi(q.result.text) != isi(teks): return None
    try:
        with kunci: W = jajar(x, teks)
    except (SystemExit, RuntimeError): return None
    return x, W, nada(x)

def supertonic(s, teks, P):   # kumpulkan 10 (seru) atau 5 yang lengkap, paling banyak 48 percobaan, pilih satu
    ok = []; perlu = 10 if s.get('seru') else 5
    for _ in range(6):
        ok += [r for r in P.map(lambda _: ambil(s, teks), range(8)) if r]
        if len(ok) >= perlu: break
    if not ok: raise SystemExit(f'Supertonic selalu menelan kata di "{teks}"')
    t = np.median([r[2][0] for r in ok]); ok = [r for r in ok if abs(r[2][0] / t - 1) < .2 and r[2][1] < t] or ok   # buang yang nadanya meleset dari kebanyakan
    ok.sort(key=lambda r: r[2][1]); return ok[int(len(ok) * .85) if s.get('seru') else len(ok) // 2] + (len(ok),)

def buat_kokoro(s, teks):
    k = kokoro(); baca = re.sub(r'\.(?=\s|$)', '!', teks) if s.get('seru') else teks; f = k.tokenizer.phonemize(baca, 'en-us')
    for w, ipa in (s.get('ucap') or {}).items():
        if w in teks: lama = k.tokenizer.phonemize(w, 'en-us').strip(); assert lama in f, f'{w}: {lama} tidak ada di {f}'; f = f.replace(lama, ipa)
    v = s['suara'] if isinstance(s['suara'], str) else sum(k.get_voice_style(n) * b for n, b in s['suara'].items()) / sum(s['suara'].values())
    x, sr = k.create(f, voice=v, speed=s.get('laju', 1.0), lang='en-us', is_phonemes=True); x = resample_poly(x, SR // 300, sr // 300).astype(np.float32)
    if s.get('nada'): x = geser(x, s['nada'])
    x = rapikan(x); return x, jajar(x, teks), nada(x), 1

trek, kata, gil, ujung = [], [], [], 0.
SIM = f'output/suara/{o.ep}'; os.makedirs(SIM, exist_ok=True); ulang = set(filter(None, o.ulang.split(','))); P = ThreadPoolExecutor(min(4, os.cpu_count() or 1))
for n, (mulai, siapa, teks) in enumerate(B):
    s = ST[siapa]; F = f'{SIM}/{n:02d}-{siapa}.wav'
    R = f'{D}/rekaman/{n:02d}-{siapa}.mp3'
    if s.get('mesin') == 'elevenlabs' and not os.path.exists(R): print(f'  {siapa}: {R} belum ada, sementara memakai cadangan'); s = s['cadangan']
    if s.get('mesin') == 'elevenlabs': x = rapikan(dekode(R)); W = jajar(x, teks); hz = nada(x); ada = 0
    elif ulang and siapa not in ulang: x = sf.read(F, dtype='float32')[0]; W = jajar(x, teks); hz = nada(x); ada = 0
    else: x, W, hz, ada = supertonic(s, teks, P) if s.get('mesin') == 'supertonic' else buat_kokoro(s, teks); sf.write(F, x, SR, subtype='FLOAT')
    t0 = max(mulai, ujung + o.jarak if gil else mulai); d = len(x) / SR
    if t0 > mulai + .01: print(f'  geser {siapa} "{teks[:30]}": rencana {mulai:.2f} → {t0:.2f} (kalimat sebelumnya belum selesai)')
    trek.append((t0, x)); kata += [[w, round(t0 + p, 3), round(t0 + q, 3)] for w, p, q in W]
    gil.append({'siapa': siapa.lower(), 'mulai': round(t0, 3), 'selesai': round(t0 + d, 3), 'teks': teks}); ujung = t0 + d
    print(f'{t0:6.2f}–{t0 + d:6.2f}  {siapa:<5} {hz[0]:3.0f} Hz ±{hz[1]:3.0f}  {f"{ada} lengkap" if ada else "jadi"}  {teks}')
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
