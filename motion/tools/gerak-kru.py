#!/usr/bin/env python3
"""Isi setelan gerak kru dari pustaka (motion/pustaka/gerak-kru.json) ke tentara.json satu episode.
Di tentara.json cukup tulis namanya: "lou": {"resep": "lou-baru", "klip": ["diam", "lou_takut", "lou_tepuk"]}. Nama yang belum punya setelan di bagian "klip" dan ada di pustaka disalin dari sana.
Setelan yang sudah ditulis episodenya tidak pernah ditimpa. Dipanggil sendiri oleh ep-rakit.py dan data-ep.py.
Pakai: motion/tools/gerak-kru.py <EP>   ·   motion/tools/gerak-kru.py --daftar [tokoh]"""
import json, pathlib, sys
R = pathlib.Path(__file__).resolve().parents[2]; RAK = json.loads((R / 'motion/pustaka/gerak-kru.json').read_text(encoding='utf-8'))['klip']

def isi(ep):
    f = R / 'motion/episodes' / ep / 'tentara.json'
    if not f.exists(): return []
    d = json.loads(f.read_text(encoding='utf-8')); K = d.setdefault('klip', {}); ada = [n for o in d.get('orang', {}).values() for n in o.get('klip', [])]
    baru = [n for n in dict.fromkeys(ada) if n not in K and n in RAK]; asing = [n for n in dict.fromkeys(ada) if n not in K and n not in RAK]
    if asing: sys.exit(f'{ep}: klip ini tidak ada setelannya di tentara.json maupun di pustaka gerak kru: {asing}')
    if baru:
        for n in baru: K[n] = RAK[n]['resep']
        f.write_text(json.dumps(d, ensure_ascii=False, indent=1) + '\n', encoding='utf-8'); print('gerak kru dari pustaka:', ', '.join(baru))
    return baru

if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    if sys.argv[1] == '--daftar':
        for n, v in RAK.items():
            if len(sys.argv) < 3 or n.startswith(sys.argv[2]): print(f"{n:20} {v['nama']}" + (f" ({v['catatan']})" if v.get('catatan') else ''))
    else: isi(sys.argv[1])
