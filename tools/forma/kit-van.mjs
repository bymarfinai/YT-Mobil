// Kit van panjang jadul Bolt by Midnight: van kurir pizza warisan kakek Tony, tiga versi dengan bodi dan nama simpul yang sama.
//   van-panjang-butut    cat pudar, tas antar dan kotak pizza di belakang
//   van-panjang-bongkar  atap dan lantai bolong, belakang kosong, rangka baja baru bisa dimunculkan
//   van-panjang-jadi     dapur pizza: jendela saji, tenda, atap tinggi, cerobong
// Meter ukuran asli · Sculta: x kanan, DEPAN −y, z atas, tapak z 0 · sisi l = x negatif (sopir, jendela saji), r = x positif (pintu geser, sisi derek).
// Tanpa merek, lambang, tulisan. Bentuk muka sengaja: kaca depan miring terbelah, kisi lebar mendatar, topi matahari luar (bukan muka van merek nyata).
//
// RANTAI UKURAN (naskah Part 4): lantai .52 · rangka baru .56 · dasar oven 1,45 → .56 = 35 inci.
//   Gandar belakang tepat di bawah oven (y 1,15): kaki derek (±.66 dari tengah oven) mengapit roda belakang, bukan menabraknya.
//
// Pakai: node tools/forma/kit-van.mjs [kunci…] → assets/forma/src/<kunci>.forma, lalu docs/PANDUAN-ASET.md
import fs from 'node:fs';
import {
  kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, bubut as _bubut, bubutY as _bubutY, bubutX as _bubutX, deret, DUA, f, M, hex, CAT, rrect, susut,
  KARET, BESI, BAJA_TUA, HITAM, KROM, LAMPU, LAMPU_MERAH, BENING, KAYU, mesinBaris,
} from './alat-perang.mjs';
import { buat, daftarkan, gabung, Badan, Kaca, roda } from './kit-alut-roda.mjs';

export const ASET = {}, DATA = {};
const LUKIS = {}, aset = buat(DATA, ASET), VAN = 'Mobil tamu: van';
const RAD = Math.PI / 180;
// profil cincin (tidak menyentuh sumbu) ditutup, supaya jadi cincin dan bukan piringan penuh
const cincin = p => (p[0][0] > 1e-6 && p.at(-1)[0] > 1e-6 && p[0].join() !== p.at(-1).join() ? [...p, p[0]] : p);
const bubut = (p, ...a) => _bubut(cincin(p), ...a), bubutX = (p, ...a) => _bubutX(cincin(p), ...a), bubutY = (p, ...a) => _bubutY(cincin(p).map(([r, v]) => [r, -v]).reverse(), ...a);   // nilai kedua = +y (ke belakang)

/* ---------- bahan ---------- */
const KROM_KUSAM = M('chrome', hex('#aab0b4'), .38, .75), LIS = M('rubber', hex('#1d1e20'), .8), PELAT = M('paint', hex('#d9d6c8'), .6, .05);
const SEIN = M('skyglass', hex('#e39a35'), .3), KARPET = M('rubber', hex('#26272a'), .92), PLAFON = M('canvas', hex('#a89c84'), .92);
const JOK = M('leather', hex('#7a3a2c'), .7), BUSA = M('canvas', hex('#d8bf7e'), .95), LAKBAN = M('canvas', hex('#9a9b98'), .6);
const TRIPLEK = M('wood', hex('#a98458'), .85), KARDUS = M('paper', hex('#b38c5c'), .9), PUTIH = M('paint', hex('#ece8dc'), .5);
const BAJA = M('steel', hex('#aeb4b7'), .35, .7), BAJA_GELAP = CAT('#2b2d30', .75, .2), KARAT = M('rust', hex('#6d3b22'), .95, .1), SENG = M('steel', hex('#8b9092'), .55, .5);
const GELAP = CAT('#232529', .6, .1), MERAH = CAT('#b3161d', .4, .1), KUNING = CAT('#e0a526', .5, .1), LAS = M('steel', hex('#6f7478'), .5, .6);
const KREM_JAM = M('paint', hex('#eee6cd'), .6), HANGAT = M('skyglass', hex('#ffd38a'), .25), HIJAU = CAT('#4c8a3a', .8), KUNINGAN = M('brass', hex('#b98f45'), .34, .75);

/* ---------- ukuran ---------- */
export const V = {
  R: .32, Wd: .19, xRoda: .765, yRoda: [-1.7, 1.15], arch: .41, lantai: .52, rangka: .56, pinggang: 1.14,
  oven: [.12, 1.15],                       // titik tengah oven-batu-gas (mulut ke −x = jendela saji)
  atap: [-.57, .67, .29, 2.01],            // lubang atap x0 x1 y0 y1 → 1,24 × 1,72 m
  sisi: [[-2.42, .28], [-2.55, .36], [-2.6, .5], [-2.6, 1.1], [-2.545, 1.24], [-2.24, 1.86], [-2.06, 2.16], [-1.9, 2.5], [2.3, 2.5], [2.48, 2.16], [2.575, 1.7], [2.6, 1.1], [2.6, .42], [2.52, .28]],
  tampang: [[.84, .26], [.925, .36], [.95, .6], [.95, 1.16], [.925, 1.45], [.868, 1.86], [.72, 2.03], [.4, 2.085], [0, 2.1]],
  denah: [[.62, -2.8], [1.08, -2.28], [1.2, -1.8], [1.2, 2.1], [.74, 2.82]],
};
const HR = [{ xa: .53, y: V.yRoda[0] }, { xa: .41, y: V.yRoda[1] }];                         // rumah roda di dalam: separuh lebar bebas
const kotakRR = (d = 0) => HR.flatMap(({ xa, y }) => DUA.map(([s]) => kotak(2, .92 + 2 * d, .785 + d + 1, s * (xa - d + 1), y, (.785 + d - 1) / 2)));
const ccw = p => (p.reduce((a, q, i) => a + q[0] * p[(i + 1) % p.length][1] - p[(i + 1) % p.length][0] * q[1], 0) > 0 ? p : p.slice().reverse());
const segi4 = (a0, a1, b0, b1) => [[a0, b0], [a1, b0], [a1, b1], [a0, b1]];
const tumpul = (a0, a1, b0, b1, r = .06, n = 4) => rrect((a1 - a0) / 2, (b1 - b0) / 2, r, r, n).map(([a, b]) => [a + (a0 + a1) / 2, b + (b0 + b1) / 2]);
const luar = (p, s, xin = .7) => prismaX(ccw(p), s > 0 ? xin : -3, s > 0 ? 3 : -xin);          // tembus satu sisi badan
const belakang = p => prismaY(ccw(p), 2.3, 3.5);
const potong = (b, L) => [b, ...L.map(q => `cut(${q})`)].join(' | ');
// lengkung Catmull-Rom sentripetal: tidak pernah balik arah walau jarak titiknya tidak rata
const halus = (p, n = 5) => {
  const o = [], L = (a, b, ta, tb, t) => a.map((v, i) => (v * (tb - t) + b[i] * (t - ta)) / (tb - ta)), jr = (a, b) => Math.max(1e-4, Math.hypot(...a.map((v, i) => v - b[i])) ** .5), lp = (a, b) => a.map((v, i) => 2 * v - b[i]);
  for (let i = 0; i < p.length - 1; i++) {
    const b = p[i], c = p[i + 1], a = p[i - 1] || lp(b, c), d = p[i + 2] || lp(c, b), t0 = 0, t1 = jr(a, b), t2 = t1 + jr(b, c), t3 = t2 + jr(c, d);
    for (let k = 0; k < n; k++) { const t = t1 + (t2 - t1) * k / n, A = L(a, b, t0, t1, t), B = L(b, c, t1, t2, t), C = L(c, d, t2, t3, t); o.push(L(L(A, B, t0, t2, t), L(B, C, t1, t3, t), t1, t2, t)); }
  }
  o.push(p.at(-1)); return o;
};
const renggang = (p, d) => { const o = [p[0]]; p.slice(1, -1).forEach(q => { if (Math.hypot(...q.map((v, i) => v - o.at(-1)[i])) > d && Math.hypot(...q.map((v, i) => v - p.at(-1)[i])) > d) o.push(q); }); o.push(p.at(-1)); return o; };
const slang = (p, r, n = 4) => pipa(renggang(halus(p, n), r * 1.6), r);
const geser = (b, x, y, z) => `${b} | move(${f(x)},${f(y)},${f(z)})`;
const acak = s => () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };

/* ---------- daun pintu [y,z] atau [x,z] ---------- */
const PINTU = {
  depan: { p: [[-2.2, .56], [-1.13, .56], [-1.13, 1.84], [-2.02, 1.84], [-2.2, 1.5]], arch: V.yRoda[0] },
  samping: { p: tumpul(-.8, .36, .56, 1.84, .05) },
  belakang: { p: s => tumpul(...(s > 0 ? [.004, .7] : [-.7, -.004]), .56, 1.84, .05) },
};
const daun = (q, s, d = 0) => `${luar(susut(ccw(q.p), -d), s)}${q.arch != null ? ` | cut(${silinder(V.arch + .045 - d, 9, 0, q.arch, V.R, 'x', 40)})` : ''}`;
const daunB = (s, d = 0) => belakang(susut(ccw(PINTU.belakang.p(s)), -d));

/* ---------- jendela ---------- */
const JD = {
  depan: s => (s < 0 ? [[-.73, 1.27], [-.03, 1.27], [-.03, 1.76], [-.65, 1.76]] : [[.03, 1.27], [.73, 1.27], [.65, 1.76], [.03, 1.76]]),
  pintu: [[-2.1, 1.25], [-1.23, 1.25], [-1.23, 1.75], [-1.97, 1.75], [-2.1, 1.44]],
  geser: tumpul(-.68, .24, 1.25, 1.75, .06), kanan: [tumpul(.5, 1.18, 1.25, 1.75, .06), tumpul(1.32, 2.0, 1.25, 1.75, .06)],
  kiri: [tumpul(-.93, -.27, 1.25, 1.75, .06), tumpul(-.08, .76, 1.25, 1.75, .06), tumpul(.92, 1.76, 1.25, 1.75, .06)],
  belakang: s => tumpul(...(s > 0 ? [.09, .6] : [-.6, -.09]), 1.25, 1.72, .06),
};
const SAJI = tumpul(-.12, 1.74, 1.17, 1.82, .04);                                             // jendela saji versi jadi

const lubangAtap = (tepi = 0, benih = 7) => {
  const [x0, x1, y0, y1] = V.atap; if (!tepi) return prismaZ(segi4(x0, x1, y0, y1), 1.7, 3);
  const r = acak(benih), g = (a, b, fn) => deret(0, 1, 13).slice(0, -1).map(t => fn(a + (b - a) * t, r() * tepi));
  return prismaZ([...g(x0, x1, (x, e) => [x, y0 - e]), ...g(y0, y1, (y, e) => [x1 + e, y]), ...g(x1, x0, (x, e) => [x, y1 + e]), ...g(y1, y0, (y, e) => [x0 - e, y])], 1.7, 3);
};
const LANTAI_BOLONG = (d = 0) => { const r = acak(23), [x, y] = V.oven, n = 34; return prismaZ(deret(0, n - 1, n).map(i => { const a = i / n * 2 * Math.PI, k = .8 + .27 * r() + .07 * Math.sin(a * 5); return [x - .06 + (.3 * k + d) * Math.sign(Math.cos(a)) * Math.abs(Math.cos(a)) ** .75, y + (.5 * k + d) * Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** .75]; }), .3, .6); };

