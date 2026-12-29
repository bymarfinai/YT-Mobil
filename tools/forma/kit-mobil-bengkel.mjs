// Kit set tetap Bolt by Midnight: garasi bengkel, roda undian, roda bonus. Ukuran nyata dalam meter, tanpa merek, lambang, angka, atau tulisan
// (angka di roda dan tulisan di papan = lapisan hias di engine). Standar sama dengan kit-mobil-sipil.mjs (lihat docs/PANDUAN-ASET.md).
// Koordinat Sculta: x = lebar (kiri −), y = kedalaman dengan DEPAN (pintu garasi) di −y, z = atas, lantai di z = 0.
//
// GARASI (kunci garasi-bengkel): bengkel dua lajur, dalam 12 × 10 m, tinggi dinding 4,6 m, atap datar di 5 m.
//   Dinding: depan (−y, dua pintu angkat), belakang (+y, dinding kerja), kiri (−x, deretan jendela tinggi: sumber cahaya pagi→malam),
//   kanan (+x, pintu orang). Dinding dan atap = part r_dindingdepan, r_dindingbelakang, r_dindingkiri, r_dindingkanan, r_atap, supaya kamera bisa
//   menyembunyikan satu sisi: formaBuka(aktor, ['atap', 'dindingdepan', 'pintua', 'pintub']) (daftar bawaan = DATA.buka). Lampu neon: neon_<i>_tabung (skyglass) → nyalakan di engine untuk malam (19:00–MIDNIGHT).
//   Lajur kiri (x −3) = tempat mobil tamu; lajur kanan (x +3) = lift dua tiang (angkat_*). Titik adegan (mobil, lift, berdiri, kamera) di DATA.titik, sumbu ENGINE.
//   PART (sumbu ENGINE): r_pintua (pintu angkat kiri), r_pintub (kanan): sumbu x, 0 = tertutup, 1,57 = terangkat ke dalam, di bawah plafon.
//                        r_pintuorang: pintu samping, sumbu y (tegak), 0..1,4 = terbuka ke dalam.
// RODA UNDIAN (roda-undian): roda acara TV tegak Ø 2,2 m di kaki A, 16 juring. RODA BONUS (roda-bonus): Ø 1,6 m, 12 juring, satu juring hitam = jebakan.
//   PART: r_putar (roda, sumbu z ENGINE = poros roda, + = searah jarum jam dilihat dari depan), r_penunjuk (lidah penunjuk, sumbu z, ±0,35).
//
// Pakai: node tools/forma/kit-mobil-bengkel.mjs [kunci…] → ~/alat-aset/forma eval --strict --scene … satu kunci → tanam-tekstur.py (lihat AGENTS.md dan docs/PANDUAN-ASET.md)
import { pabrikCerita, tulisCerita, gab as gabung } from './alat-cerita.mjs';
import { kotak, silinder, bola, pipa, prismaX, prismaY, prismaZ, bubutY, deret, DUA, f, M, hex, CAT, KROM, HITAM, BESI, BENING, KARET } from './alat-perang.mjs';

export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA);
const SET = 'Set tetap acara';
/** poros bagian bergerak: koordinat Sculta → ENGINE (x, z, −y), gerak = [sumbu ENGINE, dari, sampai] */
const poros = (K, id, x, y, z, gerak) => { K.poros[id] = [x, z, -y]; K.gerak[id] = gerak; };

/* ---------- bahan ---------- */
const BETON = M('concrete', hex('#8f8c86'), .85);
const BATA = M('brick', hex('#8a4a36'), .9);
const PLESTER = M('plaster', hex('#b9b8a6'), .9);          // dinding atas dicat hijau keabu pucat
const SENG = M('zinc', hex('#9aa0a2'), .55, .6);
const BAJA = M('iron', hex('#3b4248'), .55, .55);           // rangka baja dicat abu gelap
const BAJA_KUNING = M('paint', hex('#d8a21c'), .55, .2);    // tiang pengaman, garis lantai
const CAT_PINTU = M('paint', hex('#c9ccc8'), .6, .3);
const CAT_LIFT = M('paint', hex('#2b5d9e'), .5, .25);
const NEON = M('skyglass', hex('#eef4ff'), .2);
const RUMAH_LAMPU = M('paint', hex('#e4e4de'), .5, .2);
const PAPAN = M('paint', hex('#7a5a3a'), .8, .05);          // papan alat berlubang (cokelat hardboard)

