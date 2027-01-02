// Kit EP002 "The Sunken Car" Part 1 (video 021): mobil sport Lou, 20 tahun di dasar danau.
// Bentuk karangan, tidak meniru model nyata; tanpa merek, lambang, angka, atau tulisan (pelat BIG LOU = lapisan hias).
// Jalur kendaraan stok: buat() + Badan + Kaca (kit-alut-roda.mjs). Meter · depan = −y · tapak z = 0 · sisi l = x negatif.
// Pakai: node tools/forma/kit-sunken.mjs → kompilasi satu kunci → tanam-tekstur.py (AGENTS.md §3)
import fs from 'node:fs';
import {
  kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, bubut, bubutX, bubutY, deret, DUA, f, M, hex, CAT, rrect,
  BESI, BAJA_TUA, HITAM, KROM, LAMPU, LAMPU_MERAH, mesinBaris,
} from './alat-perang.mjs';
import { buat, daftarkan, gabung, Badan, Kaca, roda, ruang, isiKabin } from './kit-alut-roda.mjs';

export const ASET = {}, DATA = {};
const LUKIS = {};
const aset = buat(DATA, ASET);
const KEL = 'Mobil sport Lou';

const KROM_KUSAM = M('chrome', hex('#8f8f88'), .55, .6);
const PELAT = M('paint', hex('#d9d6c8'), .6, .05);
const KULIT = M('leather', hex('#4a3a2c'), .9);
const KARPET = M('canvas', hex('#2f2a22'), .95);
const DASBOR = M('paint', hex('#2b2622'), .8, .05);
const KARAT = M('paint', hex('#7a3d1f'), .95, .15);
const RANGKA = CAT('#5d6468', .5, .55);            // rangka tebal: karatnya cuma di permukaan, masih padat (TING)
const LUMPUR = M('mud', hex('#4b3b28'), .95);
const GULMA = M('leaf', hex('#4c5f2a'), .9);

/* MOBIL SPORT DUA PINTU, AKHIR 1960-AN (punya Lou, dicuri sesudah satu hari)
   Ukuran khas coupe sport kecil zaman itu (perkiraan, bukan satu model): P 4,34 · L 1,74 · T 1,24 · jarak sumbu 2,47 · jejak 1,44 · ban Ø 0,64.
   Ciri: kap panjang rendah, kabin mundur, atap menyambung turun ke buntut, dua lampu bulat, mulut oval, tonjolan di kap, velg jari-jari.
   PART (sumbu ENGINE, 0 = tertutup): r_fl r_fr r_rl r_rr · r_pintual/r · r_kap (x −) · r_panell = spatbor kiri di belakang roda depan
   (bagian keropos yang dipalu; dilepas → rangka kelihatan) · r_tuas (tuas gigi) · r_tutupoli (tutup isi oli). */
const S = {
  R: .32, Wd: .185, xRoda: .72, yRoda: [-1.27, 1.2],
  sisi: [[-1.98, .2], [-2.12, .27], [-2.19, .41], [-2.17, .53], [-2.06, .625], [-1.6, .735], [-1.0, .8], [-.44, .83], [-.34, .85],
    [.2, 1.185], [.36, 1.235], [.7, 1.24], [.95, 1.212], [1.5, 1.03], [1.92, .855], [2.07, .81], [2.14, .73], [2.12, .42], [2.02, .27], [1.9, .2]],
  tampang: [[.72, .2], [.82, .3], [.868, .5], [.862, .68], [.82, .79], [.7, 1.05], [.6, 1.24], [.5, 1.42]],
  denah: [[.42, -2.5], [1.02, -1.78], [1.02, 1.85], [.55, 2.42]],
  kacaDepan: [[-.62, .885], [.62, .885], [.5, 1.155], [-.5, 1.155]],
  kacaBelakang: [[-.5, .94], [.5, .94], [.45, 1.15], [-.45, 1.15]],
  kacaPintu: [[-.14, .875], [.6, .875], [.6, 1.125], [.27, 1.125]],
  kacaSudut: [[.72, .88], [1.2, .88], [.98, 1.06], [.72, 1.11]],
  pintu: [[-.33, .27], [.66, .27], [.66, 1.165], [.25, 1.165], [-.27, .86], [-.33, .86]],
  panel: [[-.848, .285], [-.395, .285], [-.395, .665], [-.848, .665]],
  lantai: .27,
};
const badan = (K, n = 'H') => new Badan(K, n, { sisi: S.sisi, tampang: S.tampang, denah: S.denah, arch: S.yRoda.map(y => ({ y, r: .385, z: S.R, xin: .56 })), bulat: .13 });