/* ---------- permukaan nyata bodi yang rusuknya dibulatkan (irisan halus tiga siluet), dicari dengan belah dua ---------- */
const jarakPoli = (p, a, b) => { let d = 1e9, dalam = false; p.forEach((q, i) => { const r = p[(i + 1) % p.length], ux = r[0] - q[0], uy = r[1] - q[1], t = Math.max(0, Math.min(1, ((a - q[0]) * ux + (b - q[1]) * uy) / (ux * ux + uy * uy || 1))); d = Math.min(d, Math.hypot(a - q[0] - t * ux, b - q[1] - t * uy)); if ((q[1] > b) !== (r[1] > b) && a < ux * (b - q[1]) / uy + q[0]) dalam = !dalam; }); return dalam ? -d : d; };
const penuh = h => h.concat(h.slice().reverse().map(([x, v]) => [-x, v])), halusMaks = (a, b, k = .3) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.max(a, b) + h * h * k / 4; };
const isiBodi = (x, y, z) => halusMaks(halusMaks(jarakPoli(V.sisi, y, z), jarakPoli(penuh(V.tampang), x, z)), jarakPoli(penuh(V.denah), x, y));
const cari = (fn, a, b) => { for (let i = 0; i < 40; i++) { const m = (a + b) / 2; if (fn(m) < 0) a = m; else b = m; } return a; };
export const PX = (y, z) => cari(x => isiBodi(x, y, z), 0, 1.2), PY = (x, z, u = 1) => u * cari(y => isiBodi(x, u * y, z), 0, 2.9), PZ = (x, y) => cari(z => isiBodi(x, y, z), 1, 2.5);

/* =====================================================================================================
   BODI + KABIN + KOLONG (sama di ketiga versi)
   ===================================================================================================== */
