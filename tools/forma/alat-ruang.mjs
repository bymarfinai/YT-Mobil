// Alat bangunan besar (studio, gudang): menulis bagian dengan sumbu ENGINE (x kanan, y atas, +z depan) lalu menerjemahkannya ke Sculta.
// Semua kotak memakai SATU jaring kubus berskala, semua batang satu silinder berskala → berkas kecil walau isinya ribuan potong. Tidak membuat aset sendiri.
// Pakai: const R = new Ruang(K); R.B(lebar, tinggi, dalam, x, yDasar, z, BAHAN); R.di(x, y, z, putar, () => { … koordinat lokal … }); R.bagian('r_atap', () => { … }); R.tulis();
import { M, hex } from './alat-perang.mjs';
const n4 = v => { const q = +(+v).toFixed(4); return Object.is(q, -0) ? 0 : q; }, t3 = q => `(${q.map(n4).join(',')})`;
/** bahan + nama; tema 'a' | 'b' = bidang yang warnanya bisa diganti di engine */
export const bahan = (nama, forma, warna, kasar = .7, logam = .05, tema) => ({ nama: (tema ? `tema_${tema}_` : '') + nama, m: M(forma, hex(warna), kasar, logam) });
export const acakan = s => { let a = s * 7919 + 13; return (p = 0, q = 1) => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return p + (q - p) * (((t ^ t >>> 14) >>> 0) / 4294967296); }; };
export const Kt = (u, v, w, h) => [[u - w / 2, v], [u + w / 2, v], [u + w / 2, v + h], [u - w / 2, v + h]];
const luas = p => p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0), ccw = p => (luas(p) < 0 ? [...p].reverse() : p);
export class Ruang {
  constructor(K) { this.K = K; this.t = [0, 0, 0, 0]; this.awal = ''; this.g = new Map(); }
  di(x, y, z, ry, fn) { const l = this.t, [X, Y, Z] = this.ke(x, y, z); this.t = [X, Y, Z, l[3] + ry]; fn(); this.t = l; }
  bagian(a, fn) { const l = this.awal; this.awal = a + '_'; fn(); this.awal = l; }
  ke(x, y, z) { const [a, b, c, r] = this.t, k = Math.cos(r), s = Math.sin(r); return [a + x * k + z * s, b + y, c - x * s + z * k]; }
  masuk(bentuk, m, [x, y, z], rot, sk) { const k = this.awal + m.nama + '|' + bentuk, q = this.g.get(k) || this.g.set(k, { awal: this.awal, m, bentuk, at: [], rot: [], sk: [] }).get(k); q.at.push([x, -z, y]); q.rot.push(rot); q.sk.push(sk || [1, 1, 1]); }
  get d() { return this.t[3] * 180 / Math.PI; }
  /** kotak: y = dasar; ry radian */ B(w, h, d, x, y, z, m, ry = 0) { this.masuk('box(1,1,1)', m, this.ke(x, y + h / 2, z), [0, 0, this.d + ry * 180 / Math.PI], [w, d, h]); }
  /** silinder tegak, y = dasar */ T(r, h, x, y, z, m, seg = 14) { this.masuk(`cyl(1,1,segs=${seg})`, m, this.ke(x, y + h / 2, z), [0, 0, this.d], [r, r, h]); }
  /** batang bulat (kotak: kot = tebal kedua) antara dua titik */ L(a, b, r, m, kot = 0, seg = 8) { const p = this.ke(...a), q = this.ke(...b), dx = q[0] - p[0], dy = -(q[2] - p[2]), dz = q[1] - p[1], pj = Math.hypot(dx, dy, dz), rot = [0, Math.atan2(Math.hypot(dx, dy), dz) * 180 / Math.PI, Math.hypot(dx, dy) < 1e-6 ? this.d : Math.atan2(dy, dx) * 180 / Math.PI], c = p.map((v, i) => (v + q[i]) / 2);
    kot ? this.masuk('box(1,1,1)', m, c, rot, [r * 2, kot === true || kot === 1 ? r * 2 : kot, pj]) : this.masuk(`cyl(1,1,segs=${seg})`, m, c, rot, [r, r, pj]); }
  /** bentuk Sculta apa pun (sumbu lokal Sculta: x, −z engine, y engine) */ S(bentuk, m, x = 0, y = 0, z = 0, rot = [0, 0, 0], sk) { this.masuk(bentuk, m, this.ke(x, y, z), [rot[0], rot[1], rot[2] + this.d], sk); }
  /** dinding dari garis luar [u, v] menghadap +z lokal, tebal t ke belakang (−z). lub = lubang; pintu = [[u, lebar, tinggi]] sampai lantai */
  D(pts, lub, t, m, x, y, z, ry = 0, pintu = []) { let P = ccw(pts); if (pintu.length) { const y0 = Math.min(...P.map(p => p[1])), i = P.findIndex((p, i) => p[1] === y0 && P[(i + 1) % P.length][1] === y0), n = [...pintu].sort((a, b) => a[0] - b[0]).flatMap(([u, w, h]) => [[u - w / 2, y0], [u - w / 2, h], [u + w / 2, h], [u + w / 2, y0]]); P = [...P.slice(0, i + 1), ...n, ...P.slice(i + 1)]; }
    const s = p => `[${p.map(q => `(${n4(q[0])},${n4(q[1])})`).join(',')}]`; this.S(`extrude2d(${s(P)}, 0, ${n4(t)}${lub.length ? `, holes=[${lub.map(h => s(ccw(h))).join(',')}]` : ''}, plane="xz")`, m, x, y, z, [0, 0, ry * 180 / Math.PI]); }
  /** lempeng mendatar dari garis luar [x, z] lokal, dasar y */ Lp(pts, y, h, m) { const P = ccw(pts.map(([x, z]) => [x, -z])); this.S(`extrude2d([${P.map(q => `(${n4(q[0])},${n4(q[1])})`).join(',')}], 0, ${n4(h)})`, m, 0, y, 0); }
  /** pita di lantai lewat titik [x, z], lebar w (angka atau fungsi 0..1) */ Pita(P, w, y, h, m) { const a = [], b = [], W = typeof w === 'function' ? w : () => w; P.forEach((p, i) => { const q0 = P[Math.max(0, i - 1)], q1 = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]) || 1, nx = -(q1[1] - q0[1]) / l, nz = (q1[0] - q0[0]) / l, k = W(i / (P.length - 1)) / 2; a.push([p[0] + nx * k, p[1] + nz * k]); b.push([p[0] - nx * k, p[1] - nz * k]); }); this.Lp([...a, ...b.reverse()], y, h, m); }
  /** tabung lewat titik engine lokal */ Tb(P, r, m, seg = 8) { this.S(`tube([${P.map(([x, y, z]) => t3([x, -z, y])).join(',')}], r=${n4(r)}, segs=${seg})`, m); }
  tulis() { Object.defineProperty(this.K, 'baris', { get() { return this.isi.map(q => q.baris); } }); const nm = new Map(), L = this.K.isi; for (const q0 of this.g.values()) for (let i0 = 0; i0 < q0.at.length; i0 += 480) { const q = { ...q0, at: q0.at.slice(i0, i0 + 480), rot: q0.rot.slice(i0, i0 + 480), sk: q0.sk.slice(i0, i0 + 480) }, a = q.awal + q.m.nama, i = nm.get(a) || 0; nm.set(a, i + 1); const n = `${a}_${i}`, r = v => v.map(t3).join(',');
    L.push({ siap: 1, baris: q.at.length === 1 ? `${n} = ${q.bentuk}${q.sk[0].every(v => v === 1) ? '' : ` | scale${t3(q.sk[0])}`} | rot${t3(q.rot[0])} | move${t3(q.at[0])} | ${q.m.m}` : `${n} = inst(${q.bentuk} | ${q.m.m}, at=[${r(q.at)}], rot=[${r(q.rot)}], scale=[${r(q.sk)}], name="${n}")` }); } }
}