function sport(K, C) {
  const { R, Wd, xRoda, yRoda } = S, H = badan(K);
  const rongga = gabung([
    kotak(9, 1.25, 1.2, 0, .24, S.lantai + .6),                 // kabin
    ruang(.5, .74, .86, 1.6, S.lantai + .1, 1.4),               // belakang jok
    ruang(.5, .74, -1.98, -.43, .3, 1.1),                       // ruang mesin
    kotak(9, .47, .42, 0, -.62, .47),                           // rongga spatbor di belakang roda depan
  ]);
  const J = new Kaca(H, .04);
  J.depan(S.kacaDepan, .26).belakang(S.kacaBelakang, .96).samping(S.kacaPintu, { part: 'pintua' }).samping(S.kacaSudut);
  const daun = (p, s) => prismaX(p, s > 0 ? .4 : -9, s > 0 ? 9 : -.4);
  H.jadi('lambung', C, { rongga, tebal: .035, lubang: J.lubang, dalamArch: HITAM, buka: {
    kap: kotak(1.16, 1.42, .6, 0, -1.2, .95), panell: daun(S.panel, -1), pintual: daun(S.pintu, -1), pintuar: daun(S.pintu, 1),
  } });
  J.pasang(KROM_KUSAM, { bingkai: .018, menonjol: .006 });
  J.isi.forEach((q, i) => {
    const b = K.isi.find(e => e.nama === `${q.part ? `r_${q.part}_` : ''}kaca_bingkai${i}`);
    if (b) b.bentuk = b.bentuk.replace(`cut(${J.bentuk(q)})`, `cut(${J.bentuk(q, -.004)})`);
  });
  K.isi = K.isi.filter(q => !/^r_pintua[lr]_kaca\d/.test(q.nama || ''));          // kaca dua pintu sudah pecah: air keluar dari sini

  K.poros('kap', 0, -.49, .815, ['x', -1.1, 0]);
  K.poros('panell', -H.x(-.62, .47), -.62, .47);
  DUA.forEach(([s, sd]) => {
    const p = `pintua${sd}`, z = .6, x = s * H.x(-.33, z), xg = s * (H.x(.52, .74) + .008);
    K.poros(p, x, -.33, z, ['y', ...(s < 0 ? [-1.2, 0] : [0, 1.2])]);
    K.add(`r_${p}_gagang`, kotak(.025, .13, .028, xg, .52, .74, .01), KROM_KUSAM);
    K.add(`r_${p}_celah`, gabung([-.326, .656].map(y => kotak(.006, .007, .42, s * (H.x(y, .55) + .003), y, .55))), HITAM);
    K.add(`r_${p}_panel`, prismaX([[-.28, .33], [.61, .33], [.61, .8], [-.02, .8], [-.28, .68]], s > 0 ? .77 : -.785, s > 0 ? .785 : -.77), KULIT);
    K.add(`r_${p}_spion`, `${silinder(.008, .07, s * (H.x(-.05, .86) + .0), -.12, .88, 'z', 8)} | add(${bola(.05, .03, .04, s * (H.x(-.05, .86) + .01), -.12, .94)})`, KROM_KUSAM);
    // insang di spatbor kanan saja: sisi kiri polos supaya lubang palunya kebaca
    if (s > 0) K.add('insang', gabung(deret(-.76, -.5, 3).map(y => kotak(.012, .03, .2, s * (H.x(y, .56) + .002), y, .56, 0, [12, 0, 0]))), HITAM);
    // lampu depan bulat bercincin krom
    const xl = s * .57, yl = -2.13, zl = .6;
    K.add(`lampu_${sd}_rumah`, `${silinder(.112, .34, xl, yl + .2, zl, 'y', 30)} | cut(${silinder(.096, .1, xl, yl, zl, 'y', 30)})`, C);
    K.add(`lampu_${sd}_cincin`, `${silinder(.122, .03, xl, yl + .02, zl, 'y', 30)} | cut(${silinder(.097, .3, xl, yl, zl, 'y', 30)})`, KROM_KUSAM);
    K.add(`lampu_${sd}_kaca`, bola(.096, .03, .096, xl, yl + .035, zl), LAMPU);
    K.add(`sein_${sd}`, kotak(.11, .03, .045, s * .54, -2.085, .415, .012), M('skyglass', hex('#b87526'), .5));
    // lampu belakang bulat ganda
    [.52, .36].forEach((xx, i) => {
      K.add(`lampu_belakang_${sd}${i}`, silinder(.055, .03, s * xx, 2.135, .64, 'y', 24), LAMPU_MERAH);
      K.add(`lampu_belakang_${sd}${i}_cincin`, `${silinder(.066, .024, s * xx, 2.133, .64, 'y', 24)} | cut(${silinder(.056, .2, s * xx, 2.133, .64, 'y', 24)})`, KROM_KUSAM);
    });
    // bemper tipis terpisah kiri-kanan
    K.add(`bemper_depan_${sd}`, `${prismaZ(pita([[s * .3, -2.24], [s * .55, -2.19], [s * .76, -2.03], [s * .84, -1.86]], .03), .31, .375)} | bevel(sharp,0.008)`, KROM_KUSAM);
    K.add(`bemper_belakang_${sd}`, `${prismaZ(pita([[s * .24, 2.19], [s * .6, 2.17], [s * .8, 2.03], [s * .865, 1.86]], .03), .4, .465)} | bevel(sharp,0.008)`, KROM_KUSAM);
  });
  // mulut oval bergaris
  const oval = (a, b) => deret(0, 348, 30).map(t => [a * Math.cos(t * Math.PI / 180), .44 + b * Math.sin(t * Math.PI / 180)]);
  K.add('mulut_bingkai', `${prismaY(oval(.4, .095), -2.235, -2.17)} | cut(${prismaY(oval(.375, .072), -3, -1)})`, KROM_KUSAM);
  K.add('mulut_dasar', prismaY(oval(.378, .075), -2.205, -2.19), HITAM);
  K.ulang('mulut_kisi', kotak(.008, .012, .13), deret(-.27, .27, 9).map(x => [x, -2.212, .44]), KROM_KUSAM);
  K.add('r_kap_tonjolan', `${bola(.17, .62, .075, 0, -1.1, .765)} | intersect(${kotak(.8, 1.16, .3, 0, -1.1, .925)})`, C);
  K.add('pelat_dudukan', kotak(.36, .012, .15, 0, 2.146, .565, .008), HITAM);
  K.add('pelat_belakang', kotak(.33, .012, .12, 0, 2.156, .565, .006), PELAT);
  DUA.forEach(([s]) => K.add('wiper', pipa([[s * .06, -.33, .87], [s * .22, -.3, .895], [s * .42, -.28, .9]], .006), HITAM));

  // roda: ban kempis tetap bundar (kempis = lapisan lumpur), velg jari-jari berkarat
  yRoda.forEach((y, i) => DUA.forEach(([s, sd]) => {
    const id = (i ? 'r' : 'f') + sd;
    roda(K, id, s, s * xRoda, y, R, Wd, { cat: KROM_KUSAM, gaya: 'jari', jari: 16, gigi: 26 });
    K.add(`r_${id}_mur_tengah`, `${silinder(.045, .05, s * (xRoda + Wd * .5), y, R, 'x', 16)} | add(${kotak(.03, .15, .025, s * (xRoda + Wd * .55), y, R, .006)})`, KROM_KUSAM);
  }));

  // kolong: dua balok rangka tebal, melewati belakang panel kiri
  K.add('rangka', gabung(DUA.map(([s]) => kotak(.1, 3.7, .13, s * .59, 0, .33, .012))) + ` | cut(${gabung(yRoda.map(y => kotak(9, .8, .5, 0, y, .33)))})`, RANGKA);
  K.add('rangka_dalam', gabung(DUA.flatMap(([s]) => [kotak(.09, 3.9, .11, s * .44, 0, .25, .01)])), RANGKA);
  K.ulang('rangka_lintang', kotak(1.1, .09, .09), [-1.85, -.72, .1, .75, 1.75].map(y => [0, y, .25]), RANGKA);
  K.ulang('rangka_baut', silinder(.014, .02, 0, 0, 0, 'x', 6), [-.8, -.72, -.46, -.4].map(y => [-.645, y, .33]), BESI);
  K.add('gandar_belakang', `${silinder(.035, 1.26, 0, yRoda[1], R, 'x', 12)} | add(${bola(.11, .11, .11, 0, yRoda[1], R)})`, BAJA_TUA);
  K.add('gandar_depan', silinder(.03, 1.26, 0, yRoda[0], R - .04, 'x', 10), BAJA_TUA);
  K.add('knalpot', pipa([[.25, -1.1, .26], [.3, .2, .17], [.3, 1.6, .2], [.3, 2.2, .24]], .026), BAJA_TUA);

  // ruang mesin
  K.add('radiator', kotak(.6, .06, .3, 0, -1.9, .46, .01), KARAT);
  K.taruh('mesin', [0, -1.14, .22], 0, mesinBaris({ L: .74, w: .3, h: .34, bahan: CAT('#5a4534', .95, .15) }));
  K.isi = K.isi.filter(q => q.nama !== 'mesin_saringan');
  K.add('mesin_tutup_klep', `${kotak(.15, .66, .07, 0, -1.14, .635, .025)}`, KARAT);
  K.add('mesin_karburator', gabung(deret(-1.36, -.92, 3).map(y => `${silinder(.035, .1, .15, y, .6, 'x', 12)} | add(${silinder(.045, .05, .22, y, .6, 'x', 14)})`)), KARAT);
  K.add('r_tutupoli_kepala', `${silinder(.036, .03, 0, -1.34, .685, 'z', 12)} | add(${kotak(.075, .016, .02, 0, -1.34, .705, .004)})`, KROM_KUSAM);
  K.poros('tutupoli', 0, -1.34, .67, ['y', 0, 6.28]);
  K.add('kabel_mesin', gabung([-.05, .03, .09].map((o, i) => pipa([[-.34, -.5, .66 + o * .4], [-.3, -.75, .68 - i * .03], [-.2 + o, -1.0, .6], [-.13, -1.2 - o, .58]], .008))), HITAM);
  K.add('dinding_api', kotak(1.05, .025, .42, 0, -.47, .52), KARAT);
  K.add('aki', kotak(.2, .15, .16, .38, -.66, .5, .01), HITAM);

  // kabin
  isiKabin(K, { lantai: S.lantai, setir: [-.33, .08, .76, .18, -62], dasbor: { y: -.1, z: .76, w: 1.34, h: .15, d: .2, cat: DASBOR } });
  K.add('karpet', kotak(1.44, 1.2, .015, 0, .25, S.lantai + .01), KARPET);
  K.add('terowongan', kotak(.22, 1.25, .17, 0, .22, S.lantai + .08, .03), KARPET);
  K.add('r_tuas_batang', `${silinder(.009, .24, 0, .12, .53, 'z', 10)} | add(${bola(.028, .028, .028, 0, .12, .66)})`, KROM_KUSAM);
  K.add('tuas_karet', bubut([[0, 0], [.06, 0], [.045, .025], [.018, .05], [0, .05]], 18) + ' | move(0,.12,.43)', HITAM);
  K.poros('tuas', 0, .12, .43, ['x', -.3, .3]);
  const jok = (n, x) => {
    K.add(`${n}_dudukan`, `${prismaZ(rrect(.23, .24, .06, .06, 3), 0, .12)} | bevel(sharp,0.03) | move(${x},.46,.33)`, KULIT);
    K.add(`${n}_kaki`, kotak(.4, .36, .06, x, .46, .31, .01), HITAM);
    K.add(`${n}_sandaran`, `${prismaY(rrect(.22, .26, .08, .08, 3).map(([a, b]) => [a, b + .26]), -.05, .05)} | bevel(sharp,0.03) | rot(-18,0,0) | move(${x},.68,.42)`, KULIT);
  };
  jok('jok_kiri', -.33); jok('jok_kanan', .33);
  // tanaman air tumbuh dari dudukan jok: pita daun melengkung
  const rumput = (x, y, z, n, t, b) => gabung(deret(0, n - 1, n).map(i => {
    const a = i * 2.4 + b, r = .03 + .13 * ((i * 37 % 10) / 10), h = t * (.55 + .45 * ((i * 53 % 10) / 10)), c = Math.cos(a), s = Math.sin(a);
    return pipa(lengkung([[x + r * c, y + r * s, z], [x + r * c * 1.2, y + r * s * 1.2, z + h * .5], [x + (r + h * .22) * c, y + (r + h * .22) * s, z + h * .85], [x + (r + h * .5) * c, y + (r + h * .5) * s, z + h * .8]]), .011);
  }));
  K.add('gulma_jok_kiri', rumput(-.33, .44, .44, 11, .34, 0), GULMA);
  K.add('gulma_jok_kanan', rumput(.33, .44, .44, 24, .56, 1), GULMA);
  K.duduk(-.33, .46, .45, 'sopir', 0, .18); K.duduk(.33, .46, .45, 'penumpang', 0, .18);
  K.berdiri(-1.35, -.6, 0, 'depan panel kiri (palu, kapur)', Math.PI / 2); K.berdiri(0, -2.75, 0, 'depan kap', Math.PI);
  K.berdiri(0, 2.85, 0, 'depan pelat BIG LOU', 0); K.berdiri(-1.3, .2, 0, 'samping pintu kiri', Math.PI / 2);
  K.D.titik.panel = [[-.86, .47, .62]]; K.D.titik.rangka = [[-.645, .33, .62]]; K.D.titik.pelat = [[0, .565, -2.165]]; K.D.titik.tutupoli = [[0, .7, 1.34]]; K.D.titik.tuas = [[0, .66, -.12]];
  return H;
}