function van(K, { bawah, atas, lantaiCat = CAT('#5d5a54', .9, .15), dempul = null, krom = KROM, bolong = false, jadi = false }) {
  const { R, Wd, xRoda, yRoda, lantai } = V;
  const H = new Badan(K, 'H', { sisi: V.sisi, tampang: V.tampang, denah: V.denah, bulat: .15, arch: yRoda.map((y, i) => ({ y, r: V.arch, z: R, xin: HR[i].xa + .03 })) });
  const rongga = potong(kotak(9, 9, 3, 0, 0, lantai + 1.5), kotakRR());
  const kolong = potong(kotak(1.72, 4.84, 1.47, 0, .02, -.265), kotakRR(-.001));
  const J = new Kaca(H, .05);
  J.depan(JD.depan(-1), -1.95).depan(JD.depan(1), -1.95);
  J.samping(JD.pintu, { part: 'pintua', xin: .7 }).samping(JD.geser, { sisi: 1, part: 'pintusamping', xin: .7 });
  J.isi.forEach(q => { if (q.part === 'pintusampingr') q.part = 'pintusamping'; });
  JD.kanan.forEach(p => J.samping(p, { sisi: 1, xin: .7 }));
  (jadi ? JD.kiri.slice(0, 1) : JD.kiri).forEach(p => J.samping(p, { sisi: -1, xin: .7 }));
  J.belakang(JD.belakang(-1), 2.3, 'pintubelakangl').belakang(JD.belakang(1), 2.3, 'pintubelakangr');
  // celah sungguhan 7 mm di sekeliling daun, ditutup karet di sisi dalam
  const celah = [
    ...DUA.map(([s]) => [daun(PINTU.depan, s, .0035), daun(PINTU.depan, s, -.0035), daun(PINTU.depan, s, .03), daun(PINTU.depan, s, -.03)]),
    [daun(PINTU.samping, 1, .0035), daun(PINTU.samping, 1, -.0035), daun(PINTU.samping, 1, .03), daun(PINTU.samping, 1, -.03)],
    ...DUA.map(([s]) => [daunB(s, .0035), daunB(s, -.0035), daunB(s, .03), daunB(s, -.03)]),
    ...(jadi ? [[luar(susut(ccw(SAJI), -.0035), -1), luar(susut(ccw(SAJI), .0035), -1), null, null]] : []),
  ];
  const lubangMesin = kotak(.62, 1.0, .4, 0, -1.56, .5);
  const buka = {
    pintual: daun(PINTU.depan, -1), pintuar: daun(PINTU.depan, 1), pintusamping: daun(PINTU.samping, 1),
    pintubelakangl: daunB(-1), pintubelakangr: daunB(1), ...(jadi ? { daunsaji: `${luar(SAJI, -1)} | intersect(${kotak(9, 9, 1, 0, 0, 2.0035)})`, mejasaji: `${luar(SAJI, -1)} | intersect(${kotak(9, 9, 1, 0, 0, .9965)})` } : {}),
  };
  H.jadi('lambung', bawah, {
    rongga, tebal: .05, dalamArch: null, loreng: [[kotak(9, 9, 3, 0, 0, V.pinggang + 1.5), atas], [`${kotak(1.76, 4.9, .4, 0, .02, .6)} | intersect(${H.t(.04)})`, lantaiCat]], buka,
    lubang: [...J.lubang, kolong, lubangMesin, ...celah.map(([a, b]) => `${a} | cut(${b})`), ...(jadi ? [`${luar(SAJI, -1)} | intersect(${kotak(9, 9, .007, 0, 0, 1.5)})`] : []), ...(bolong ? [lubangAtap(.02), LANTAI_BOLONG()] : jadi ? [lubangAtap()] : [])],
  });
  K.isi = K.isi.filter(q => !/^r_.*_loreng1|^r_(daun|meja)saji_lambung$/.test(q.nama || ''));                          // daun pintu tidak punya bagian lantai
  J.pasang(krom, { bingkai: .022, menonjol: .007, karet: !jadi });
  J.isi.forEach((q, i) => { const b = K.isi.find(e => e.nama === `${q.part ? `r_${q.part}_` : ''}kaca_bingkai${i}`); if (b) b.bentuk = b.bentuk.replace(`cut(${J.bentuk(q)})`, `cut(${J.bentuk(q, -.004)})`); });
  if (dempul) K.isi.forEach(q => { if (/^r_pintuar_lambung/.test(q.nama || '')) q.bahan = dempul; });
  const pas = (b, d = .053) => `${b} | intersect(${H.t(d)})`;                                  // potong mengikuti dinding dalam
  const kulit = (w, a, b) => `${H.t(a)} | intersect(${w}) | cut(${H.t(b)})`;                    // lembaran mengikuti dinding, kedalaman a..b
  const X = PX;
  celah.forEach(([, , a, b], i) => { if (a) K.add(`karet_pintu_${i}`, potong(kulit(`${a} | cut(${b})`, .046, .056), kotakRR(.001)), LIS); });

  /* ---------- poros ---------- */
  DUA.forEach(([s, sd]) => {
    const y0 = -2.2, xe = s * (X(y0 + .06, 1.0) - .02);
    K.poros(`pintua${sd}`, xe, y0, 1.1, ['y', ...(s < 0 ? [-1.15, 0] : [0, 1.15])]);
    K.poros(`pintubelakang${sd}`, s * .705, PY(.7, 1.1), 1.1, ['y', ...(s < 0 ? [0, 2.4] : [-2.4, 0])]);
    [.72, 1.55].forEach(z => K.add(`r_pintua${sd}_engsel`, `${silinder(.014, .1, s * (X(y0, z) + .012), y0 - .004, z, 'z', 12)} | add(${kotak(.014, .12, .06, s * (X(-2.12, z) + .005), -2.13, z, .004)})`, krom));
    [.74, 1.5].forEach(z => K.add(`r_pintubelakang${sd}_engsel`, `${silinder(.014, .1, s * .71, PY(.7, z) + .008, z, 'z', 12)} | add(${kotak(.2, .014, .045, s * .61, PY(.6, z) + .004, z, .004)})`, krom));
  });
  K.poros('pintusamping', X(-.2, 1), -.22, 1.1, ['pz', -1.16, 0]);   // buka: geser keluar dulu px +.07, baru mundur pz −1,16

  /* ---------- luar: lis pinggang, talang, gagang ---------- */
  const semuaDaun = [daun(PINTU.depan, -1, .004), daun(PINTU.depan, 1, .004), daun(PINTU.samping, 1, .004), daunB(-1, .004), daunB(1, .004)];
  const pinggang = kotak(9, 9, .034, 0, 0, V.pinggang), lisK = kulit(pinggang, -.012, .012);
  K.temp('lis', lisK);
  K.add('lis_pinggang', potong('_lis', [...semuaDaun, ...(jadi ? [luar(susut(ccw(SAJI), -.004), -1)] : [])]), krom);
  [['r_pintual', daun(PINTU.depan, -1, -.002)], ['r_pintuar', daun(PINTU.depan, 1, -.002)], ['r_pintusamping', daun(PINTU.samping, 1, -.002)], ['r_pintubelakangl', daunB(-1, -.002)], ['r_pintubelakangr', daunB(1, -.002)]].forEach(([n, w]) => K.add(`${n}_lis`, `_lis | intersect(${w})`, krom));
  K.add('talang', gabung(DUA.map(([s]) => { const g = [[-2.08, 1.83], [-1.95, 1.905], [-1.7, 1.925], [2.2, 1.925], [2.4, 1.9]].map(([y, z]) => [s * (X(y, z) + .006), y, z]); return slang(g, .011, 3); })), krom);
  const gagang = (n, x, y, z, s) => K.add(n, `${kotak(.012, .17, .034, x + s * .004, y, z, .005)} | add(${pipa([[x, y - .06, z], [x + s * .035, y - .055, z], [x + s * .035, y + .055, z], [x, y + .06, z]], .009)}) | add(${silinder(.013, .02, x + s * .008, y + .06, z - .035, 'x', 14)})`, krom);
  DUA.forEach(([s, sd]) => gagang(`r_pintua${sd}_gagang`, s * X(-1.24, 1.03), -1.24, 1.03, s));
  gagang('r_pintusamping_gagang', X(-.66, 1.03), -.66, 1.03, 1);
  K.add('r_pintubelakangr_gagang', `${kotak(.034, .012, .16, .06, PY(.06, 1.02) + .004, 1.02, .005)} | add(${pipa([[.06, 2.6, 1.07], [.06, 2.64, 1.065], [.06, 2.64, .975], [.06, 2.6, .97]], .009)})`, krom);
  K.add('rel_pintu', `${kulit(kotak(9, 1.5, .05, 0, 1.13, .93), -.02, .02)} | intersect(${kotak(2, 9, 9, 1.5, 0, 0)}) | cut(${kotak(2, 1.46, .016, 1.96, 1.13, .93)})`, krom);
  K.add('r_pintusamping_roller', gabung([kotak(.03, .07, .05, X(.3, .93) + .012, .31, .93, .004), silinder(.012, .05, X(.3, .93) + .018, .35, .93, 'z', 12)]), BAJA_GELAP);

  /* ---------- muka ---------- */
  const yM = -2.6;
  K.add('kisi_bingkai', `${prismaY(tumpul(-.5, .5, .7, .92, .1, 6), yM - .022, yM + .03)} | cut(${prismaY(tumpul(-.478, .478, .722, .898, .08, 6), yM - 1, yM + 1)})`, krom);
  K.add('kisi_dasar', prismaY(tumpul(-.48, .48, .72, .9, .08, 6), yM - .004, yM + .02), HITAM);
  K.add('kisi_bilah', gabung([.752, .781, .81, .839, .868].map(z => kotak(.94, .022, .011, 0, yM - .006, z, .003))), krom);
  K.add('kisi_tiang', gabung([-.24, 0, .24].map(x => kotak(.014, .018, .17, x, yM - .003, .81, .003))), krom);
  DUA.forEach(([s, sd]) => {
    K.add(`lampu_${sd}_bingkai`, bubutY([[.092, .03], [.128, .03], [.13, .0], [.118, -.03], [.096, -.04], [.092, -.03]], s * .665, yM, .81, 34), krom);
    K.add(`lampu_${sd}_mangkuk`, bubutY([[0, .02], [.094, .02], [.094, -.008], [.05, .012], [0, .016]], s * .665, yM, .81, 30), M('chrome', hex('#d6d9da'), .2, .9));
    K.add(`lampu_${sd}_kaca`, bubutY([[0, -.052], [.04, -.049], [.075, -.04], [.095, -.026], [.095, -.02], [.05, -.036], [0, -.042]], s * .665, yM, .81, 30), LAMPU);
    K.add(`sein_${sd}`, `${prismaY(tumpul(-.055, .055, -.028, .028, .026, 5), -.028, .02)} | move(${f(s * .665)},${yM},.615)`, SEIN);
    K.add(`sein_${sd}_bingkai`, `${prismaY(tumpul(-.068, .068, -.041, .041, .036, 5), -.012, .02)} | move(${f(s * .665)},${yM},.615)`, krom);
    K.add(`wiper_${sd}`, `${pipa([[s * .07, -2.575, 1.225], [s * .3, -2.52, 1.36], [s * .47, -2.485, 1.43]], .006)} | add(${pipa([[s * .24, -2.548, 1.315], [s * .62, -2.45, 1.52]], .0075)}) | add(${silinder(.015, .04, s * .07, -2.565, 1.222, 'y', 12)})`, HITAM);
  });
  K.add('muka_garis', gabung([.665, .955].map(z => kulit(kotak(1.06, .9, .014, 0, -2.6, z, .004), -.006, .01))), bawah);
  K.add('muka_lubang_angin', gabung(deret(-.3, .3, 13).map(x => kotak(.03, .02, .05, x, yM + .004, .6, .006))), HITAM);
  DUA.forEach(([s, sd]) => { K.add(`kabut_${sd}`, bubutY([[0, -.012], [.045, -.006], [.05, .0], [.045, .03], [0, .04]], s * .3, -2.73, .53, 24), LAMPU); K.add(`kabut_${sd}_rumah`, bubutY([[.05, -.008], [.06, 0], [.056, .03], [.02, .06], [0, .06], [0, .042], [.046, .03]], s * .3, -2.73, .53, 24), krom); K.add(`kabut_${sd}_kaki`, kotak(.014, .05, .06, s * .3, -2.69, .475, .003), BAJA_GELAP); });
  K.add('tiang_kaca', kulit(kotak(.05, 1.2, .56, 0, -2.4, 1.515), -.01, .02), krom);
  K.add('topi_matahari', `${prismaX([[-2.17, 1.9], [-2.45, 1.8], [-2.455, 1.788], [-2.17, 1.885]], -.74, .74)} | bevel(sharp,.004)`, atas);
  K.add('topi_dudukan', gabung([-.6, -.2, .2, .6].map(x => pipa([[x, -2.4, 1.812], [x, -2.29, 1.775]], .006))), krom);
  K.add('kisi_kaki_kaca', kulit(gabung(deret(-.5, .5, 11).map(x => kotak(.055, .5, .012, x, -2.55, 1.185, .004))), -.003, .012), HITAM);
  const bemper = (n, y, a) => { const g = [[-.97, y - a * .3], [-.955, y - a * .1], [-.86, y + a * .01], [-.5, y + a * .035], [.5, y + a * .035], [.86, y + a * .01], [.955, y - a * .1], [.97, y - a * .3]];
    K.add(n, `${prismaZ(pita(g, a * .05), .33, .46)} | bevel(sharp,0.018)`, krom); K.add(`${n}_lis`, prismaZ(pita(g.map(([x, q]) => [x * 1.005, q + a * .004]), a * .053), .385, .405), LIS);
    K.add(`${n}_tanduk`, gabung([-.42, .42].map(x => kotak(.06, .06, .19, x, y + a * .055, .41, .022))), krom); };
  bemper('bemper_depan', -2.655, -1); bemper('bemper_belakang', 2.655, 1);
  K.add('pelat_depan', kotak(.31, .012, .155, 0, -2.75, .4, .006), PELAT); K.add('pelat_belakang', kotak(.31, .014, .155, -.0, 2.612, .5, .006), PELAT);
  K.add('lampu_pelat', kotak(.12, .03, .025, 0, 2.622, .595, .008), krom);
  /* ---------- buritan dan sisi ---------- */
  DUA.forEach(([s, sd]) => {
    const yb = () => PY(.795, .86) - .02;
    K.add(`lampu_belakang_${sd}`, `${prismaY(tumpul(-.045, .045, -.13, .13, .044, 6), -.01, .05)} | move(${f(s * .795)},${f(yb(.86))},.86)`, LAMPU_MERAH);
    K.add(`lampu_belakang_${sd}_bingkai`, `${prismaY(tumpul(-.058, .058, -.143, .143, .056, 6), -.02, .036)} | move(${f(s * .795)},${f(yb(.86))},.86)`, krom);
    K.add(`lampu_mundur_${sd}`, `${prismaY(tumpul(-.03, .03, -.03, .03, .029, 6), .03, .054)} | move(${f(s * .795)},${f(yb(.86))},.79)`, LAMPU);
    K.add(`kisi_sisi_${sd}`, gabung(deret(1.36, 1.64, 8).map(z => `${kotak(.02, .24, .02, 0, 0, 0, .004)} | rot(0,${s * 28},0) | move(${f(s * (X(2.2, z) + .002))},2.2,${f(z)})`)), HITAM);
    K.add(`bibir_roda_${sd}`, gabung(yRoda.map(y => pipa(deret(185, -5, 22).map(a => { const yy = y + V.arch * Math.cos(a * RAD), z = R + V.arch * Math.sin(a * RAD); return [s * (X(yy, Math.max(.4, z)) - .001), yy, z]; }), .011))), krom);
    K.add(`lumpur_${sd}`, `${kotak(.2, .008, .26, s * .82, yRoda[1] + .47, .31, .003)}`, LIS);
    const ys = -2.02, xm = s * (X(ys, 1.2) + .0);
    K.add(`r_pintua${sd}_spion_tangan`, slang([[xm, ys + .1, 1.19], [xm + s * .1, ys + .02, 1.24], [xm + s * .16, ys, 1.36], [xm + s * .16, ys, 1.58], [xm + s * .08, ys + .02, 1.68], [s * (X(-1.9, 1.76) + .0), -1.9, 1.775]], .009, 3), krom);
    K.add(`r_pintua${sd}_spion`, `${prismaY(tumpul(-.07, .07, -.11, .11, .03, 5), -.02, .012)} | bevel(sharp,.008) | move(${f(xm + s * .175)},${ys},1.47)`, krom);
    K.add(`r_pintua${sd}_spion_cermin`, `${prismaY(tumpul(-.06, .06, -.1, .1, .024, 5), .012, .0145)} | move(${f(xm + s * .175)},${ys},1.47)`, M('chrome', hex('#cfd8dc'), .08, .95));
  });
  K.add('tutup_bensin', `${bubutX([[0, .022], [.05, .022], [.056, .012], [.058, 0], [0, 0]], -1, -X(2.25, .92), 2.25, .92, 26)} | add(${kotak(.02, .07, .014, -X(2.25, .92) - .026, 2.25, .92, .004)})`, krom);
  K.add('antena', `${silinder(.014, .03, .8, -2.05, PZ(.8, -2.05) - .004, 'z', 12)} | add(${pipa([[.8, -2.05, PZ(.8, -2.05)], [.83, -1.96, 2.62]], .0032)})`, krom);
  // papan lampu kosong di atap kabin (tulisan = lapisan hias engine)
  K.add('papan_atap', `${prismaY(tumpul(-.46, .46, 2.13, 2.42, .08, 6), -1.32, -1.1)} | bevel(sharp,.012)`, KUNING);
  [-1, 1].forEach((s, i) => K.add(`papan_atap_muka_${i}`, prismaY(tumpul(-.425, .425, 2.165, 2.385, .055, 6), -1.21 + s * .11 - .004, -1.21 + s * .11 + .004), HANGAT));
  K.add('papan_atap_kaki', gabung([-.36, .36].flatMap(x => [kotak(.05, .16, .09, x, -1.21, 2.1, .006)])), BAJA_GELAP);

  /* ---------- roda ---------- */
  yRoda.forEach((y, i) => DUA.forEach(([s, sd]) => {
    const id = (i ? 'r' : 'f') + sd, xo = Wd * .43;
    roda(K, id, s, s * xRoda, y, R, Wd, { cat: jadi ? atas : M('paint', hex('#c9c0a6'), .7, .1), gaya: 'mobil', gigi: 32 });
    K.add(`r_${id}_dinding_putih`, bubutX([[.214, 0], [.262, 0], [.262, .004], [.214, .004]], s, s * (xRoda + Wd * .5 - .003), y, R, 40), jadi ? PUTIH : M('rubber', hex('#b9b19c'), .9));
    K.add(`r_${id}_dop`, bubutX([[0, .004], [.108, .004], [.112, .012], [.1, .026], [.066, .046], [.03, .055], [0, .057]], s, s * (xRoda + xo * .62), y, R, 32), krom);
    K.poros(id, s * xRoda, y, R, ['x', -6.283, 6.283]);
  }));

  kolongVan(K, pas);
  kabin(K, H, { pas, kulit, krom, jadi, atas });
  /* ---------- ruang belakang: rusuk, balok memanjang, papan pelapis, lantai berusuk, kabel, lampu ---------- */
  const bebas = [...J.isi.map(q => J.bentuk(q, .012)), daun(PINTU.samping, 1, .012), ...DUA.map(([s]) => daunB(s, .012)), ...kotakRR(.002), ...(bolong || jadi ? [prismaZ(segi4(V.atap[0] - .03, V.atap[1] + .03, V.atap[2] - .03, V.atap[3] + .03), 1.7, 3)] : []), ...(jadi ? [luar(susut(ccw(SAJI), -.012), -1)] : [])];
  const yr = [-.98, -.17, .43, .84, 1.25, 1.83, 2.06, 2.36], dalam = kotak(9, 3.4, 1.7, 0, .73, .52 + .85);
  K.add('rusuk', potong(kulit(gabung(yr.map(y => kotak(9, .042, 1.7, 0, y, .53 + .85))), .048, .082), bebas), atas);
  K.add('rusuk_bibir', potong(kulit(gabung(yr.map(y => kotak(9, .07, 1.7, 0, y, .53 + .85))), .048, .053), bebas), atas);
  K.add('balok_memanjang', potong(`${kulit(gabung([1.2, 1.8].map(z => kotak(9, 3.42, .045, 0, .72, z))), .048, .072)} | intersect(${kotak(9, 3.42, 9, 0, .72, 0)}) | cut(${kotak(1.2, 9, 9, 0, 0, 0)})`, bebas), atas);
  if (!bolong) {
    K.add('papan_pelapis', potong(`${kulit(kotak(9, 3.36, .6, 0, .73, .845), .05, .06)} | cut(${kotak(1.2, 9, 9, 0, 0, 0)})`, bebas), jadi ? SENG : TRIPLEK);
    if (!jadi) K.add('papan_pelapis_atas', potong(kulit(gabung(yr.slice(0, -1).map((y, i) => kotak(1.3, yr[i + 1] - y - .08, .6, 0, (y + yr[i + 1]) / 2, 2.1))), .05, .058), bebas), TRIPLEK);
  }
  const usuk = gabung(deret(-.78, .78, 14).map(x => kotak(.045, 3.4, .008, x, .75, .5235, .003)));
  K.add('lantai_rusuk', potong(pas(usuk), [...kotakRR(.002), ...(bolong ? [LANTAI_BOLONG(.004)] : [])]), bolong ? KARAT : jadi ? SENG : BAJA_GELAP);
  K.add('kabel_dinding', potong(`${kulit(gabung([[-.45, 1.2, 1.93], [1.13, 2.7, 1.155]].map(([m, l, z]) => kotak(9, l, .013, 0, m, z))), .048, .062)} | cut(${kotak(2, 9, 9, 1, 0, 1.9 - 3.3)}) | cut(${kotak(2, 9, 1, 1, 0, 2)})`, bebas), HITAM);
  K.add('kabel_klem', potong(`${kulit(gabung([-.9, -.3, .1].map(y => kotak(9, .016, .03, 0, y, 1.93))), .048, .065)} | cut(${kotak(2, 9, 9, 1, 0, 0)})`, bebas), krom);
  // panel dalam pintu geser dan pintu belakang
  [['r_pintusamping_panel', daun(PINTU.samping, 1, -.04)], ['r_pintubelakangl_panel', daunB(-1, -.04)], ['r_pintubelakangr_panel', daunB(1, -.04)]].forEach(([n, w]) => K.add(n, `${kulit(w, .049, .059)} | intersect(${kotak(9, 9, .5, 0, 0, .86)})`, jadi ? SENG : TRIPLEK));
  K.add('lampu_dalam', `${prismaZ(tumpul(-.07, .07, -.2, -.02, .03, 5), 1.99, 2.03)} | move(0,-.35,0)`, HANGAT);
  K.add('lampu_dalam_bingkai', `${prismaZ(tumpul(-.085, .085, -.215, -.005, .035, 5), 2.005, 2.035)} | move(0,-.35,0)`, krom);
  // sekat kabin: dua sayap di kiri-kanan lorong, bibir baja, jaring kawat di bagian atas
  const sayap = potong(pas(kotak(1.9, .016, 1.6, 0, -1.03, 1.3)), [prismaY(tumpul(-.36, .36, .3, 1.9, .1, 6), -2, 0), ...DUA.map(([s]) => prismaY(tumpul(...(s > 0 ? [.42, .78] : [-.78, -.42]), 1.2, 1.76, .04), -2, 0)), ...kotakRR(.002)]);
  K.add('sekat', sayap, atas);
  K.add('sekat_bibir', pipa([[-.36, -1.03, .53], ...deret(180, 0, 13).map(a => [.26 * Math.sign(Math.cos(a * RAD)) + .1 * Math.cos(a * RAD), -1.03, 1.8 + .1 * Math.sin(a * RAD)]), [.36, -1.03, .53]], .012), krom);
  K.add('sekat_jaring', gabung(DUA.flatMap(([s]) => [...deret(.46, .74, 8).map(x => silinder(.0022, .57, s * x, -1.03, 1.48, 'z', 5)), ...deret(1.24, 1.72, 13).map(z => silinder(.0022, .37, s * .6, -1.03, z, 'x', 5))])), BAJA_GELAP);

  /* ---------- titik ---------- */
  K.D.titik.kamera = [[-3.8, 1.55, 4.4, 0, 1.0, 0], [3.4, 1.5, -4.6, 0, 1.0, 0], [.12, .6, -1.15, .1, 2.6, -1.15], [0, 1.45, 1.9, 0, 1.0, -1.6], [1.5, 1.1, .3, .1, .75, -1.0], [-3.2, 1.5, -.6, 0, 1.3, -.8]];   // muka ¾, buritan ¾, dari lantai ke lubang atap, kabin → belakang, pintu samping → bawah oven, jendela saji
  K.D.titik.pintusamping = [[.07, 0, -1.16, 0, 'pintu geser terbuka: px +.07 dulu, lalu pz −1,16']];
  if (jadi) K.D.titik.saji = [[0, 0, 0, 0, 'buka: daunsaji z −1,5 · mejasaji z +1,57']];
  K.D.titik.oven = [[V.oven[0], V.rangka, -V.oven[1], -Math.PI / 2, 'letak akhir oven-batu-gas (mulut ke jendela saji)']];
  K.D.titik.derek = [[V.oven[0], .0, -V.oven[1], -Math.PI / 2, 'kait tepat di sini; derek-mesin di x = ini + jangkauan (poseDerek), dari sisi kanan van']];
  K.duduk(-.56, -1.55, .94, 'sopir', 0, .41); K.duduk(.56, -1.55, .94, 'penumpang', 0, .41);
  K.berdiri(-1.45, -1.6, 0, 'samping pintu sopir', Math.PI / 2); K.berdiri(1.35, .1, 0, 'pintu geser: tangan ke bawah oven', -Math.PI / 2 - .5);
  K.berdiri(-1.7, .8, 0, 'pembeli di jendela saji', Math.PI / 2); K.berdiri(0, 3.3, 0, 'belakang van', 0); K.berdiri(-.1, -.1, lantai, 'pekerja di dalam, depan oven', 0);
  return { H, J, pas, kulit, bebas, X };
}

