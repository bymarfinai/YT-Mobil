// Kit mobil sipil Bolt by Midnight: mobil tamu yang dimodifikasi di bengkel. Standarnya sama dengan stok alutsista YT-Perang
// (tools/forma/ALUTSISTA.md §2 dan PANDUAN-ASET.md §3a/§3b): ukuran nyata, badan siluet ∩ penampang ∩ denah, kaca bening dengan kabin berisi,
// bagian bergerak dipisah, kolong berisi, lalu tekstur kelas A lewat tanam-tekstur.py.
// Meter ukuran asli · depan = −y · tapak z = 0 · sisi l = x negatif (kiri, kursi sopir), r = x positif · tanpa merek, lambang, angka, tulisan.
// Alat bentuk dipakai dari kit-alut-roda.mjs (Badan, Kaca, roda, isiKabin) dan alat-perang.mjs.
//
// Pakai: node tools/forma/kit-mobil-sipil.mjs [kunci…] → assets/forma/src/<kunci>.forma
//        FORMA=<sculta> node tools/forma-build.mjs <kunci> → python3 tools/forma/tanam-tekstur.py <kunci> → python3 tools/forma/massal/urut.py …
import fs from 'node:fs';
import {
  kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, pita, bubut, bubutY, bubutX, deret, DUA, f, M, hex, CAT, rrect,
  KARET, BESI, BAJA_TUA, HITAM, KROM, LAMPU, LAMPU_MERAH, BENING, kemudi, mesinBaris,
} from './alat-perang.mjs';
import { buat, daftarkan, gabung, Badan, Kaca, roda, ruang, isiKabin } from './kit-alut-roda.mjs';

export const ASET = {};
export const DATA = {};
const LUKIS = {};
const aset = buat(DATA, ASET);
const SEDAN = 'Mobil tamu: sedan';

/* ---------- bahan sipil ---------- */
const KROM_KUSAM = M('chrome', hex('#aab0b4'), .38, .75);
const KARET_LIS = M('rubber', hex('#1d1e20'), .8);
const PELAT = M('paint', hex('#d9d6c8'), .6, .05);                    // pelat nomor kosong, tanpa angka
const SEIN = M('skyglass', hex('#e39a35'), .3);                       // lampu sein kuning
const KARPET = M('canvas', hex('#2c2322'), .95);
const PLAFON = M('canvas', hex('#8c8478'), .9);
const DASBOR = M('paint', hex('#3a2b28'), .7, .05);
const MESIN = CAT('#3f4a55', .55, .25);
const RADIATOR = M('black', hex('#1c1d1f'), .6, .2);

/* =====================================================================================================
   SEDAN BESAR PENGGERAK BELAKANG, AKHIR 1980-AN (mobil Tony, warisan kakeknya)
   Acuan bentuk: sedan besar Amerika empat pintu 1986–1990 (tanpa merek). Angka dari mobil nyata sejenis:
     panjang 5,38 m · lebar 1,92 m · tinggi 1,43 m · jarak sumbu roda 2,95 m · jejak roda 1,56 m · ban 205/75 R15 (Ø 0,69 m)
   Ciri yang harus kebaca dari ¾:
     1. tiga kotak: kap panjang datar, kabin di tengah, bagasi panjang datar; garis pinggang lurus dari depan ke belakang
     2. gril tegak berbingkai krom di antara empat lampu persegi
     3. bemper krom membungkus sudut dengan lis karet hitam
     4. pilar tengah tipis, bingkai jendela krom, pilar belakang lebar
     5. lampu belakang lebar membungkus sudut, dop roda penuh
   Perkiraan (tidak dari foto): letak tangki, bentuk lengan suspensi depan, isi ruang mesin.
   PART (sumbu ENGINE; 0 = tertutup):
     roda r_fl r_fr r_rl r_rr (R .344, rotation.x + = maju)
     pintu r_pintual r_pintuar (depan) r_pintubl r_pintubr (belakang): engsel di tepi depan, sumbu y, kiri 0..−1,2 / kanan 0..+1,2 = buka
     kap r_kap: engsel di dekat kaca depan, sumbu x, 0..−1,1 = terangkat
     bagasi r_bagasi: engsel di bawah kaca belakang, sumbu x, 0..+1,2 = terangkat
   Pose diam: semua pintu, kap, dan bagasi tertutup; roda lurus.
   Bagian yang ditukar di episode (nama simpulnya tetap): jok_sopir_* (Part 1: jok balap), mesin_* (Part 2: V8), dop_* (Part 3: velg hitam).
   ===================================================================================================== */