/* =====================================================================================================
   GARASI BENGKEL
   ===================================================================================================== */
const G = { W: 12, D: 10, H: 4.6, atap: 5.0, T: .25, pintu: [[-3, 3.4, 3.3], [3, 3.4, 3.3]] };   // pintu [x, lebar, tinggi]

function garasi(K) {
  const { W, D, H, T } = G, x0 = -W / 2, x1 = W / 2, y0 = -D / 2, y1 = D / 2, zb = 1.2;   // zb = tinggi bata

  // ---------- lantai beton + garis lajur kuning + saluran air ----------
  K.add('lantai', kotak(W + 2 * T, D + 2 * T, .3, 0, 0, -.15), BETON);
  DUA.forEach(([s, sd]) => {
    K.add(`garis_lajur_${sd}`, gabung([kotak(.1, D - 1.2, .01, s * 3 - 1.7, .3, .005), kotak(.1, D - 1.2, .01, s * 3 + 1.7, .3, .005)]), BAJA_KUNING);
  });
  K.add('saluran', kotak(.3, 3.2, .012, 0, .2, .006), HITAM);
  K.ulang('saluran_kisi', kotak(.26, .02, .014), deret(-1.35, 1.75, 32).map(y => [0, y, .007]), BESI);

  // ---------- dinding: bata di bawah, plester di atas; lubang pintu dan jendela ----------
  const dinding = (n, w, d, x, y, lubang = []) => {
    const cut = lubang.map(l => ` | cut(${l})`).join('');
    K.add(`${n}_bata`, `${kotak(w, d, zb, x, y, zb / 2)}${cut}`, BATA);
    K.add(`${n}_plester`, `${kotak(w, d, H - zb, x, y, zb + (H - zb) / 2)}${cut}`, PLESTER);
    K.add(`${n}_lis`, `${kotak(w + .04, d + .04, .06, x, y, zb)}${cut}`, M('paint', hex('#5c6a5e'), .6, .1));   // lis cat di batas bata–plester
  };
  const lubPintu = G.pintu.map(([x, w, h]) => kotak(w, 1, h, x, y0 - T / 2, h / 2 - .1));
  dinding('r_dindingdepan', W + 2 * T, T, 0, y0 - T / 2, lubPintu);
  dinding('r_dindingbelakang', W + 2 * T, T, 0, y1 + T / 2);
  const jendela = deret(-3.6, 3.6, 4).map(y => [y, 1.7, 1.25]);    // [y, lebar, tinggi], ambang bawah z 2,55
  const zj = 2.55;
  dinding('r_dindingkiri', T, D, x0 - T / 2, 0, jendela.map(([y, w, h]) => kotak(1, w, h, x0 - T / 2, y, zj + h / 2)));
  const yPo = 3.2;   // pintu orang di dinding kanan
  dinding('r_dindingkanan', T, D, x1 + T / 2, 0, [kotak(1, 1.0, 2.15, x1 + T / 2, yPo, 1.075 - .05)]);

  // ---------- jendela kiri: kaca bening, kusen baja, kisi ----------
  jendela.forEach(([y, w, h], i) => {
    const xk = x0 - T / 2;
    K.add(`r_dindingkiri_jendela${i}_kaca`, kotak(.012, w - .02, h - .02, xk, y, zj + h / 2), BENING);
    K.add(`r_dindingkiri_jendela${i}_kusen`, `${kotak(.08, w, h, xk, y, zj + h / 2)} | cut(${kotak(.3, w - .1, h - .1, xk, y, zj + h / 2)})`, BAJA);
    K.add(`r_dindingkiri_jendela${i}_kisi`, gabung([kotak(.04, .035, h - .1, xk, y, zj + h / 2), kotak(.04, w - .1, .035, xk, y, zj + h / 2), ...[-1, 1].map(u => kotak(.04, .03, h - .1, xk, y + u * w / 4, zj + h / 2))]), BAJA);
    K.add(`r_dindingkiri_jendela${i}_ambang`, kotak(.16, w + .1, .05, xk + .06, y, zj - .025), BETON);
  });

  // ---------- pintu angkat depan (satu daun, berengsel di atas, naik ke bawah plafon) ----------
  G.pintu.forEach(([x, w, h], i) => {
    const id = i ? 'pintub' : 'pintua', yd = y0 - T / 2 + .02, n = `r_${id}`;
    poros(K, id, x, yd, h - .1, ['x', 0, 1.57]);
    K.add(`${n}_daun`, kotak(w - .06, .05, h - .1, x, yd, (h - .1) / 2), CAT_PINTU);
    K.add(`${n}_rusuk`, gabung(deret(.35, h - .45, 6).map(z => kotak(w - .1, .03, .07, x, yd - .035, z))), CAT_PINTU);
    K.add(`${n}_kaca`, gabung(deret(-w / 2 + .45, w / 2 - .45, 4).map(xx => kotak(.5, .055, .3, x + xx, yd, h - .62))), BENING);
    K.add(`${n}_gagang`, `${kotak(.3, .03, .04, x, yd - .06, .55, .01)} | add(${kotak(.03, .05, .04, x - .13, yd - .035, .55)}) | add(${kotak(.03, .05, .04, x + .13, yd - .035, .55)})`, KROM);
    K.add(`${n}_karet`, kotak(w - .06, .06, .04, x, yd, .02), KARET);
    // kusen, rel pintu di plafon, per pengangkat
    K.add(`r_dindingdepan_kusen${i}`, `${kotak(w + .2, .12, h + .05, x, y0 + .03, (h - .1) / 2)} | cut(${kotak(w, .4, h, x, y0 + .03, h / 2 - .1)})`, BAJA);
    DUA.forEach(([s]) => K.add(`r_dindingdepan_rel${i}`, `${kotak(.06, h + .2, .1, x + s * (w / 2 + .05), y0 + (h + .2) / 2, h + .05)} | add(${kotak(.08, .08, .5, x + s * (w / 2 + .05), y0 + h + .25, h + .3)})`, BAJA));
    K.add(`r_dindingdepan_per${i}`, silinder(.04, w, x, y0 + .25, h + .25, 'x', 12), BESI);
  });

  // ---------- pintu orang (dinding kanan) ----------
  poros(K, 'pintuorang', x1 + .02, yPo - .48, 1.05, ['y', 0, 1.4]);
  K.add('r_pintuorang_daun', kotak(.05, .94, 2.05, x1 + .02, yPo, 1.03), M('paint', hex('#4f6b5a'), .6, .2));
  K.add('r_pintuorang_kaca', kotak(.06, .5, .4, x1 + .02, yPo, 1.62), BENING);
  K.add('r_pintuorang_gagang', `${silinder(.025, .12, x1 - .04, yPo + .36, 1.0, 'x', 10)} | add(${bola(.035, .035, .035, x1 - .1, yPo + .36, 1.0)})`, KROM);
  K.add('r_dindingkanan_kusenorang', `${kotak(.12, 1.1, 2.2, x1 + .02, yPo, 1.1)} | cut(${kotak(.4, 1.0, 2.15, x1 + .02, yPo, 1.025)})`, BAJA);

  // ---------- atap: rangka baja, seng, tiang dinding ----------
  K.add('r_atap_seng', kotak(W + 2 * T + .3, D + 2 * T + .3, .08, 0, 0, G.atap + .04), SENG);
  K.add('r_atap_plafondinding', gabung([kotak(W + 2 * T, T, G.atap - H, 0, y0 - T / 2, (H + G.atap) / 2), kotak(W + 2 * T, T, G.atap - H, 0, y1 + T / 2, (H + G.atap) / 2),
    kotak(T, D, G.atap - H, x0 - T / 2, 0, (H + G.atap) / 2), kotak(T, D, G.atap - H, x1 + T / 2, 0, (H + G.atap) / 2)]), PLESTER);
  const yr = deret(-3.75, 3.75, 4);
  yr.forEach((y, i) => {
    K.add(`r_atap_rangka${i}`, gabung([kotak(W, .14, .14, 0, y, 4.45), kotak(W, .14, .1, 0, y, G.atap - .06),
      ...deret(x0 + .5, x1 - .5, 12).map((x, j) => pipa([[x - .25, y, 4.52], [x + .25, y, G.atap - .1]].map(p => j % 2 ? [2 * x - p[0], p[1], p[2]] : p), .025))]), BAJA);
    DUA.forEach(([s]) => K.add(`tiang${i}`, gabung([kotak(.22, .12, H, s * (x1 - .06), y, H / 2), kotak(.04, .3, H, s * (x1 - .06), y, H / 2)]), BAJA));
  });
  K.add('r_atap_gording', gabung(deret(x0 + 1, x1 - 1, 6).map(x => kotak(.08, D, .14, x, 0, G.atap - .08))), BAJA);

  // ---------- lampu neon (2 baris × 4) ----------
  let n = 0;
  [-3, 3].forEach(x => deret(-3, 3, 4).forEach(y => {
    const zl = 3.9;
    K.add(`neon_${n}_rumah`, `${kotak(.3, 1.3, .07, x, y, zl + .05, .01)}`, RUMAH_LAMPU);
    K.add(`neon_${n}_tabung`, gabung([silinder(.025, 1.22, x - .07, y, zl, 'y', 10), silinder(.025, 1.22, x + .07, y, zl, 'y', 10)]), NEON);
    K.add(`neon_${n}_rantai`, gabung([-.5, .5].map(u => pipa([[x, y + u, zl + .08], [x, y + u, 4.38]], .006))), BESI);
    n++;
  }));

  // ---------- dinding belakang: papan alat, rak dinding, kotak listrik, kompresor ----------
  const yb = y1 - .03;
  K.add('papan_alat', kotak(3.2, .03, 1.3, -1.8, yb, 1.85), PAPAN);
  K.ulang('papan_alat_kait', silinder(.006, .07, 0, 0, 0, 'y', 6), deret(-3.2, -.4, 14).flatMap(x => [1.4, 1.7, 2.0, 2.3].map(z => [x, yb - .04, z])), BESI);
  K.add('kotak_listrik', `${kotak(.5, .18, .7, 4.6, yb - .09, 2.1, .01)} | add(${pipa([[4.6, yb - .05, 2.45], [4.6, yb - .05, 4.4]], .025)})`, M('paint', hex('#8b8f86'), .6, .3));
  K.add('rak_dinding', gabung([0, 1, 2].map(i => kotak(2.6, .45, .04, 2.2, yb - .25, 1.4 + i * .7)).concat(DUA.map(([s]) => kotak(.05, .45, 2.2, 2.2 + s * 1.28, yb - .25, 1.4)))), BAJA);
  K.add('kompresor_tangki', `${silinder(.22, .95, 4.9, yb - .45, .3, 'x', 18)} | add(${kotak(.6, .3, .06, 4.9, yb - .45, .06)})`, M('paint', hex('#b3261e'), .5, .2));
  K.add('kompresor_motor', `${kotak(.35, .3, .28, 4.75, yb - .45, .66, .02)} | add(${silinder(.12, .06, 5.0, yb - .45, .66, 'x', 16)})`, HITAM);
  K.add('selang_angin', pipa([[5.15, yb - .45, .55], [5.4, yb - .9, .4], [5.3, yb - 1.4, .05], [4.8, yb - 1.6, .03], [4.3, yb - 1.3, .03]], .012), M('rubber', hex('#c7a12a'), .7));

  // ---------- lift dua tiang di lajur kanan ----------
  const xL = 3, yL = .2;
  DUA.forEach(([s, sd]) => {
    const xt = xL + s * 1.75;
    K.add(`angkat_tiang_${sd}`, `${kotak(.32, .36, 3.6, xt, yL, 1.8, .02)} | cut(${kotak(.2, .4, 3.4, xt - s * .12, yL, 1.85)})`, CAT_LIFT);
    K.add(`angkat_alas_${sd}`, kotak(.6, .7, .03, xt, yL, .015), BAJA);
    K.add(`angkat_kereta_${sd}`, kotak(.18, .3, .5, xt - s * .2, yL, .55, .01), BAJA);
    DUA.forEach(([u]) => K.add(`angkat_lengan_${sd}`, `${kotak(1.05, .12, .07, xt - s * .75, yL + u * .4, .36, .01)} | add(${silinder(.06, .08, xt - s * 1.22, yL + u * .4, .43, 'z', 14)})`, BAJA));
    K.add(`angkat_pengaman_${sd}`, kotak(.06, .38, 3.4, xt + s * .19, yL, 1.75), BAJA_KUNING);
  });
  K.add('angkat_palang', kotak(3.86, .3, .2, xL, yL, 3.7, .01), CAT_LIFT);
  K.add('angkat_kotak_mesin', kotak(.3, .25, .45, xL + 2.08, yL - .3, 1.5, .01), HITAM);

  // ---------- tiang pengaman kuning di dekat pintu ----------
  K.ulang('tiang_pengaman', `${silinder(.09, 1.0, 0, 0, .5, 'z', 16)} | add(${bola(.09, .09, .05, 0, 0, 1.0)})`, [[-5.2, y0 + .45, 0], [0, y0 + .45, 0], [5.2, y0 + .45, 0]], BAJA_KUNING);

  // ---------- titik adegan (sumbu ENGINE: x kanan, y atas, z ke pintu garasi; ry 0 = menghadap pintu) ----------
  K.titik.mobil = [[-3, 0, -.3, 0, 'mobil tamu di lajur kiri, moncong ke pintu']];
  K.titik.lift = [[xL, 0, -yL, 0, 'tengah lift (lajur kanan)']];
  K.titik.roda = [[.1, 0, -2.2, 0, 'letak roda undian (sama dengan susun-garasi.json)']];
  K.titik.meja = [[4.5, 0, -2.2, Math.PI / 2, 'meja Lou']];
  K.titik.jam = [[0, 3.6, -(y1 - .05), 0, 'jam dinding (menghitung ke MIDNIGHT)']];
  K.titik.berdiri = [[-3, 0, 3.2, Math.PI, 'depan mobil (pembuka)'], [-4.6, 0, -.3, Math.PI / 2, 'samping kiri mobil'], [-1.4, 0, -.3, -Math.PI / 2, 'samping kanan mobil'],
    [-4.6, 0, -3.5, Math.PI, 'depan papan rencana'], [1.4, 0, -2, -Math.PI / 2, 'pemutar roda undian'], [3.7, 0, -2.2, Math.PI / 2, 'depan meja Lou'], [xL, 0, -yL + 1.4, Math.PI, 'di bawah lift']];
  K.titik.kamera = [[0, 1.6, 4.2, -1.5, 1, -1], [4.5, 3.6, 3.8, -2, .8, -1], [2, 1.7, -4.2, -2, 1, 1.5]];
}