/* ---------- kolong: rangka tangga, gandar, per, kopel, knalpot, tangki, jalur rem, mesin ---------- */
function kolongVan(K) {
  const { R, xRoda, yRoda } = V, [yf, yb] = yRoda, T = CAT('#33302d', .85, .15);
  DUA.forEach(([s, sd]) => {
    K.add(`rangka_${sd}`, `${prismaX(ccw([[-2.5, .39], [-1.98, .36], [-1.4, .36], [-1.1, .33], [.55, .33], [.86, .4], [1.44, .4], [1.7, .35], [2.52, .37], [2.52, .465], [-2.5, .465]]), s * .37 - .032, s * .37 + .032)} | bevel(sharp,.004)`, T);
    // suspensi depan: lengan, per keong, peredam
    K.add(`lengan_depan_${sd}`, `${pipa([[s * .3, yf - .16, .3], [s * .62, yf, .25], [s * .3, yf + .16, .3]], .017)} | add(${silinder(.05, .15, s * .64, yf, .32, 'x', 20)}) | add(${kotak(.05, .06, .2, s * .62, yf, .32, .012)})`, BAJA_GELAP);
    K.add(`per_depan_${sd}`, pipa(deret(0, 1, 60).map(u => [s * .46 + .05 * Math.cos(u * 10 * Math.PI), yf + .05 * Math.sin(u * 10 * Math.PI), .27 + u * .2]), .007), BAJA_GELAP);
    // belakang: tromol, lengan ayun, peredam, dudukan per
    K.add(`tromol_${sd}`, `${bubutX([[0, 0], [.135, 0], [.14, .012], [.14, .075], [.128, .085], [.05, .09], [.045, .11], [0, .112]], s, s * .585, yb, R, 34)}`, KARAT);
    K.add(`tromol_mur_${sd}`, gabung(deret(0, 288, 5).map(a => silinder(.007, .03, s * .69, yb + .05 * Math.cos(a * RAD), R + .05 * Math.sin(a * RAD), 'x', 6))), BAJA);
    K.add(`lengan_ayun_${sd}`, `${pipa([[s * .3, yb, .285], [s * .3, .62, .37], [s * .3, .4, .385]], .02)} | add(${silinder(.034, .07, s * .3, .4, .385, 'x', 16)})`, BAJA_GELAP);
    K.add(`peredam_${sd}`, `${pipa([[s * .52, yb + .12, .3], [s * .5, yb + .2, .46]], .021)} | add(${pipa([[s * .5, yb + .2, .46], [s * .485, yb + .26, .6]], .011)})`, BAJA_GELAP);
    K.add(`dudukan_per_${sd}`, `${bubut([[0, 0], [.072, 0], [.072, .008], [.03, .012], [0, .012]], 24)} | move(${f(s * .51)},${yb},.37) | add(${kotak(.05, .06, .06, s * .51, yb, .345, .006)})`, BAJA_GELAP);
    K.add(`dudukan_per_atas_${sd}`, `${bubut([[0, 0], [.07, 0], [.07, .03], [0, .04]], 24)} | move(${f(s * .51)},${yb},.675)`, LIS);
    const per = (r, n) => pipa(deret(0, 1, n * 14).map(u => { const a = u * n * 2 * Math.PI, z = .384 + r + (.288 - 2 * r) * u; return [s * .51 + (.055 - r / 2) * Math.cos(a), yb + (.055 - r / 2) * Math.sin(a), z]; }), r);
    K.add(`r_perlama_${sd}`, per(.0052, 6), KARAT); K.add(`r_perbaru_${sd}`, per(.0085, 6), CAT('#1f8a4c', .4, .1));
  });
  K.poros('perlama', 0, yb, .384, ['sy', .5, 1.1]); K.poros('perbaru', 0, yb, .384, ['sy', .5, 1.1]);
  K.add('rangka_lintang', gabung([-2.3, -1.0, -.1, .52, 1.75, 2.4].map(y => kotak(.72, .06, .07, 0, y, .425, .006))), T);
  K.add('gandar_belakang', `${silinder(.036, 1.18, 0, yb, R, 'x', 20)} | add(${bola(.13, .12, .115, .04, yb, R)}) | add(${bubutY([[0, .1], [.085, .1], [.09, .115], [.06, .13], [0, .134]], .04, yb, R, 24)})`, BAJA_TUA);
  K.add('gandar_baut', gabung(deret(0, 330, 12).map(a => silinder(.007, .02, .04 + .088 * Math.cos(a * RAD), yb + .11, R + .088 * Math.sin(a * RAD), 'y', 6))), BAJA);
  K.add('girboks', `${kotak(.24, .5, .22, 0, -.86, .38, .04)} | add(${silinder(.06, .24, 0, -.54, .38, 'y', 20)})`, SENG);
  K.add('poros_kopel', `${pipa([[0, -.44, .38], [.04, 1.02, .325]], .03)} | add(${bola(.045, .05, .045, 0, -.42, .38)}) | add(${bola(.045, .05, .045, .04, 1.0, .326)})`, BAJA_TUA);
  K.add('knalpot', slang([[.25, -1.3, .42], [.24, -1.02, .29], [.2, -.7, .27], [.22, .1, .27], [.24, .5, .27], [.24, .8, .42], [.24, 1.45, .42], [.3, 1.75, .28], [.56, 2.1, .27], [.58, 2.62, .26]], .022, 5), KARAT);
  K.add('knalpot_peredam', `${bubut([[0, -.27], [.06, -.27], [.082, -.25], [.082, .25], [.06, .27], [0, .27]], 24)} | scale(1.25,.85,1) | rot(90,0,0) | move(.22,.12,.27)`, BAJA_TUA);
  K.add('tangki', `${kotak(.5, .62, .16, -.62, -.55, .37, .035)} | add(${kotak(.52, .02, .17, -.62, -.75, .37)}) | add(${kotak(.52, .02, .17, -.62, -.35, .37)})`, BAJA_GELAP);
  K.add('pipa_rem', gabung([slang([[-.33, -2.2, .4], [-.325, -1.0, .37], [-.325, .5, .36], [-.2, .9, .38], [-.05, 1.0, .4]], .005, 5), pipa([[-.05, 1.05, .4], [-.5, 1.09, .365]], .004), pipa([[-.05, 1.05, .4], [.5, 1.09, .365]], .004)]), M('brass', hex('#a8603a'), .4, .6));
  K.add('ban_serep_dudukan', gabung([kotak(.5, .03, .02, -.05, 2.12, .33, .003)]), T);
  K.add('radiator', `${kotak(.5, .06, .4, 0, -2.4, .62, .008)}`, GELAP); K.add('radiator_sirip', gabung(deret(-.22, .22, 23).map(x => kotak(.004, .068, .36, x, -2.4, .62))), BAJA);
  K.taruh('r_mesin', [0, -1.55, .36], 0, mesinBaris({ L: .74, w: .3, h: .44, bahan: CAT('#3f5a63', .55, .25) }));
  K.isi = K.isi.filter(q => !/^r_mesin_saringan/.test(q.nama || ''));
  K.add('r_mesin_saringan', `${bubut([[0, 0], [.13, 0], [.14, .01], [.14, .055], [.12, .068], [.02, .07], [.018, .085], [0, .085]], 30)} | move(-.03,-1.5,.8)`, KROM_KUSAM);
  K.add('r_mesin_selang', gabung([slang([[.06, -1.96, .72], [.08, -2.1, .76], [.1, -2.3, .78], [.1, -2.37, .77]], .021, 5), slang([[-.05, -1.95, .45], [-.08, -2.15, .47], [-.1, -2.37, .48]], .021, 5)]), LIS);
  K.poros('mesin', 0, -1.55, .55, ['py', 0, 1.2]);
}

