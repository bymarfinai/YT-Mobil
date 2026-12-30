// Kit benda EP001 "The Pizza Car" Part 4 "Six Hundred Pounds" (video 014): alat bongkar-pasang, suspensi, rangka oven, barang genggam, dan mobil versi bongkar.
// Tanpa merek, lambang, angka, atau tulisan. Koordinat Sculta: x kanan, DEPAN di −y, z atas, meter. Titik adegan di DATA.titik memakai sumbu ENGINE: (x, z, −y).
//
// RANTAI UKURAN (semua dicocokkan bersama, dibuktikan di qa/eps001/ASET-014.md):
//   bibir bagasi 0,94 · lantai bagasi 0,467 · rangka-bagasi 0,04 → oven duduk di 0,507 (y engine) mobil, z −2,28, ry 180°.
//   gantungan-oven: kait 1,80 m di atas dasar oven. Oven lewat bibir bagasi: dasar ≥ 1,0 → kait ≥ 2,80. Oven mendarat: kait 2,307.
//   derek-mesin: pivot lengan 2,20 m, lengan 2,25 m, kait 0,25 m di bawah ujung lengan → kait 2,90 m pada jangkauan 2,04 m.
//   kaki derek: setinggi 0,135 m, bagian dalamnya selebar 1,26 m (oven 1,24, troli 1,18), di luar tangki (±0,55) dan di dalam roda (0,68).
// DEREK: PART r_lengan (x, − = naik), r_silinder, r_batang (anak lengan), r_kait (anak lengan), r_tuas, roda r_fl r_fr r_rl r_rr. Pakai poseDerek(tinggi kait) di bawah.
// MOBIL BONGKAR (mobil-sedan-87-bongkar): kulit luar disalin dari mobil-sedan-87-butut; yang baru cuma isi yang kelihatan waktu tutup bagasi dan roda dilepas:
//   rumah roda belakang lebih dalam, dudukan engsel + 4 baut karatan (r_bautengsel), lengan engsel leher angsa di tutup bagasi, celah belakang jok ditutup.
//   Gandar dan per dipindah ke suspensi-belakang (titik asal sama dengan mobil), jadi dua kunci itu selalu dipasang bersama.
//
// Pakai: node tools/forma/kit-pizza-p4.mjs → kompilasi satu kunci → tanam-tekstur.py (AGENTS.md §3)
import fs from 'node:fs';
import { pabrikCerita, tulisCerita, gab, potong, pipaH, dariStok } from './alat-cerita.mjs';
import { kotak, silinder, bola, prismaX, prismaY, prismaZ, bubut, bubutX, bubutY, deret, DUA, f, M, hex, CAT, KROM, HITAM, BESI, KARET } from './alat-perang.mjs';

export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA);
const P4 = 'Pizza Car Part 4';
const poros = (K, id, x, y, z, gerak) => { K.poros[id] = [x, z, -y]; K.gerak[id] = gerak; };
const P = (...a) => `(${a.map(f).join(',')})`;
const lembar = (g, t) => `sheet([${g.map(b => `[${b.map(q => P(...q)).join(',')}]`).join(',')}], t=${f(t)})`;
const cincin = (R, r, seg = 24) => `torus(${f(R)},${f(r)},segs=${seg})`;
// setir pajangan: palang lebar mendatar + dua batang tegak ke bawah + bantalan kotak. Jangan tiga jari 120° (mirip lambang merek mobil).
const setirT = r => `${cincin(r, .014, 36)} | add(box(${f(2 * r)},.034,.012) | move(0,.012,0)) | add(${gab([-.026, .026].map(x => `box(.018,${f(r)},.012) | move(${x},${f(-r / 2)},0)`))}) | add(box(.15,.1,.036) | bevel(sharp,.012))`;
const RAD = Math.PI / 180;
function halus(cp, n = 5, tutup = false) {
  const o = [], N = cp.length, g = i => (tutup ? cp[(i + N) % N] : cp[Math.max(0, Math.min(N - 1, i))]);
  for (let i = 0; i < (tutup ? N : N - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  if (!tutup) o.push(cp[N - 1]);
  return o;
}
/** baut segi enam berwasher: r = jari-jari kepala, t = tinggi; alasnya di z = 0 */
const baut = (r = .011, t = .008) => `cyl(${f(r)},${f(t)},segs=6) | move(0,0,${f(t / 2 + .002)}) | add(cyl(${f(r * 1.45)},.004,segs=16) | move(0,0,.0015))`;
const geser = (b, x, y, z) => `${b} | move${P(x, y, z)}`;
/** rantai lurus dari a ke b: mata rantai lonjong bergantian */
function rantai(K, nama, a, b, bahan, { p = .034, r = .0042, w = .011 } = {}) {
  const d = b.map((v, i) => v - a[i]), L = Math.hypot(...d), n = Math.max(1, Math.round(L / (p * .78))), rx = Math.acos(d[2] / L) / RAD, rz = Math.atan2(d[1], d[0]) / RAD;
  const mata = tubTutup([[w, -(p / 2 - w)], [w, p / 2 - w], [w * .7, p / 2 - w * .3], [0, p / 2], [-w * .7, p / 2 - w * .3], [-w, p / 2 - w], [-w, -(p / 2 - w)], [-w * .7, -(p / 2 - w * .3)], [0, -p / 2], [w * .7, -(p / 2 - w * .3)]].map(([x, z]) => [x, 0, z]), r, 6);
  [0, 1].forEach(g => { const T = Array.from({ length: n }, (_, i) => i).filter(i => i % 2 === g).map(i => a.map((v, j) => v + d[j] * (i + .5) / n)); if (T.length) K.ulang(`${nama}_${g}`, `${mata} | rot(0,0,${g * 90})`, T, bahan, T.map(() => [0, rx, rz])); });
}
const tubTutup = (p, r, s = 8) => pipaH([...p, p[0]], r, s);
/** per keong: kawat r, jari-jari luar R, dari z0 setinggi h, n lilitan; ujungnya rapat (diratakan) */
function perKeong(r, R, z0, h, n, seg = 16, sisi = 8) {
  const N = Math.round(n * seg);
  const a = Math.max(.275 / n, 2.15 * r / (h - 2 * r)), Z = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, q = 1 / n; return u < q ? a * (u / q) ** 2 : u > 1 - q ? 1 - a * ((1 - u) / q) ** 2 : a + (1 - 2 * a) * (u - q) / (1 - 2 * q); });
  return pipaH(Z.map((z, i) => { const w = i / seg * 2 * Math.PI; return [(R - r) * Math.cos(w), (R - r) * Math.sin(w), z0 + r + z * (h - 2 * r)]; }), r, sisi);
}

/* ---------- bahan ---------- */
const BAJA = M('chrome', hex('#aeb4b8'), .32, .7), BAJA_GELAP = CAT('#3a3e43', .45, .5), BAJA_LAS = M('iron', hex('#6b6f73'), .5, .6);
const BIRU = CAT('#1f57a8', .4, .25), MERAH = CAT('#c42a20', .4, .25), JINGGA = CAT('#dd7420', .45, .2), KUNING_CAT = CAT('#dba51f', .45, .2);
const KUNINGAN = M('brass', hex('#c1923f'), .32, .7), TEMBAGA = M('brass', hex('#b0633a'), .35, .7);
const KARATAN = M('iron', hex('#7b4a2c'), .85, .3), LAS = M('iron', hex('#8f8a80'), .45, .6), CAT_BARU = CAT('#1d8a4c', .35, .2);
const GELAP = CAT('#232529', .55, .15), PLASTIK_HITAM = M('rubber', hex('#1f2023'), .7);

/* =====================================================================================================
   1. DEREK MESIN (engine crane hidrolik kaki garpu)
   ===================================================================================================== */
const DR = { zp: 2.2, yp: 0, L: 2.25, turun: .25, dasar: [-.12, .95], tumpu: [-.75, -.085], X: .66 };   // [y, z]; tumpu relatif terhadap pivot lengan
/** letak bagian bergerak derek untuk satu tinggi kait (meter dari lantai): sudut rotation.x tiap part (radian) + jangkauan mendatar kait dari tiang */
export function poseDerek(tinggiKait) {
  const a = Math.asin(Math.max(-.45, Math.min(.66, (tinggiKait + DR.turun - DR.zp) / DR.L))), putar = q => { const [y, z] = DR.tumpu, c = Math.cos(q), s = Math.sin(q); return [y * c + z * s, -y * s + z * c]; };
  const arah = q => { const [y, z] = putar(q); return Math.atan2(-(y + DR.yp - DR.dasar[0]), z + DR.zp - DR.dasar[1]); };   // condong ke depan dari tegak
  const d = arah(a) - arah(0), b = +(-a).toFixed(4), s = +d.toFixed(4);
  return { lengan: b, silinder: s, batang: +(s - b).toFixed(4), kait: -b, jangkauan: +(DR.L * Math.cos(a)).toFixed(3), derajat: +(a / RAD).toFixed(1) };
}
buat('derek-mesin', { nama: 'Derek mesin hidrolik', kelompok: P4, acuan: 'derek bengkel kaki garpu 2 ton, diperbesar supaya kait bisa 2,9 m', ukuran: [1.42, 3.2, 2.32], halus: 28, kotor: .35,
  lukis: { besar: true, px: 2048, lumpur: .12, lepas: 1, bagian: { kaki: { dasar: 'logam', aus: .4 }, tiang: { dasar: 'logam', aus: .3 }, r_lengan: { dasar: 'logam', aus: .3 }, r_lengan_dalam: { pola: 'logam' } } } }, K => {
  const { X, zp, L } = DR, z0 = .0975, h = .075;
  // kaki garpu + palang belakang
  DUA.forEach(([s, sd]) => {
    K.add(`kaki_${sd}`, `${kotak(.06, 2.33, h, s * X, -1.035, z0, .006)}`, BIRU);
    K.add(`kaki_ujung_${sd}`, prismaX([[-2.2, .06], [-2.31, .06], [-2.33, .08], [-2.31, .115], [-2.2, .135]], s * X - .034, s * X + .034), BAJA_GELAP);
    K.add(`kaki_siku_${sd}`, prismaZ(s > 0 ? [[X - .03, .1], [X - .03, -.16], [X - .22, .1]] : [[-X + .03, .1], [-X + .22, .1], [-X + .03, -.16]], .062, .07), BIRU);
    // roda: depan rendah di samping dalam kaki, belakang berputar
    [['f', -2.12, .04, .036], ['r', .2, .062, .034]].forEach(([d, y, R, w]) => {
      const id = d + sd, x = d === 'f' ? s * (X + .05) : s * (X - .02);
      K.add(`r_${id}_ban`, `cyl(${R},${w},segs=26,axis=x) | bevel(sharp,.005) | move${P(x, y, R)}`, PLASTIK_HITAM);
      K.add(`r_${id}_pelek`, `cyl(${f(R * .55)},${f(w + .006)},segs=20,axis=x) | move${P(x, y, R)}`, BAJA);
      if (d === 'f') K.add(`garpu_${id}`, `${silinder(.011, .05, s * (X + .04), y, R, 'x', 12)}`, BAJA_GELAP);
      else K.add(`garpu_${id}`, gab([...[-1, 1].map(k => prismaX([[y - .02, R - .018], [y + .02, R - .018], [y + .03, .135], [y - .05, .135]], x + k * .0225 - .002, x + k * .0225 + .002)), kotak(.06, .09, .008, x, y - .01, .136), silinder(.009, .056, x, y, R, 'x', 10)]), BAJA);
      poros(K, id, x, y, R, ['x', 0, 6.283]);
    });
  });
  K.add('kaki_palang', kotak(2 * X + .06, .1, .1, 0, .13, .115, .008), BIRU);
  K.add('kaki_dudukan', gab([-1, 1].map(s => kotak(.085, .13, .012, s * (X - .02), .19, .146, .002))), BIRU);
  K.add('kaki_alas_tiang', kotak(.3, .24, .014, 0, .06, .172, .003), BAJA_GELAP);
  K.ulang('baut_alas', baut(.013, .011), [-1, 1].flatMap(s => [-.03, .15].map(y => [s * .115, y, .179])), BAJA);
  // tiang kotak, sirip penguat, dua batang silang ke ujung palang
  K.add('tiang', kotak(.11, .11, 2.0, 0, .02, 1.17, .008), BIRU);
  K.add('tiang_kepala', gab([-1, 1].map(s => prismaX([[-.06, 2.02], [.075, 2.02], [.075, 2.2], [.05, 2.26], [-.03, 2.265], [-.06, 2.23]], s * .068 - .006, s * .068 + .006))), BIRU);
  DUA.forEach(([s, sd]) => {
    K.add(`tiang_silang_${sd}`, pipaH([[s * .57, .13, .16], [s * .05, .06, 1.22]], .02, 12), BIRU);
    K.add(`tiang_sirip_${sd}`, prismaY([[s * .05, .178], [s * .15, .178], [s * .05, .42]], .03, .042), BIRU);
    K.add(`tiang_telinga_${sd}`, prismaX([[-.03, .87], [-.03, 1.03], [-.13, .985], [-.15, .95], [-.13, .915]], s * .052 - .005, s * .052 + .005), BIRU);
  });
  K.add('las_alas', gab([-1, 1].flatMap(s => [kotak(.006, .11, .008, s * .057, .02, .183, 0, [0, 45, 0]), kotak(.11, .006, .008, 0, .02 + s * .057, .183, 0, [45, 0, 0])])), LAS);
  K.add('pasak_pivot', `${silinder(.018, .17, 0, 0, zp, 'x', 18)} | add(${geser(`cyl(.027,.014,segs=6,axis=x)`, .088, 0, zp)}) | add(${geser(`cyl(.027,.014,segs=6,axis=x)`, -.088, 0, zp)})`, BAJA);
  K.add('pasak_dasar', `${silinder(.014, .13, 0, DR.dasar[0], DR.dasar[1], 'x', 16)} | add(${geser(`cyl(.021,.01,segs=6,axis=x)`, .066, ...DR.dasar)}) | add(${geser(`cyl(.021,.01,segs=6,axis=x)`, -.066, ...DR.dasar)})`, BAJA);
  // gagang dorong di belakang tiang
  K.add('gagang_dorong', pipaH(halus([[-.27, .3, 1.12], [-.24, .29, 1.12], [-.1, .24, 1.12], [0, .1, 1.12]], 4), .015, 12), BAJA_GELAP);
  K.add('gagang_dorong', pipaH(halus([[.27, .3, 1.12], [.24, .29, 1.12], [.1, .24, 1.12], [0, .1, 1.12]], 4), .015, 12), BAJA_GELAP);
  K.add('gagang_karet', gab([-1, 1].map(s => `cyl(.021,.13,segs=16,axis=x) | bevel(sharp,.004) | rot(0,0,${s * 14}) | move(${s * .235},.288,1.12)`)), KARET);
  // ---------- lengan: batang luar + batang dalam berlubang pin ----------
  poros(K, 'lengan', 0, 0, zp, ['x', -.7, .45]);
  K.add('r_lengan_luar', `${kotak(.095, 1.62, .13, 0, -.77, zp, .008)} | cut(${kotak(.081, .5, .094, 0, -1.5, zp)}) | cut(${silinder(.0195, .3, 0, 0, zp, 'x', 18)})`, BIRU);
  K.add('r_lengan_dalam', potong(kotak(.076, 1.0, .088, 0, -1.76, zp, .004), deret(-1.68, -2.05, 4).map(y => silinder(.013, .2, 0, y, zp, 'x', 14))), BAJA);
  K.add('r_lengan_pin', `${silinder(.0125, .15, 0, -1.48, zp, 'x', 14)} | add(${pipaH([[.07, -1.48, zp], [.092, -1.48, zp - .01], [.092, -1.48, zp - .06], [.075, -1.48, zp - .075]], .005, 8)})`, BAJA_GELAP);
  K.add('r_lengan_bibir', `${kotak(.112, .05, .148, 0, -1.56, zp, .004)} | cut(${kotak(.0935, .1, .1285, 0, -1.56, zp)})`, BAJA_GELAP);
  K.add('r_lengan_telinga', gab([-1, 1].map(s => prismaX([[-.66, zp - .06], [-.84, zp - .06], [-.79, zp - .115], [-.71, zp - .115]], s * .045 - .005, s * .045 + .005))), BIRU);
  K.add('r_lengan_garpu', gab([-1, 1].map(s => prismaX([[-L + .05, zp + .035], [-L + .05, zp - .035], [-L - .02, zp - .035], [-L - .03, zp], [-L - .02, zp + .035]], s * .031 - .006, s * .031 + .006))), BAJA_GELAP);
  K.add('r_lengan_pasak', gab([silinder(.011, .098, 0, -L, zp, 'x', 14), silinder(.013, .13, 0, DR.tumpu[0], zp + DR.tumpu[1], 'x', 14)]), BAJA);
  // ---------- silinder hidrolik + batang ----------
  { const [yd, zd] = DR.dasar, yt = DR.tumpu[0], zt = zp + DR.tumpu[1], D = Math.hypot(yt - yd, zt - zd), k = Math.atan2(-(yt - yd), zt - zd) / RAD;   // k = condong ke depan (−y)
    const S = b => `${b} | rot(${f(k)},0,0) | move${P(0, yd, zd)}`, B = b => `${b} | rot(${f(k)},0,0) | move${P(0, yt, zt)}`;
    poros(K, 'silinder', 0, yd, zd, ['x', -.3, .3]); poros(K, 'batang', 0, yt, zt, ['x', -.6, .6]); K.anak.batang = 'lengan';
    K.add('r_silinder_mata', S(`cyl(.03,.05,segs=22,axis=x) | cut(cyl(.0155,.2,segs=16,axis=x))`), BAJA_GELAP);
    K.add('r_silinder_tabung', S(`${bubut([[0, .025], [.044, .025], [.047, .04], [.047, .1], [.041, .11], [.041, .9], [.046, .91], [.046, .975], [.04, .985], [.0225, .985], [.0225, .9], [0, .9]], 26)}`), MERAH);
    K.add('r_silinder_gelang', S(`${cincin(.0415, .0035, 26)} | move(0,0,.5)`), BAJA);
    K.add('r_batang_poros', B(silinder(.0195, .86, 0, 0, -.452, 'z', 20)), KROM);
    K.add('r_batang_mata', B(`cyl(.028,.05,segs=22,axis=x) | cut(cyl(.0145,.2,segs=16,axis=x))`), BAJA_GELAP);
    DR.D = D; }
  // ---------- pompa di sisi kanan tiang, tuas ke belakang ----------
  K.add('pompa_badan', `${kotak(.06, .1, .16, .088, .03, 1.0, .01)} | add(${silinder(.02, .1, .088, .03, 1.1, 'z', 16)})`, MERAH);
  K.add('pompa_keran', `${silinder(.013, .03, .125, .0, .96, 'x', 12)} | add(${kotak(.008, .05, .014, .143, .0, .96, .002)})`, KUNINGAN);
  K.add('pompa_selang', pipaH(halus([[.088, -.02, .95], [.095, -.08, .93], [.085, -.14, .96], [.05, -.165, 1.0], [.02, -.16, 1.03]], 5), .008, 8), KARET);
  poros(K, 'tuas', .088, .06, 1.13, ['x', -.45, .45]);
  K.add('r_tuas_soket', `${kotak(.036, .09, .036, .088, .085, 1.13, .003)} | rot(0,0,0)`, BAJA_GELAP);
  K.add('r_tuas_pipa', pipaH([[.088, .09, 1.13], [.088, .74, 1.27]], .013, 14), BAJA);
  K.add('r_tuas_gagang', geser(`cyl(.0185,.15,segs=16) | bevel(sharp,.004) | rot(${f(-Math.atan2(.65, .14) / RAD)},0,0)`, .088, .69, 1.2595), KARET);
  // ---------- kait: mata, rantai pendek, kait berpengaman ----------
  { const y = -L, zk = zp - DR.turun;   // zk = dasar lekukan kait (tempat cincin gantungan bersandar)
    poros(K, 'kait', 0, y, zp, ['x', -.7, .7]); K.anak.kait = 'lengan';
    K.add('r_kait_segel', tubTutup(halus([[0, y + .024, zp + .004], [0, y, zp + .021], [0, y - .024, zp + .004], [0, y - .022, zp - .035], [0, y, zp - .052], [0, y + .022, zp - .035]], 2, true), .0075, 10), BAJA);
    rantai(K, 'r_kait_rantai', [0, y, zp - .047], [0, y, zp - .13], BAJA, { p: .044, r: .0055, w: .0135 });
    K.add('r_kait_putar', `${geser(bubut([[0, -.022], [.017, -.022], [.021, -.012], [.021, .008], [.012, .02], [0, .022]], 18), 0, y, zp - .15)}`, BAJA_GELAP);
    K.add('r_kait_badan', pipaH(halus([[0, y, zk + .095], [0, y + .018, zk + .062], [0, y + .034, zk + .028], [0, y + .026, zk + .001], [0, y, zk - .012], [0, y - .027, zk], [0, y - .037, zk + .028], [0, y - .042, zk + .052]], 3), .0125, 12), KUNING_CAT);
    K.add('r_kait_pengaman', pipaH([[0, y + .008, zk + .067], [0, y - .036, zk + .043]], .0035, 6), BAJA); }
  const p = poseDerek(2.9);
  K.titik.kait = [[0, +(zp - DR.turun).toFixed(3), L, 0, 'dasar kait waktu lengan datar (sudut 0)'], [0, 2.9, p.jangkauan, 0, 'kait tertinggi yang dipakai adegan (poseDerek(2.9))']];
  K.titik.pegang = [[.088, 1.26, -.69, 0, 'gagang tuas pompa'], [-.235, 1.12, -.288, 0, 'gagang dorong kiri'], [.235, 1.12, -.288, 0, 'gagang dorong kanan']];
  K.titik.berdiri = [[.3, 0, -1.02, 0, 'pemompa tuas, di belakang tiang'], [0, 0, -.75, 0, 'pendorong derek'], [1.15, 0, 2.1, -Math.PI / 2, 'penuntun oven, samping kanan'], [-1.15, 0, 2.1, Math.PI / 2, 'penuntun oven, samping kiri']];
  K.titik.pasang = [[0, 0, -(2.28 + p.jangkauan), 0, 'letak derek terhadap mobil-sedan-87-* waktu kait tepat di atas oven (di sumbu mobil; +z = arah moncong)']];
  K.titik.kamera = [[1.9, 1.5, 3.4, 0, 1.6, 1.2], [.25, 3.1, 2.3, 0, .5, 2.0]];
});