// dinding atas dicat rapi dan lantai epoksi abu (set acara TV), bukan plester luntur dan beton berpori gaya bangunan perang
buat('garasi-bengkel', { nama: 'Garasi bengkel Bolt by Midnight (dua lajur)', kelompok: SET, buka: ['atap', 'dindingdepan', 'pintua', 'pintub'], acuan: 'bengkel mobil kecil dua lajur (ukuran perkiraan)', ukuran: [12.5, 10.5, 5.08], halus: 20, kotor: .35,
  lukis: { besar: true, lepas: 'pintu|dinding|atap', bagian: {
  lantai: { pola: 'cat', aus: .35 },
  ...Object.fromEntries(['depan', 'belakang', 'kiri', 'kanan'].map(d => [`r_dinding${d}_plester`, { pola: 'cat', aus: .12 }])),
  r_atap_plafondinding: { pola: 'cat', aus: .1 },
} } }, K => garasi(K));

/* =====================================================================================================
   RODA UNDIAN & RODA BONUS (bentuk acara TV)
   ===================================================================================================== */
// juring: x–z di bidang roda (menghadap −y), dari jari-jari r0 ke r1
const juring = (a0, a1, r0, r1, n = 8) => {
  const t = Array.from({ length: n + 1 }, (_, i) => a0 + (a1 - a0) * i / n);
  return [...t.map(a => [r1 * Math.cos(a), r1 * Math.sin(a)]), ...t.reverse().map(a => [r0 * Math.cos(a), r0 * Math.sin(a)])];
};