/* ---------- kabin depan ---------- */
function kabin(K, H, { pas, kulit, krom, jadi, atas }) {
  const xs = -.56, SAKU = jadi ? CAT('#7c1d1f', .7) : CAT('#8a4437', .85, .05);
  K.add('karpet_kabin', potong(pas(kotak(1.9, 1.42, .012, 0, -1.79, .526)), [...kotakRR(.002), kotak(.7, 1.1, .3, 0, -1.55, .55)]), KARPET);
  K.add('karpet_alur', potong(gabung(DUA.flatMap(([s]) => deret(.36, .72, 7).map(x => kotak(.02, .22, .006, s * x, -2.3, .534)))), []), KARPET);
  K.add('rumah_roda_lapis', gabung(DUA.map(([s]) => `${kotak(.3, .9, .008, s * .7, V.yRoda[0], .79, .003)}`)), KARPET);
  // dasbor logam
  const D = [[-2.56, .98], [-2.2, .95], [-2.145, 1.0], [-2.145, 1.12], [-2.2, 1.19], [-2.56, 1.21]];
  K.add('dasbor', pas(`${prismaX(ccw(D), -.95, .95)} | bevel(sharp,.014)`, .058), jadi ? atas : SAKU);
  K.add('dasbor_lis', gabung([1.005, 1.115].map(z => kotak(1.6, .008, .008, 0, -2.143, z, .003))), krom);
  // rumah jam bundar besar di depan sopir + dua jam kecil, jarum polos
  const jam = (x, r, a, n) => { const y = -2.13, z = 1.1 + (r > .06 ? .06 : -.04);
    K.add(`jam_rumah_${n}`, bubutY([[0, -.08], [r + .012, -.08], [r + .016, .0], [r + .012, .016], [r, .018], [r - .002, .004], [0, .004]], x, y, z, 34), krom);
    K.add(`jam_muka_${n}`, silinder(r - .001, .004, x, y + .0055, z, 'y', 32), KREM_JAM);
    K.add(`jam_garis_${n}`, gabung(deret(-130, 130, r > .06 ? 14 : 6).map(q => `${kotak(r * .03, .002, r * .16, 0, 0, r * .82)} | rot(0,${f(q)},0) | move(${f(x)},${f(y + .0085)},${f(z)})`)), HITAM);
    K.add(`jam_jarum_${n}`, `${kotak(r * .045, .003, r * .8, 0, 0, r * .3)} | add(${silinder(r * .1, .005, 0, 0, 0, 'y', 14)}) | rot(0,${a},0) | move(${f(x)},${f(y + .011)},${f(z)})`, MERAH); };
  jam(xs, .088, -95, 0); jam(xs - .2, .036, 40, 1); jam(xs + .2, .036, -60, 2);
  K.add('dasbor_tombol', gabung(deret(-.24, .2, 6).map(x => `${bubutY([[0, 0], [.007, 0], [.007, .018], [.014, .02], [.014, .032], [0, .035]], x, -2.143, 1.03, 16)}`)), KREM_JAM);
  K.add('radio', `${kotak(.2, .03, .068, 0, -2.142, 1.085, .006)}`, krom); K.add('radio_layar', kotak(.1, .006, .026, 0, -2.126, 1.09, .002), HANGAT);
  K.add('radio_jarum', kotak(.002, .003, .024, .018, -2.1225, 1.09), MERAH);
  K.add('radio_kenop', gabung([-.075, .075].map(x => bubutY([[0, 0], [.014, 0], [.012, .018], [0, .02]], x, -2.128, 1.088, 20))), HITAM);
  K.add('laci', `${kotak(.36, .012, .1, .55, -2.142, 1.06, .008)}`, SAKU); K.add('laci_kenop', bubutY([[0, 0], [.01, 0], [.014, .012], [.01, .02], [0, .022]], .55, -2.136, 1.09, 18), krom);
  K.add('kisi_suara', gabung(deret(-.09, .09, 9).map(x => kotak(.006, .1, .004, x, -2.33, 1.2, 0))), HITAM);
  // setir palang lebar mendatar + dua batang (bukan tiga jari), tiang, tuas sein
  const S = b => `${b} | rot(-38,0,0) | move(${xs},-1.98,1.12)`;
  K.add('r_setir_lingkar', S(`torus(.205,.0125,segs=48,rings=10)`), jadi ? M('leather', hex('#efe3c8'), .5) : HITAM);
  K.add('r_setir_palang', S(`${kotak(.4, .03, .012, 0, -.01, -.008, .004)} | add(${kotak(.016, .2, .01, -.03, .1, -.008, .003)}) | add(${kotak(.016, .2, .01, .03, .1, -.008, .003)})`), krom);
  K.add('r_setir_bantalan', S(`${kotak(.17, .1, .034, 0, 0, .004, .014)}`), jadi ? MERAH : HITAM);
  K.poros('setir', xs, -1.98, 1.12, ['y', -1.2, 1.2]);
  K.add('setir_tiang', S(`${silinder(.02, .5, 0, 0, -.27, 'z', 16)} | add(${silinder(.034, .2, 0, 0, -.13, 'z', 18)})`), SAKU);
  K.add('tuas_sein', S(`${pipa([[0, 0, -.06], [-.15, .0, -.045]], .005)} | add(${silinder(.009, .03, -.155, 0, -.044, 'x', 12)})`), krom);
  K.add('kunci_kontak', `${silinder(.016, .02, xs + .17, -2.14, 1.0, 'y', 16)} | add(${kotak(.022, .024, .004, xs + .17, -2.12, 1.0, .001)}) | add(${pipa([[xs + .17, -2.105, 1.0], [xs + .175, -2.1, .94]], .0018)}) | add(${kotak(.03, .006, .04, xs + .176, -2.1, .92, .003)})`, KUNINGAN);
  // pedal, tuas gigi, rem tangan
  [[-.11, .05], [0, .06], [.12, .045]].forEach(([d, w], i) => K.add(`pedal_${i}`, `${kotak(w, .014, .075, 0, 0, 0, .004)} | rot(-28,0,0) | move(${f(xs + d + .1)},-2.31,.63) | add(${pipa([[xs + d + .1, -2.32, .64], [xs + d + .1, -2.44, .74], [xs + d + .1, -2.46, .95]], .007)})`, i === 2 ? LIS : BAJA_GELAP));
  K.add('tuas_gigi', slang([[-.36, -2.12, .53], [-.37, -2.0, .74], [-.33, -1.86, .96], [-.3, -1.82, 1.03]], .009, 5), krom); K.add('tuas_gigi_kenop', bola(.026, .026, .029, -.297, -1.815, 1.05), HITAM);
  K.add('tuas_gigi_karet', `${bubut([[0, 0], [.055, 0], [.05, .02], [.03, .03], [.028, .045], [.014, .06], [0, .06]], 20)} | move(-.36,-2.12,.528)`, LIS);
  K.add('rem_tangan', `${pipa([[-.3, -2.17, .86], [-.3, -2.08, .84]], .01)} | add(${kotak(.09, .022, .018, -.3, -2.07, .838, .006)})`, HITAM);
  // tutup mesin di antara jok (bisa dilepas) + kotak radiator
  K.add('kotak_radiator', potong(pas(kotak(.66, .46, .36, 0, -2.3, .7, .03)), [kotak(.62, .42, .34, 0, -2.3, .68)]), SAKU);
  const tm = `${kotak(.66, .98, .46, 0, -1.56, .75, .045)}`;
  K.add('r_tutupmesin_kulit', `${tm} | cut(${kotak(.63, .95, .46, 0, -1.56, .735, .035)}) | cut(${kotak(2, 2, .4, 0, -1.56, .33)})`, SAKU);
  K.add('r_tutupmesin_alas', kotak(.52, .8, .012, 0, -1.56, .984, .005), KARPET);
  K.add('r_tutupmesin_kait', gabung(DUA.flatMap(([s]) => [-1.9, -1.2].map(y => kotak(.012, .05, .09, s * .333, y, .62, .004)))), krom);
  K.poros('tutupmesin', 0, -1.56, .55, ['py', 0, 1]);
  // jok: dudukan di atas rumah roda, sandaran, jahitan, sobekan busa + lakban (versi lama)
  DUA.forEach(([s, sd]) => {
    const x = s * .56, B = jadi ? M('leather', hex('#a8322b'), .55) : JOK;
    K.add(`jok_kaki_${sd}`, kotak(.36, .4, .05, x, -1.55, .81, .008), BAJA_GELAP);
    K.add(`jok_${sd}_dudukan`, `${prismaZ(rrect(.215, .235, .06, .06, 5), 0, .11)} | bevel(sharp,.028) | move(${f(x)},-1.56,.83)`, B);
    K.add(`jok_${sd}_sandaran`, `${prismaY(rrect(.21, .29, .08, .08, 5), -.05, .05)} | bevel(sharp,.026) | rot(-12,0,0) | move(${f(x)},-1.27,1.21)`, B);
    K.ulang(`jok_${sd}_jahitan`, kotak(.006, .36, .006, 0, 0, 0, .002), [-.13, -.065, 0, .065, .13].map(d => [x + d, -1.57, .9405]), jadi ? PUTIH : M('leather', hex('#54251c'), .8));
    K.add(`jok_${sd}_lis`, `${pipa(rrect(.217, .237, .06, .06, 5).concat([rrect(.217, .237, .06, .06, 5)[0]]).map(([a, b]) => [x + a, -1.56 + b, .885]), .005)}`, jadi ? PUTIH : M('leather', hex('#54251c'), .8));
    K.add(`sabuk_${sd}`, `${kotak(.045, .006, .5, s * .82, -1.1, 1.45, 0, [0, s * -9, 0])} | add(${kotak(.07, .03, .05, s * .76, -1.1, 1.74, .008)})`, HITAM);
  });
  if (!jadi) {
    K.add('jok_sobek', gabung([[-.62, -1.63, .943, 24, .075, .022], [-.47, -1.44, .944, -40, .05, .016], [.6, -1.6, .943, 70, .06, .02]].map(([x, y, z, a, b, c]) => `sphere(1,segs=18) | scale(${b},${c},.007) | rot(0,0,${a}) | move(${x},${y},${z})`)), BUSA);
    K.add('jok_lakban', gabung([[.46, -1.5, 12], [.48, -1.68, -7]].map(([x, y, a]) => kotak(.16, .046, .0025, x, y, .9435, 0, [0, 0, a]))), LAKBAN);
  }
  // panel pintu: papan vinil, sandaran tangan, engkol kaca, tuas buka, saku
  DUA.forEach(([s, sd]) => {
    const n = `r_pintua${sd}`, xi = (y, z) => s * (PX(y, z) - .062);
    K.add(`${n}_panel`, `${kulit(daun(PINTU.depan, s, -.05), .049, .06)} | intersect(${kotak(9, 9, .62, 0, 0, .89)})`, SAKU);
    K.add(`${n}_panel_atas`, `${kulit(daun(PINTU.depan, s, -.05), .049, .063)} | intersect(${kotak(9, 9, .11, 0, 0, 1.17)})`, jadi ? PUTIH : TRIPLEK);
    K.add(`${n}_sandaran`, kotak(.055, .3, .05, xi(-1.55, .98) - s * .02, -1.5, .98, .018), HITAM);
    K.add(`${n}_engkol`, `${silinder(.02, .016, xi(-1.86, 1.0), -1.86, 1.0, 'x', 18)} | add(${pipa([[xi(-1.86, 1.0) - s * .01, -1.86, 1.0], [xi(-1.86, 1.0) - s * .018, -1.79, .95]], .007)}) | add(${silinder(.011, .032, xi(-1.86, 1.0) - s * .028, -1.785, .945, 'x', 14)})`, krom);
    K.add(`${n}_tuas`, `${kotak(.01, .06, .04, xi(-1.24, 1.05), -1.25, 1.05, .004)} | add(${pipa([[xi(-1.24, 1.05) - s * .008, -1.24, 1.05], [xi(-1.24, 1.05) - s * .02, -1.32, 1.055]], .006)})`, krom);
  });
  // plafon kain, pelindung matahari, spion dalam, gantungan
  K.add('plafon', kulit(kotak(1.44, 1.12, .7, 0, -1.6, 2.2), .05, .062), PLAFON);
  K.add('plafon_lis', gabung([-2.0, -1.72, -1.44, -1.16].map(y => kulit(kotak(1.4, .012, .7, 0, y, 2.2), .058, .07))), jadi ? PUTIH : M('canvas', hex('#7c7360'), .9));
  DUA.forEach(([s, sd]) => { K.add(`pelindung_matahari_${sd}`, `${kotak(.46, .018, .16, 0, 0, 0, .008)} | rot(${s < 0 ? 50 : 22},0,0) | move(${f(s * .36)},-2.09,${s < 0 ? 1.83 : 1.79})`, PLAFON); K.add(`pelindung_batang_${sd}`, silinder(.005, .5, s * .36, -2.05, 1.88, 'x', 8), krom); });
  K.add('spion_dalam', `${kotak(.2, .022, .06, 0, -2.16, 1.7, .01)} | add(${pipa([[0, -2.16, 1.72], [0, -2.17, 1.86]], .006)})`, krom);
  // barang Tony
  K.add('gantungan_tali', pipa([[.0, -2.14, 1.67], [.004, -2.135, 1.555]], .0012), PUTIH);
  K.add('gantungan_pizza', `${prismaY(ccw([[-.034, 1.555], [.036, 1.548], [.006, 1.46]]), -2.139, -2.131)}`, KUNING);
  K.add('gantungan_pinggir', pipa([[-.036, -2.135, 1.556], [.0, -2.135, 1.562], [.038, -2.135, 1.549]], .0065), M('paint', hex('#a8662e'), .8));
  K.add('gantungan_topping', gabung([[-.008, 1.532], [.013, 1.527], [.004, 1.495]].map(([x, z]) => silinder(.0068, .0105, x, -2.135, z, 'y', 14))), MERAH);
  K.add('gelas_kopi', `${bubut([[0, 0], [.03, 0], [.039, .1], [.041, .102], [.041, .108], [.036, .115], [0, .115]], 22)} | move(.17,-2.3,1.2)`, PUTIH); K.add('gelas_kopi_gelang', `${bubut([[.0325, .03], [.0385, .03], [.0415, .078], [.036, .078]], 22)} | move(.17,-2.3,1.2)`, KARDUS);
  if (!jadi) {
    K.add('nota', gabung([[.34, -2.36, 1.207, 14], [.38, -2.33, 1.211, -9], [.33, -2.31, 1.215, 31]].map(([x, y, z, a]) => kotak(.075, .14, .0016, x, y, z, 0, [2, 0, a]))), M('paper', hex('#ecd98a'), .9));
    K.add('botol_lantai', `${bubut([[0, 0], [.03, 0], [.032, .01], [.032, .11], [.012, .16], [.012, .185], [0, .185]], 18)} | rot(90,0,28) | move(.5,-2.2,.565)`, M('skyglass', hex('#7fae5c'), .15));
    K.add('tas_jok', `${kotak(.34, .3, .19, .57, -1.6, 1.045, .02)}`, CAT('#a32a22', .8)); K.add('tas_jok_lis', gabung([kotak(.345, .305, .012, .57, -1.6, 1.075, .004), kotak(.05, .31, .195, .5, -1.6, 1.045, .01)]), PUTIH);
  }
}