/* =====================================================================================================
   2. GANTUNGAN OVEN: palang penyebar + dua sabuk angkat di bawah oven. Titik asal = dasar kait derek.
   ===================================================================================================== */
const GT = { z: 1.8, palang: 1.5 };   // tinggi kait dan palang di atas dasar oven
buat('gantungan-oven', { nama: 'Gantungan oven (palang dan sabuk)', kelompok: P4, acuan: 'palang penyebar beban dan sabuk angkat 50 mm', ukuran: [1.47, .3, 1.85], halus: 30, kotor: 0,
  lukis: { besar: true, px: 1024, lumpur: 0, bagian: { sabuk: { pola: 'kain' } } } }, K => {
  const SABUK = M('canvas', hex('#e07b1a'), .85), zp = GT.palang - GT.z, z0 = -GT.z, xb = .703;
  K.add('cincin', `${tubTutup(halus([[0, 0, .012], [.032, 0, 0], [.042, 0, -.045], [0, 0, -.095], [-.042, 0, -.045], [-.032, 0, 0]], 4, true), .0085, 10)} | move(0,0,-.004)`, BAJA);
  K.add('palang', kotak(1.4, .06, .07, 0, 0, zp, .006), KUNING_CAT);
  DUA.forEach(([s, sd]) => {
    K.add(`palang_ujung_${sd}`, kotak(.05, .27, .05, s * .7, 0, zp, .005), KUNING_CAT);
    K.add(`palang_telinga_${sd}`, `${prismaY([[s * .38, zp + .03], [s * .3, zp + .03], [s * .32, zp + .075], [s * .36, zp + .075]], -.006, .006)}`, KUNING_CAT);
    rantai(K, `rantai_${sd}`, [s * .02, 0, -.09], [s * .335, 0, zp + .06], BAJA, { p: .042, r: .005, w: .0125 });
    [-.09, .09].forEach((y, i) => {
      K.add(`gelang_${sd}${i}`, `${kotak(.066, .064, .066, s * .7, y, zp, .004)} | cut(${kotak(.052, .2, .052, s * .7, y, zp)})`, BAJA);
    });
  });
  // sabuk: dari ujung palang turun di luar meja batu (±0,67), masuk di bawah dasar oven, naik lagi
  const jalur = halus([[-.739, zp + .03], [-.741, zp - .05], [-xb, zp - .22], [-xb, z0 + .52], [-.672, z0 + .3], [-.64, z0 + .06]], 4).concat([[-.634, z0 + .02], [-.622, z0 - .002], [-.6, z0 - .005], [-.3, z0 - .005], [0, z0 - .005]]);
  const penuh = [...jalur, ...jalur.slice(0, -1).reverse().map(([x, z]) => [-x, z])];
  [-.09, .09].forEach((y, i) => K.add(`sabuk_${i}`, `${lembar(penuh.map(([x, z]) => [-1, -.33, .33, 1].map(k => [x, y + k * .025, z])), .005)}`, SABUK));
  [-.09, .09].forEach((y, i) => K.add(`sabuk_lipat_${i}`, gab([-1, 1].map(s => kotak(.0085, .046, .13, s * (xb + .004), y, zp - .32, .001))), M('canvas', hex('#b85c10'), .9)));
  K.titik.oven = [[0, -GT.z, 0, 0, 'letak titik asal oven-batu-gas (gantungan dan oven satu arah)']];
});

/* =====================================================================================================
   3. DONGKRAK BUAYA dan JACKSTAND
   ===================================================================================================== */
const DK = { yp: .16, zp: .095, L: .42, a0: -2.5 };
/** sudut r_lengan dan r_piring untuk tinggi piring angkat (m, .135..0,48) */
export const poseDongkrak = t => { const a = Math.asin((t - .042 - DK.zp) / DK.L), a0 = Math.asin((.135 - .042 - DK.zp) / DK.L); return { lengan: +(a0 - a).toFixed(4), piring: +(a - a0).toFixed(4), maju: +(DK.L * Math.cos(a) - DK.yp).toFixed(3) }; };
buat('dongkrak-lantai', { nama: 'Dongkrak buaya', kelompok: P4, acuan: 'dongkrak lantai 3 ton', ukuran: [.36, 1.5, .98], halus: 28, kotor: .1,
  lukis: { besar: true, px: 1024, lumpur: .15, lepas: 1, bagian: { rangka: { dasar: 'logam', aus: .45 }, r_lengan: { dasar: 'logam', aus: .4 } } } }, K => {
  const { yp, zp, L } = DK, zs = .135 - .042, k = Math.asin((zs - zp) / L);
  DUA.forEach(([s, sd]) => {
    K.add(`rangka_${sd}`, `${prismaX([[-.32, .03], [-.36, .05], [-.35, .078], [-.12, .098], [.1, .15], [.27, .15], [.3, .13], [.3, .05], [.2, .032]], s * .098 - .005, s * .098 + .005)} | cut(${silinder(.02, .1, s * .098, -.1, .066, 'x', 16)}) | cut(${silinder(.02, .1, s * .098, -.02, .072, 'x', 16)})`, MERAH);
    K.add(`rangka_flensa_${sd}`, kotak(.026, .5, .007, s * .112, .03, .036, .001), MERAH);
    K.add(`r_f${sd}_roda`, `cyl(.043,.05,segs=26,axis=x) | bevel(sharp,.005) | move(${s * .137},-.3,.043)`, BAJA_GELAP);
    K.add(`r_f${sd}_tutup`, `${geser('cyl(.02,.058,segs=16,axis=x)', s * .137, -.3, .043)}`, BAJA); poros(K, `f${sd}`, s * .137, -.3, .043, ['x', 0, 6.283]);
    K.add(`garpu_${sd}`, gab([kotak(.05, .05, .007, s * .122, .26, .105), ...[-1, 1].map(q => prismaX([[.275, .035], [.305, .035], [.28, .103], [.24, .103]], s * .122 + q * .02 - .002, s * .122 + q * .02 + .002)), silinder(.007, .05, s * .122, .29, .037, 'x', 10)]), BAJA);
    K.add(`r_r${sd}_roda`, `cyl(.037,.028,segs=24,axis=x) | bevel(sharp,.004) | move(${s * .122},.29,.037)`, PLASTIK_HITAM); poros(K, `r${sd}`, s * .122, .29, .037, ['x', 0, 6.283]);
  });
  K.add('rangka_poros', gab([silinder(.011, .3, 0, -.3, .043, 'x', 14), silinder(.013, .24, 0, yp, zp, 'x', 16), silinder(.009, .23, 0, .24, .135, 'x', 12)]), BAJA);
  K.add('rangka_alas', kotak(.19, .2, .006, 0, .16, .045), BAJA_GELAP);
  K.add('hidrolik', `${geser(`${bubut([[0, -.02], [.034, -.02], [.036, -.01], [.036, .1], [.03, .11], [0, .11]], 24)} | rot(90,0,0)`, 0, .28, .092)} | add(${kotak(.075, .06, .07, 0, .255, .09, .006)})`, BAJA_GELAP);
  // lengan angkat: dua pelat meruncing + piring yang tetap datar
  poros(K, 'lengan', 0, yp, zp, ['x', poseDongkrak(.48).lengan, 0]);
  const di = u => [yp - u * L * Math.cos(k), zp + u * L * Math.sin(k)];
  const A = di(0), B = di(1);
  K.add('r_lengan_pelat', gab([-1, 1].map(s => `${prismaX([[A[0] + .04, A[1] - .02], [A[0] + .04, A[1] + .03], [A[0] - .1, A[1] + .034], [B[0] - .015, B[1] + .02], [B[0] - .025, B[1]], [B[0] - .01, B[1] - .022], [A[0] - .1, A[1] - .034]], s * .058 - .005, s * .058 + .005)} | cut(${silinder(.0145, .2, 0, A[0], A[1], 'x', 16)})`)), MERAH);
  K.add('r_lengan_palang', gab([kotak(.108, .06, .01, 0, A[0] - .12, A[1] + .024, .002), silinder(.012, .13, 0, B[0], B[1], 'x', 14)]), BAJA_GELAP);
  poros(K, 'piring', 0, B[0], B[1], ['x', 0, 1.1]); K.anak.piring = 'lengan';
  K.add('r_piring_leher', `${silinder(.026, .03, 0, B[0], B[1] + .012, 'z', 20)} | add(${kotak(.07, .034, .02, 0, B[0], B[1], .002)})`, BAJA_GELAP);
  K.add('r_piring_mangkuk', `${geser(bubut([[0, .022], [.05, .022], [.057, .03], [.057, .042], [.046, .042], [.043, .035], [0, .035]], 28), 0, B[0], B[1])} | cut(${kotak(.03, .3, .012, 0, B[0], B[1] + .044)})`, BAJA);
  // tuas panjang berdiri miring ke belakang (+y)
  const q = 48 * RAD, T = u => [0, .235 + u * Math.cos(q), .135 + u * Math.sin(q)];
  poros(K, 'tuas', 0, .235, .135, ['x', -.55, .55]);
  K.add('r_tuas_soket', `${pipaH([T(-.01), T(.14)], .024, 16)}`, MERAH);
  K.add('r_tuas_pipa', pipaH([T(.1), T(1.12)], .0145, 16), BAJA);
  K.add('r_tuas_gagang', pipaH([T(.92), T(1.14)], .0195, 18), KARET);
  K.add('r_tuas_gelang', gab([.46, .92].map(u => pipaH([T(u), T(u + .02)], .0225, 16))), BAJA_GELAP);
  const g = T(1.04);
  K.titik.pegang = [[0, +g[2].toFixed(3), +(-g[1]).toFixed(3), 0, 'ujung tuas (dua tangan)']];
  K.titik.piring = [[0, .135, +(-B[0]).toFixed(3), 0, 'muka piring, posisi paling rendah'], [0, .48, poseDongkrak(.48).maju, 0, 'muka piring, paling tinggi (poseDongkrak(.48))']];
  K.titik.berdiri = [[0, 0, -1.35, 0, 'pemompa di belakang tuas']];
  K.titik.pasang = [[-.52 - .0, 0, -.75, Math.PI / 2, 'arah pakai: masuk dari samping mobil, piring di bawah rel rangka (x ±0,52; bawah rel 0,18 m); titik asal dongkrak 0,26 m di luar rel']];
});
buat('jackstand', { nama: 'Jackstand', kelompok: P4, acuan: 'penyangga mobil 3 ton bergerigi', ukuran: [.26, .24, .33], halus: 28, kotor: .08,
  lukis: { besar: true, px: 512, lumpur: .15, lepas: 1, bagian: { kaki: { dasar: 'logam', aus: .45 } } } }, K => {
  const Z = .235, w = .115, t = .032;
  // kaki siku (penampang L) dari sudut tapak ke selongsong
  const siku = (s, u) => { const n = .03, L = [[0, 0], [-s * n, 0], [-s * n, -u * .005], [-s * .005, -u * .005], [-s * .005, -u * n], [0, -u * n]]; return s * u > 0 ? L : L.reverse(); };
  const kakiX = [-1, 1].flatMap(s => [-1, 1].map(u => `loft([${[[0, w], [Z, t]].map(([z, q]) => `(${z},[${siku(s, u).map(([x, y]) => P(s * q + x, u * q + y)).join(',')}])`).join(',')}])`));
  kakiX.forEach((b, i) => K.add(`kaki_${i}`, b, MERAH));
  K.add('kaki_ring', gab([-1, 1].flatMap(s => [kotak(.2, .005, .022, 0, s * .104, .03), kotak(.005, .2, .022, s * .104, 0, .03)])), MERAH);
  K.add('kaki_tapak', gab([-1, 1].flatMap(s => [-1, 1].map(u => kotak(.042, .042, .005, s * .104, u * .104, .0025, .001)))), MERAH);
  K.add('selongsong', `${silinder(.034, .15, 0, 0, .2, 'z', 24)} | cut(${silinder(.0245, .4, 0, 0, .2, 'z', 24)})`, MERAH);
  poros(K, 'tiang', 0, 0, .3, ['py', 0, .14]);
  K.add('r_tiang_batang', silinder(.022, .24, 0, 0, .175, 'z', 22), BAJA_LAS);
  K.add('r_tiang_gerigi', gab(deret(.075, .285, 15).map(z => `box(.012,.01,.01) | rot(45,0,0) | move(0,-.021,${f(z)})`)), BAJA_LAS);
  K.add('r_tiang_pelana', `${prismaX([[-.055, .3], [-.055, .325], [-.042, .327], [-.03, .306], [.03, .306], [.042, .327], [.055, .325], [.055, .3], [.03, .288], [-.03, .288]], -.026, .026)} | bevel(sharp,.002)`, BAJA_LAS);
  K.add('tuas', pipaH(halus([[.03, -.02, .24], [.06, -.028, .245], [.085, -.03, .235], [.135, -.03, .19]], 4), .0055, 10), BAJA);
  K.add('tuas_dudukan', kotak(.03, .02, .03, .036, -.02, .24, .003), BAJA_GELAP);
  K.titik.atas = [[0, .306, 0, 0, 'dasar pelana, paling rendah; r_tiang naik sampai +0,14']];
  K.titik.pasang = [[-.52, 0, -1.0, 0, 'di bawah rel rangka kiri mobil, di depan roda belakang'], [.52, 0, -1.0, 0, 'rel kanan']];
});