const UK = [1.74, 4.34, 1.24], META = { kelompok: KEL, acuan: 'bentuk karangan: coupe sport dua pintu akhir 1960-an', tahun: 1968, ukuran: UK, halus: 32 };
// garis patah → lengkung halus (Catmull-Rom), untuk rumput danau
const lengkung = (p, n = 3, jarak = .05) => { const g = i => p[Math.max(0, Math.min(p.length - 1, i))], o = [];
  for (let i = 0; i < p.length - 1; i++) for (let k = 0; k < n; k++) { const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)]; o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3))); }
  return [...o, p.at(-1)].reduce((q, v) => (q.length && Math.hypot(...v.map((x, i) => x - q.at(-1)[i])) < jarak ? q : [...q, v]), []); };
aset('mobil-sport-karatan', { nama: 'Mobil sport Lou, sesudah dicuci', ...META }, K => { sport(K, CAT('#9c2b22', .8, .05)); });
const KULIT_MOBIL = ['lambung', 'lampu_l_rumah', 'lampu_r_rumah', 'r_kap_lambung', 'r_kap_tonjolan', 'r_pintual_lambung', 'r_pintuar_lambung'];
LUKIS['mobil-sport-karatan'] = { keluarga: 'darat', lumpur: .6, lepas: 1, bagian: {
  ...Object.fromEntries(KULIT_MOBIL.map(n => [n, { pola: 'rongsok', karat: 1.2, kelupas: .8, danau: .85 }])),
  r_panell_lambung: { pola: 'rongsok', karat: 1.6, kelupas: .9, danau: .85 },
  ...Object.fromEntries(['bemper_depan_l', 'bemper_depan_r', 'bemper_belakang_l', 'bemper_belakang_r', 'mulut_bingkai'].map(n => [n, { karat: .7 }])),
  rangka: { karat: .35 }, rangka_dalam: { karat: .35 }, rangka_lintang: { karat: .35 }, pelat_belakang: { karat: .2 },
} };