/* =====================================================================================================
   ISI RUANG BELAKANG
   ===================================================================================================== */
const kotakPizza = (x, y, z, a, w = .38) => kotak(w, w, .042, x, y, z + .021, .004, [0, 0, a]);
function isiKurir(K, { X }) {
  const r = acak(5), L = [];
  for (let i = 0; i < 9; i++) L.push(kotakPizza(-.2 + r() * .03, 2.12 + r() * .03, .53 + i * .0435, r() * 14 - 7));
  for (let i = 0; i < 4; i++) L.push(kotakPizza(.56 + r() * .02, .72 + r() * .02 + .43, .8 + i * .0435, r() * 10 - 5, .36));
  K.add('kotak_pizza', gabung(L), KARDUS);
  // tas antar berlapis: tiga di lantai kiri, satu terbuka
  [[-.64, -.68, 0], [-.63, -.2, 6], [-.62, .29, -5]].forEach(([x, y, a], i) => {
    const T = b => `${b} | rot(0,0,${a}) | move(${x},${y},.53)`;
    K.add(`tas_antar_${i}`, T(kotak(.42, .43, .3, 0, 0, .15, .022)), CAT(['#a32a22', '#98261f', '#ad342a'][i], .85));
    K.add(`tas_antar_lis_${i}`, T(gabung([kotak(.426, .436, .014, 0, 0, .235, .004), kotak(.426, .05, .305, 0, -.11, .15, .01), kotak(.426, .05, .305, 0, .11, .15, .01)])), PUTIH);
    K.add(`tas_antar_gagang_${i}`, T(gabung([-1, 1].map(s => slang([[s * .1, -.11, .3], [s * .09, -.08, .36], [s * .09, .08, .36], [s * .1, .11, .3]], .008)))), HITAM);
  });
  // ban serep di dinding kiri belakang, krat, kotak alat, sapu, kabel aki, selimut
  K.add('ban_serep', `${bubutX([[.19, -.08], [.27, -.09], [.31, -.07], [.318, 0], [.31, .07], [.27, .09], [.19, .08]], -1, -.775, 2.08, 1.2, 38)}`, KARET);
  K.add('ban_serep_pelek', bubutX([[0, 0], [.09, .01], [.13, -.03], [.18, -.02], [.2, .07], [.2, -.075], [0, -.06]], -1, -.775, 2.08, 1.2, 30), M('paint', hex('#8a8474'), .7, .2));
  K.add('krat', potong(kotak(.38, .32, .26, .62, 2.12, .66, .012), [kotak(.35, .29, .3, .62, 2.12, .69), ...[.6, .68, .76].flatMap(z => [kotak(.3, 1, .03, .62, 2.12, z), kotak(1, .22, .03, .62, 2.12, z)])]), CAT('#3b6f8f', .7));
  K.add('krat_botol', gabung([-.1, 0, .1].flatMap(a => [-.07, .07].map(b => `${bubut([[0, 0], [.034, 0], [.034, .14], [.014, .19], [.014, .22], [0, .22]], 16)} | move(${.62 + a},${2.12 + b},.55)`))), M('skyglass', hex('#6b4a24'), .2));
  K.add('kotak_alat', `${kotak(.42, .2, .17, .1, .3, .615, .012)} | add(${slang([[-.05, .3, .7], [-.03, .3, .745], [.23, .3, .745], [.25, .3, .7]], .009)})`, CAT('#a4491f', .6, .2)); K.add('kotak_alat_kait', gabung([-.1, .3].map(x => kotak(.03, .01, .04, x, .196, .66, .003))), BAJA);
  const gulung = (cx, cy, r0, n) => slang(deret(0, n, n + 1).map(i => { const a = i * .7 + 1, q = r0 + .0019 * i; return [cx + q * Math.cos(a), cy + q * Math.sin(a), .5345]; }), .006, 2);   // spiral mendatar, lilitan tidak bertumpuk
  K.add('kabel_aki', gulung(.14, .74, .08, 30), MERAH); K.add('kabel_aki_hitam', gulung(.1, 1.12, .07, 34), HITAM);
  K.add('sapu', `${pipa([[-.36, 2.42, .55], [-.33, 2.44, 1.7]], .011)} | add(${kotak(.26, .05, .05, -.36, 2.42, .6, .01)})`, KAYU);
  K.add('gantungan_dinding', gabung([.92, 1.35, 1.78].map(y => pipa([[X(y, 1.18) - .08, y, 1.18], [X(y, 1.18) - .14, y, 1.17], [X(y, 1.18) - .14, y, 1.2]], .005))), BAJA);
  K.add('tali_gulung', gabung([0, 1, 2].map(i => `torus(${f(.1 + i * .008)},.008,segs=26,rings=7) | rot(0,90,0) | move(${f(X(.92, 1.1) - .11 - i * .012)},.92,1.08)`)), M('rope', hex('#a98e5c'), .95));
  K.add('ban_serep_baut', `${silinder(.012, .2, -.79, 2.08, 1.2, 'x', 12)} | add(${kotak(.02, .16, .03, -.69, 2.08, 1.2, .006)})`, BAJA);
  { const xp = X(1.35, .95) - .125; K.add('pemadam', `${bubut([[0, 0], [.05, 0], [.055, .01], [.055, .26], [.04, .3], [.018, .315], [.018, .33], [0, .33]], 24)} | move(${f(xp)},1.35,.82)`, MERAH);
    K.add('pemadam_katup', gabung([kotak(.03, .1, .016, xp, 1.33, 1.17, .004), kotak(.022, .09, .012, xp, 1.33, 1.2, .003), silinder(.014, .04, xp, 1.35, 1.155, 'z', 12), kotak(.012, .13, .02, xp + .06, 1.35, .98, .003)]), HITAM); K.add('pemadam_slang', slang([[xp, 1.3, 1.165], [xp - .02, 1.25, 1.14], [xp - .03, 1.26, 1.0], [xp - .03, 1.29, .92]], .008), HITAM); }
}
/** rangka baru di lantai (muncul waktu dilas): muka atasnya tepat .56 */
function rangkaBaru(K, tersembunyi) {
  const [x, y] = V.oven, a = 'r_rangkabaru_', z = .54;
  K.add(`${a}tepi`, gabung([...DUA.map(([s]) => kotak(.04, 1.36, .04, x + s * .25 - .03, y, z, .003)), ...DUA.map(([s]) => kotak(.54, .04, .04, x - .03, y + s * .66, z, .003))]), BAJA);
  K.add(`${a}palang`, gabung([-.4, -.13, .13, .4].map(d => kotak(.5, .04, .036, x - .03, y + d, z - .003, .003))), BAJA);
  K.add(`${a}pelat`, `${kotak(.62, 1.44, .006, x - .03, y, .5225, .001)}`, SENG);
  K.add(`${a}las`, gabung(DUA.flatMap(([s]) => DUA.map(([t]) => kotak(.05, .01, .01, x - .03 + s * .23, y + t * .636, .528, 0, [45, 0, 0])))), LAS);
  K.poros('rangkabaru', x, y, .52, ['py', 0, .6]);
  if (tersembunyi) K.D.buka.push('rangkabaru');
}

/* =====================================================================================================
   ASET
   ===================================================================================================== */