/* =====================================================================================================
   4. SUSPENSI BELAKANG: gandar hidup, tromol, lengan ayun, peredam, dudukan per. Titik asal = titik asal mobil (mobil-sedan-87-bongkar).
   Badan mobil naik/turun sendiri di engine; berkas ini (gandar) diam bersama roda. r_perlama/r_perbaru: scale.y = tinggi per / 0,26.
   ===================================================================================================== */
const SP = { y: 1.45, z: .344, per: [.525, 1.6], z0: .42, h: .26 };
buat('suspensi-belakang', { nama: 'Suspensi belakang (gandar, tromol, per)', kelompok: P4, acuan: 'gandar hidup berper keong sedan besar 1980-an', ukuran: [1.43, .85, .55], halus: 32, kotor: .2, buka: ['perbaru'],
  lukis: { besar: true, px: 2048, lumpur: .25, lepas: 1, bagian: { tromol: { karat: .5 }, gandar: { karat: .25 }, lengan: { dasar: 'logam', aus: .35 }, r_perlama: { karat: .9 }, r_perbaru: { belang: .2 } } } }, K => {
  const { y, z, per: [xp, ys], z0, h } = SP;
  K.add('gandar_pipa', silinder(.038, 1.18, 0, y, z, 'x', 24), BAJA_GELAP);
  K.add('gandar_gardan', `sphere(1,segs=30) | scale(.13,.115,.125) | move(0,${y},${z}) | add(${bubutY([[0, -.23], [.045, -.23], [.045, -.2], [.055, -.1], [.075, -.02], [0, -.02]], 0, y, z, 24)})`, BAJA_GELAP);
  K.add('gandar_tutup', `${bubutY([[0, .08], [.108, .08], [.108, .094], [.09, .112], [.05, .13], [0, .134]], 0, y, z, 28)}`, BAJA_LAS);
  K.ulang('gandar_baut', `${baut(.0075, .007)} | rot(-90,0,0)`, deret(0, 324, 10).map(a => [.099 * Math.cos(a * RAD), y + .094, z + .099 * Math.sin(a * RAD)]), BAJA);
  DUA.forEach(([s, sd]) => {
    // tromol bersirip, naf, lima baut roda
    K.add(`tromol_${sd}`, bubutX([[0, .575], [.128, .575], [.142, .582], [.142, .606], [.137, .609], [.142, .612], [.142, .63], [.137, .633], [.142, .636], [.142, .655], [.13, .672], [.062, .676], [.058, .69], [.036, .692], [.034, .71], [0, .712]].map(([r, d]) => [r, d]), s, 0, y, z, 40), KARATAN);
    K.ulang(`baut_roda_${sd}`, `cyl(.0068,.034,segs=12,axis=x)`, deret(18, 306, 5).map(a => [s * .69, y + .0575 * Math.cos(a * RAD), z + .0575 * Math.sin(a * RAD)]), BAJA);
    K.add(`piring_rem_${sd}`, silinder(.152, .008, s * .569, y, z, 'x', 40), BAJA_GELAP);
    // lengan ayun: dari dudukan di depan, lewat atas gandar, sampai bawah per
    K.add(`lengan_${sd}`, `${prismaX([[1.075, .325], [1.075, .372], [1.2, .378], [1.4, .407], [1.68, .407], [1.69, .395], [1.68, .383], [1.42, .381], [1.2, .345]], s * xp - .04, s * xp + .04)} | bevel(sharp,.004)`, BAJA_GELAP);
    K.add(`lengan_bus_${sd}`, `${silinder(.03, .094, s * xp, 1.09, .349, 'x', 20)}`, KARET);
    K.add(`lengan_dudukan_${sd}`, gab([-1, 1].map(q => prismaX([[1.055, .3], [1.13, .3], [1.12, .37], [1.09, .388], [1.06, .37]], s * xp + q * .052 - .003, s * xp + q * .052 + .003)).concat([silinder(.008, .13, s * xp, 1.09, .349, 'x', 12)])), BAJA_LAS);
    K.add(`klem_${sd}`, gab([-1, 1].map(q => pipaH([[s * xp + q * .03, y - .046, .42], ...deret(180, 360, 9).map(a => [s * xp + q * .03, y + .046 * Math.cos(a * RAD), z + .046 * Math.sin(a * RAD)]), [s * xp + q * .03, y + .046, .42]], .0055, 8))), BAJA_LAS);
    K.ulang(`klem_mur_${sd}`, baut(.0095, .009), [-1, 1].flatMap(q => [-1, 1].map(u => [s * xp + q * .03, y + u * .046, .4055])), BAJA);
    // mangkuk dudukan per + karet
    K.add(`dudukan_per_${sd}`, geser(bubut([[0, .404], [.074, .404], [.077, .41], [.077, .421], [.073, .421], [.071, .412], [0, .412]], 32), s * xp, ys, 0), BAJA_LAS);
    K.add(`dudukan_karet_${sd}`, geser(bubut([[0, .4115], [.0695, .4115], [.0695, .4195], [0, .4195]], 28), s * xp, ys, 0), KARET);
    // peredam: tabung ikut gandar, batang + mata atas ikut badan
    const a = [s * .53, y - .06, .33], b = [s * .515, y - .175, .7], u = q => a.map((v, i) => v + (b[i] - v) * q);
    K.add(`peredam_tabung_${sd}`, `${pipaH([u(.06), u(.56)], .025, 20)} | add(${pipaH([u(.54), u(.6)], .0275, 20)})`, GELAP);
    K.add(`peredam_mata_${sd}`, silinder(.018, .044, a[0], a[1], a[2], 'x', 18), KARET);
    K.add(`peredam_dudukan_${sd}`, gab([kotak(.05, .06, .01, a[0], a[1] + .015, .31, .002), silinder(.007, .07, a[0], a[1], a[2], 'x', 10)]), BAJA_GELAP);
    K.add(`r_peredam_batang_${sd}`, pipaH([u(.4), u(.96)], .0075, 12), KROM);
    K.add(`r_peredam_mata_${sd}`, silinder(.0165, .04, b[0], b[1], b[2], 'x', 18), KARET);
  });
  poros(K, 'peredam', 0, 1.3, .7, ['py', -.12, .12]);
  // per lama dan per tebal di tempat yang sama (tampilkan salah satu)
  [['perlama', .0055, 6.5, KARATAN], ['perbaru', .0085, 5.2, CAT_BARU]].forEach(([id, r, n, bhn]) => {
    poros(K, id, 0, ys, z0, ['sy', .55, 1.15]);
    DUA.forEach(([s, sd]) => K.add(`r_${id}_kawat_${sd}`, geser(perKeong(r, .06, z0, h, n), s * xp, ys, 0), bhn));
  });
  // pipa rem
  K.add('pipa_rem', gab([-1, 1].map(s => pipaH(halus([[0, y + .05, z + .1], [s * .12, y + .045, z + .1], [s * .2, y + .045, z + .03], [s * .44, y + .043, z + .02], [s * .56, y + .06, z + .06]], 4), .004, 6))), TEMBAGA);
  K.titik.per = [[-xp, z0, -ys, 0, 'dasar per kiri'], [xp, z0, -ys, 0, 'dasar per kanan'], [-xp, z0 + h, -ys, 0, 'puncak per kiri (dudukan atas ada di mobil-sedan-87-bongkar)']];
  K.titik.berdiri = [[-1.55, 0, -1.5, Math.PI / 2, 'montir jongkok di depan rumah roda kiri'], [1.55, 0, -1.5, -Math.PI / 2, 'rumah roda kanan']];
  K.titik.kamera = [[-2.1, .55, -1.75, -.6, .45, -1.5]];
});

/* =====================================================================================================
   5. RANGKA BAGASI: rangka besi siku yang dilas ke lantai bagasi. Titik asal dan arah = titik asal oven (mulut −y).
   Oven dijepit empat klem di sambungan bata baris pertama; baut klem tegak, dikencangkan dari atas di luar meja batu (x ±0,69).
   ===================================================================================================== */
const RG = { t: .04, xb: .69, yb: .16 };
buat('rangka-bagasi', { nama: 'Rangka besi bagasi', kelompok: P4, acuan: 'rangka besi siku 40 × 40 × 4 (perkiraan, mengikuti oven dan bagasi)', ukuran: [1.55, .54, .19], halus: 28, kotor: 0,
  lukis: { besar: true, px: 1024, lumpur: 0, lepas: 1, bagian: { siku: { karat: .12 }, las: { pola: 'logam' } } } }, K => {
  const { t, xb, yb } = RG, SIKU = M('iron', hex('#5f6468'), .5, .5);
  [-1, 1].forEach((u, i) => K.add(`siku_panjang_${i}`, prismaX((u > 0 ? L => L : L => L.reverse())([[u * .264, 0], [u * .264, t], [u * .224, t], [u * .224, t - .004], [u * .26, t - .004], [u * .26, 0]]), -.64, .64), SIKU));
  [-.61, -.22, .22, .61].forEach((x, i) => K.add(`siku_lintang_${i}`, prismaY([[x - .02, 0], [x + .02, 0], [x + .02, .004], [x - .016, .004], [x - .016, .03], [x - .02, .03]], -.26, .26), SIKU));
  DUA.forEach(([s, sd]) => [-1, 1].forEach((u, i) => {
    const id = `${sd}${i}`, n = { l0: 0, r0: 1, l1: 2, r1: 3 }[id];
    // kuping: pelat duduk di atas pipa kotak, dilas ke siku ujung
    K.add(`siku_kuping_${id}`, `${kotak(.155, .05, .03, s * .7, u * yb, .015, .002)}`, SIKU);
    K.add(`siku_pelat_${id}`, kotak(.13, .062, .01, s * .705, u * yb, .035, .001), SIKU);
    K.add(`las_${id}`, gab([kotak(.007, .05, .007, s * .634, u * yb, .032, 0, [0, 45, 0]), ...[-1, 1].map(q => kotak(.13, .006, .006, s * .705, u * yb + q * .0255, .03, 0, [45, 0, 0]))]), LAS);
    // klem: ujung tipis masuk sambungan bata, tumit bertumpu di kuping
    const z0 = t + .1035, J = `r_jepit${n}`, B = `r_baut${n}`;
    K.add(`${J}_batang`, `${prismaY((s > 0 ? L => L : L => L.reverse())([[s * .604, z0], [s * .765, z0], [s * .765, z0 + .013], [s * .63, z0 + .013], [s * .622, z0 + .006], [s * .604, z0 + .006]]), u * yb - .019, u * yb + .019)} | cut(${silinder(.0085, .2, s * xb, u * yb, z0, 'z', 14)})`, BAJA_LAS);
    K.add(`${J}_tumit`, kotak(.024, .036, z0 - t, s * .751, u * yb, (z0 + t) / 2, .001), BAJA_LAS);
    K.add(`${B}_batang`, silinder(.0068, z0 + .012 - .02, s * xb, u * yb, (z0 + .012 + .02) / 2, 'z', 12), BAJA);
    K.add(`${B}_kepala`, geser(baut(.0125, .011), s * xb, u * yb, z0 + .0135), BAJA);
    poros(K, `baut${n}`, s * xb, u * yb, z0, ['py', 0, .12]); poros(K, `jepit${n}`, s * xb, u * yb, z0, ['px', 0, .1]);
  }));
  K.add('las_sudut', gab([-.61, -.22, .22, .61].flatMap(x => [-1, 1].map(u => kotak(.036, .008, .008, x, u * .222, .004, 0, [45, 0, 0])))), LAS);
  K.titik.pasang = [[0, .467, -2.28, Math.PI, 'letak di mobil-sedan-87-* (lantai bagasi)']];
  K.titik.oven = [[0, t, 0, 0, 'titik asal oven-batu-gas di atas rangka']];
  K.titik.baut = [-1, 1].flatMap(u => [-1, 1].map(s => [s * xb, +(t + .1295).toFixed(3), -u * yb, 0, `kepala baut ${{ '-1-1': 0, '1-1': 1, '-11': 2, '11': 3 }[`${s}${u}`]}`]));
});