const S = {
  R: .344, Wd: .205, xRoda: .78, yRoda: [-1.55, 1.45],
  // siluet samping [y, z], searah jarum jam dari bawah depan
  sisi: [[-2.42, .3], [-2.5, .36], [-2.545, .46], [-2.55, .7], [-2.52, .79], [-2.44, .815], [-1.8, .85], [-1.05, .875], [-.94, .895],
    [-.27, 1.41], [-.14, 1.437], [.86, 1.437], [1.04, 1.415], [1.68, .985], [1.8, .962], [2.56, .952], [2.655, .93], [2.685, .82], [2.68, .44], [2.6, .33], [2.5, .3]],
  // Bidang siluet, penampang, dan denah tidak boleh hampir berimpit: irisan halus (bulat) akan menurunkan permukaannya beberapa cm.
  // separuh penampang [x, z] dari bawah ke atas: dinding hampir tegak, menyempit di atas garis pinggang (atap lebih sempit dari badan)
  tampang: [[.84, .3], [.94, .4], [.962, .6], [.958, .86], [.93, .93], [.82, 1.28], [.73, 1.437], [.62, 1.6]],   // ujung atas melewati atap: tinggi atap dari siluet saja
  // separuh denah [x, y] dari depan ke belakang: sudut depan dan belakang membulat
  denah: [[.66, -2.74], [1.12, -2.3], [1.12, 2.4], [.72, 2.86]],   // jauh di luar sisi dan muka: hanya memangkas sudut depan dan belakang (dilihat dari atas)
  // jendela: depan & belakang [x, z]; samping [y, z]
  kacaDepan: [[-.7, .94], [.7, .94], [.6, 1.37], [-.6, 1.37]],
  kacaBelakang: [[-.66, 1.0], [.66, 1.0], [.6, 1.37], [-.6, 1.37]],
  kacaPintuA: [[-.8, .93], [.09, .93], [.09, 1.33], [-.3, 1.33]],
  kacaPintuB: [[.21, .93], [.98, .93], [.98, 1.03], [.8, 1.33], [.21, 1.33]],
  // daun pintu [y, z]: bagian kulit badan yang ikut berayun
  pintuA: [[-.92, .41], [.135, .41], [.135, 1.37], [-.3, 1.37], [-.86, .93], [-.92, .93]],
  pintuB: [[.165, .41], [1.02, .41], [1.02, 1.05], [.86, 1.37], [.165, 1.37]],
  lantai: .4,
};