const UK = [1.94, 5.44, 2.1], ACU = 'van panjang kabin depan (forward control) 1960-an, bentuk muka sendiri tanpa merek';
aset('van-panjang-butut', { nama: 'Van kurir pizza, butut', kelompok: VAN, acuan: ACU, tahun: 1965, ukuran: UK, halus: 32, buka: ['perbaru'] }, K => {
  const v = van(K, { bawah: CAT('#8f4334', .86, .05), atas: CAT('#c4b797', .88, .04), dempul: CAT('#6f8580', .88, .05), krom: KROM_KUSAM });
  isiKurir(K, v);
  K.D.buka = ['perbaru'];
});
aset('van-panjang-bongkar', { nama: 'Van kurir pizza, dibongkar', kelompok: VAN, acuan: ACU, tahun: 1965, ukuran: UK, halus: 32, buka: ['perbaru', 'potonganatap', 'rangkabaru'] }, K => {
  const { H, kulit } = van(K, { bawah: CAT('#8f4334', .86, .05), atas: CAT('#c4b797', .88, .04), dempul: CAT('#6f8580', .88, .05), krom: KROM_KUSAM, bolong: true });
  // tepi potongan: logam mentah tipis mengikuti lubang; lantai: bibir karat dan serpih melengkung
  const [x0, x1, y0, y1] = V.atap, cc = prismaZ(segi4(x0 - .035, x1 + .035, y0 - .035, y1 + .035), 1.7, 3);
  K.add('atap_tepi', `${kulit(cc, -.0015, .053)} | cut(${lubangAtap(.018)}) `, BAJA);
  K.add('atap_gosong', `${kulit(prismaZ(segi4(x0 - .06, x1 + .06, y0 - .06, y1 + .06), 1.7, 3), -.0008, .01)} | cut(${cc})`, CAT('#4a3a30', .95));
  K.add('lantai_karat', `${LANTAI_BOLONG(.045)} | intersect(${kotak(9, 9, .056, 0, 0, .496)}) | cut(${LANTAI_BOLONG(-.004)})`, KARAT);
  { const r = acak(9), [x, y] = V.oven; K.add('lantai_serpih', gabung(deret(0, 330, 12).map(a => { const c = Math.cos(a * RAD), s = Math.sin(a * RAD); return `${prismaX(ccw([[-.03, 0], [.03, .004], [.012 * (r() - .5), -.05 - .05 * r()]]), -.0015, .0015)} | rot(0,${f(r() * 30 - 15)},${f(a + 90 + r() * 20)}) | move(${f(x - .06 + .285 * Math.sign(c) * Math.abs(c) ** .75)},${f(y + .47 * Math.sign(s) * Math.abs(s) ** .75)},.5)`; })), KARAT); }
  K.add('r_potonganatap_kulit', `${H.t(0)} | intersect(${lubangAtap(-.0001)}) | cut(${H.t(.05)})`, CAT('#c4b797', .88, .04));
  K.add('r_potonganatap_rusuk', `${kulit(gabung([.43, .84, 1.25, 1.83].map(y => kotak(1.2, .042, 1, .05, y, 2.1))), .048, .082)} | intersect(${lubangAtap(-.0001)})`, CAT('#c4b797', .88, .04));
  K.poros('potonganatap', .05, 1.15, 2.05, ['py', 0, 1.5]);
  rangkaBaru(K, true);
  K.add('kabel_putus', gabung([slang([[.06 - PX(.1, 1.93), .14, 1.93], [.1 - PX(.1, 1.93), .24, 1.88], [-.7, .28, 1.74], [-.71, .27, 1.62]], .006), slang([[.06 - PX(.1, 1.93), .15, 1.932], [-.72, .27, 1.87], [-.74, .31, 1.7]], .005)]), HITAM);
  K.D.buka = ['perbaru', 'potonganatap', 'rangkabaru'];
});
aset('van-panjang-jadi', { nama: 'Van pizza, jadi', kelompok: VAN, acuan: ACU, tahun: 1965, ukuran: [2.7, 5.44, 3.0], halus: 32, buka: ['perlama'] }, K => {
  const M1 = CAT('#b3161d', .3, .25), M2 = CAT('#f1e4c8', .35, .1);
  const { H, X, pas, kulit } = van(K, { bawah: M1, atas: M2, krom: KROM, jadi: true });
  rangkaBaru(K, false); dapur(K, { H, X, pas, kulit, M1, M2 });
  K.D.buka = ['perlama'];
});

/* ---------- versi jadi: atap tinggi, cerobong, jendela saji, tenda, dapur ---------- */
function dapur(K, { H, X, pas, kulit, M1, M2 }) {
  const [x0, x1, y0, y1] = V.atap, xc = (x0 + x1) / 2, yc = (y0 + y1) / 2, w = x1 - x0, d = y1 - y0, zt = 2.45, RR = (l, r, z0, z1) => prismaZ(rrect(w / 2 + l, d / 2 + l, r, r, 6).map(([a, b]) => [a + xc, b + yc]), z0, z1);
  // atap tinggi di atas lubang bekas oven: dinding bersudut bulat, jendela sempit, lis
  const kap = `${RR(.05, .14, 1.965, zt)} | bevel(sharp,.03)`, rongga = RR(.025, .12, 1.8, zt - .025);
  const [cx, cy] = [V.oven[0] - .27, V.oven[1]];
  const jendela = gabung([[.62, .5], [1.15, .4], [1.68, .5]].map(([y, l]) => prismaX(tumpul(y - l / 2, y + l / 2, 2.2, 2.35, .05), -2, 2)));
  K.add('atap_tinggi', potong(kap, [rongga, jendela, silinder(.082, 1, cx, cy, 2.5, 'z', 28)]), M2);
  K.add('atap_tinggi_kaca', `${RR(.043, .133, 2.19, 2.36)} | cut(${RR(.036, .126, 2, 3)}) | intersect(${jendela})`, HANGAT);
  K.add('atap_tinggi_lis', gabung([2.16, 2.39].map(z => `${RR(.058, .147, z - .009, z + .009)} | cut(${RR(.04, .13, 1, 3)})`)), KROM);
  K.add('atap_tinggi_kaki', `${RR(.085, .17, 1.98, 2.09)} | cut(${RR(.04, .13, 1, 3)}) | cut(${H.t(.02)})`, M1);
  // sungkup asap + cerobong
  K.add('sungkup', `loft([(1.99,[(-.24,-.3),(.24,-.3),(.24,.3),(-.24,.3)]),(2.2,[(-.1,-.1),(.1,-.1),(.1,.1),(-.1,.1)])]) | move(${f(cx + .02)},${cy},0) | cut(loft([(1.98,[(-.228,-.288),(.228,-.288),(.228,.288),(-.228,.288)]),(2.19,[(-.088,-.088),(.088,-.088),(.088,.088),(-.088,.088)])]) | move(${f(cx + .02)},${cy},0))`, BAJA);
  K.add('sungkup_bibir', `${prismaZ(tumpul(-.255, .255, -.315, .315, .02, 3), 1.972, 1.994)} | cut(${prismaZ(tumpul(-.235, .235, -.295, .295, .02, 3), 1, 3)}) | move(${f(cx + .02)},${cy},0)`, BAJA);
  K.add('cerobong', `${silinder(.075, .78, cx, cy, 2.55, 'z', 28)}`, GELAP); K.add('cerobong_gelang', gabung([2.47, 2.62, 2.8].map(z => silinder(.082, .022, cx, cy, z, 'z', 28))), KROM);
  K.add('cerobong_alas', `${bubut([[.076, 0], [.15, 0], [.15, .008], [.09, .04], [.076, .04]], 28)} | move(${f(cx)},${cy},${zt - .003})`, BAJA);
  K.add('cerobong_topi', `${bubut([[0, .1], [.02, .1], [.15, .015], [.152, 0], [.14, 0], [0, .08]], 30)} | move(${f(cx)},${cy},2.98)`, GELAP); K.add('cerobong_tiang', gabung(deret(0, 270, 4).map(a => silinder(.005, .1, cx + .07 * Math.cos(a * RAD), cy + .07 * Math.sin(a * RAD), 2.97, 'z', 8))), GELAP);
  // jendela saji: daun terangkat (engsel atas), bingkai, meja kayu lipat, tenda bergaris
  const ya = -.12, yz = 1.74, ym = (ya + yz) / 2, L = yz - ya, xh = -X(ym, 1.82);
  const xb = -X(ym, 1.17), xd = -X(ym, 1.5), zt2 = 1.95, xt = -X(ym, zt2);
  K.poros('daunsaji', xh, ym, 1.82, ['z', -1.57, 0]); K.poros('mejasaji', xb, ym, 1.17, ['z', 0, 1.571]);   // tertutup = 0 · buka: daunsaji z −1,5, mejasaji z +1,57
  K.add('saji_bingkai', `${kulit(`${luar(susut(ccw(SAJI), -.03), -1)} | cut(${luar(susut(ccw(SAJI), -.004), -1)})`, -.01, .02)}`, KROM);
  K.add('r_daunsaji_lapis', kulit(luar(tumpul(ya + .04, yz - .04, 1.54, 1.79, .02), -1), .049, .056), SENG);
  K.add('r_daunsaji_lampu', kulit(luar(tumpul(ya + .25, yz - .25, 1.57, 1.6, .012), -1), .054, .068), HANGAT);
  K.add('r_mejasaji_papan', kulit(luar(tumpul(ya + .02, yz - .02, 1.19, 1.485, .02), -1), .049, .066), M('wood', hex('#b98a52'), .5));
  K.add('r_mejasaji_lis', `${kulit(luar(tumpul(ya + .006, yz - .006, 1.476, 1.495, .004), -1), -.006, .07)}`, KROM);
  K.add('saji_engsel', gabung([.15, ym, 1.47].map(y => silinder(.009, .12, xb - .006, y, 1.166, 'y', 12))), KROM);
  K.add('meja_siku', gabung([.1, ym, 1.52].map(y => prismaY(ccw([[xb + .02, 1.115], [xb - .24, 1.115], [xb - .24, 1.1], [xb + .02, .92]]), y - .008, y + .008))), KROM);
  const n = 9, lb = L / n + .012, xl = .8, tz = .24;
  K.poros('tenda', xt, ym, zt2, ['z', -.4, 1.2]);
  deret(0, n - 1, n).forEach(i => { const y = ya - .054 + (i + .5) * lb, u = xt - .005, B = hex(i % 2 ? '#f3ead6' : '#b81f22');
    K.add(`r_tenda_kain_${i}`, `${prismaY(ccw([[u, zt2 + .01], [u - xl * .5, zt2 + .01 - tz * .42], [u - xl, zt2 + .01 - tz], [u - xl, zt2 - tz], [u - xl * .5, zt2 - tz * .42], [u, zt2]]), y - lb / 2, y + lb / 2)} | add(${prismaX(ccw([[y - lb / 2, zt2 + .01 - tz], [y - lb / 2, zt2 - .07 - tz], ...deret(180, 360, 9).map(a => [y + lb / 2 * Math.cos(a * RAD), zt2 - .07 - tz + .045 * Math.sin(a * RAD)]), [y + lb / 2, zt2 + .01 - tz]]), u - xl - .005, u - xl + .005)})`, M('canvas', B, .9)); });
  K.add('r_tenda_rangka', gabung([...[ya - .03, yz + .06].map(y => pipa([[-X(y, 1.5) - .005, y, 1.5], [xt - xl - .01, y, zt2 - .015 - tz]], .009)), pipa([[xt - xl - .015, ya - .04, zt2 - .016 - tz], [xt - xl - .015, yz + .07, zt2 - .016 - tz]], .01), pipa([[xt - .008, ya - .04, zt2 - .004], [xt - .008, yz + .07, zt2 - .004]], .011)]), KROM);
  // lampu hangat: untaian di bawah tenda, dua lampu gantung di dalam
  K.add('untai_kabel', slang(deret(0, 8, 9).map(i => [xt - xl + .03, ya + i * L / 8, zt2 - tz - .02 + (i % 2 ? -.03 : 0)]), .0035, 4), HITAM); K.ulang('untai_bohlam', bola(.021, .021, .027, 0, 0, -.025), deret(0, 8, 9).map(i => [xt - xl + .03, ya + i * L / 8, zt2 - tz - .025 + (i % 2 ? -.03 : 0)]), HANGAT);
  // meja saji dalam, meja racik kiri, talenan, wadah topping, rak
  const baja = (nama, x, y, z, a, b, t = .025) => K.add(nama, pas(kotak(a, b, t, x, y, z, .004)), BAJA);
  baja('meja_saji_dalam', -.75, ym, 1.13, .26, L);
  baja('meja_racik', -.63, -.52, 1.0, .5, .78, .03); baja('meja_racik_bawah', -.63, -.52, .66, .46, .76, .015);
  K.add('meja_racik_kaki', gabung([-.88, -.16].flatMap(y => [-.8, -.4].map(x => kotak(.03, .03, .46, x, y, .755, .003)))), BAJA);
  K.add('talenan', `${kotak(.3, .3, .022, -.6, -.66, 1.026, .008)}`, M('wood', hex('#c79a63'), .7)); K.add('adonan', `${bubut([[0, 0], [.11, 0], [.118, .008], [.1, .016], [0, .014]], 30)} | move(-.6,-.66,1.037)`, M('paint', hex('#ead7ab'), .9));
  K.add('gilingan', `${silinder(.022, .2, -.5, -.5, 1.036 + .022, 'y', 18)} | add(${silinder(.009, .32, -.5, -.5, 1.058, 'y', 12)})`, M('wood', hex('#b98a52'), .6));
  [['#b8261d', -.32], ['#e9d9a4', -.22], ['#4e7d33', -.12]].forEach(([c, y], i) => { K.add(`wadah_${i}`, `${kotak(.3, .088, .08, -.68, y - .06, 1.05, .008)} | cut(${kotak(.28, .07, .08, -.68, y - .06, 1.06, .006)})`, BAJA); K.add(`topping_${i}`, gabung((r => deret(0, 15, 16).map(() => bola(.016, .016, .01, -.68 + (r() - .5) * .24, y - .06 + (r() - .5) * .05, 1.078 + r() * .008)))(acak(i + 3))), CAT(c, .85)); });
  const rak = (z, yA, yB, x = -.74, a = .17) => K.add('rak', pas(gabung([kotak(a, yB - yA, .014, x, (yA + yB) / 2, z, .002), kotak(.008, yB - yA, .035, x + a / 2, (yA + yB) / 2, z + .012, .002)])), BAJA);
  rak(1.83, -.93, -.2);
  K.ulang('toples', `${bubut([[0, 0], [.027, 0], [.028, .06], [.022, .068], [0, .068]], 18)}`, deret(-.88, -.26, 8).map(y => [-.72, y, 1.838]), M('skyglass', hex('#c9803a'), .2)); K.ulang('toples_tutup', bubut([[0, 0], [.024, 0], [.024, .014], [0, .014]], 18), deret(-.88, -.26, 8).map(y => [-.72, y, 1.905]), MERAH);
  // rak loyang dan kotak pizza di kiri belakang, tabung gas + pipa di kanan belakang
  K.add('rak_belakang', gabung([...[.56, .92, 1.28, 1.62].map(z => kotak(.42, .5, .014, -.6, 2.18, z, .003)), ...[1.94, 2.42].flatMap(y => [-.8, -.4].map(x => kotak(.022, .022, 1.14, x, y, 1.09, .002)))]), BAJA);
  { const r = acak(12), B = []; [.567, .927].forEach(z0 => { for (let i = 0; i < 7; i++) B.push(kotakPizza(-.6 + r() * .014, 2.18 + r() * .014, z0 + i * .0435, r() * 6 - 3, .37)); }); K.add('kotak_pizza', gabung(B), M('paper', hex('#e7dcc6'), .9)); }
  K.ulang('loyang', bubut([[0, 0], [.165, 0], [.182, .016], [.176, .016], [.16, .006], [0, .006]], 30), deret(0, 5, 6).map(i => [-.6, 2.18, 1.29 + i * .018]), BAJA);
  [[.62, 1.98], [.62, 2.3]].forEach(([x, y], i) => { K.add(`tabung_gas_${i}`, `${bubut([[0, 0], [.1, 0], [.13, .03], [.135, .08], [.135, .38], [.11, .44], [.05, .465], [0, .465]], 28)} | move(${x},${y},.535)`, i ? CAT('#d9d5c8', .5, .1) : CAT('#2f6b8a', .5, .1)); K.add(`tabung_gas_katup_${i}`, `${bubut([[.05, .45], [.085, .455], [.085, .54], [.075, .54], [.075, .465], [.05, .46]], 24)} | cut(${kotak(.06, 1, .06, 0, 0, .52)}) | add(${silinder(.014, .07, 0, 0, .5, 'z', 12)}) | add(${silinder(.028, .014, 0, 0, .535, 'z', 16)}) | move(${x},${y},.535)`, KUNINGAN); });
  K.add('tabung_sabuk', gabung([1.98, 2.3].map(y => slang([[.85, y - .14, .82], [.62, y - .142, .82], [.48, y - .06, .82], [.48, y + .06, .82], [.62, y + .142, .82], [.85, y + .14, .82]], .008))), HITAM);
  K.add('pipa_gas', slang([[.62, 1.98, 1.06], [.7, 1.86, 1.12], [.8, 1.8, .92], [.79, 1.7, .84], [.6, 1.68, .83], [.4, 1.72, .8], [.32, 1.6, .72]], .009, 5), KUNING); K.add('pipa_gas_keran', `${kotak(.05, .012, .01, .5, 1.69, .845, .002)} | add(${silinder(.014, .03, .5, 1.69, .83, 'z', 12)})`, MERAH);
  // lantai anti selip, peralatan gantung, papan pesanan kosong
  K.add('lantai_antiselip', potong(pas(gabung([kotak(.58, 1.18, .01, -.52, -.38, .533, .003), kotak(.5, .19, .01, .0, .32, .533, .003)])), kotakRR(.002)), M('rubber', hex('#3a3d40'), .95));
  K.add('antiselip_bintik', gabung(deret(-.72, -.3, 7).flatMap(x => deret(-.9, .14, 14).map(y => silinder(.01, .005, x, y, .5395, 'z', 8)))), M('rubber', hex('#4a4e52'), .9));
  K.add('gantungan_batang', `${silinder(.007, .72, -.55, -.56, 1.66, 'y', 12)} | add(${pipa([[-.55, -.9, 1.66], [-.55, -.9, 1.84]], .005)}) | add(${pipa([[-.55, -.22, 1.66], [-.55, -.22, 1.84]], .005)})`, KROM);
  K.add('perkakas', gabung([-.82, -.7, -.58, -.46, -.34].map((y, i) => `${pipa([[-.55, y, 1.655], [-.55, y, 1.44]], .005)} | add(${[kotak(.006, .05, .09, -.55, y, 1.4, .002), bola(.03, .03, .022, -.55, y, 1.42), silinder(.042, .003, -.55, y, 1.4, 'x', 24), kotak(.004, .07, .07, -.55, y, 1.4, .002), bola(.022, .022, .04, -.55, y, 1.4)][i]})`)), BAJA);
  K.add('sekop_pizza', `${kotak(.008, .27, .3, .795, .92, 1.02, .003)} | add(${silinder(.011, .6, .795, .92, 1.44, 'z', 12)})`, M('wood', hex('#c79a63'), .7));
}