/* LAPISAN LUMPUR: dipasang di titik yang sama dengan mobil-sport-karatan; di engine dikikis semprotan (discard menurut letak).
   Kulit lumpur 4,5 cm di luar badan, gumpalan, rumput danau yang menjuntai, ban terbungkus. */
aset('mobil-sport-lumpur', { nama: 'Lapisan lumpur mobil Lou', ...META }, K => {
  const H = badan(K, 'L'), acak = (i, a, b) => { const v = Math.sin(i * 127.1 + 311.7) * 43758.5453; return a + (b - a) * (v - Math.floor(v)); };
  const jendela = gabung([prismaX([[.0, .93], [.5, .93], [.5, 1.07], [.24, 1.07]], -9, 9), prismaY([[-.4, .95], [.1, .93], [.2, 1.08], [-.3, 1.1]], -3, .2)]);
  K.add('lumpur_kulit', `${H.t(-.045)} | cut(${H.t(.012)}) | cut(${jendela}) | cut(${kotak(9, 9, .3, 0, 0, .1)}) | cut(${gabung(S.yRoda.map(y => silinder(.37, 9, 0, y, S.R, 'x', 24)))})`, LUMPUR);
  const g = [];
  for (let i = 0; i < 84; i++) {
    const y = acak(i, -2.1, 2.05), s = acak(i + 90, 0, 1) < .5 ? -1 : 1, atas = acak(i + 200, 0, 1) < .5, r = acak(i + 300, .07, .2);
    const z = atas ? 0 : acak(i + 400, .28, .74), x = atas ? s * acak(i + 500, 0, .55) : s * (H.x(y, z) + .01), zz = atas ? H.z(Math.abs(x), y) + .01 : z;
    if (y > -.35 && y < .72 && zz > .84 && zz < 1.13) continue;
    g.push(atas ? bola(r, r * acak(i + 7, .8, 1.6), r * acak(i + 8, .35, .62), x, y, zz) : bola(r * .5, r * acak(i + 7, .8, 1.5), r * acak(i + 8, .7, 1.1), x, y, zz));
  }
  // lampu, celah kap-kaca, dan mulut depan ikut tertimbun
  DUA.forEach(([s]) => g.push(bola(.17, .22, .15, s * .57, -2.03, .61), bola(.2, .16, .12, s * .45, -.42, .88), bola(.24, .1, .13, s * .5, 2.11, .64)));
  g.push(bola(.34, .17, .13, .05, -2.15, .47), bola(.3, .2, .1, 0, -.45, .87), bola(.42, .3, .1, -.1, 1.9, .84));
  const kulit = K.isi.find(q => q.nama === 'lumpur_kulit'); K.isi = K.isi.filter(q => q !== kulit);
  let b = H.t(-.04);
  for (let i = 0; i < g.length; i += 12) { K.temp(`gb${i}`, gabung(g.slice(i, i + 12))); b += ` | smooth_add(_gb${i}, 0.07)`; }
  K.add('lumpur_kulit', `${b} | decimate(ratio=0.3) | cut(${H.t(.012)}) | cut(${jendela}) | cut(${kotak(9, 9, .3, 0, 0, .1)}) | cut(${gabung(S.yRoda.map(y => silinder(.35, 9, 0, y, S.R - .03, 'x', 24)))})`, LUMPUR);
  S.yRoda.forEach((y, i) => DUA.forEach(([s, sd]) => K.add(`lumpur_roda_${i}${sd}`, `${bola(.1, .3, .29, s * .745, y, .32)} | add(${bola(.11, .2, .13, s * .76, y + .16, .14)}) | add(${bola(.1, .22, .1, s * .76, y - .14, .1)})`, LUMPUR)));
  // rumput danau: pita basah yang menempel mengikuti badan lalu menjuntai lewat ambang
  const daun = [];
  for (let i = 0; i < 64; i++) {
    const s = i % 2 ? 1 : -1, y = acak(i + 600, -2.0, 1.95), x0 = acak(i + 700, 0, .5), zt = acak(i + 800, .16, .5), dy = acak(i, -.35, .35), p = [];
    for (let k = 0; k <= 4; k++) { const x = x0 + (.62 - x0) * k / 4, yy = y + dy * k / 9; p.push([s * x, yy, H.z(x, yy) + .05 + .012 * Math.sin(k * 2 + i)]); }
    for (let k = 1; k <= 5; k++) { const z = .66 + (zt - .66) * k / 5, yy = y + dy * (.45 + k / 9); p.push([s * (H.x(yy, Math.max(.45, z)) + .055 + .012 * Math.sin(k * 1.7 + i)), yy, z]); }
    daun.push(pipa(lengkung(p), acak(i + 40, .006, .016)));
  }
  for (let i = 0; i < daun.length; i += 16) K.add(`gulma${i / 16}`, gabung(daun.slice(i, i + 16)), i % 32 ? GULMA : M('leaf', hex('#3a4a22'), .9));
});
LUKIS['mobil-sport-lumpur'] = { keluarga: 'darat', lumpur: 1 };