/* =====================================================================================================
   6. MOBIL VERSI BONGKAR: salinan mobil-sedan-87-butut, kulit luar tidak diubah
   ===================================================================================================== */
{ const { DATA: SIPIL } = await import('./kit-mobil-sipil.mjs'), asal = SIPIL['mobil-sedan-87-butut'];
  const src = fs.readFileSync(new URL('../../assets/forma/src/mobil-sedan-87-butut.forma', import.meta.url), 'utf8'), lukisAsal = JSON.parse(src.split('\n').find(l => l.startsWith('# lukis:')).slice(8));
  const arch = (r, xa, xb) => prismaX([[1.45 - r, .29], ...deret(180, 0, 15).map(a => [1.45 + r * Math.cos(a * RAD), .344 + r * Math.sin(a * RAD)]), [1.45 + r, .29]], xa, xb);
  const dua = fn => DUA.map(([s]) => (s > 0 ? fn(1) : fn(-1)));
  const rentang = (s, r, a, b) => (s > 0 ? arch(r, a, b) : arch(r, -b, -a));
  buat('mobil-sedan-87-bongkar', { nama: 'Sedan 1987 cat pudar, versi bongkar', kelompok: P4, acuan: asal.acuan, tahun: 1987, ukuran: asal.ukuran, halus: asal.halus, kotor: asal.kotor,
    lukis: { ...lukisAsal, px: 2048, awalan: 0, bagian: { ...lukisAsal.bagian, rumah_roda: { pola: 'cat', aus: 0 }, r_bautengsel_kepala: { karat: .9 }, engsel_dudukan: { karat: .5 }, r_bagasi_engsel: { karat: .4 } } } }, K => {
    dariStok(K, 'mobil-sedan-87-butut', { data: { poros: asal.poros, gerak: asal.gerak, anak: asal.anak, titik: asal.titik },
      buang: /^(per_belakang|gandar_belakang|arch_dalam1)/,
      ganti: (b, n) => {
        if (n === '_Hk') return `${b}${dua(s => ` | cut(${rentang(s, .42, .44, .64)})`).join('')}`;                                                  // rumah roda belakang sampai x 0,44
        if (n === '_Hks') return `${b}${dua(s => ` | cut(${kotak(.05, .16, .13, s * .6, 1.94, .85)})`).join('')}`;                                  // takik lengan engsel di sekat bagasi
        if (n === 'kotak_pizza') return b.replace('move(-0.32,', 'move(-0.17,').replace('move(-0.3,', 'move(-0.16,').replace('move(-0.33,', 'move(-0.17,');   // kardus digeser supaya tidak menembus rumah roda
        if (/^(jok_belakang|karpet)/.test(n)) return b.replace(/ \| mat\(/, `${dua(s => ` | cut(${rentang(s, .45, .43, .9)})`).join('')} | mat(`);          // jok belakang melipir rumah roda
        return b;
      } });
    const CAT_DALAM = CAT('#6e3a33', .85, .05), KOLONG = CAT('#2a2b2d', .85, .05);
    DUA.forEach(([s, sd]) => {
      K.add(`rumah_roda_${sd}`, `${rentang(s, .436, .432, .63)} | cut(${rentang(s, .412, .444, .8)}) | cut(${kotak(3, 3, .6, 0, 1.45, .005)})`, KOLONG);
      K.add(`rumah_roda_per_${sd}`, geser(bubut([[0, .684], [.074, .684], [.078, .69], [.078, .712], [.05, .74], [0, .74]], 28), s * SP.per[0], SP.per[1], 0), BAJA_GELAP);
      K.add(`rumah_roda_karet_${sd}`, geser(bubut([[0, .678], [.066, .678], [.066, .686], [0, .686]], 26), s * SP.per[0], SP.per[1], 0), KARET);
      // engsel: dudukan di rak bawah bibir bagasi, pin, lengan leher angsa yang menjorok 15 cm ke ruang bagasi
      K.add(`engsel_dudukan_${sd}`, gab([kotak(.15, .085, .004, s * .6, 1.876, .872, .001), ...[-1, 1].map(q => prismaX([[1.838, .872], [1.9, .872], [1.862, .908], [1.838, .912]], s * .6 + q * .021 - .002, s * .6 + q * .021 + .002))]), BAJA_LAS);
      K.add(`engsel_pin_${sd}`, silinder(.006, .056, s * .6, 1.848, .898, 'x', 12), BAJA);
      const g = halus([[1.848, .898], [1.9, .872], [1.96, .826], [2.03, .782], [2.09, .775], [2.13, .805], [2.142, .85], [2.15, .902]], 4);
      K.add(`r_bagasi_engsel_${sd}`, lembar(g.map(([y, z]) => [-1, 1].map(q => [s * .6 + q * .014, y, z])), .007), BAJA_LAS);
      K.add(`r_bagasi_tapak_${sd}`, kotak(.07, .16, .006, s * .6, 2.2, .9055, .001), BAJA_LAS);
    });
    K.ulang('r_bautengsel_kepala', baut(.0115, .011), DUA.flatMap(([s]) => [-.053, .053].map(d => [s * .6 + d, 1.878, .8735])), KARATAN);
    K.add('rak_engsel', kotak(1.44, .15, .008, 0, 1.862, .866), CAT_DALAM);
    poros(K, 'bagasi', 0, 1.845, .905, ['x', 0, 1.2]);
    poros(K, 'bautengsel', 0, 1.878, .88, ['py', 0, .2]);
    K.titik.baut_engsel = DUA.flatMap(([s]) => [-.053, .053].map(d => [+(s * .6 + d).toFixed(3), .885, -1.878, 0, 'kepala baut engsel yang digerinda']));
    K.titik.angkat_bagasi = [[-.7, .93, -2.45, 0, 'pegangan pengangkat kiri'], [.7, .93, -2.45, 0, 'pegangan pengangkat kanan']];
    K.titik.meteran = [[0, .94, -2.58, 0, 'bibir belakang bagasi'], [0, .87, -1.93, 0, 'sekat depan bagasi']];
  });
}

/* =====================================================================================================
   7. MESIN LAS: mesin las kawat beroda dengan tabung gas di belakang
   ===================================================================================================== */
buat('mesin-las', { nama: 'Mesin las beroda', kelompok: P4, acuan: 'mesin las kawat (MIG) beroda dengan tabung gas pelindung', ukuran: [.62, 1.02, 1.32], halus: 30, kotor: .15,
  lukis: { besar: true, px: 1024, lumpur: .12, lepas: 1, bagian: { badan: { aus: .15, belang: .4 }, tabung: { aus: .35, belang: .6 }, rangka: { dasar: 'logam', aus: .4 } } } }, K => {
  const KUN = CAT('#d8a31a', .4, .2), ABU = CAT('#c9ccca', .5, .1);
  // kereta
  K.add('rangka', gab([kotak(.44, .92, .03, 0, .02, .17, .004), kotak(.36, .26, .02, 0, .36, .19, .003), ...[-1, 1].map(s => kotak(.03, .03, .62, s * .19, .235, .48, .003)), kotak(.41, .03, .03, 0, .235, .78, .003)]), BAJA_GELAP);
  K.add('rangka_gagang', pipaH(halus([[-.19, .235, .78], [-.19, .235, .92], [-.17, .27, .99], [0, .285, 1.0], [.17, .27, .99], [.19, .235, .92], [.19, .235, .78]], 4), .014, 12), BAJA_GELAP);
  K.add('gagang_karet', silinder(.019, .2, 0, .283, 1.0, 'x', 18), KARET);
  DUA.forEach(([s, sd]) => {
    K.add(`r_r${sd}_ban`, `cyl(.13,.045,segs=34,axis=x) | bevel(sharp,.009) | move(${s * .255},.36,.13)`, PLASTIK_HITAM);
    K.add(`r_r${sd}_pelek`, `cyl(.082,.05,segs=26,axis=x) | bevel(sharp,.004) | cut(${gab(deret(0, 288, 5).map(q => `cyl(.016,.2,segs=12,axis=x) | move(0,.05,0) | rot(${q},0,0)`))}) | move(${s * .255},.36,.13)`, ABU); poros(K, `r${sd}`, s * .255, .36, .13, ['x', 0, 6.283]);
    K.add(`r_f${sd}_ban`, `cyl(.055,.03,segs=24,axis=x) | bevel(sharp,.005) | move(${s * .17},-.36,.055)`, PLASTIK_HITAM); K.add(`r_f${sd}_pelek`, geser('cyl(.03,.036,segs=18,axis=x)', s * .17, -.36, .055), ABU); poros(K, `f${sd}`, s * .17, -.36, .055, ['x', 0, 6.283]);
    K.add(`garpu_${sd}`, gab([...[-1, 1].map(q => prismaX([[-.385, .05], [-.335, .05], [-.3, .155], [-.37, .155]], s * .17 + q * .021 - .002, s * .17 + q * .021 + .002)), silinder(.007, .05, s * .17, -.36, .055, 'x', 10)]), BAJA);
  });
  K.add('poros_belakang', silinder(.011, .54, 0, .36, .13, 'x', 14), BAJA);
  // badan mesin: kotak kuning, muka hitam miring, kisi angin
  K.add('badan', `${prismaX([[-.42, .19], [.2, .19], [.2, .74], [-.33, .74], [-.42, .52]], -.185, .185)} | bevel(sharp,.012)`, KUN);
  K.add('badan_bawah', kotak(.378, .628, .07, 0, -.11, .235, .003), GELAP);
  const n = Math.atan2(.09, .22) / RAD, muka = (x, h, b) => `${b} | rot(${f(-n)},0,0) | move${P(x, -.42 + .09 * h - .001, .52 + .22 * h)}`;   // bidang muka miring: h 0..1
  K.add('panel', muka(0, .5, `box(.32,.012,.2) | bevel(sharp,.003)`), GELAP);
  K.add('panel_layar', gab([-.085, .025].map(x => muka(x, .72, `box(.085,.018,.045) | bevel(sharp,.002)`))), M('skyglass', hex('#ff5a2a'), .2));
  K.ulang('panel_kenop', `${bubut([[0, 0], [.021, 0], [.019, .02], [0, .022]], 22)} | add(box(.005,.036,.006) | move(0,0,.022)) | rot(90,0,0) | rot(${f(-n)},0,0)`, [-.095, -.015, .065].map(x => [x, -.425 + .09 * .3, .52 + .22 * .3]), ABU);
  K.add('panel_saklar', muka(.12, .72, `box(.026,.022,.04) | bevel(sharp,.003)`), MERAH);
  K.ulang('kisi', kotak(.004, .16, .009), DUA.flatMap(([s]) => deret(.4, .64, 9).map(z => [s * .186, .06, z])), GELAP);
  K.ulang('baut_badan', `cyl(.006,.004,segs=8,axis=x)`, DUA.flatMap(([s]) => [[-.34, .27], [.17, .27], [.17, .71], [-.29, .71]].map(([y, z]) => [s * .186, y, z])), BAJA);
  K.add('gagang_atas', gab([pipaH(halus([[0, -.24, .735], [0, -.235, .785], [0, -.19, .8], [0, .0, .8], [0, .05, .785], [0, .055, .735]], 4), .012, 12)]), KARET);
  K.add('colokan', gab([-.09, .09].map(x => `${bubutY([[0, 0], [.03, 0], [.03, .012], [.022, .014], [.02, .035], [0, .035]], x, -.42, .42, 22)}`)), KUNINGAN);
  // kabel stang las tergulung di gantungan samping kanan + kabel massa
  K.add('kait_kabel', gab([[.62, .185], [.45, .185]].map(([z]) => pipaH([[.18, -.18, z], [.245, -.18, z], [.255, -.18, z + .03]], .007, 8))), BAJA_GELAP);
  { const g = []; for (let i = 0; i <= 66; i++) { const a = i / 66 * 3 * 2 * Math.PI + Math.PI / 2; g.push([.2 + .064 * i / 66, -.18 + .122 * Math.cos(a), .535 + .128 * Math.sin(a)]); }
    K.add('kabel_gulung', pipaH(g, .0095, 8), PLASTIK_HITAM); }
  K.add('kabel_keluar', pipaH(halus([[-.09, -.455, .42], [-.09, -.53, .37], [-.03, -.57, .24], [.09, -.55, .2], [.19, -.46, .26], [.225, -.33, .37], [.205, -.22, .43]], 3), .0095, 8), PLASTIK_HITAM);
  K.add('kabel_massa', pipaH(halus([[.09, -.455, .42], [.1, -.51, .38], [.1, -.53, .22], [.06, -.545, .06], [-.05, -.56, .012], [-.2, -.52, .012], [-.27, -.4, .012]], 5), .009, 8), CAT('#c22622', .6));
  K.add('klem_massa', gab([kotak(.05, .11, .018, -.285, -.33, .014, .004), kotak(.04, .05, .024, -.285, -.29, .02, .004)]), KUNINGAN);
  // tabung gas pelindung di belakang, dua sabuk, katup, pengatur dengan dua jam
  K.add('tabung', geser(bubut([[0, .2], [.095, .2], [.105, .215], [.105, .98], [.096, 1.04], [.066, 1.085], [.036, 1.105], [.036, 1.13], [0, 1.13]], 30), 0, .37, 0), CAT('#2f6b4a', .45, .15));
  K.add('tabung_sabuk', gab([.42, .72].map(z => `${cincin(.1065, .0055, 30)} | scale(1,1,1.6) | move(0,.37,${z})`)), BAJA_GELAP);
  K.add('tabung_katup', gab([silinder(.017, .07, 0, .37, 1.16, 'z', 16), silinder(.012, .06, 0, .335, 1.165, 'y', 14)]), KUNINGAN);
  K.add('tabung_roda_katup', `${cincin(.029, .006, 20)} | add(box(.056,.007,.006)) | add(box(.007,.056,.006)) | move(0,.37,1.2)`, MERAH);
  K.add('pengatur', gab([geser('cyl(.026,.045,segs=20,axis=y)', 0, .285, 1.165), geser('cyl(.0125,.03,segs=14,axis=y)', 0, .25, 1.165)]), KUNINGAN);
  [[-.047, 1.2], [.047, 1.2]].forEach(([x, z], i) => { K.add(`jam_${i}`, `${bubutY([[0, -.012], [.029, -.012], [.029, .008], [.025, .011], [0, .011]], x, .27, z, 24)}`, BAJA); K.add(`jam_muka_${i}`, geser('cyl(.024,.004,segs=22,axis=y)', x, .2595, z), M('paint', hex('#f1eee2'), .5)); K.add(`jam_jarum_${i}`, `box(.003,.004,.02) | move(0,0,.006) | rot(0,${i ? 50 : -35},0) | move${P(x, .2565, z)}`, MERAH); K.add(`jam_pipa_${i}`, pipaH([[x, .28, z], [x * .35, .285, 1.172]], .006, 8), KUNINGAN); });
  K.add('selang_gas', pipaH(halus([[0, .25, 1.15], [.01, .225, 1.12], [.05, .225, 1.0], [.09, .232, .85], [.11, .235, .7], [.1, .2, .62]], 5), .007, 8), CAT('#2f6b4a', .7));
  K.titik.pegang = [[0, 1.0, -.283, 0, 'gagang dorong']]; K.titik.berdiri = [[0, 0, -.85, 0, 'pendorong']]; K.titik.kabel = [[.24, .67, .18, 0, 'ujung gulungan kabel → genggam-stang-las (kabel hidup digambar di engine)']];
});

/* =====================================================================================================
   8. BARANG GENGGAM: titik (0,0,0) = genggaman tangan kanan, z searah gagang ke sisi ibu jari, depan = −y (kontrak kit-genggam.mjs)
   ===================================================================================================== */
const G4 = (k, nama, acuan, ukuran, lukis, gambar) => buat(`genggam-${k}`, { nama, kelompok: P4, acuan, ukuran, halus: 40, kotor: 0, lukis: { px: 1024, lepas: 1, ...lukis } }, gambar);

G4('gerinda', 'Gerinda tangan', 'gerinda sudut 125 mm, badan Ø 60 mm', [.23, .14, .42], { bagian: { r_piring_batu: { pola: 'batu' } } }, K => {
  const HIJAU = CAT('#1c6f78', .45, .1), zk = .19;
  // badan: gagang belakang, badan motor Ø 6 cm, leher
  K.add('badan', bubut([[0, -.165], [.02, -.165], [.027, -.158], [.0295, -.14], [.0285, -.06], [.0275, 0], [.0285, .05], [.0305, .075], [.031, .125], [.029, .14], [0, .14]], 32), HIJAU);
  K.add('karet_genggam', bubut([[0, -.07], [.0295, -.07], [.0312, -.064], [.0305, -.03], [.0302, 0], [.0305, .03], [.0315, .052], [.0295, .058], [0, .058]], 32), PLASTIK_HITAM);
  K.ulang('karet_alur', cincin(.0302, .0014, 30), deret(-.05, .04, 8).map(z => [0, 0, z]), KARET);
  K.add('kisi_udara', gab(deret(0, 300, 6).map(a => `box(.012,.006,.034) | bevel(sharp,.001) | move(0,-.0285,-.115) | rot(0,0,${a})`)), GELAP);
  K.add('saklar', kotak(.016, .009, .036, .0, .0322, .072, .003), MERAH);
  // kepala roda gigi aluminium, poros ke depan (−y)
  K.add('kepala', `${geser(`${bubut([[0, 0], [.031, 0], [.034, .012], [.034, .03], [.028, .05], [0, .052]], 28)}`, 0, 0, .138)} | add(${geser('cyl(.0275,.062,segs=28,axis=y) | bevel(sharp,.004)', 0, -.002, zk)})`, BAJA_LAS);
  K.ulang('kepala_baut', 'cyl(.0035,.005,segs=8)', [[-.024, -.018], [.024, -.018], [-.024, .018], [.024, .018]].map(([x, y]) => [x, y, .171]), GELAP);
  K.add('kepala_tombol', geser('cyl(.008,.008,segs=14,axis=y)', 0, .032, zk), GELAP);
  K.add('poros', silinder(.009, .03, 0, -.045, zk, 'y', 16), BAJA);
  // pelindung setengah lingkaran menghadap pemakai (bawah)
  { const R = .069, y0 = -.034, y1 = -.071, busur = (r, a0, a1, n) => deret(a0, a1, n).map(a => [r * Math.cos(a * RAD), zk + r * Math.sin(a * RAD)]);
    K.add('pelindung', `${prismaY([...busur(R, -185, 5, 25), ...busur(.02, 5, -185, 13)], y0 - .003, y0)} | add(${prismaY([...busur(R, -185, 5, 25), ...busur(R - .003, 5, -185, 25)], y1, y0)})`, BAJA_GELAP); }
  // piringan Ø 12,5 cm + mur
  poros(K, 'piring', 0, -.054, zk, ['z', 0, 6.283]);
  K.add('r_piring_batu', `${bubutY([[0, -.002], [.03, -.002], [.036, .001], [.0625, .001], [.0625, .006], [.036, .006], [.03, .003], [0, .003]].map(([r, d]) => [r, d]), 0, -.054, zk, 40)}`, M('stone', hex('#5b4a3c'), .95));
  K.add('r_piring_cincin', `torus(.045,.0022,segs=36) | scale(1,1,.5) | rot(90,0,0) | move(0,-.0603,${zk})`, MERAH);
  K.add('r_piring_mur', gab([geser('cyl(.0155,.007,segs=22,axis=y)', 0, -.0605, zk), geser('cyl(.0105,.012,segs=6,axis=y)', 0, -.063, zk)]), BAJA);
  // gagang samping di +x (tangan kiri)
  K.add('gagang_samping', `${bubut([[0, .0], [.0085, 0], [.0085, .012], [.021, .014], [.021, .02], [.0155, .028], [.0165, .055], [.0178, .08], [.0168, .108], [.02, .114], [.0195, .124], [0, .128]], 26)} | rot(0,90,0) | move(.027,0,${zk})`, PLASTIK_HITAM);
  K.add('kabel', pipaH(halus([[0, 0, -.16], [0, 0, -.19], [0, .006, -.215], [0, .02, -.235]], 4), .0048, 8), PLASTIK_HITAM);
  K.add('kabel_karet', bubut([[0, -.192], [.0065, -.192], [.0095, -.165], [0, -.16]], 14), PLASTIK_HITAM);
  K.titik.pegang = [[0, 0, 0, 0, 'tangan kanan di badan'], [.1, zk, 0, 0, 'tangan kiri di gagang samping (arah x)']];
  K.titik.percik = [[0, +(zk + .0625).toFixed(3), .057, 0, 'bibir atas piringan: titik gerinda, percikan ke +y/+z']];
  K.titik.kabel = [[0, -.235, -.02, 0, 'pangkal kabel listrik']];
});

G4('stang-las', 'Stang las', 'stang las kawat (MIG)', [.04, .15, .35], {}, K => {
  const J = CAT('#e08a1e', .5, .1);
  K.add('gagang', `loft([${[[-.1, .012, .015, 0], [-.09, .0155, .0195, 0], [-.04, .016, .021, 0], [.02, .0165, .0215, -.001], [.06, .015, .02, -.003], [.085, .0125, .0155, -.007]].map(([z, a, b, y]) => `(${z},[${Array.from({ length: 22 }, (_, i) => { const t = i / 22 * 2 * Math.PI; return P(a * Math.cos(t), y + b * Math.sin(t)); }).join(',')}])`).join(',')}])`, J);
  K.add('gagang_karet', gab(deret(-.075, .03, 8).map(z => `${cincin(.0163, .0016, 22)} | scale(1.02,1.3,1) | move(0,0,${f(z)})`)), PLASTIK_HITAM);
  const L = halus([[0, -.006, .08], [0, -.012, .115], [0, -.03, .15], [0, -.058, .178], [0, -.09, .196]], 5);
  K.add('leher', pipaH(L, .0085, 14), KUNINGAN);
  const T = b => `${b} | rot(60,0,0) | move(0,-.09,.196)`;
  K.add('corong', T(bubut([[0, -.012], [.0125, -.012], [.0145, -.006], [.0145, .042], [.0115, .062], [.0085, .062], [.0095, .045], [0, .045]], 24)), TEMBAGA);
  K.add('corong_isolator', T(bubut([[0, -.024], [.011, -.024], [.0125, -.018], [.0125, -.01], [0, -.01]], 22)), PLASTIK_HITAM);
  K.add('kawat', T(silinder(.0016, .04, 0, 0, .06, 'z', 6)), BAJA);
  poros(K, 'pelatuk', 0, -.017, .052, ['x', -.18, 0]);
  K.add('r_pelatuk_bilah', `${prismaX([[-.017, .058], [-.026, .05], [-.032, .02], [-.027, .012], [-.017, .02]], -.0065, .0065)} | bevel(sharp,.0015)`, MERAH);
  K.add('kabel_karet', bubut([[0, -.15], [.0095, -.15], [.0125, -.1], [0, -.095]], 18), PLASTIK_HITAM);
  K.add('kabel', pipaH(halus([[0, 0, -.14], [0, 0, -.17], [0, .008, -.195], [0, .022, -.215]], 4), .0082, 10), PLASTIK_HITAM);
  const u = [-.09 - Math.sin(60 * RAD) * .08, .196 + Math.cos(60 * RAD) * .08];
  K.titik.pegang = [[0, 0, 0, 0, 'gagang, telunjuk di pelatuk']]; K.titik.nyala = [[0, +u[1].toFixed(3), +(-u[0]).toFixed(3), 0, 'ujung kawat (busur las)']]; K.titik.kabel = [[0, -.215, -.022, 0, 'pangkal kabel → mesin-las']];
});

G4('topeng-las', 'Topeng las bergagang', 'topeng las tangan', [.25, .14, .5], { bagian: { muka: { aus: .3 } } }, K => {
  // tameng melengkung di atas gagang; muka luar ke −y, gagang di belakangnya
  const L = (u, v, d) => { const w = .118 * (v < .16 ? .74 + .26 * Math.sin(v / .16 * Math.PI / 2) : v > .82 ? 1 - .2 * ((v - .82) / .18) ** 2 : 1), a = u * 62 * RAD, R = w / Math.sin(62 * RAD);
    return [(R + d) * Math.sin(a), -.075 + R * .62 * (1 - Math.cos(a)) * 1.25 - d * Math.cos(a) + .03 * (v - .55) ** 2 * 4 * (v > .55 ? 1.1 : .55), .055 + .33 * v]; };
  const kisi = (d, V, U) => deret(...V).map(v => deret(...U).map(u => L(u, v, d)));
  K.add('muka', `${lembar(kisi(0, [0, 1, 21], [-1, 1, 23]), .0045)} | cut(${kotak(.112, .1, .06, 0, -.09, .27, .006)})`, CAT('#22262c', .45, .1));
  K.add('muka_lis', gab([.02, .98].map(v => pipaH(deret(-1, 1, 21).map(u => L(u, v, 0)), .0042, 8))), PLASTIK_HITAM);
  K.add('bingkai', `${kotak(.136, .016, .084, 0, -.08, .27, .006)} | cut(${kotak(.104, .1, .052, 0, -.08, .27)})`, MERAH);
  K.add('bingkai_leher', `${kotak(.128, .03, .076, 0, -.06, .27, .003)} | cut(${kotak(.104, .1, .052, 0, -.06, .27)})`, PLASTIK_HITAM);
  K.add('kaca', kotak(.108, .005, .056, 0, -.078, .27), M('glass', hex('#0f2a1c'), .08, .1));
  K.add('kaca_baut', gab([-1, 1].flatMap(s => [-1, 1].map(u => geser('cyl(.0038,.005,segs=8,axis=y)', s * .06, -.0885, .27 + u * .034)))), BAJA);
  K.add('gagang', bubut([[0, -.075], [.015, -.075], [.0185, -.066], [.0165, -.035], [.0175, 0], [.0165, .035], [.0145, .06], [.012, .075], [0, .075]], 26), M('wood', hex('#a5713f'), .6));
  K.add('gagang_batang', pipaH(halus([[0, 0, .06], [0, -.004, .09], [0, -.03, .115], [0, -.058, .125]], 4), .0065, 10), BAJA);
  K.add('gagang_pelat', kotak(.05, .006, .05, 0, -.0585, .128, .003), BAJA);
  K.titik.pegang = [[0, 0, 0, 0, 'gagang kayu']]; K.titik.mata = [[0, .27, -.02, 0, 'muka pemakai di sini, melihat lewat kaca ke +z']];
});

G4('kunci-momen', 'Kunci momen', 'kunci momen klik 1/2 inci, 500 mm', [.045, .075, .5], { bagian: { batang: { arah: 'z' } } }, K => {
  K.add('gagang', bubut([[0, -.075], [.012, -.075], [.0155, -.07], [.0155, .06], [.0135, .066], [0, .066]], 28), GELAP);
  K.add('gagang_alur', gab(deret(0, 330, 12).map(a => `box(.0022,.0022,.11) | rot(0,0,45) | move(0,-.0155,-.004) | rot(0,0,${a})`)), GELAP);
  K.add('kenop', bubut([[0, -.105], [.0115, -.105], [.0135, -.1], [.0135, -.082], [.011, -.075], [0, -.075]], 22), MERAH);
  K.add('batang', bubut([[0, .06], [.0128, .06], [.0128, .1], [.0105, .106], [.0105, .3], [.0118, .306], [.0118, .335], [0, .335]], 26), BAJA);
  K.add('skala', `box(.012,.004,.06) | bevel(sharp,.0008) | move(0,-.0112,.15)`, M('paint', hex('#e9e6da'), .5));
  K.add('gelang', bubut([[0, .098], [.0145, .098], [.0145, .108], [0, .108]], 24), BAJA_GELAP);
  // kepala gigi searah, soket ke −y
  K.add('kepala', `cyl(.0215,.028,segs=32,axis=y) | bevel(sharp,.0035) | add(loft([(-.05,[${[[-.009, -.0095], [.009, -.0095], [.009, .0095], [-.009, .0095]].map(q => P(...q)).join(',')}]),(-.012,[${[[-.017, -.012], [.017, -.012], [.017, .012], [-.017, .012]].map(q => P(...q)).join(',')}])])) | move(0,0,.372)`, BAJA);
  K.add('kepala_tuas', `${geser('cyl(.0115,.006,segs=20,axis=y)', 0, .0165, .372)} | add(${kotak(.007, .005, .024, 0, .017, .356, .001)})`, GELAP);
  poros(K, 'soket', 0, -.02, .372, ['z', 0, 6.283]);
  K.add('r_soket_badan', `${bubutY([[0, .012], [.0125, .012], [.0125, .03], [.0165, .034], [.0165, .062], [0, .062]].map(([r, d]) => [r, d]), 0, 0, .372, 26)}`.replace('rot(90,0,0)', 'rot(90,0,0)') + ` | cut(cyl(.0118,.03,segs=6,axis=y) | move(0,-.055,.372))`, KROM);
  K.titik.pegang = [[0, 0, 0, 0, 'gagang'], [0, .372, 0, 0, 'tangan kiri menekan kepala']]; K.titik.soket = [[0, .372, .06, 0, 'mulut soket: tempelkan ke kepala baut']];
});

G4('botol-semprot', 'Botol semprot sabun', 'botol semprot 500 ml', [.09, .15, .28], { bagian: { cairan: { pola: 'polos' }, botol: { pola: 'polos' } } }, K => {
  // digenggam di leher, telunjuk di pelatuk; badan botol di bawah tangan
  const B = [[0, -.205], [.036, -.205], [.042, -.198], [.0425, -.12], [.041, -.075], [.032, -.045], [.02, -.028], [.0155, -.016], [.0155, .012], [0, .012]];
  K.add('botol', bubut(B, 32), M('paint', hex('#e8f1f2'), .3));
  K.add('cairan', bubut([[0, -.18], [.0432, -.18], [.0432, -.12], [.0418, -.088], [0, -.088]], 32), M('paint', hex('#5cc0d8'), .25));
  K.add('botol_tutup', `${bubut([[0, .006], [.0185, .006], [.0185, .026], [.0165, .03], [0, .03]], 28)}`, CAT('#1d62b5', .45));
  K.ulang('botol_alur', 'box(.0018,.0018,.017)', deret(0, 342, 20).map(a => [.0186 * Math.cos(a * RAD), .0186 * Math.sin(a * RAD), .016]), CAT('#1d62b5', .45));
  K.add('kepala', `${prismaX([[.036, .034], [.032, .056], [.012, .068], [-.05, .068], [-.062, .062], [-.062, .046], [-.022, .042], [-.012, .028], [.01, .028]], -.0135, .0135)} | bevel(sharp,.003)`, CAT('#1d62b5', .45));
  K.add('nosel', `${geser('cyl(.0095,.018,segs=8,axis=y)', 0, -.069, .054)}`, CAT('#f0f0ea', .4)); K.add('nosel_lubang', geser('cyl(.0028,.004,segs=10,axis=y)', 0, -.0785, .054), GELAP);
  poros(K, 'pelatuk', 0, -.03, .046, ['x', 0, .38]);
  K.add('r_pelatuk_bilah', `${prismaX([[-.024, .048], [-.038, .046], [-.047, .026], [-.05, -.004], [-.054, -.022], [-.046, -.024], [-.041, -.004], [-.034, .018], [-.024, .034]], -.008, .008)} | bevel(sharp,.0018)`, MERAH);
  K.add('pipa_hisap', silinder(.003, .19, 0, 0, -.09, 'z', 8), CAT('#f0f0ea', .4));
  K.titik.pegang = [[0, 0, 0, 0, 'leher botol, telunjuk di pelatuk']]; K.titik.semprot = [[0, .054, .08, 0, 'nosel, semburan ke +z']];
});

G4('meteran', 'Meteran', 'meteran saku 8 m; pita tertarik 44 inci = 1,118 m', [.045, 1.17, .085], { lepas: 1, bagian: { r_pita_bilah: { pola: 'polos' }, r_pita_garis: { pola: 'polos' } } }, K => {
  const L = 1.1176, zp = -.03, y0 = -.04;
  K.add('rumah', `${prismaX(halus([[-.04, -.036], [.036, -.036], [.041, -.028], [.041, .012], [.026, .036], [0, .041], [-.024, .036], [-.04, .014]], 3, true), -.019, .019)} | bevel(sharp,.004)`, KUNING_CAT);
  K.add('rumah_karet', gab([kotak(.044, .087, .008, 0, 0, -.0355, .003), `${prismaX([[.03, -.03], [.0445, -.03], [.0445, .016], [.028, .041], [.02, .036], [.034, .012]], -.0215, .0215)} | bevel(sharp,.002)`]), PLASTIK_HITAM);
  K.add('rumah_piringan', gab([-1, 1].map(s => geser('cyl(.0235,.003,segs=30,axis=x)', s * .0205, .0, .003))), BAJA);
  K.add('kunci_pita', `${kotak(.018, .012, .016, 0, -.036, .024, .003, [32, 0, 0])}`, MERAH);
  K.add('jepit_sabuk', kotak(.016, .004, .05, 0, .047, .0, .001), BAJA);
  // pita baja cekung; garis tiap inci, garis panjang tiap 12 inci (tanpa angka)
  poros(K, 'pita', 0, y0, zp, ['sz', .02, 1.6]); poros(K, 'ujung', 0, y0 - L, zp, ['pz', -L + .02, .7]);
  const lk = x => .0028 * (x / .0125) ** 2;
  K.add('r_pita_bilah', lembar([0, -L].map(d => deret(-.0125, .0125, 7).map(x => [x, y0 + d, zp + lk(x)])), .0009), M('paint', hex('#f3d34a'), .4));
  K.ulang('r_pita_garis', kotak(.009, .0016, .0009, -.0075, 0, zp + .0026), deret(1, 43, 43).filter(i => i % 12).map(i => [0, y0 - i * .0254, 0]), M('paint', hex('#1b1b1b'), .6));
  K.ulang('r_pita_kaki', kotak(.021, .0032, .0009, 0, 0, zp + .0024), [12, 24, 36].map(i => [0, y0 - i * .0254, 0]), M('paint', hex('#c2261e'), .6));
  K.add('r_ujung_kait', gab([kotak(.02, .022, .0012, 0, y0 - L + .008, zp - .0008), kotak(.021, .0014, .016, 0, y0 - L - .003, zp - .008)]), BAJA);
  K.titik.pegang = [[0, 0, 0, 0, 'rumah meteran di telapak'], [0, zp, +(-y0 + L).toFixed(3), 0, 'ujung pita, orang kedua atau bibir bagasi']];
  K.titik.pita = [[0, zp, -y0, 0, 'mulut pita: r_pita.scale.z = panjang / 1,118; r_ujung.position.z += panjang − 1,118']];
});

[['per-lama', 'Per lama karatan', .0055, 6.5, KARATAN, { karat: 1 }], ['per-tebal', 'Per baru kawat tebal', .0085, 5.2, CAT_BARU, { belang: .2 }]].forEach(([k, nama, r, n, bhn, o]) =>
  G4(k, nama, `per keong Ø 12 cm, tinggi 26 cm, kawat ${r * 2000} mm`, [.12, .12, .26], { bagian: { kawat: { pola: k === 'per-lama' ? 'logam' : 'cat', ...o } } }, K => {
    K.add('kawat', perKeong(r, .06, -.13, .26, n, 24, 12), bhn);
    K.titik.pegang = [[0, 0, 0, 0, 'sisi kawat di telapak (Ø 12 cm: dua tangan, atau satu tangan dari atas)'], [0, .13, 0, 0, 'puncak'], [0, -.13, 0, 0, 'dasar']];
  }));
/* =====================================================================================================
   9. LATAR AREA STUDIO: gerai Marv, panggung roda, pojok wawancara, ruang cat, lampu sorot, CCTV
   Titik asal = tengah area di lantai, muka terbuka ke −y (engine +z). Letak dan putaran di studio: DATA['studio-bolt'].titik.area
   ===================================================================================================== */
const KAYU = M('wood', hex('#a8743f'), .7), KAYU_TUA = M('wood', hex('#6d4526'), .75), KARDUS = M('cardboard', hex('#b98d56'), .9), KREM = CAT('#efe2c2', .55), ORANYE = CAT('#e07a1f', .5, .05);
const BOLA_LAMPU = M('skyglass', hex('#ffd98a'), .2), LAMPU_PUTIH = M('skyglass', hex('#fff4e0'), .2), BENING = M('clearglass', hex('#dfeef2'), .15);
/** ban mobil rebah di z 0..w: jari-jari R */
const banRebah = (R = .32, w = .2) => bubut([[R * .6, .02], [R * .72, 0], [R * .93, .008], [R, .035], [R, w - .035], [R * .93, w - .008], [R * .72, w], [R * .6, w - .02], [R * .57, w / 2], [R * .6, .02]], 30);
const alurBan = (R, w) => `${cincin(R + .0005, .006, 30)} | scale(1,1,.8)`;
/** tumpukan ban: [x, y, z, putar]… */
function ban(K, nama, L, R = .32, w = .2) {
  K.ulang(`${nama}_karet`, banRebah(R, w), L.map(q => q.slice(0, 3)), PLASTIK_HITAM, L.map(q => [q[4] || 0, 0, q[3] || 0]));
  K.ulang(`${nama}_kembang`, gab(deret(0, 345, 24).map(a => `box(.014,.026,${f(w - .05)}) | rot(24,0,0) | move(${f(R + .003)},0,${f(w / 2)}) | rot(0,0,${a})`)), L.map(q => q.slice(0, 3)), KARET, L.map(q => [q[4] || 0, 0, q[3] || 0]));
}
/** pelek berlubang, muka ke +z */
const PELEK = `${bubut([[.183, 0], [.205, 0], [.205, .135], [.196, .135], [.192, .02], [.183, .02], [.183, 0]], 30)} | add(cyl(.19,.016,segs=30) | move(0,0,.05) | cut(${gab(deret(0, 288, 5).map(a => `cyl(.026,.2,segs=14) | move(.125,0,0) | rot(0,0,${a})`))})) | add(cyl(.055,.03,segs=20) | move(0,0,.062))`;
/** kain tirai bergelombang di bidang xz pada y tetap */
const kainTirai = (x0, x1, y, z0, z1, n, a = .055) => lembar([z0, z0 + (z1 - z0) * .5, z1].map((z, j) => Array.from({ length: n * 8 + 1 }, (_, i) => { const t = i / (n * 8); return [x0 + (x1 - x0) * t, y + a * (1 - .35 * j / 2) * Math.sin(t * n * 2 * Math.PI) , z]; })), .008);
/** kepala lampu sorot kecil di titik, mengarah turun ke depan/belakang (dongak derajat dari bawah) */
const SOROT = gab([bubut([[0, -.13], [.045, -.13], [.066, -.1], [.066, .1], [.076, .11], [.076, .135], [.063, .135], [.062, .105], [0, .1]], 20)]);

buat('gerai-marv', { nama: 'Gerai suku cadang Marv', kelompok: P4, acuan: 'gerai pameran 6,6 × 3,3 m (perkiraan)', ukuran: [7.9, 5.6, 4.15], halus: 28, kotor: 0,
  lukis: { besar: true, px: 2048, lumpur: 0, lepas: 1, awalan: 0, bagian: { r_tiraikiri_kain: { pola: 'kain' }, r_tiraikanan_kain: { pola: 'kain' }, papan_muka: { pola: 'cat', aus: 0 }, karpet: { pola: 'kain' } } } }, K => {
  const UNGU = M('canvas', hex('#5b2a86'), .85), UNGU_TUA = CAT('#3a2455', .8, .05), EMAS = CAT('#d9a93a', .4, .4);
  const yb = 2.85, yf = -.45, X = 3.3, zt = 3.0;
  // rangka
  K.add('rangka_tiang', gab(DUA.flatMap(([s]) => [yb - .05, yf].map(y => kotak(.09, .09, zt, s * X, y, zt / 2, .006)))), ORANYE);
  K.add('rangka_palang', gab([yb - .05, yf].map(y => kotak(2 * X + .09, .09, .09, 0, y, zt + .045, .006)).concat(DUA.map(([s]) => kotak(.09, yb - yf - .14, .09, s * X, (yb + yf - .05) / 2, zt + .045, .006)))), ORANYE);
  K.add('rangka_telapak', gab(DUA.flatMap(([s]) => [yb - .05, yf].map(y => kotak(.2, .2, .012, s * X, y, .006)))), BAJA_GELAP);
  // dinding belakang papan berlubang + dinding samping setengah
  K.add('dinding_belakang', kotak(2 * X - .1, .04, zt - .06, 0, yb + .02, zt / 2), UNGU_TUA);
  K.add('dinding_samping', gab(DUA.map(([s]) => kotak(.04, yb - yf - .2, 1.05, s * X, (yb + yf - .05) / 2, .56))), KREM);
  K.add('dinding_samping_lis', gab(DUA.map(([s]) => kotak(.07, yb - yf - .16, .05, s * X, (yb + yf - .05) / 2, 1.11, .006))), ORANYE);
  // karpet di depan
  K.add('karpet', kotak(6.2, 2.1, .012, 0, yf - 1.55, .006), M('canvas', hex('#7c2433'), .95)); K.add('karpet_tepi', gab([-1, 1].flatMap(s => [kotak(6.2, .07, .006, 0, yf - 1.55 + s * .95, .0145), kotak(.07, 1.83, .006, s * 2.98, yf - 1.55, .0145)])), EMAS);
  // tenda bergaris melandai ke depan + juntai lengkung
  const NG = 14, lb = (2 * X + .3) / NG, a = [yf - .02, zt + .24], b = [yf - .95, zt - .22];
  [0, 1].forEach(g => { const L = []; for (let i = g; i < NG; i += 2) { const x0 = -X - .15 + i * lb, x1 = x0 + lb, y = b[0] - .004;
      L.push(lembar([[[x0, ...a], [x1, ...a]], [[x0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - .025], [x1, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - .025]], [[x0, ...b], [x1, ...b]]], .012));
      L.push(prismaY([[x0, b[1] + .01], [x1, b[1] + .01], ...deret(0, 180, 9).map(q => [(x0 + x1) / 2 + lb / 2 * Math.cos(q * RAD), b[1] - .13 - .1 * Math.sin(q * RAD)])], y - .006, y + .006)); }
    K.add(`tenda_${g}`, gab(L), g ? KREM : ORANYE); });
  K.add('tenda_penyangga', gab(DUA.map(([s]) => pipaH([[s * X, yf - .04, 2.45], [s * X, b[0] + .03, b[1] - .0]], .016, 8)).concat([silinder(.018, 2 * X + .2, 0, b[0] + .03, b[1] - .022, 'x', 10)])), BAJA);
  // papan nama kosong dengan bola lampu keliling
  K.add('papan_kotak', kotak(4.3, .16, .98, 0, yf + .02, 3.66, .02), UNGU_TUA); K.add('papan_muka', kotak(3.96, .02, .66, 0, yf - .068, 3.66, .006), CAT('#f6ecd2', .6));
  K.add('papan_bingkai', `${kotak(4.36, .05, 1.04, 0, yf - .07, 3.66, .012)} | cut(${kotak(4.0, 1, .7, 0, yf, 3.66)})`, ORANYE);
  K.add('papan_kaki', gab([-1.7, 1.7].map(x => kotak(.07, .07, .2, x, yf + .02, 3.12))), BAJA_GELAP);
  { const T = [...deret(-2.0, 2.0, 15).flatMap(x => [3.225, 4.095].map(z => [x, z])), ...deret(3.4, 3.92, 4).flatMap(z => [-2.09, 2.09].map(x => [x, z]))].map(([x, z]) => [x, yf - .098, z]);
    K.ulang('papan_fiting', geser('cyl(.026,.012,segs=14,axis=y)', 0, 0, 0), T, EMAS); K.ulang('papan_bola', `sphere(.028,segs=14) | move(0,-.026,0)`, T, BOLA_LAMPU); }
  // rel tirai + dua daun tirai ungu
  K.add('rel_tirai', gab([silinder(.017, 2 * X - .1, 0, yf + .16, 2.8, 'x', 14), ...DUA.map(([s]) => kotak(.03, .2, .03, s * (X - .1), yf + .1, 2.8))]), EMAS);
  DUA.forEach(([s]) => { const id = s < 0 ? 'tiraikiri' : 'tiraikanan', x0 = s * (X - .12), x1 = s * .03, xa = Math.min(x0, x1), xb = Math.max(x0, x1);
    K.add(`r_${id}_kain`, kainTirai(xa, xb, yf + .16, .03, 2.74, 12), UNGU);
    K.ulang(`r_${id}_cincin`, `${cincin(.032, .005, 18)} | rot(0,90,0)`, deret(xa + .07, xb - .07, 12).map(x => [x, yf + .16, 2.79]), EMAS);
    poros(K, id, x0, yf + .16, 0, ['sx', .16, 1]); });
  // lampu sorot kecil di palang depan, mengarah ke rak dan meja
  { const T = [-2.4, -.8, .8, 2.4].map(x => [x, yf + .34, 2.86]); K.ulang('lampu_badan', SOROT, T, HITAM, T.map(() => [138, 0, 0])); K.ulang('lampu_muka', geser('cyl(.061,.006,segs=20)', 0, 0, .113), T, LAMPU_PUTIH, T.map(() => [138, 0, 0])); K.ulang('lampu_garpu', gab([silinder(.009, .16, 0, 0, .07, 'z', 8), silinder(.009, .15, 0, 0, 0, 'x', 8)]), T, BAJA_GELAP); K.add('lampu_rel', kotak(5.6, .04, .04, 0, yf + .34, 3.03), BAJA_GELAP); K.add('lampu_rel_ikat', gab([-2.7, 2.7].map(x => kotak(.05, .4, .02, x, yf + .17, 3.06))), BAJA_GELAP); }

  // ---------- tiga rak penuh barang ----------
  const RZ = [.12, .72, 1.3, 1.88], RY = yb - .3, RX = [-2.18, 0, 2.18], lr = 2.0;
  RX.forEach((x, i) => { K.add(`rak_${i}_tiang`, gab([-1, 1].flatMap(s => [-.21, .21].map(d => kotak(.035, .035, 2.35, x + s * (lr / 2 - .02), RY + d, 1.175)))), BAJA_GELAP);
    K.add(`rak_${i}_papan`, gab(RZ.map(z => kotak(lr - .01, .46, .03, x, RY, z, .003)).concat([kotak(lr - .01, .46, .02, x, RY, 2.34)])), KAYU); K.add(`rak_${i}_label`, gab(RZ.map(z => kotak(lr - .1, .008, .028, x, RY - .234, z))), EMAS); });
  const z = i => RZ[i] + .0155;
  // rak kiri: per, pelek, ban
  K.ulang('isi_per_tebal', perKeong(.0085, .06, 0, .26, 5.2, 14, 8), [-3.0, -2.84, -2.68, -2.52].flatMap(x => [-.1, .07].map(d => [x, RY + d, z(1)])), CAT_BARU);
  K.ulang('isi_per_merah', perKeong(.0075, .055, 0, .3, 6, 14, 8), [-2.28, -2.13, -1.98, -1.83, -1.68, -1.53, -1.38].map(x => [x, RY - .06, z(1)]), MERAH);
  K.ulang('isi_pelek', PELEK, [-2.92, -2.46, -2.0, -1.54].map(x => [x, RY + .12, z(2) + .208]), KROM, [0, 1, 2, 3].map(i => [78, 0, i * 17]));
  ban(K, 'isi_ban', [[-2.8, RY - .02, z(0), 0], [-2.8, RY - .02, z(0) + .2, 40], [-2.05, RY - .02, z(0), 12], [-2.05, RY - .02, z(0) + .2, 70], [-1.45, RY - .02, z(0), 5]], .27, .19);
  K.ulang('isi_kotak_a', kotak(.3, .32, .2, 0, 0, .1, .004), [[-2.98, 0], [-2.64, .02], [-2.3, 0], [-1.72, .01], [-1.38, 0]].map(([x, d]) => [x, RY + d, z(3)]), KARDUS, [2, -4, 3, 0, 5].map(q => [0, 0, q]));
  K.ulang('isi_kotak_a_pita', kotak(.05, .324, .204, 0, 0, .1), [[-2.98, 0], [-2.64, .02], [-2.3, 0], [-1.72, .01], [-1.38, 0]].map(([x, d]) => [x, RY + d, z(3)]), KREM, [2, -4, 3, 0, 5].map(q => [0, 0, q]));
  // rak tengah: lampu depan, knalpot, jeriken, peredam, roda gigi
  K.ulang('isi_lampu', `${bubut([[0, -.09], [.03, -.09], [.05, -.06], [.09, -.01], [.095, .02], [.085, .022], [0, .02]], 26)} | rot(82,0,0)`, [-.82, -.58, -.34].map(x => [x, RY - .1, z(2) + .1]), KROM);
  K.ulang('isi_lampu_kaca', `${geser('sphere(.086,segs=24) | scale(1,1,.24)', 0, 0, .02)} | rot(82,0,0)`, [-.82, -.58, -.34].map(x => [x, RY - .1, z(2) + .1]), CAT('#e6edf0', .15, .1));
  K.ulang('isi_peredam', gab([silinder(.028, .2, 0, 0, .13, 'z', 16), silinder(.011, .15, 0, 0, .3, 'z', 10), `${cincin(.018, .008, 14)} | rot(90,0,0) | move(0,0,.385)`, `${cincin(.018, .008, 14)} | rot(90,0,0) | move(0,0,.02)`]), [-.02, .1, .22, .34, .46].map(x => [x, RY - .05, z(2)]), KUNING_CAT, [0, 1, 2, 3, 4].map(() => [0, 0, 90]));
  K.ulang('isi_gigi', `cyl(.085,.03,segs=26) | add(${gab(deret(0, 337.5, 16).map(q => `box(.024,.02,.03) | move(.091,0,0) | rot(0,0,${q})`))}) | cut(cyl(.03,.1,segs=18)) | cut(${gab(deret(0, 300, 6).map(q => `cyl(.012,.1,segs=10) | move(.058,0,0) | rot(0,0,${q})`))})`, [[.64, .1], [.66, .1], [.86, .1]].map(([x], i) => [x + (i === 1 ? .02 : 0), RY - .02 + i * .045, z(2) + .108]), BAJA_LAS, [[80, 0, 5], [80, 0, 20], [80, 0, 12]]);
  K.ulang('isi_jeriken', gab([kotak(.2, .13, .28, 0, 0, .14, .02), kotak(.12, .03, .03, 0, 0, .3, .008), silinder(.018, .05, .07, 0, .295, 'z', 12)]), [-.84, -.58, -.32].map(x => [x, RY - .04, z(1)]), MERAH);
  K.ulang('isi_kaleng', gab([silinder(.055, .16, 0, 0, .08, 'z', 20), silinder(.058, .012, 0, 0, .158, 'z', 20), silinder(.058, .012, 0, 0, .006, 'z', 20)]), [-.06, .07, .2, .33, .46, .59].flatMap((x, i) => [[x, RY - .12, z(1)], ...(i % 2 ? [[x, RY + .02, z(1)]] : [])]), CAT('#2b6f95', .4, .2));
  K.ulang('isi_kaleng2', gab([silinder(.055, .16, 0, 0, .08, 'z', 20), silinder(.058, .012, 0, 0, .158, 'z', 20)]), [[-.0, 0], [.13, 0], [.26, 0], [.39, 0]].map(([x]) => [x, RY - .12, z(1) + .165]), ORANYE);
  K.add('isi_mesin_kecil', gab([kotak(.34, .26, .2, .78, RY, z(1) + .1, .02), silinder(.07, .12, .78, RY, z(1) + .26, 'z', 18), silinder(.09, .05, .98, RY, z(1) + .12, 'x', 20)]), BAJA_LAS);
  K.add('isi_knalpot', gab([0, 1, 2].map(i => `${silinder(.075, .5, -.55 + i * .55, RY + (i % 2) * .04, z(0) + .078, 'x', 22)} | scale(1,1,1) | add(${silinder(.022, .72, -.55 + i * .55, RY + (i % 2) * .04 - .02, z(0) + .078, 'x', 12)})`)), BAJA_LAS);
  K.ulang('isi_peti', gab([kotak(.6, .36, .26, 0, 0, .13, .006)]), [[-.55, RY, z(0) + .16], [.55, RY, z(0) + .16]].map(q => q), KAYU_TUA);
  K.ulang('isi_kotak_b', kotak(.26, .3, .22, 0, 0, .11, .004), [-.8, -.5, .2, .52, .82].map(x => [x, RY, z(3)]), ORANYE, [3, -2, 4, -5, 2].map(q => [0, 0, q])); K.ulang('isi_kotak_b_muka', kotak(.18, .302, .1, 0, 0, .12), [-.8, -.5, .2, .52, .82].map(x => [x, RY, z(3)]), KREM, [3, -2, 4, -5, 2].map(q => [0, 0, q]));
  K.add('isi_setir', `${setirT(.17)} | rot(78,0,0) | move(-.15,${f(RY + .05)},${f(z(3) + .18)})`, KAYU);
  // rak kanan: dop, aki, selang, kardus, ban
  K.ulang('isi_dop', bubut([[0, .035], [.05, .03], [.1, .04], [.16, .025], [.18, .005], [.18, 0], [0, .02]], 30), [1.4, 1.79, 2.18, 2.57, 2.95].map(x => [x, RY + .1, z(2) + .19]), KROM, [0, 1, 2, 3, 4].map(() => [80, 0, 0]));
  K.ulang('isi_aki', gab([kotak(.22, .16, .16, 0, 0, .08, .008), kotak(.224, .164, .025, 0, 0, .165, .005)]), [1.36, 1.64, 1.92].map(x => [x, RY - .06, z(1)]), GELAP); K.ulang('isi_aki_kutub', gab([silinder(.012, .025, -.07, -.04, .19, 'z', 10), silinder(.012, .025, .07, -.04, .19, 'z', 10)]), [1.36, 1.64, 1.92].map(x => [x, RY - .06, z(1)]), TEMBAGA);
  K.ulang('isi_selang', gab([0, 1, 2, 3].map(i => geser(cincin(.13, .014, 30), 0, 0, .014 + i * .027))), [[2.3, RY, z(1)], [2.62, RY - .02, z(1)], [2.95, RY, z(1)]], CAT('#1f4f9c', .6));
  K.ulang('isi_kotak_c', kotak(.4, .36, .3, 0, 0, .15, .004), [[1.42, 0, 0], [1.88, 0, 0], [2.4, 0, 0], [2.86, 0, 0]].map(([x]) => [x, RY, z(0)]), KARDUS, [1, -3, 2, -2].map(q => [0, 0, q]));
  K.ulang('isi_corong', bubut([[.0, 0], [.05, 0], [.05, .02], [.03, .06], [.12, .2], [.125, .2], [.036, .055], [.055, .02]].slice(1).concat([[.05, 0]]), 22), [[1.36, RY, z(3)], [1.62, RY + .03, z(3)]], KUNING_CAT); ban(K, 'isi_banatas', [[2.1, RY, z(3), 0], [2.72, RY, z(3), 20], [2.72, RY, z(3) + .16, 50]], .25, .16);

  // ---------- meja dagang berkain, kotak uang, per contoh, bel ----------
  const mx = 1.35, my = .35;
  K.add('meja_papan', kotak(2.5, .74, .045, mx, my, .93, .008), KAYU_TUA); K.add('meja_kaki', gab([-1, 1].flatMap(s => [-1, 1].map(t => kotak(.07, .07, .91, mx + s * 1.17, my + t * .3, .455)))), KAYU_TUA); K.add('meja_kain', gab([lembar([.06, .5, .905].map((zz, j) => Array.from({ length: 81 }, (_, i) => [mx - 1.22 + 2.44 * i / 80, my - .375 - .012 + (.018 * (1 - j * .45)) * Math.sin(i / 80 * 26 * Math.PI), zz])), .006)]), UNGU); K.add('meja_kain_lis', kotak(2.5, .02, .07, mx, my - .392, .915), EMAS);
  const mz = .953; K.add('meja_kotak_uang', gab([kotak(.3, .22, .1, mx + .9, my + .05, mz + .05, .008), kotak(.14, .02, .015, mx + .9, my + .02, mz + .118, .005)]), CAT('#2f6b4a', .4, .2)); K.ulang('meja_per', perKeong(.0085, .06, 0, .26, 5.2, 16, 10), [[mx - .95, my - .05, mz], [mx - .78, my + .1, mz]], CAT_BARU); K.add('meja_bel', geser(bubut([[0, 0], [.055, 0], [.055, .012], [.045, .016], [.042, .035], [.02, .052], [.006, .055], [.006, .066], [0, .068]], 24), mx + .55, my - .18, mz), EMAS);
  K.add('meja_peredam', gab([0, 1, 2].map(i => `${silinder(.027, .22, mx - .32 + i * .015, my - .15 + i * .12, mz + .03, 'x', 16)} | add(${silinder(.01, .17, mx - .13 + i * .015, my - .15 + i * .12, mz + .03, 'x', 10)})`)), KUNING_CAT);
  // gantungan dop dan rantai di palang samping; ban dan drum di luar
  DUA.forEach(([s, sd]) => { [.6, 1.3, 2.0].forEach((y, i) => { K.add(`gantung_${sd}_tali_${i}`, silinder(.003, .55, s * X, y, zt - .275, 'z', 6), BAJA_GELAP); }); K.ulang(`gantung_${sd}_dop`, `${bubut([[0, .035], [.05, .03], [.1, .04], [.16, .025], [.18, .005], [.18, 0], [0, .02]], 28)} | rot(0,${s * 90},0)`, [.6, 1.3, 2.0].map(y => [s * X, y, zt - .72]), KROM); });
  ban(K, 'samping_ban', [[-3.78, .55, 0, 0], [-3.76, .57, .22, 25], [-3.79, .54, .44, 60], [-3.77, .56, .66, 10], [3.76, .3, 0, 0], [3.78, .32, .22, 35], [3.76, .3, .44, 5]], .33, .22);
  K.add('samping_peti', gab([kotak(.56, .5, .02, 3.72, 1.3, .02), ...[-1, 1].flatMap(s => [.07, .19, .31, .43].flatMap(zz => [kotak(.56, .02, .09, 3.72, 1.3 + s * .24, zz, .002), kotak(.02, .46, .09, 3.72 + s * .27, 1.3, zz, .002)]))]), KAYU); K.ulang('samping_peti_per', perKeong(.0085, .06, 0, .28, 5.2, 14, 8), [[3.58, 1.18, .28], [3.75, 1.22, .3], [3.86, 1.4, .27], [3.62, 1.42, .29]], MERAH, [[8, 6, 0], [-9, 0, 0], [0, 12, 0], [6, -10, 0]]);
  Object.assign(K.titik, { berdiri: [[1.35, 0, -1.25, 0, 'Marv di balik meja'], [-1.2, 0, .1, 0, 'Marv di celah tirai kiri meja'], [.4, 0, 1.6, Math.PI, 'pembeli di karpet']], taruh: [[-1.7, .013, 1.75, 0, 'tempat oven dipajang, di karpet']], tulisan: [[0, 3.66, .53, 0, 'papan nama kosong 3,96 × 0,66 m, muka ke +z']], lampu: [-2.4, -.8, .8, 2.4].map(x => [x, 2.78, .2, 0, 'lampu sorot kecil']), kamera: [[-2.6, 1.6, 5.2, .4, 1.6, -1], [2.8, 1.5, 2.6, .9, 1.3, -.8]] });
});

buat('panggung-roda', { nama: 'Panggung roda undian dan jam besar', kelompok: P4, acuan: 'panggung acara TV 7,6 × 4 m (perkiraan)', ukuran: [7.9, 4.2, 4.75], halus: 28, kotor: 0, lukis: { besar: true } }, K => {
  // tanpa tekstur sendiri, supaya tema_a/tema_b ikut ganti warna bersama studio-bolt (cara di kepala kit-studio-bolt.mjs)
  const TA = M('paint', hex('#f2efea'), .7, .05), TB = M('paint', hex('#efebe2'), .55, .08), yb = 1.8, hp = .28;
  const denah = (dx, dy, r) => [...[[1, -1], [1, 1], [-1, 1], [-1, -1]].flatMap(([sx, sy], q) => (sy > 0 ? [[sx * dx, sy * dy]] : deret(0, 90, 8).map(a => { const t = (sx > 0 ? -90 + a : 180 + a) * RAD; return [sx * (dx - r) + r * Math.cos(t), sy * (dy - r) + r * Math.sin(t)]; })))];
  const urut = (dx, dy, r) => [...deret(-90, 0, 8).map(a => [(dx - r) + r * Math.cos(a * RAD), -(dy - r) + r * Math.sin(a * RAD)]), [dx, dy], [-dx, dy], ...deret(180, 270, 8).map(a => [-(dx - r) + r * Math.cos(a * RAD), -(dy - r) + r * Math.sin(a * RAD)])];
  K.add('lantai_badan', geser(prismaZ(urut(3.8, 1.98, .8), 0, hp - .03), 0, 0, 0), GELAP); K.add('lantai_papan', prismaZ(urut(3.76, 1.94, .77), hp - .032, hp), M('planks', hex('#4a3426'), .55)); K.add('lantai_tema_b_lis', `${prismaZ(urut(3.86, 2.02, .84), hp - .09, hp + .012)} | cut(${prismaZ(urut(3.74, 1.93, .76), -1, 1)})`, TB);
  K.add('lantai_lampu', `${prismaZ(urut(3.835, 2.005, .82), .05, .085)} | cut(${kotak(9, 1, 1, 0, 2.3, 0)})`, LAMPU_PUTIH);
  K.add('tangga', gab([kotak(1.6, .34, .14, 0, -2.13, .07, .01)]), GELAP); K.add('tangga_tema_b_bibir', kotak(1.62, .05, .02, 0, -2.29, .145, .004), TB);
  // latar: panel tengah + dua sayap miring, rusuk lampu
  const zb = hp, H = 4.1;
  K.add('latar_tema_a_tengah', kotak(5.0, .1, H, 0, yb + .05, zb + H / 2), TA);
  K.ulang('latar_tema_a_rusuk', kotak(.12, .05, H - .3, 0, 0, 0), deret(-2.25, 2.25, 10).map(x => [x, yb - .02, zb + H / 2]), TA);
  DUA.forEach(([s, sd]) => { const t = b => `${b} | rot(0,0,${f(-s * 24)}) | move${P(s * 2.5, yb + .05, 0)}`;
    K.add(`latar_tema_b_sayap_${sd}`, t(kotak(1.24, .1, H - .35, s * .64, 0, zb + (H - .35) / 2)), TB); K.add(`latar_neon_${sd}`, t(gab([.22, 1.04].map(d => kotak(.035, .03, H - .8, s * d, -.075, zb + (H - .3) / 2, .008)))), LAMPU_PUTIH);
    K.add(`latar_tiang_${sd}`, gab([silinder(.075, H + .2, s * 2.5, yb - .06, zb + (H + .2) / 2, 'z', 20), geser(bubut([[0, 0], [.12, 0], [.12, .03], [.085, .06], [0, .06]], 22), s * 2.5, yb - .06, zb)]), KROM); });
  K.add('latar_mahkota', kotak(5.3, .24, .3, 0, yb, zb + H + .12, .02), GELAP); { const T = deret(-2.5, 2.5, 19).map(x => [x, yb - .125, zb + H + .12]); K.ulang('latar_fiting', 'cyl(.034,.014,segs=14,axis=y)', T, KROM); K.ulang('latar_bola', `sphere(.036,segs=14) | move(0,-.03,0)`, T, BOLA_LAMPU); }
  K.add('latar_penopang', gab([-1.8, 0, 1.8].map(x => prismaX([[yb + .1, zb], [yb + .19, .0], [yb + .19, .05], [yb + .13, zb + 2.6], [yb + .1, zb + 2.6]], x - .03, x + .03))), BAJA_GELAP);
  // jam besar Ø 1,5 m di kanan latar: 12 garis, tanpa angka
  const jx = 1.45, jz = zb + 2.95, jy = yb - .06; K.add('jam_badan', geser(bubutY([[0, -.02], [.75, -.02], [.77, .02], [.77, .1], [.73, .12], [.7, .1], [.7, .05], [0, .05]], 0, 0, 0, 48), jx, jy, jz), KROM); K.add('jam_muka', geser('cyl(.7,.012,segs=48,axis=y)', jx, jy - .052, jz), M('paint', hex('#f7f1df'), .55));
  K.add('jam_garis', gab(deret(0, 330, 12).map((q, i) => `box(${i % 3 ? .026 : .05},.008,${i % 3 ? .1 : .16}) | move(0,0,${i % 3 ? .6 : .575}) | rot(0,${q},0) | move${P(jx, jy - .061, jz)}`)), HITAM); K.add('jam_menit', gab(Array.from({ length: 60 }, (_, i) => i).filter(i => i % 5).map(i => `box(.008,.006,.035) | move(0,0,.635) | rot(0,${i * 6},0) | move${P(jx, jy - .06, jz)}`)), HITAM);
  K.add('r_jamjam_jarum', prismaY([[-.024, -.1], [.024, -.1], [.032, .3], [0, .42], [-.032, .3]].map(([x, zz]) => [jx + x, jz + zz]), jy - .082, jy - .074), HITAM); poros(K, 'jamjam', jx, jy - .078, jz, ['z', -6.283, 0]);
  K.add('r_jammenit_jarum', prismaY([[-.016, -.14], [.016, -.14], [.02, .5], [0, .62], [-.02, .5]].map(([x, zz]) => [jx + x, jz + zz]), jy - .098, jy - .09), HITAM); poros(K, 'jammenit', jx, jy - .094, jz, ['z', -6.283, 0]);
  K.add('jam_poros', geser('cyl(.035,.06,segs=20,axis=y)', jx, jy - .085, jz), MERAH);
  Object.assign(K.titik, { taruh: [[-1.5, hp, -.35, 0, 'roda-undian (skala 1) berdiri di sini'], [1.45, hp, -.3, 0, 'roda-bonus bila dua-duanya dipakai']], berdiri: [[.35, hp, .55, 0, 'Rico di sebelah roda'], [0, 0, 2.7, Math.PI, 'peserta di depan panggung']], jam: [[jx, jz, -(jy - .078), 0, 'jam Ø 1,5 m; kedua jarum tegak = 12:00; putar z = −sudut']], kamera: [[0, 1.6, 5.6, 0, 2, 0], [-2.8, 1.2, 3.8, .2, 2.2, -.6]] });
});

buat('pojok-wawancara', { nama: 'Pojok wawancara', kelompok: P4, acuan: 'set wawancara 4,6 m di sudut bengkel (perkiraan)', ukuran: [5.6, 2.8, 2.85], halus: 28, kotor: .15,
  lukis: { besar: true, px: 2048, lumpur: .1, awalan: 0, bagian: { latar_seng: { pola: 'rongsok', karat: .35, kelupas: .4 }, bangku_papan: { aus: .5 } } } }, K => {
  const yb = 1.25;
  // latar seng gelombang di rangka kayu, papan alat, neon
  K.add('latar_seng', lembar([.05, 1.4, 2.75].map(z => Array.from({ length: 217 }, (_, i) => [-2.3 + 4.6 * i / 216, yb + .02 * Math.sin(i / 216 * 54 * 2 * Math.PI) , z])), .004), CAT('#4d7c86', .6, .3));
  K.add('latar_rangka', gab([...[-2.32, 2.32].map(x => kotak(.1, .1, 2.82, x, yb + .01, 1.41, .006)), kotak(4.74, .1, .1, 0, yb + .01, 2.8, .006), ...[-1.4, 0, 1.4].map(x => kotak(.07, .06, 2.7, x, yb + .07, 1.35))]), KAYU_TUA);
  K.add('latar_kaki', gab([-2.1, 2.1].map(x => prismaX([[yb + .1, 0], [yb + .75, 0], [yb + .75, .06], [yb + .16, 1.5], [yb + .1, 1.5]], x - .03, x + .03))), KAYU_TUA);
  const kt = (x, y, z, w, h) => kotak(w, .02, h, x, y, z, .003);
  K.add('papan_alat', kt(-1.42, yb - .04, 1.72, 1.25, .95), CAT('#c98b3c', .8)); K.add('papan_alat_bingkai', `${kotak(1.33, .035, 1.03, -1.42, yb - .042, 1.72, .004)} | cut(${kotak(1.23, 1, .93, -1.42, yb, 1.72)})`, KAYU_TUA);
  K.add('papan_alat_kunci', gab(deret(-1.92, -1.42, 6).flatMap((x, i) => { const h = .2 + .04 * i; return [kt(x, yb - .058, 2.1 - h / 2, .022, h), kotak(.052, .014, .044, x, yb - .058, 2.12, .008), kotak(.046, .014, .04, x, yb - .058, 2.08 - h, .008)]; })), BAJA);
  K.add('papan_alat_palu', gab([kotak(.026, .024, .3, -1.2, yb - .064, 1.92, .006), kotak(.026, .024, .26, -1.0, yb - .064, 1.94, .006)]), KAYU); K.add('papan_alat_kepala', gab([kotak(.12, .032, .04, -1.2, yb - .066, 2.08, .006), kotak(.09, .034, .06, -1.0, yb - .066, 2.08, .01)]), BAJA_GELAP);
  K.add('papan_alat_obeng', gab([-1.9, -1.78, -1.66, -1.54].map(x => kotak(.028, .028, .1, x, yb - .066, 1.6, .008))), MERAH); K.add('papan_alat_obeng_besi', gab([-1.9, -1.78, -1.66, -1.54].map(x => kotak(.008, .008, .14, x, yb - .066, 1.48))), BAJA);
  K.add('papan_alat_gergaji', gab([kt(-1.14, yb - .058, 1.5, .4, .012), pipaH([[-1.33, yb - .06, 1.505], [-1.33, yb - .06, 1.6], [-.96, yb - .06, 1.6], [-.95, yb - .06, 1.505]], .007, 8)]), BAJA_GELAP);
  // dop dan setir digantung di kanan, neon garis
  K.ulang('latar_dop', `${bubut([[0, .035], [.05, .03], [.1, .04], [.16, .025], [.18, .005], [.18, 0], [0, .02]], 30)} | rot(90,0,0)`, [[1.0, yb - .02, 2.2], [1.46, yb - .02, 2.32], [1.9, yb - .02, 2.12]], KROM);
  K.add('latar_setir', `${setirT(.19)} | rot(90,0,0) | move(1.42,${f(yb - .04)},1.72)`, GELAP);
  K.add('neon_pipa', gab([2.42, 2.54].map(z => silinder(.013, 1.3, 0, yb - .06, z, 'x', 12))), M('skyglass', hex('#ff5a3c'), .2)); K.add('neon_kaki', gab([-.55, .55].flatMap(x => [2.42, 2.54].map(z => silinder(.02, .05, x * 1.2, yb - .06, z, 'x', 12))).concat([-.5, .5].map(x => kotak(.03, .05, .2, x, yb - .035, 2.48, .004)))), BAJA_GELAP);
  // bangku: papan kayu di atas dua kotak perkakas logam
  K.add('bangku_papan', gab([-.11, .11].map(y => kotak(1.7, .2, .045, 0, y, .4475, .008))), KAYU); K.add('bangku_kaki', gab([-1, 1].flatMap(s => [kotak(.07, .4, .05, s * .68, 0, .4, .005), ...[-1, 1].map(t => pipaH([[s * .68, t * .16, .4], [s * .72, t * .2, .0]], .017, 10)), silinder(.012, .36, s * .705, 0, .16, 'y', 10)])), BAJA_GELAP);
  // tumpukan ban bekas, drum, kotak perkakas dorong, jeriken, kerucut
  ban(K, 'ban', [[-1.5, .55, 0, 0], [-1.48, .57, .22, 30], [-1.52, .54, .44, 62], [-1.5, .56, .66, 15], [-2.25, .3, 0, 0], [-2.23, .32, .22, 44], [2.42, -.35, 0, 0]], .33, .22);
  K.add('ban_sandar_karet', `${banRebah(.33, .22)} | rot(76,0,-18) | move(1.28,.95,.335)`, PLASTIK_HITAM); K.add('ban_sandar_pelek', `${PELEK} | rot(76,0,-18) | move(1.3,.9,.33)`, KROM);
  K.add('laci_badan', kotak(.72, .46, .84, 2.0, .78, .55, .01), MERAH); K.add('laci_muka', gab([.2, .34, .48, .62, .76, .88].map((z, i) => kotak(.66, .015, i > 3 ? .1 : .12, 2.0, .546, z + .02, .003))), CAT('#a9231b', .4, .25)); K.add('laci_gagang', gab([.2, .34, .48, .62, .76, .88].map(z => kotak(.5, .02, .014, 2.0, .53, z + .055, .003))), KROM); K.ulang('laci_roda', silinder(.05, .035, 0, 0, .05, 'x', 18), [-1, 1].flatMap(s => [-1, 1].map(t => [2.0 + s * .29, .78 + t * .17, 0])), PLASTIK_HITAM); K.add('laci_alas', kotak(.7, .44, .04, 2.0, .78, .115), BAJA_GELAP);
  K.add('laci_atas', gab([kotak(.2, .13, .24, 1.84, .82, 1.09, .015), kotak(.11, .03, .03, 1.84, .82, 1.23, .008)]), KUNING_CAT); K.add('laci_atas_kaleng', gab([silinder(.05, .15, 2.1, .74, 1.046, 'z', 20), silinder(.05, .15, 2.24, .86, 1.046, 'z', 20)]), BIRU);
  K.add('kerucut', gab([geser(bubut([[0, .03], [.13, .03], [.03, .5], [.02, .52], [0, .52]], 24), -2.35, -.5, 0), kotak(.36, .36, .03, -2.35, -.5, .015, .006)]), JINGGA); K.add('kerucut_lis', geser(bubut([[.0905, .19], [.0925, .19], [.0735, .28], [.0715, .28], [.0905, .19]], 24), -2.35, -.5, 0), CAT('#f1f1ec', .6));
  Object.assign(K.titik, { duduk: [[0, .47, 0, 0, 'tengah bangku, menghadap kamera (+z)'], [-.45, .47, 0, 0, 'kiri'], [.45, .47, 0, 0, 'kanan']], kamera: [[.25, 1.25, 2.6, 0, 1.12, 0], [-.6, 1.3, 1.9, 0, 1.15, -.1]], lampu: [[-1.9, 2.1, 1.6, 0, 'taruh lampu-sorot-studio di sini'], [0, 2.45, -1.15, 0, 'neon']] });
});

buat('ruang-cat', { nama: 'Ruang cat', kelompok: P4, acuan: 'bilik cat 6,4 × 5,8 m berdinding plastik (perkiraan)', ukuran: [6.6, 6.0, 3.3], halus: 28, kotor: 0,
  lukis: { besar: true, px: 2048, lumpur: 0, lepas: 1, awalan: 0, bagian: { dinding_bawah: { aus: .1 }, kisi_lantai: { aus: .4 } } } }, K => {
  const X = 3.2, yb = 2.9, yf = -2.9, H = 3.1, PUT = CAT('#e4e6e2', .45, .1), RG = CAT('#c9ced1', .4, .4);
  K.add('rangka', gab([...DUA.flatMap(([s]) => [yf, -.97, .97, yb].map(y => kotak(.08, .08, H, s * X, y, H / 2))), ...[yf, -.97, .97, yb].map(y => kotak(2 * X + .08, .08, .1, 0, y, H + .05)), ...DUA.map(([s]) => kotak(.08, yb - yf, .1, s * X, 0, H + .15)), ...[-1.07, 1.07].map(x => kotak(.08, .08, H, x, yb, H / 2))]), RG);
  K.add('dinding_bawah', gab([...DUA.map(([s]) => kotak(.05, yb - yf - .08, 1.0, s * X, 0, .52)), kotak(2 * X - .08, .05, 1.0, 0, yb, .52)]), PUT);
  K.add('dinding_plastik', gab([...DUA.flatMap(([s]) => [-1.935, 0, 1.935].map(y => kotak(.012, 1.84, 2.0, s * X, y, 2.06)))]), BENING); K.add('dinding_lis', gab([...DUA.map(([s]) => kotak(.075, yb - yf - .08, .05, s * X, 0, 1.045)), kotak(2 * X - .08, .075, .05, 0, yb, 1.045)]), BIRU);
  // dinding saringan di belakang
  K.add('saringan_bingkai', gab([-2.13, 0, 2.13].flatMap(x => [`${kotak(1.98, .1, 1.94, x, yb, 2.06)} | cut(${kotak(1.84, 1, 1.8, x, yb, 2.06)})`, kotak(.05, .1, 1.82, x, yb, 2.06), kotak(1.86, .098, .05, x, yb, 2.06)])), RG); K.add('saringan_kain', gab([-2.13, 0, 2.13].map(x => kotak(1.88, .03, 1.84, x, yb + .01, 2.06))), M('canvas', hex('#d9d3b8'), .95));
  { const L = [-2.13, 0, 2.13].flatMap(x => deret(1.2, 2.92, 10).map(z => [x, yb - .012, z])); K.ulang('saringan_lipat', 'box(1.84,.03,.03) | rot(45,0,0)', L, M('canvas', hex('#c9c2a4'), .95)); }
  // lantai kisi + lampu tabung tegak + lampu atas
  K.add('lantai', kotak(2 * X - .1, yb - yf - .1, .02, 0, 0, .01), CAT('#a9adae', .7)); K.add('kisi_lantai', gab([...DUA.flatMap(([s]) => [...deret(-2.4, 2.4, 33).map(y => kotak(.7, .018, .02, s * 1.5, y, .032)), kotak(.02, 4.86, .024, s * 1.5 - .35, 0, .033), kotak(.02, 4.86, .024, s * 1.5 + .35, 0, .033)])]), BAJA_GELAP);
  const TB = DUA.flatMap(([s]) => [-1.935, 0, 1.935].map(y => [s * (X - .1), y, 2.0])); K.ulang('tabung_rumah', kotak(.05, .2, 1.7, 0, 0, 0, .008), TB, PUT); K.ulang('tabung_nyala', gab([-.05, .05].map(d => `cyl(.017,1.56,segs=12) | move(0,${d},0)`)), DUA.flatMap(([s]) => [-1.935, 0, 1.935].map(y => [s * (X - .145), y, 2.0])), LAMPU_PUTIH);
  K.ulang('lampu_atas_rumah', gab([kotak(1.5, .3, .07, 0, 0, 0, .008)]), [[-1.4, -1.0, H - .06], [1.4, -1.0, H - .06], [-1.4, 1.0, H - .06], [1.4, 1.0, H - .06]].map(q => q), PUT); K.ulang('lampu_atas_nyala', kotak(1.4, .22, .01, 0, 0, -.038), [[-1.4, -1.0, H - .06], [1.4, -1.0, H - .06], [-1.4, 1.0, H - .06], [1.4, 1.0, H - .06]], LAMPU_PUTIH); K.add('lampu_atas_gantung', gab([-1, 1].map(s => kotak(2 * X, .05, .05, 0, s * 1.0, H - .0))), RG);
  // tirai plastik lembaran di mulut
  K.add('rel_tirai', kotak(2 * X - .1, .05, .06, 0, yf + .1, H - .06), BAJA_GELAP);
  DUA.forEach(([s]) => { const id = s < 0 ? 'tiraikiri' : 'tiraikanan', L = deret(.14, X - .16, 13); K.ulang(`r_${id}_lembar`, kotak(.235, .005, H - .16, 0, 0, (H - .16) / 2 + .04), L.map((d, i) => [s * d, yf + .1 + (i % 2 ? .012 : -.012), 0]), BENING); K.ulang(`r_${id}_jepit`, kotak(.2, .045, .05, 0, 0, 0, .004), L.filter((_, i) => i % 2).map(d => [s * d, yf + .1, H - .115]), BAJA); poros(K, id, s * (X - .05), yf + .1, 0, ['sx', .18, 1]); });
  // dua lampu pemanas beroda
  [[-2.15, .55, 1], [2.15, -.2, -1]].forEach(([x, y, s], i) => { const n = `pemanas_${i}`;
    K.add(`${n}_tiang`, gab([silinder(.022, 1.75, x, y, .95, 'z', 14), kotak(.05, .7, .04, x, y, .085, .005), kotak(.6, .05, .04, x, y, .085, .005)]), BAJA_GELAP); K.ulang(`${n}_roda`, silinder(.032, .024, 0, 0, .032, 'x', 14), [[x, y - .32, 0], [x, y + .32, 0], [x - .28, y, 0], [x + .28, y, 0]], PLASTIK_HITAM);
    [1.0, 1.55].forEach((z, j) => { K.add(`${n}_kepala_${j}`, `${kotak(.12, .86, .32, x + s * .09, y, z, .015)} | cut(${kotak(.1, .8, .26, x + s * .14, y, z)})`, KUNING_CAT); K.add(`${n}_reflektor_${j}`, kotak(.01, .8, .26, x + s * .098, y, z), KROM); K.add(`${n}_nyala_${j}`, gab([-.06, .06].map(q => silinder(.012, .74, x + s * .125, y, z + q, 'y', 12))), M('skyglass', hex('#ff6a22'), .2)); K.add(`${n}_kisi_${j}`, gab(deret(-.36, .36, 9).map(d => kotak(.006, .006, .3, x + s * .152, y + d, z))), BAJA); }); });
  // kereta cat: kaleng, pistol semprot
  K.add('kereta', gab([kotak(.7, .42, .03, -2.35, 2.25, .3, .004), kotak(.7, .42, .03, -2.35, 2.25, .82, .004), ...[-1, 1].flatMap(s => [-1, 1].map(t => kotak(.03, .03, .8, -2.35 + s * .33, 2.25 + t * .19, .45)))]), BAJA_GELAP); K.ulang('kereta_roda', silinder(.045, .03, 0, 0, .045, 'x', 16), [-1, 1].flatMap(s => [-1, 1].map(t => [-2.35 + s * .33, 2.25 + t * .19, 0])), PLASTIK_HITAM);
  [['#c22a22', -2.56, 2.33, .836], ['#e0a922', -2.34, 2.33, .836], ['#2a5fa8', -2.13, 2.33, .836], ['#efefe8', -2.5, 2.2, .316], ['#1d1f22', -2.24, 2.25, .316]].forEach(([w, x, y, z], i) => { K.add(`kaleng_${i}`, gab([silinder(.088, .19, x, y, z + .095, 'z', 24)]), BAJA); K.add(`kaleng_${i}_cat`, gab([silinder(.09, .11, x, y, z + .095, 'z', 24), silinder(.078, .01, x, y, z + .19, 'z', 24)]), CAT(w, .35)); });
  K.add('pistol', gab([kotak(.03, .15, .035, -2.35, 2.12, .97, .008), kotak(.026, .035, .1, -2.35, 2.17, .91, .008), silinder(.012, .04, -2.35, 2.03, .972, 'y', 12)]), BAJA); K.add('pistol_cawan', geser(bubut([[0, 0], [.02, 0], [.04, .02], [.042, .09], [0, .09]], 20), -2.35, 2.12, .985), KROM);
  Object.assign(K.titik, { mobil: [[0, .02, 0, 0, 'mobil 5,4 m masuk, moncong ke +z atau −z (panjang bilik 5,8 m, pas-pasan)']], berdiri: [[1.6, .045, 1.2, -Math.PI / 2, 'tukang cat']], lampu: [[-2.0, 1.3, -.55, 0, 'pemanas kiri'], [2.0, 1.3, .2, 0, 'pemanas kanan']], kamera: [[0, 1.6, 6.2, 0, 1.4, 0], [2.6, 1.7, 5.2, -.8, 1.2, 0]] });
});

buat('lampu-sorot-studio', { nama: 'Lampu sorot studio berkaki', kelompok: P4, acuan: 'lampu fresnel di kaki tiga, tinggi 2,5 m', ukuran: [1.1, 1.0, 2.6], halus: 30, kotor: 0, lukis: { px: 1024, lepas: 1 } }, K => {
  const z0 = 2.2;
  K.add('kaki_tiang', gab([silinder(.021, 1.0, 0, 0, .75, 'z', 16), silinder(.0165, .75, 0, 0, 1.55, 'z', 16)]), KROM); K.add('kaki_kerah', gab([.36, .82, 1.24].map(z => silinder(.034, .06, 0, 0, z, 'z', 18))), HITAM); K.add('kaki_kenop', gab([.82, 1.24].map(z => `${silinder(.006, .05, .05, 0, z, 'x', 8)} | add(${silinder(.018, .02, .08, 0, z, 'x', 6)})`)), HITAM);
  K.add('kaki_tiga', gab([90, 210, 330].flatMap(a => { const c = Math.cos(a * RAD), s = Math.sin(a * RAD); return [pipaH([[c * .03, s * .03, .82], [c * .5, s * .5, .02]], .011, 10), pipaH([[c * .03, s * .03, .36], [c * .29, s * .29, .392]], .008, 8)]; })), KROM); K.add('kaki_karet', gab([90, 210, 330].map(a => geser('sphere(.02,segs=14)', .5 * Math.cos(a * RAD), .5 * Math.sin(a * RAD), .02))), PLASTIK_HITAM);
  // garpu putar (y) + kepala (x)
  K.add('r_garpu_badan', gab([silinder(.024, .09, 0, 0, 1.95, 'z', 18), kotak(.44, .03, .014, 0, 0, 1.995, .003), ...[-1, 1].map(s => kotak(.012, .034, .24, s * .216, 0, 2.11, .003))]), BAJA_GELAP); poros(K, 'garpu', 0, 0, 1.95, ['y', -3.14, 3.14]); K.anak.kepala = 'garpu';
  K.add('r_kepala_badan', geser(bubutY([[0, -.2], [.09, -.2], [.15, -.15], [.165, -.1], [.165, .15], [.185, .165], [.185, .2], [.158, .2], [.155, .165], [0, .15]], 0, 0, 0, 32), 0, 0, z0), HITAM); K.add('r_kepala_sirip', gab([-.02, .02, .06, .1].map(y => `${cincin(.166, .006, 32)} | rot(90,0,0) | move(0,${f(y)},${z0})`)), BAJA_GELAP);
  K.add('r_kepala_kaca', geser('cyl(.154,.008,segs=32,axis=y)', 0, -.176, z0), M('skyglass', hex('#fff2d8'), .2)); K.add('r_kepala_cincin', gab([.05, .09, .13].map(R => `torus(${R},.004,segs=32) | rot(90,0,0) | move(0,-.181,${z0})`)), KROM);
  K.add('r_kepala_daun', gab([0, 90, 180, 270].map(a => `box(.27,.004,.2) | rot(26,0,0) | move(0,.222,-.1) | rot(0,0,${a}) | rot(-90,0,0) | move(0,-.2,${z0})`)), HITAM); K.add('r_kepala_kenop', gab([-1, 1].map(s => silinder(.026, .03, s * .235, 0, z0, 'x', 14)).concat([-1, 1].map(s => silinder(.01, .07, s * .19, 0, z0, 'x', 10)))), MERAH); K.add('r_kepala_gagang', pipaH([[-.05, .14, z0 + .14], [-.05, .2, z0 + .17], [.05, .2, z0 + .17], [.05, .14, z0 + .14]], .009, 8), PLASTIK_HITAM); poros(K, 'kepala', 0, 0, z0, ['x', -.9, .9]);
  K.titik.nyala = [[0, z0, .19, 0, 'muka lampu; ikut r_garpu dan r_kepala']];
});

buat('kamera-cctv', { nama: 'Kamera CCTV', kelompok: P4, acuan: 'kamera CCTV tabung di siku dinding', ukuran: [.13, .5, .32], halus: 30, kotor: 0, lukis: { px: 512, lepas: 1 } }, K => {
  // titik asal = muka dinding (y 0), kamera menjorok ke −y
  const PUT = CAT('#e8e9e6', .4, .1);
  K.add('siku_pelat', gab([kotak(.11, .012, .15, 0, -.006, 0, .003), ...[-1, 1].flatMap(s => [-1, 1].map(t => geser('cyl(.006,.005,segs=8,axis=y)', s * .04, -.0145, t * .058)))]), PUT); K.add('siku_lengan', pipaH(halus([[0, -.01, .02], [0, -.1, .02], [0, -.19, .0], [0, -.22, -.05]], 4), .014, 12), PUT); K.add('siku_kabel', pipaH(halus([[0, -.012, -.05], [.03, -.06, -.07], [.03, -.16, -.05], [.012, -.21, -.07]], 4), .004, 8), HITAM);
  K.add('r_putar_badan', gab([silinder(.03, .03, 0, -.22, -.065, 'z', 20), geser('sphere(.028,segs=18)', 0, -.22, -.09)]), PUT); poros(K, 'putar', 0, -.22, -.065, ['y', -1.4, 1.4]); K.anak.kepala = 'putar';
  const z = -.14; K.add('r_kepala_badan', geser(bubutY([[0, -.12], [.04, -.12], [.045, -.11], [.045, .12], [.04, .13], [0, .13]], 0, 0, 0, 28), 0, -.24, z), PUT); K.add('r_kepala_topi', prismaY([...deret(-20, 200, 17).map(a => [.053 * Math.cos(a * RAD), z + .053 * Math.sin(a * RAD)]), ...deret(200, -20, 17).map(a => [.049 * Math.cos(a * RAD), z + .049 * Math.sin(a * RAD)])], -.415, -.14), PUT); K.add('r_kepala_leher', kotak(.03, .05, .03, 0, -.22, z + .045, .004), PUT);
  K.add('r_kepala_muka', geser('cyl(.041,.006,segs=28,axis=y)', 0, -.372, z), HITAM); K.add('r_kepala_lensa', geser(bubutY([[0, 0], [.018, 0], [.02, .008], [.016, .01], [.012, .006], [0, .008]], 0, 0, 0, 22), 0, -.3745, z), CAT('#1a2436', .1, .3)); K.ulang('r_kepala_titik', 'cyl(.0035,.003,segs=8,axis=y)', deret(0, 330, 12).filter(a => a !== 90).map(a => [.031 * Math.cos(a * RAD), -.376, z + .031 * Math.sin(a * RAD)]), CAT('#5a2020', .3)); K.add('r_kepala_lampu', geser('cyl(.0045,.005,segs=10,axis=y)', 0, -.3765, z + .031), M('skyglass', hex('#ff2a1c'), .2)); poros(K, 'kepala', 0, -.22, -.09, ['x', -.2, .9]);
  K.titik.lensa = [[0, z, .385, 0, 'letak kamera gambar CCTV; ikut r_putar dan r_kepala']];
});
/*AKHIR*/
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-pizza-p4.mjs', ASET);