function rodaAcara(K, { R = 1.1, n = 16, warna, zc = 1.75, kaki = 'A', jebakan = -1 }) {
  const y = 0, tb = .08;
  poros(K, 'putar', 0, y, zc, ['z', 0, 6.283]);
  // juring berwarna bergantian; jebakan = hitam doff
  for (let i = 0; i < n; i++) {
    const a0 = (i / n) * 2 * Math.PI + Math.PI / 2, a1 = ((i + 1) / n) * 2 * Math.PI + Math.PI / 2;
    const bahan = i === jebakan ? M('paint', hex('#141414'), .9, .05) : M('paint', hex(warna[i % warna.length]), .45, .15);
    K.add(`r_putar_juring${i}`, `${prismaY(juring(a0 + .004, a1 - .004, .2 * R, .96 * R).map(([a, b]) => [a, b + zc]), y - tb / 2, y + tb / 2)}`, bahan);
  }
  // sekat krom antar juring, bibir luar, pasak, bola lampu keliling
  K.add('r_putar_sekat', gabung(Array.from({ length: n }, (_, i) => `${kotak(.025, tb + .02, .78 * R)} | move(0,0,${f(.58 * R)}) | rot(0,${f(-(i / n) * 360)},0) | move(0,${f(y)},${f(zc)})`)), KROM);
  K.add('r_putar_bibir', `${silinder(1.08 * R, tb + .04, 0, y, zc, 'y', 64)} | cut(${silinder(.955 * R, tb + .3, 0, y, zc, 'y', 64)})`, M('paint', hex('#1d2a4a'), .4, .3));   // cincin (revolve mengisi piringan penuh, jadi dipakai silinder berlubang)
  K.add('r_putar_pasak', gabung(Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * Math.PI + Math.PI / 2; return silinder(.018, .09, R * .985 * Math.cos(a), y - tb / 2 - .045, zc + R * .985 * Math.sin(a), 'y', 10); })), KROM);
  K.add('r_putar_lampu', gabung(Array.from({ length: 2 * n }, (_, i) => { const a = ((i + .5) / (2 * n)) * 2 * Math.PI + Math.PI / 2; return bola(.03, .03, .03, 1.03 * R * Math.cos(a), y - tb / 2 - .02, zc + 1.03 * R * Math.sin(a)); })), M('skyglass', hex('#ffe9a8'), .2));
  K.add('r_putar_pusat', bubutY([[0, -tb / 2 - .1], [.08 * R, -tb / 2 - .1], [.17 * R, -tb / 2 - .03], [.2 * R, -tb / 2], [.2 * R, tb / 2], [0, tb / 2]], 0, y, zc, 40), KROM);
  // lidah penunjuk di atas roda (menjentik pasak)
  poros(K, 'penunjuk', 0, y - tb / 2 - .12, zc + R + .2, ['z', -.35, .35]);
  K.add('r_penunjuk_lidah', `${prismaY([[-.07, zc + R + .2], [.07, zc + R + .2], [0, zc + R - .1]], y - tb / 2 - .14, y - tb / 2 - .1)}`, M('paint', hex('#e0262a'), .4, .2));
  K.add('r_penunjuk_engsel', silinder(.03, .08, 0, y - tb / 2 - .12, zc + R + .2, 'y', 12), KROM);
  K.add('penunjuk_dudukan', `${kotak(.12, .12, .3, 0, y - .02, zc + R + .28, .01)} | add(${kotak(.06, .12, .06, 0, y - tb / 2 - .08, zc + R + .2)})`, M('paint', hex('#1d2a4a'), .4, .3));
  // titik adegan (sumbu ENGINE; muka roda menghadap +z)
  K.titik.berdiri = [[+(R + .45).toFixed(2), 0, .45, -Math.PI / 2, 'pemutar roda (di kanan roda)']];
  K.titik.pegang = [[+(R * .985).toFixed(3), zc, +(tb / 2 + .045).toFixed(3), 0, 'pasak jam 3 untuk memutar']];
  K.titik.kamera = [[0, zc, +(3.4 + R).toFixed(2), 0, zc, 0], [+(R + 1.6).toFixed(2), zc + .3, 2.4, 0, zc, 0]];
  // poros dan kaki
  K.add('as', silinder(.05, .4, 0, y + .2, zc, 'y', 16), BESI);
  if (kaki === 'A') {
    DUA.forEach(([s]) => K.add('kaki', pipa([[s * .9, y + .35, 0], [0, y + .25, zc]], .045), M('paint', hex('#1d2a4a'), .4, .3)));
    K.add('kaki_belakang', pipa([[0, y + 1.0, 0], [0, y + .26, zc - .05]], .04), M('paint', hex('#1d2a4a'), .4, .3));
    K.add('alas', gabung([kotak(2.0, .5, .08, 0, y + .45, .04, .01), kotak(.5, 1.0, .08, 0, y + .7, .04, .01)]), HITAM);
  } else {
    K.add('kaki', `${kotak(.18, .18, zc, 0, y + .26, zc / 2, .01)}`, M('paint', hex('#2a2a2e'), .4, .3));
    K.add('alas', `${silinder(.6, .08, 0, y + .26, .04, 'z', 40)}`, HITAM);
  }
}