/* ---------- benda lain ---------- */
const KUNING = CAT('#d9a21b', .55, .1), KUNING_TUA = CAT('#b98412', .6, .1), ABU = CAT('#4b5054', .5, .4), BIRU = CAT('#2c6fa3', .45, .1);
const benda = (k, nama, ukuran, fn, lukis = {}, lain = {}) => { aset(k, { nama, kelompok: 'Sunken Car', acuan: 'bentuk umum, tanpa merek', ukuran, halus: 36, ...lain }, fn); LUKIS[k] = { px: 512, ...lukis }; };
const berongga = (x0, x1, z0, z1, n) => gabung([[x0, z0], [x1, z0], [x0, z1], [x1, z1]].map(([x, z]) => kotak(.09, n, .09, x, n / 2, z)));

// Derek rantai di tepi danau. Lengan rangka ke −y (ke arah danau), kait menggantung = benda terpisah (kait-danau).
benda('derek-danau', 'Derek tepi danau', [3.2, 13.6, 10.6], K => {
  DUA.forEach(([s, sd]) => {
    K.add(`rantai_${sd}`, prismaX(deret(0, 348, 30).map(a => { const t = a * Math.PI / 180, c = Math.cos(t), q = Math.sin(t); return [Math.sign(c) * 1.55 + .42 * c, .44 + .42 * q]; }), s * 1.3 - .28, s * 1.3 + .28), HITAM);
    K.ulang(`rantai_tapak_${sd}`, kotak(.62, .1, .05), deret(-1.5, 1.5, 11).flatMap(y => [[s * 1.3, y, .03], [s * 1.3, y, .86]]), BESI);
    K.ulang(`rantai_roda_${sd}`, silinder(.2, .6, 0, 0, 0, 'x', 18), deret(-1.4, 1.4, 5).map(y => [s * 1.3, y, .42]), BESI);
  });
  K.add('dasar', `${kotak(2.1, 2.6, .3, 0, 0, .72, .03)} | add(${silinder(.8, .2, 0, 0, .95, 'z', 30)})`, ABU);
  K.add('badan', `${kotak(2.5, 3.0, 1.15, 0, .75, 1.65, .06)}`, KUNING);
  K.add('pemberat', kotak(2.6, .55, 1.0, 0, 2.3, 1.6, .05), ABU);
  K.add('kisi', gabung(deret(1.3, 2.0, 7).map(z => kotak(.02, 1.3, .05, 1.255, 1.1, z))), HITAM);
  K.add('kabin', `${prismaX([[-1.55, 1.1], [-.05, 1.1], [-.05, 2.75], [-1.25, 2.75], [-1.55, 2.0]], -1.3, -.45)} | bevel(sharp,0.04) | cut(${prismaX([[-1.42, 1.6], [-.25, 1.6], [-.25, 2.6], [-1.2, 2.6], [-1.42, 2.05]], -3, 3)}) | cut(${kotak(.72, 3, .95, -.875, -1.5, 2.1)})`, KUNING);
  K.add('kabin_isi', kotak(.5, .5, .5, -.875, -.5, 1.45, .05), HITAM);
  // lengan rangka: pangkal (0, −.5, 1.5), naik 42°, 12 m
  const L = 12, n = 12, seg = [];
  const h = y => .18 + .2 * Math.min(1, y / 1.8, (L - y) / 1.8), T = [[-1, -1], [1, -1], [-1, 1], [1, 1]];
  T.forEach(([a, b]) => seg.push(pipa([0, 1.8, L - 1.8, L].map(y => [a * h(y), -y, b * h(y)]), .045)));
  for (let i = 0; i < n; i++) { const y0 = i * L / n, y1 = (i + 1) * L / n, k = i % 2 ? 1 : -1;
    [-1, 1].forEach(a => { seg.push(pipa([[a * h(y0), -y0, k * h(y0)], [a * h(y1), -y1, -k * h(y1)]], .025)); seg.push(pipa([[k * h(y0), -y0, a * h(y0)], [-k * h(y1), -y1, a * h(y1)]], .025)); }); }
  const putar = b => `${b} | rot(-42,0,0) | move(0,-0.5,1.5)`;
  for (let i = 0; i < seg.length; i += 13) K.add(`lengan${i / 13}`, putar(gabung(seg.slice(i, i + 13))), KUNING_TUA);
  K.add('puli', putar(silinder(.28, .16, 0, -L, 0, 'x', 24)), HITAM);
  const c = Math.cos(42 * Math.PI / 180), q = Math.sin(42 * Math.PI / 180), uj = [0, -.5 - L * c, 1.5 + L * q];
  K.add('tali_atas', gabung([-.25, .25].map(x => pipa([[x, 1.6, 2.2], [x, .9, 4.4], [x * .6, uj[1] + .2, uj[2] + .1]], .018))), HITAM);
  K.add('tiang_belakang', gabung([-.3, .3].map(x => pipa([[x, .4, 2.1], [x, .9, 4.4]], .05))), KUNING_TUA);
  K.D.titik.kait = [[0, +uj[2].toFixed(3), +(-uj[1] + .28).toFixed(3)]];
}, { keluarga: 'darat', lumpur: .5, px: 1024 });
// Kait + empat tali baja. Titik asal = ujung bawah kait; tali turun ke empat sudut mobil (atap 1,24 m; kait 1,7 m di atas atap).
benda('kait-danau', 'Kait dan empat tali', [1.5, 2.9, 2.9], K => {
  K.add('blok', `${kotak(.2, .34, .44, 0, 0, .55, .05)} | add(${silinder(.2, .1, 0, 0, .68, 'x', 24)})`, KUNING);
  K.add('kait', pipa([[0, 0, .36], [0, 0, .24], [0, .1, .16], [0, .13, .06], [0, .07, -.03], [0, -.03, -.03], [0, -.09, .04]], .034), BESI);
  K.add('tali', gabung(DUA.flatMap(([s]) => [-1.35, 1.35].map(y => pipa([[0, 0, .01], [s * .66, y * .78, -1.75], [s * .87, y, -2.35]], .016)))), HITAM);
}, { lumpur: .4 });
// Mesin semprot air beroda. Muka ke −y; slang hidup digambar di engine dari titik slang.
benda('mesin-semprot', 'Mesin semprot air', [.56, .55, .95], K => {
  K.add('alas', kotak(.46, .42, .05, 0, 0, .18, .015), ABU);
  K.add('badan', `${kotak(.38, .36, .34, 0, 0, .38, .05)}`, BIRU);
  K.add('pompa', `${silinder(.07, .3, 0, -.05, .25, 'x', 18)} | add(${silinder(.03, .1, .1, -.2, .26, 'y', 12)})`, KROM);
  K.add('kepala', `${silinder(.11, .1, 0, 0, .6, 'z', 24)} | bevel(sharp,0.012)`, HITAM);
  K.add('kisi', gabung(deret(.28, .48, 6).map(z => kotak(.24, .02, .016, 0, -.182, z))), HITAM);
  K.add('gagang', pipa([[-.2, .2, .2], [-.2, .24, .9], [-.14, .25, .95], [.14, .25, .95], [.2, .24, .9], [.2, .2, .2]], .016), HITAM);
  K.add('gulungan', gabung([0, 1, 2, 3].map(i => `torus(.13,.014,segs=28) | rot(90,0,0) | move(0,${f(.24 + i * .026)},.66)`)), HITAM);
  DUA.forEach(([s, sd]) => { K.add(`r_roda${sd}_ban`, silinder(.13, .05, s * .255, .12, .13, 'x', 26), HITAM); K.add(`r_roda${sd}_velg`, silinder(.07, .056, s * .255, .12, .13, 'x', 18), KROM_KUSAM); K.poros(`roda${sd}`, s * .255, .12, .13, ['x', -6.3, 6.3]); });
  K.add('kaki', gabung([-.16, .16].map(x => silinder(.02, .16, x, -.16, .08, 'z', 10))), HITAM);
  K.D.titik.slang = [[.1, .26, .25]];
});
// Tongkat semprot: (0,0,0) = gagang pelatuk, laras ke −y (kontrak titik pegang kit-genggam). Tangan kiri di y −0,34.
benda('genggam-tongkat-semprot', 'Tongkat semprot', [.05, 1.0, .2], K => {
  K.add('gagang', `${kotak(.03, .045, .14, 0, .012, -.02, .012, [-14, 0, 0])} | add(${kotak(.036, .17, .05, 0, -.03, .065, .014)})`, HITAM);
  K.add('r_pelatuk_badan', `${kotak(.014, .012, .07, 0, -.036, .006, .004)}`, BIRU); K.poros('pelatuk', 0, -.036, .04, ['x', -.3, .3]);
  K.add('laras', silinder(.0095, .72, 0, -.47, .068, 'y', 16), KROM);
  K.add('pegangan', silinder(.019, .15, 0, -.34, .068, 'y', 18), HITAM);
  K.add('moncong', `${silinder(.017, .07, 0, -.85, .068, 'y', 16)}`, BIRU);
  K.add('sambungan', silinder(.013, .05, 0, .02, -.105, 'z', 12), KROM);
  K.D.titik.pegang = [[0, 0, 0, 0, 'kanan'], [0, .068, .34, 0, 'kiri']]; K.D.titik.moncong = [[0, .068, .89]]; K.D.titik.slang = [[0, -.13, -.02]];
});
// Kunci mobil tua: (0,0,0) = tengah kepala kunci (dijepit dua jari), batang ke −z; cincin dan rantai pendek ke +z. Dibesarkan 1,6× supaya kebaca.
benda('genggam-kunci-mobil-tua', 'Kunci mobil tua Lou', [.05, .012, .2], K => {
  const KUN = M('brass', hex('#a88a4a'), .45, .6), kep = deret(0, 345, 24).map(a => [.024 * Math.cos(a * Math.PI / 180), .021 * Math.sin(a * Math.PI / 180)]);
  K.add('kepala', `${prismaY(kep, -.003, .003)} | cut(${silinder(.0055, .1, 0, 0, .012, 'y', 14)})`, KUN);
  K.add('batang', prismaY([[-.0065, -.017], [-.0065, -.09], [-.002, -.097], [.003, -.092], [.0055, -.084], [.002, -.078], [.006, -.07], [.003, -.062], [.0065, -.054], [.003, -.046], [.0065, -.038], [.0065, -.017]], -.002, .002), KUN);
  K.add('cincin', `torus(.014,.0014,segs=26) | rot(90,0,0) | move(0,0,.024)`, KROM);
  K.ulang('rantai', `torus(.0046,.0011,segs=12) | rot(90,0,0) | scale(.75,1,1.25)`, deret(.042, .13, 11).map(z => [0, 0, z]), KROM);
}, { bagian: { kepala: { karat: .15 }, batang: { karat: .1 } } });
// Foto lusuh mesin asli: (0,0,0) = pinggir bawah; gambarnya = lapisan hias di muka depan (−y).
benda('genggam-foto-mesin', 'Foto mesin asli', [.2, .012, .16], K => {
  const g = deret(0, 12, 13).map(i => deret(0, 8, 9).map(j => { const u = i / 12, v = j / 8; return [(u - .5) * .2, .006 * (2 * u - 1) ** 2 - .012 * Math.max(0, (u + v - 1.6) / .4) ** 2, -.02 + v * .16]; }));
  K.add('kertas', `sheet([${g.map(b => `[${b.map(q => `(${q.map(f).join(',')})`).join(',')}]`).join(',')}], t=.0012)`, M('paper', hex('#ece4d0'), .8));
  K.D.titik.hias = [[0, .06, .002, 0, 'bidang gambar 0,18 × 0,135 m']];
}, { bagian: { kertas: { pola: 'kertas', tua: .4 } } });
benda('genggam-kapur', 'Kapur', [.014, .014, .09], K => { K.add('batang', `${silinder(.007, .09, 0, 0, -.02, 'z', 14)} | bevel(sharp,0.0015)`, M('paper', hex('#f3f1ea'), .95)); });

if (import.meta.url === `file://${process.argv[1]}`) {
  const OUT = 'assets/forma/src', minta = process.argv.slice(2);
  let n = 0;
  for (const [kunci, fn] of Object.entries(ASET)) {
    if (minta.length && !minta.includes(kunci)) continue;
    fs.writeFileSync(`${OUT}/${kunci}.forma`, `# Kit EP002 The Sunken Car — "${kunci}" (dibuat oleh tools/forma/kit-sunken.mjs; edit generatornya, bukan file ini)\n# lukis: ${JSON.stringify(LUKIS[kunci] || {})}\n` + fn().join('\n') + '\n'); n++;
  }
  console.log('✔', n, 'aset →', OUT);
} else daftarkan(ASET);