function sedan(K, C, { krom = KROM } = {}) {
  const { R, Wd, xRoda, yRoda } = S;
  const H = new Badan(K, 'H', {
    sisi: S.sisi, tampang: S.tampang, denah: S.denah,
    arch: yRoda.map(y => ({ y, r: .42, z: R, xin: .62 })),
    bulat: .13,   // sudut bahu, atap, kap, dan bagasi membulat seperti pelat baja tekan, bukan pelat las
  });
  // ruang dalam: kabin, ruang mesin, bagasi. Di atas roda belakang kabin menyempit (rumah roda), ruang mesin menyempit di antara roda depan.
  const rongga = gabung([
    kotak(9, 1.95, 1.3, 0, .055, S.lantai + .65),            // kabin depan, selebar badan (y −0,92..1,03)
    ruang(.56, .82, 1.03, 1.92, S.lantai, 1.7),               // kabin belakang di antara rumah roda belakang
    ruang(.56, .82, -2.4, -1.0, .42, 1.2),                    // ruang mesin
    kotak(9, .6, .75, 0, 2.28, .825),                         // bagasi (z .45..1,2)
  ]);
  const J = new Kaca(H, .05);
  J.depan(S.kacaDepan, -.25).belakang(S.kacaBelakang, 1.05)
    .samping(S.kacaPintuA, { part: 'pintua' }).samping(S.kacaPintuB, { part: 'pintub' });
  const daun = (poly, s) => prismaX(poly, s > 0 ? .4 : -9, s > 0 ? 9 : -.4);
  H.jadi('lambung', C, {
    rongga, tebal: .045, lubang: J.lubang, dalamArch: HITAM,
    buka: {
      kap: kotak(1.6, 1.48, .6, 0, -1.71, 1.1),               // kap mesin di antara spatbor
      bagasi: kotak(1.56, .77, .5, 0, 2.205, 1.15),            // tutup bagasi
      pintual: daun(S.pintuA, -1), pintuar: daun(S.pintuA, 1),
      pintubl: daun(S.pintuB, -1), pintubr: daun(S.pintuB, 1),
    },
  });
  J.pasang(krom, { bingkai: .026, menonjol: .008 });
  // lubang bingkai dibuat 4 mm lebih sempit dari lubang badan: dinding lubang keduanya tidak lagi berimpit (dulu berkedip dilihat dari atas)
  J.isi.forEach((q, i) => {
    const b = K.isi.find(e => e.nama === `${q.part ? `r_${q.part}_` : ''}kaca_bingkai${i}`);
    if (b) b.bentuk = b.bentuk.replace(`cut(${J.bentuk(q)})`, `cut(${J.bentuk(q, -.004)})`);
  });

  // ---------- engsel & poros bagian bergerak ----------
  K.poros('kap', 0, -.98, .87, ['x', -1.1, 0]);
  K.poros('bagasi', 0, 1.83, .955, ['x', 0, 1.2]);
  DUA.forEach(([s, sd]) => {
    [['pintua', S.pintuA, -.92, .135], ['pintub', S.pintuB, .165, 1.02]].forEach(([id, poly, y0, y1]) => {
      const p = id + sd, zm = .7, xs = y => s * (H.x(y, zm) + .004);
      K.poros(p, s * H.x(y0, zm), y0, zm, ['y', ...(s < 0 ? [-1.2, 0] : [0, 1.2])]);
      // celah pintu: garis gelap tipis di tepi depan, belakang, dan bawah daun (ikut berayun)
      K.add(`r_${p}_celah`, gabung([
        kotak(.006, .008, .5, xs(y0 + .004), y0 + .004, .67),
        kotak(.006, .008, .5, xs(y1 - .004), y1 - .004, .67),
        kotak(.006, y1 - y0 - .02, .008, xs((y0 + y1) / 2), (y0 + y1) / 2, .416),
      ]), HITAM);
      // gagang tarik krom rata dengan badan, dekat tepi belakang daun
      const yg = y1 - .14;
      K.add(`r_${p}_gagang`, `${kotak(.03, .17, .04, s * (H.x(yg, .8) + .008), yg, .8, .012)} | add(${kotak(.02, .1, .02, s * (H.x(yg, .8) + .022), yg, .79, .008)})`, krom);
      // panel dalam pintu (jok vinil + sandaran tangan), ikut berayun
      K.add(`r_${p}_panel`, prismaX([[y0 + .04, .46], [y1 - .04, .46], [y1 - .04, .9], [y0 + .04, .9]], s > 0 ? .893 : -.91, s > 0 ? .91 : -.893), KULIT_JOK);
      K.add(`r_${p}_sandaran`, kotak(.05, (y1 - y0) * .5, .05, s * .875, (y0 + y1) / 2 + .05, .7, .015), DASBOR);
      // lis samping (karet berbingkai krom) di tengah daun
      K.add(`r_${p}_lis`, kotak(.02, y1 - y0 - .05, .045, s * (H.x((y0 + y1) / 2, .62) + .008), (y0 + y1) / 2, .62, .01), KARET_LIS);
    });
    // lis samping di spatbor depan dan panel belakang (badan)
    K.add(`lis_depan_${sd}`, kotak(.02, 1.15, .045, s * (H.x(-1.5, .62) + .008), -1.52, .62, .01), KARET_LIS);
    K.add(`lis_belakang_${sd}`, kotak(.02, .5, .045, s * (H.x(2.2, .62) + .008), 2.2, .62, .01), KARET_LIS);
    // lis krom ambang pintu dan bibir rumah roda
    K.add(`ambang_${sd}`, kotak(.024, 1.96, .05, s * (H.x(0, .37) + .002), .05, .37, .01), krom);
    // spion pintu depan (ikut pintu)
    const ys = -.74, zs = .99, xm = s * (H.x(ys, zs) + .01);
    K.add(`r_pintua${sd}_spion_kaki`, kotak(.05, .1, .05, xm + s * .03, ys, zs, .012), HITAM);
    K.add(`r_pintua${sd}_spion`, `${kotak(.16, .07, .1, xm + s * .13, ys - .02, zs + .05, .03)}`, krom);
    K.add(`r_pintua${sd}_spion_cermin`, kotak(.13, .006, .075, xm + s * .13, ys + .017, zs + .05), KROM);
  });

  // ---------- muka: gril, empat lampu persegi, sein ----------
  const yM = -2.548;
  K.add('gril_bingkai', `${kotak(.8, .05, .25, 0, yM - .01, .6, .015)} | cut(${kotak(.72, .2, .18, 0, yM, .6)})`, krom);
  K.add('gril_dasar', kotak(.74, .02, .2, 0, yM + .02, .6), HITAM);
  K.ulang('gril_tegak', kotak(.016, .04, .18), deret(-.33, .33, 12).map(x => [x, yM - .004, .6]), krom);
  K.ulang('gril_datar', kotak(.72, .03, .014), [[0, yM - .002, .56], [0, yM - .002, .64]], krom);
  DUA.forEach(([s, sd]) => {
    [.5, .72].forEach((x, i) => {
      K.add(`lampu_${sd}${i}_bingkai`, `${kotak(.2, .05, .13, s * x, yM - .01, .63, .012)} | cut(${kotak(.17, .2, .1, s * x, yM - .05, .63)})`, krom);
      K.add(`lampu_${sd}${i}_kaca`, kotak(.17, .02, .1, s * x, yM - .012, .63, .006), LAMPU);
    });
    K.add(`sein_${sd}`, kotak(.26, .03, .06, s * .62, yM - .004, .51, .01), SEIN);
    K.add(`sein_samping_${sd}`, kotak(.03, .14, .06, s * (H.x(-2.38, .6) + .006), -2.38, .6, .01), SEIN);
  });

  // ---------- bemper krom membungkus sudut + lis karet ----------
  const bemper = (n, y, arah) => {
    const g = [[-.95, y - arah * .28], [-.93, y - arah * .06], [-.8, y + arah * .03], [.8, y + arah * .03], [.93, y - arah * .06], [.95, y - arah * .28]];
    K.add(n, `${prismaZ(pita(g, arah * .075), .34, .53)} | bevel(sharp,0.02)`, krom);
    K.add(`${n}_karet`, prismaZ(pita(g.map(([x, yy]) => [x * 1.006, yy + arah * .005]), arah * .085), .415, .465), KARET_LIS);
    K.add(`${n}_kolong`, kotak(1.6, .12, .08, 0, y - arah * .08, .31, .01), HITAM);
  };
  bemper('bemper_depan', -2.57, -1);
  bemper('bemper_belakang', 2.705, 1);

  // ---------- buritan: lampu belakang membungkus sudut, pelat nomor kosong ----------
  const yB = 2.684;
  DUA.forEach(([s, sd]) => {
    K.add(`lampu_belakang_${sd}`, kotak(.46, .03, .16, s * .63, yB + .004, .75, .012), LAMPU_MERAH);
    K.add(`lampu_belakang_${sd}_bingkai`, `${kotak(.5, .02, .2, s * .63, yB - .002, .75, .01)} | cut(${kotak(.46, .2, .16, s * .63, yB, .75)})`, krom);
    K.add(`lampu_mundur_${sd}`, kotak(.1, .032, .16, s * .34, yB + .005, .75, .01), LAMPU);
    K.add(`lampu_belakang_samping_${sd}`, kotak(.03, .2, .12, s * (H.x(2.55, .75) + .004), 2.55, .75, .01), LAMPU_MERAH);
  });
  K.add('pelat_belakang', kotak(.31, .015, .16, 0, yB + .006, .6, .01), PELAT);
  K.add('pelat_depan', kotak(.31, .015, .16, 0, -2.665, .43, .01), PELAT);
  K.add('lis_bagasi', kotak(1.0, .02, .025, 0, yB + .004, .88, .008), krom);

  // ---------- atap, kaca, antena, wiper ----------
  K.add('antena', `${silinder(.012, .04, .8, -1.0, .875, 'z', 8)} | add(${silinder(.0035, .78, .8, -1.0, 1.27, 'z', 6)})`, KROM);
  DUA.forEach(([s]) => K.add('wiper', pipa([[s * .06, -.9, .915], [s * .3, -.87, .94], [s * .56, -.84, .96]], .008), HITAM));
  K.add('kisi_kap', gabung(deret(-.5, .5, 9).map(x => kotak(.05, .05, .012, x, -.97, .884, .004))), HITAM);

  // ---------- roda: ban 205/75 R15, pelek baja, dop penuh ----------
  yRoda.forEach((y, i) => DUA.forEach(([s, sd]) => {
    const id = (i ? 'r' : 'f') + sd;
    roda(K, id, s, s * xRoda, y, R, Wd, { cat: M('paint', hex('#2f3134'), .6, .3), gaya: 'mobil', gigi: 30 });
    // dop roda penuh (ikut berputar): piringan cembung + rusuk + tutup tengah
    K.add(`r_${id}_dop`, bubutX([[0, -.005], [.205, -.005], [.207, .006], [.19, .016], [.14, .02], [.085, .03], [.05, .045], [0, .047]], s, s * (xRoda + Wd * .43), y, R, 30), KROM_KUSAM);
    K.add(`r_${id}_dop_rusuk`, `${gabung(deret(0, 330, 12).map(a => `${kotak(.006, .085, .012, 0, .125, 0)} | rot(${a},0,0)`))} | move(${f(s * (xRoda + Wd * .43 + .022))},${f(y)},${f(R)})`, HITAM);
  }));

  // ---------- kolong: rangka, gandar belakang, suspensi, knalpot, tangki, poros kopel ----------
  K.add('rangka', gabung(DUA.map(([s]) => kotak(.09, 4.7, .12, s * .52, .05, .24, .01))), HITAM);
  K.ulang('rangka_lintang', kotak(1.0, .08, .08), [-2.1, -.9, .4, 2.3].map(y => [0, y, .24]), HITAM);
  K.add('gandar_belakang', `${silinder(.04, 1.36, 0, yRoda[1], R, 'x', 12)} | add(${bola(.13, .12, .12, .06, yRoda[1], R)})`, BAJA_TUA);
  K.add('poros_kopel', silinder(.035, 2.3, 0, .25, .3, 'y', 12), BAJA_TUA);
  DUA.forEach(([s, sd]) => {
    K.add(`per_belakang_${sd}`, pipa(deret(0, 1, 26).map(u => [s * .5 + .055 * Math.cos(u * 6 * Math.PI), yRoda[1] + .055 * Math.sin(u * 6 * Math.PI), R + .05 + u * .24]), .011), BESI);
    K.add(`lengan_depan_${sd}`, `${kotak(.36, .22, .04, s * .5, yRoda[0], .25, .01)} | add(${silinder(.06, .26, s * .52, yRoda[0], .5, 'z', 12)})`, HITAM);
  });
  K.add('knalpot', pipa([[.3, -1.9, .3], [.38, -.6, .22], [.38, 1.2, .22], [.46, 1.75, .3], [.52, 2.62, .24], [.52, 2.76, .24]], .026), BAJA_TUA);
  K.add('knalpot_peredam', `${bubut([[0, -.3], [.09, -.3], [.11, -.26], [.11, .26], [.09, .3], [0, .3]], 16)} | rot(90,0,0) | move(.38,.45,.2)`, BAJA_TUA);
  K.add('tangki', kotak(1.1, .5, .2, 0, 2.15, .26, .03), HITAM);

  // ---------- ruang mesin: mesin enam silinder lama, radiator, aki ----------
  K.add('radiator', kotak(.86, .07, .36, 0, -2.32, .62, .01), RADIATOR);
  K.taruh('mesin', [0, -1.62, .35], 0, mesinBaris({ L: .78, w: .34, h: .42, bahan: MESIN }));   // mesin enam silinder sebaris; kipas di depan (−y)
  K.isi = K.isi.filter(q => q.nama !== 'mesin_saringan');   // saringan bawaan mesinBaris (truk) terlalu tinggi untuk kap sedan; diganti saringan pipih
  K.add('mesin_saringan', `${bubut([[0, 0], [.17, 0], [.17, .05], [.14, .062], [0, .065]], 24)} | move(.04,-1.6,.71)`, KROM_KUSAM);
  K.add('aki', kotak(.24, .17, .19, .62, -2.1, .58, .01), HITAM);
  K.add('dinding_api', kotak(1.1, .03, .4, 0, -.99, .64), HITAM);

  // ---------- kabin: dasbor, setir, jok sofa depan terbelah dua, jok belakang, karpet, plafon ----------
  isiKabin(K, { lantai: S.lantai, setir: [-.41, -.34, .96, .2, -58], dasbor: { y: -.48, z: .91, w: 1.62, h: .18, d: .26, cat: DASBOR } });
  K.add('karpet', kotak(1.7, 2.8, .02, 0, .48, S.lantai + .01), KARPET);
  K.add('plafon', kotak(1.12, .95, .015, 0, .38, 1.365), PLAFON);
  K.add('spion_dalam', kotak(.2, .02, .06, 0, -.3, 1.32, .01), HITAM);
  const jok = (n, x, y, w, sandar = .28) => {
    K.add(`${n}_dudukan`, `${prismaZ(rrect(w / 2, .26, .06, .06, 3), 0, .13)} | bevel(sharp,0.03) | move(${f(x)},${f(y)},.5)`, KULIT_JOK);
    K.add(`${n}_kaki`, kotak(w * .9, .4, .1, x, y, .45, .01), HITAM);
    if (sandar) K.add(`${n}_sandaran`, `${prismaY(rrect(w / 2, sandar, .07, .07, 3).map(([a, b]) => [a, b + sandar]), -.06, .06)} | bevel(sharp,0.03) | rot(-14,0,0) | move(${f(x)},${f(y + .3)},.6)`, KULIT_JOK);
  };
  jok('jok_sopir', -.41, .1, .7);
  jok('jok_penumpang', .41, .1, .7);
  jok('jok_belakang', 0, 1.12, 1.1, .2);
  K.duduk(-.41, .1, .63, 'sopir', 0, .23);
  K.duduk(.41, .1, .63, 'penumpang depan', 0, .23);
  K.duduk(-.3, 1.18, .63, 'penumpang belakang kiri', 0, .23);
  K.duduk(.3, 1.18, .63, 'penumpang belakang kanan', 0, .23);
  K.berdiri(-1.35, -.1, 0, 'samping pintu sopir', Math.PI / 2);
  K.berdiri(1.35, -.1, 0, 'samping pintu penumpang', -Math.PI / 2);
  K.berdiri(0, -3.25, 0, 'depan kap (montir)', Math.PI);
  K.berdiri(0, 3.35, 0, 'belakang bagasi', 0);
  K.D.titik.kamera = [[-3.6, 1.5, 4.6, 0, .7, 0], [-3.2, 1.2, .2, 0, .9, 0], [2.8, 1.7, -4.4, 0, .7, 0]];   // sumbu ENGINE: [kamera x,y,z, sasaran x,y,z]
  K.add('bagasi_karpet', kotak(1.56, .56, .015, 0, 2.28, .458, .005), KARPET);
  K.add('rak_belakang', kotak(1.2, .2, .02, 0, 1.47, .93, .005), KARPET);
  return H;
}
const KULIT_JOK = M('leather', hex('#6a2a25'), .7);