const WARNA_UNDIAN = ['#e2312b', '#f2b51c', '#2f7fd0', '#36a852', '#f07a22', '#7d3fb0', '#e8e3d6', '#1fa3a8'];
buat('roda-undian', { nama: 'Roda undian (anggaran)', kelompok: SET, acuan: 'roda putar acara TV (ukuran perkiraan)', ukuran: [2.4, 1.2, 3.12], halus: 20, kotor: .35, lukis: { besar: true, px: 1024, lumpur: 0, lepas: 'putar|penunjuk' } }, K => rodaAcara(K, { R: 1.1, n: 16, warna: WARNA_UNDIAN, zc: 1.75 }));
const WARNA_BONUS = ['#d8b24a', '#1d1d22', '#f1efe8', '#b3261e'];
buat('roda-bonus', { nama: 'Roda bonus (satu juring jebakan hitam)', kelompok: SET, acuan: 'roda putar acara TV (ukuran perkiraan)', ukuran: [1.75, 1.3, 2.6], halus: 20, kotor: .35, lukis: { besar: true, px: 1024, lumpur: 0, lepas: 'putar|penunjuk' } }, K => rodaAcara(K, { R: .8, n: 12, warna: WARNA_BONUS.filter(c => c !== '#1d1d22'), zc: 1.55, kaki: 'tiang', jebakan: 7 }));

// properti studio: tanpa debu jalan (lumpur 0)
if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-mobil-bengkel.mjs', ASET);