/* ---------- lukis (tekstur) ---------- */
const kulitN = ['lambung', ...['pintual', 'pintuar', 'pintusamping', 'pintubelakangl', 'pintubelakangr', 'daunsaji', 'mejasaji'].map(n => `r_${n}_lambung`)].flatMap(n => [n, `${n}_loreng0`]);
const PENYOK = [[-.95, 1.95, .72, .12, .34, .14, .045], [.95, -.98, .5, .12, .3, .12, .035], [-.95, -.55, .62, .1, .26, .1, .03], [.35, 2.6, .78, .2, .12, .1, .03], [-.5, -2.6, .6, .2, .12, .07, .025]];   // penyok di peta normal, bukan geometri
const KROM_LAMA = Object.fromEntries(['bemper_depan', 'bemper_belakang', 'bemper_depan_tanduk', 'bemper_belakang_tanduk', 'kisi_bingkai', 'lis_pinggang', 'talang', 'rel_pintu', ...['l', 'r'].flatMap(q => [`bibir_roda_${q}`, `lampu_${q}_bingkai`]), ...['fl', 'fr', 'rl', 'rr'].map(q => `r_${q}_dop`)].map(n => [n, { karat: .55 }]));
const SAMA = { jam_muka_0: { pola: 'polos' }, jam_muka_1: { pola: 'polos' }, jam_muka_2: { pola: 'polos' }, papan_atap_muka_0: { pola: 'polos' }, papan_atap_muka_1: { pola: 'polos' }, kotak_pizza: { pola: 'kertas' }, plafon: { pola: 'kain' }, gantungan_pizza: { pola: 'polos' },
  // bagian tipis: bintik aus lebih besar daripada bagiannya sendiri, jadi dibiarkan polos
  ...Object.fromEntries(['rusuk', 'rusuk_bibir', 'balok_memanjang', 'kabel_dinding', 'kabel_klem', 'kabel_putus', 'kabel_aki', 'kabel_aki_hitam', 'dasbor_lis', 'dasbor_tombol', 'jok_l_lis', 'jok_r_lis', 'jok_l_jahitan', 'jok_r_jahitan', 'sekat_jaring', 'sekat_bibir', 'r_setir_lingkar', 'r_setir_palang', 'tuas_gigi', 'antena', 'muka_garis', 'kisi_bilah', 'kisi_tiang', 'kisi_suara',
    'gantungan_tali', 'gantungan_pinggir', 'gantungan_topping', 'spion_dalam', 'plafon_lis', 'radio', 'laci_kenop', 'sapu', 'tali_gulung', 'tas_antar_lis_0', 'tas_antar_lis_1', 'tas_antar_lis_2', 'tas_jok_lis', 'atap_tinggi_lis', 'untai_kabel', 'pipa_gas', 'perkakas', 'gantungan_batang', 'antiselip_bintik', 'r_tenda_rangka', 'topping_0', 'topping_1', 'topping_2'].map(n => [n, { pola: 'polos' }])) };
const lama = kosong => ({ keluarga: 'darat', px: 3072, lumpur: .5, lepas: 1, bagian: { ...SAMA, ...KROM_LAMA,
  ...Object.fromEntries(kulitN.map(n => [n, { pola: 'rongsok', karat: 1, kelupas: n.endsWith('loreng0') ? 1.15 : 1.5, penyok: PENYOK }])),
  r_pintuar_lambung: { pola: 'rongsok', karat: .8, kelupas: .9 }, r_pintuar_lambung_loreng0: { pola: 'rongsok', karat: .3, kelupas: .3 },
  lambung_loreng1: { dasar: 'logam', aus: .6, belang: .9, ...(kosong ? { karat: .7 } : {}) }, lantai_rusuk: { karat: kosong ? .9 : .4 }, papan_atap: { dasar: 'logam', aus: .4, belang: .7 }, r_tutupmesin_kulit: { dasar: 'logam', aus: .5 }, dasbor: { dasar: 'logam', aus: .35, belang: .6 } } });
LUKIS['van-panjang-butut'] = lama(false); LUKIS['van-panjang-bongkar'] = lama(true);
LUKIS['van-panjang-jadi'] = { keluarga: 'darat', px: 3072, lumpur: .03, lepas: 1, bagian: { ...SAMA, ...Object.fromEntries(kulitN.map(n => [n, { aus: .02, belang: .06 }])), ...Object.fromEntries(['atap_tinggi', 'atap_tinggi_kaki', 'dasbor', 'topi_matahari', 'rusuk'].map(n => [n, { aus: .02, belang: .06 }])), lambung_loreng1: { aus: .15, belang: .2 } } };

if (import.meta.url === `file://${process.argv[1]}`) {
  const OUT = 'assets/forma/src', minta = process.argv.slice(2); let n = 0;
  for (const [kunci, fn] of Object.entries(ASET)) {
    if (minta.length && !minta.includes(kunci)) continue;
    fs.writeFileSync(`${OUT}/${kunci}.forma`, `# Kit van Bolt by Midnight — "${kunci}" (dibuat oleh tools/forma/kit-van.mjs; edit generatornya, bukan file ini)\n# lukis: ${JSON.stringify(LUKIS[kunci] || {})}\n${fn().join('\n')}\n`); n++;
  }
  console.log('✔', n, 'aset →', OUT);
} else daftarkan(ASET);