/* ---------- versi rongsok (Part 1–2): bentuk badan SAMA dengan versi merah, hanya ditambah kerusakan ----------
   Kerusakan yang kebaca dari kamera ¾ dan dekat:
     1. pintu belakang kiri pintu bekas warna dempul abu (beda dari badan)     6. bemper belakang melorot di sisi kiri
     2. spatbor depan kiri dan buritan kanan penyok                            7. lampu depan kanan luar pecah, tinggal lubang gelap dan pecahan kaca
     3. kaca depan retak laba-laba di sisi penumpang                           8. lampu belakang kanan retak, ditambal lakban
     4. dop roda belakang kiri hilang, pelek baja dan mur kelihatan            9. tiga kisi gril patah, antena bengkok
     5. cat: kusam terbakar matahari di permukaan atas, terkelupas sampai dempul, karat di bawah dan di tepi rumah roda (pola 'rongsok' di tanam-tekstur)
     + kotak pizza bekas di jok (Tony kurir pizza)
   Semua bagian bergerak dan nama simpul tetap sama dengan versi merah, jadi adegan bisa menukar keduanya. */
const DEMPUL = CAT('#7f817b', .88, .05);
const LAKBAN = M('canvas', hex('#9a9b98'), .6);
const RETAK = M('paint', hex('#c9d0d0'), .5, .05);
const KARDUS = M('paper', hex('#b38c5c'), .9);
function rongsokkan(K, H) {
  const ganti = (ubah, pilih) => K.isi.forEach(q => { if (q.nama && pilih(q.nama)) Object.assign(q, ubah(q)); });
  // 1. pintu bekas warna dempul
  ganti(q => ({ bahan: DEMPUL }), n => n === 'r_pintubl_lambung');
  // 2. penyok: di tekstur (peta normal), bukan geometri — smooth_cut pada kulit badan membulat merobek kulitnya. Letak di PENYOK (LUKIS).
  // 3. retak laba-laba di kaca depan: garis tipis di lapisan tepat di luar kaca, mengikuti lengkung badan
  const pusat = [.3, 1.1], garis = [];
  [[12, .34], [55, .26], [100, .22], [148, .3], [200, .36], [250, .2], [300, .3], [340, .24]].forEach(([a, L], i) => {
    const r = a * Math.PI / 180, b = r + (i % 2 ? .09 : -.08);
    garis.push([pusat, [pusat[0] + L * .45 * Math.cos(r), pusat[1] + L * .45 * Math.sin(r)], [pusat[0] + L * Math.cos(b), pusat[1] + L * Math.sin(b)]]);
  });
  [.05, .11].forEach(rr => garis.push(deret(0, 300, 11).map(a => [pusat[0] + rr * Math.cos(a * Math.PI / 180), pusat[1] + rr * Math.sin(a * Math.PI / 180) * .9])));
  const jalur = gabung(garis.map(g => prismaY(pita(g.map(([x, z]) => [x, Math.min(1.33, Math.max(.97, z))]), .0032), -1.05, -.2)));
  K.add('kaca_retak', `${H.t(.013)} | intersect(${jalur}) | cut(${H.t(.0185)})`, RETAK);
  // 4. dop belakang kiri hilang
  K.isi = K.isi.filter(q => !/^r_rl_dop/.test(q.nama || ''));
  // 6. bemper belakang melorot: diputar 2° di sekitar ujung kanannya
  ganti(q => ({ bentuk: `${q.bentuk} | move(-0.95,0,-0.43) | rot(0,-2,0) | move(0.95,0,0.43)` }), n => n.startsWith('bemper_belakang'));
  // 7. lampu depan kanan luar pecah
  const yM = -2.548;
  ganti(q => ({ bahan: HITAM, bentuk: kotak(.17, .02, .1, .72, yM + .02, .63, .006) }), n => n === 'lampu_r1_kaca');
  K.add('lampu_r1_pecahan', gabung([[[-.085, -.05], [-.02, -.05], [-.07, .01]], [[.085, .05], [.03, .05], [.085, -.01]], [[.085, -.05], [.04, -.05], [.085, -.02]]]
    .map(t => prismaY(t.map(([x, z]) => [.72 + x, .63 + z]), yM - .016, yM - .008))), BENING);
  // 8. lakban menyilang di lampu belakang kanan
  K.add('lakban', gabung([.70, .79].map((z, i) => kotak(.3, .006, .05, .62 + i * .03, 2.684 + .024, z, 0, [0, i ? -4 : 3, 0]))), LAKBAN);   // dua strip hampir sejajar (jangan menyilang: bisa terbaca huruf)
  // 9. kisi gril patah, antena bengkok
  ganti(q => ({ titik: q.titik.filter((_, i) => ![3, 4, 8].includes(i)) }), n => n === 'gril_tegak');
  ganti(q => ({ bentuk: `${silinder(.012, .04, .8, -1.0, .875, 'z', 8)} | add(${pipa([[.8, -1.0, .89], [.8, -1.0, 1.15], [.84, -.98, 1.3], [.98, -.9, 1.42]], .0035)})` }), n => n === 'antena');
  // kotak pizza bekas: tiga bertumpuk di jok belakang, satu di jok penumpang
  K.add('kotak_pizza', gabung([[-.32, 1.12, .64, 4], [-.3, 1.13, .685, -7], [-.33, 1.11, .73, 12], [.42, .1, .64, 20]].map(([x, y, z, a]) => kotak(.4, .4, .044, x, y, z + .022, .004, [0, 0, a]))), KARDUS);
}

