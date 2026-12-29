"""Mobil dibelah di bawah atap, HANYA untuk ukur-ruang (adegan 8 dan 10). Di video pembelahannya dihitung di ep.src (fungsi belahMobil) dengan tinggi potong yang sama.
Tony (kepala besar) lebih tinggi 20 cm dari plafon kalau duduk; atap dilepas seperti gambar potongan. Aset aslinya tidak diubah.
Pakai: python3 motion/episodes/011-pizza-car-p1/belah.py  ->  output/mf/011-pizza-car-p1/mobil-belah.glb (bentuk saja, tanpa tekstur)"""
import json, pathlib, struct, numpy as np
R = pathlib.Path(__file__).resolve().parents[3]; Y = .95; BUANG = ('plafon', 'spion_dalam', 'kaca_retak', 'antena'); POTONG = ('lambung', 'kaca', 'r_pintu', 'lis')
b = (R / 'assets/forma/mobil-sedan-87-butut.glb').read_bytes(); n = struct.unpack('<I', b[12:16])[0]; j = json.loads(b[20:20 + n]); o = 28 + n
def ac(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; T = {5121: 'u1', 5123: '<u2', 5125: '<u4', 5126: '<f4', 5122: '<i2', 5120: 'i1'}[a['componentType']]; m = {'SCALAR': 1, 'VEC3': 3}[a['type']]
    s = o + v.get('byteOffset', 0) + a.get('byteOffset', 0); z = np.dtype(T).itemsize * m; st = v.get('byteStride') or z
    out = np.stack([np.frombuffer(b, T, m, s + k * st) for k in range(a['count'])]).astype(float); return out / 32767 if a.get('normalized') and T == '<i2' else out
def mat(x):
    if 'matrix' in x: return np.array(x['matrix']).reshape(4, 4).T
    t, (a, b_, c, d), s = x.get('translation', [0, 0, 0]), x.get('rotation', [0, 0, 0, 1]), x.get('scale', [1, 1, 1]); M = np.eye(4)
    M[:3, :3] = np.array([[1 - 2 * (b_ * b_ + c * c), 2 * (a * b_ - c * d), 2 * (a * c + b_ * d)], [2 * (a * b_ + c * d), 1 - 2 * (a * a + c * c), 2 * (b_ * c - a * d)], [2 * (a * c - b_ * d), 2 * (b_ * c + a * d), 1 - 2 * (a * a + b_ * b_)]]) * np.array(s); M[:3, 3] = t; return M
def klip(T):
    out = []
    for t in T:
        d = [p[1] <= Y for p in t]
        if all(d): out.append(t); continue
        if not any(d): continue
        L = []
        for i in range(3):
            p, q = t[i], t[(i + 1) % 3]
            if d[i]: L.append(p)
            if d[i] != d[(i + 1) % 3]: L.append(p + (q - p) * (Y - p[1]) / (q[1] - p[1]))
        out += [np.array([L[0], L[k], L[k + 1]]) for k in range(1, len(L) - 1)]
    return out
H = []
def turun(i, M, nm):
    x = j['nodes'][i]; G = M @ mat(x); N = nm + [x.get('name', '')]
    if 'mesh' in x:
        for p in j['meshes'][x['mesh']]['primitives']:
            P = ac(p['attributes']['POSITION']); P = P @ G[:3, :3].T + G[:3, 3]; I = ac(p['indices']).astype(int).ravel() if 'indices' in p else np.arange(len(P)); T = P[I].reshape(-1, 3, 3); q = [a for a in N if a][-1]
            if any(any(a.startswith(k) for k in BUANG) for a in N): continue
            if any(any(a.startswith(k) for k in POTONG) for a in N) and T[:, :, 1].max() > Y: T = klip(T)
            if len(T): H.append((q, np.array(T, '<f4').reshape(-1, 3)))
    for c in x.get('children', []): turun(c, G, N)
for r in j['scenes'][j.get('scene', 0)]['nodes']: turun(r, np.eye(4), [])
B = b''; V, A, ME, ND = [], [], [], []
for k, (q, P) in enumerate(H):
    V.append({'buffer': 0, 'byteOffset': len(B), 'byteLength': P.nbytes}); A.append({'bufferView': k, 'componentType': 5126, 'count': len(P), 'type': 'VEC3', 'min': P.min(0).tolist(), 'max': P.max(0).tolist()}); ME.append({'primitives': [{'attributes': {'POSITION': k}}]}); ND.append({'name': q, 'mesh': k}); B += P.tobytes()
js = json.dumps({'asset': {'version': '2.0'}, 'scene': 0, 'scenes': [{'nodes': list(range(len(ND)))}], 'nodes': ND, 'meshes': ME, 'accessors': A, 'bufferViews': V, 'buffers': [{'byteLength': len(B)}]}).encode(); js += b' ' * (-len(js) % 4)
f = R / 'output/mf/011-pizza-car-p1/mobil-belah.glb'; f.write_bytes(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(B)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(B), b'BIN\0') + B); print(f, len(H), 'bagian')