/* ---------- aset ---------- */
// Versi awal (Part 1–2): rongsok — cat terbakar matahari dan terkelupas, karat, penyok, pintu dempul, lampu pecah (lihat rongsokkan)
aset('mobil-sedan-87-butut', { nama: 'Sedan besar 1987, cat pudar', kelompok: SEDAN, acuan: 'sedan besar Amerika empat pintu 1986–1990', tahun: 1987, ukuran: [1.92, 5.38, 1.43], halus: 30 }, K => {
  rongsokkan(K, sedan(K, CAT('#8e4b40', .86, .05), { krom: KROM_KUSAM }));
});
// penyok [x, y, z, jari-jari x, y, z, dalam] dalam meter, koordinat Sculta: spatbor depan kiri, buritan kanan, sudut bagasi kanan
const PENYOK = [[-.96, -2.08, .67, .1, .36, .13, .05], [.96, 2.24, .64, .1, .28, .12, .04], [.55, 2.45, .93, .22, .16, .07, .025]];
LUKIS['mobil-sedan-87-butut'] = { keluarga: 'darat', lumpur: .5, lepas: 1, bagian: {
  ...Object.fromEntries(['lambung', 'r_kap_lambung', 'r_bagasi_lambung', 'r_pintual_lambung', 'r_pintuar_lambung', 'r_pintubr_lambung'].map(n => [n, { pola: 'rongsok', karat: .8, kelupas: .7, penyok: PENYOK }])),
  r_pintubl_lambung: { pola: 'rongsok', karat: .5, kelupas: .2, dempul: 1 },
  ...Object.fromEntries(['bemper_depan', 'bemper_belakang', 'gril_bingkai', 'r_fl_dop', 'r_fr_dop', 'r_rr_dop'].map(n => [n, { karat: .55 }])),
  kaca_retak: { pola: 'polos' }, kotak_pizza: { pola: 'kertas' },
} };
// Versi jadi (Part 3): cat merah kakek mengilap. Tulisan di pintu = lapisan hias di engine, bukan geometri.
aset('mobil-sedan-87-merah', { nama: 'Sedan besar 1987, cat merah baru', kelompok: SEDAN, acuan: 'sedan besar Amerika empat pintu 1986–1990', tahun: 1987, ukuran: [1.92, 5.38, 1.43], halus: 30 }, K => {
  sedan(K, CAT('#a3141c', .3, .3));
});
LUKIS['mobil-sedan-87-merah'] = { keluarga: 'darat', lumpur: .04, lepas: 1, bagian: Object.fromEntries(['lambung', 'r_kap_lambung', 'r_bagasi_lambung', 'r_pintual_lambung', 'r_pintuar_lambung', 'r_pintubl_lambung', 'r_pintubr_lambung'].map(n => [n, { aus: .02, belang: .08 }])) };

/* ---------- tulis ---------- */
if (import.meta.url === `file://${process.argv[1]}`) {
  const OUT = 'assets/forma/src', minta = process.argv.slice(2);
  fs.mkdirSync(OUT, { recursive: true });
  let n = 0;
  for (const [kunci, fn] of Object.entries(ASET)) {
    if (minta.length && !minta.includes(kunci)) continue;
    const kepala = `# Kit mobil sipil Bolt by Midnight — "${kunci}" (dibuat oleh tools/forma/kit-mobil-sipil.mjs; edit generatornya, bukan file ini)\n# lukis: ${JSON.stringify(LUKIS[kunci] || {})}\n`;
    fs.writeFileSync(`${OUT}/${kunci}.forma`, kepala + fn().join('\n') + '\n');
    n++;
  }
  console.log('✔', n, 'aset →', OUT);
} else daftarkan(ASET);
