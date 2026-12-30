// Kit set tetap Bolt by Midnight: STUDIO BESAR (kunci studio-bolt), satu ruangan 30 × 20 m, atap 8 m, dipakai semua episode mulai video 014.
// Ukuran perkiraan dari denah-studio.png. Tanpa merek, lambang, angka, atau tulisan (tulisan = lapisan hias di engine).
// Koordinat Sculta: x kanan, DEPAN (pintu besar) di −y, z atas, lantai z = 0, titik 0 = tengah studio. Sumbu ENGINE: (x, z, −y).
//
// GANTI TEMA PER EPISODE: bidang bernama …tema_a_… (panel dinding) dan …tema_b_… (aksen: lis, daun pintu besar, kain gantung, bingkai area mobil) dicat hampir putih.
//   Aset ini SENGAJA tanpa tekstur sendiri: forma.js memberi tekstur berulang yang tetap tajam di ruangan 30 m, dan warnanya bisa diganti. Di engine, sesudah GLB dimuat dan sebelum formaAktor:
//     GLB['studio-bolt'].scene.traverse(m => { const n = m.name + ' ' + (m.parent?.name || ''), w = /tema_a/.test(n) ? A : /tema_b/.test(n) ? B : 0;
//       if (m.isMesh && w) { m.material = m.material.clone(); m.material.color.set(w); } });
//   Pasangan warna yang sudah dicoba: TEMA di bawah.
// PART (sumbu ENGINE): r_dindingdepan/-belakang/-kiri/-kanan, r_atap (rangka atap ikut), r_lampu (lampu gantung), r_rel (rel lampu studio) = bisa disembunyikan;
//   r_pintubesara (daun kiri, px 0..−2,55), r_pintubesarb (daun kanan, px 0..2,55), r_pintuorang (sumbu y 0..1,4), r_kipas0..1 (kipas dinding, sumbu z).
// LAMPU: material skyglass menyala dengan opsi formaAktor {lampu: 0..3}. Titik lampu di DATA.titik.lampu.
//
// Pakai: node tools/forma/kit-studio-bolt.mjs → kompilasi satu kunci. Tidak lewat tanam-tekstur.
import { pabrikCerita, tulisCerita, gab, pipaH } from './alat-cerita.mjs';
import { kotak, silinder, bubut, prismaY, deret, DUA, f, M, hex, CAT, KARET } from './alat-perang.mjs';

export const DATA = {}, ASET = {};
/** pasangan warna tema [dinding, aksen] yang sudah dicoba di gambar */
export const TEMA = { pizza: ['#a8483a', '#f0b429'], biru: ['#2f5f86', '#ff7a2f'], hijau: ['#3f7a5e', '#f2e6c9'], ungu: ['#5a4691', '#35d0c0'] };
const buat = pabrikCerita(ASET, DATA);
const poros = (K, id, x, y, z, gerak) => { K.poros[id] = [x, z, -y]; K.gerak[id] = gerak; };
const P = (...a) => `(${a.map(f).join(',')})`, geser = (b, x, y, z) => `${b} | move${P(x, y, z)}`;

const TEMA_A = M('paint', hex('#f2efea'), .7, .05), TEMA_B = M('paint', hex('#efebe2'), .55, .08);
const LANTAI = M('plaster', hex('#6d6c69'), .5), LANTAI_MOBIL = M('plaster', hex('#37383a'), .45), BETON = M('plaster', hex('#6f6d69'), .85);
const SENG = M('zinc', hex('#4b5157'), .6, .35), BAJA = M('iron', hex('#2c3136'), .5, .45), DEK = M('zinc', hex('#7d8388'), .6, .35);
const SALUR = M('zinc', hex('#b4babd'), .4, .55), PUTIH = CAT('#dfe0dc', .55, .1), KUNING = CAT('#e0ac22', .55, .1), MERAH = CAT('#bd2a22', .45, .15), HITAM = CAT('#17191b', .6, .1);
const KACA = M('clearglass', hex('#cfe2ea'), .1), LAMPU = M('skyglass', hex('#fff1d6'), .2), LAMPU_SOROT = M('skyglass', hex('#fff9ee'), .2);
const G = { W: 30, D: 20, H: 8, T: .3, pintu: [5, 4.5] };

/** alat satu dinding: u = sepanjang dinding, d = jarak ke dalam ruangan dari muka dinding, z = tinggi */
const SISI = {
  depan: { p: G.W, box: (wu, wd, h, u, d, z, ...r) => kotak(wu, wd, h, u, -G.D / 2 + d, z, ...r), at: (u, d, z) => [u, -G.D / 2 + d, z] },
  belakang: { p: G.W, box: (wu, wd, h, u, d, z, ...r) => kotak(wu, wd, h, u, G.D / 2 - d, z, ...r), at: (u, d, z) => [u, G.D / 2 - d, z] },
  kiri: { p: G.D, box: (wu, wd, h, u, d, z, ...r) => kotak(wd, wu, h, -G.W / 2 + d, u, z, ...r), at: (u, d, z) => [-G.W / 2 + d, u, z] },
  kanan: { p: G.D, box: (wu, wd, h, u, d, z, ...r) => kotak(wd, wu, h, G.W / 2 - d, u, z, ...r), at: (u, d, z) => [G.W / 2 - d, u, z] },
};

buat('studio-bolt', { nama: 'Studio Bolt by Midnight', kelompok: 'Set tetap acara', acuan: 'gudang industri yang dijadikan studio acara (ukuran dari denah, perkiraan)', ukuran: [30.6, 24.6, 8.35], halus: 24, kotor: 0,
  buka: ['atap', 'lampu', 'rel', 'dindingdepan', 'pintubesara', 'pintubesarb'], anak: { kipas0: 'dindingdepan', kipas1: 'dindingdepan', pintuorang: 'dindingdepan' }, lukis: { besar: true } }, K => {
  const { W, D, H, T, pintu: [pw, ph] } = G;

  /* ---------- lantai: beton poles, sambungan tiap 5 m, alas area mobil, garis area ---------- */
  K.add('lantai', kotak(W + 2 * T, D + 2 * T, .3, 0, 0, -.15), LANTAI);
  K.add('lantai_sambungan', gab([...deret(-10, 10, 5).map(x => kotak(.014, D, .004, x, 0, .001)), ...[-5, 5].map(y => kotak(W, .014, .004, 0, y, .001))]), CAT('#4d4c4a', .9));
  K.add('halaman', kotak(16, 4, .2, 0, -D / 2 - T - 2, -.12), BETON);
  K.add('lantai_mobil', kotak(8, 6, .01, 0, 0, .004), LANTAI_MOBIL);
  K.add('lantai_mobil_tema_b_bingkai', `${kotak(8.36, 6.36, .012, 0, 0, .005)} | cut(${kotak(8.0, 6.0, .1, 0, 0, 0)})`, TEMA_B);
  K.add('lantai_mobil_siku', gab([-1, 1].flatMap(s => [-1, 1].flatMap(t => [kotak(.7, .1, .008, s * 3.4, t * 2.75, .012), kotak(.1, .6, .008, s * 3.7, t * 2.4, .012)]))), PUTIH);
  // garis kuning area [x, y engine z → −y, panjang, lebar]; sudutnya saja supaya lantai tidak penuh garis
  [[-10.2, 6.3, 8.4, 6.2], [10.2, 6.7, 8.4, 5.4], [-11.2, -1.4, 6.4, 6], [11.2, -1, 6.4, 6.8], [-11.2, -7.7, 6.4, 3.4], [11.2, -7.7, 6.4, 3.4], [0, 7.3, 8, 4.2]].forEach(([x, y, a, b], i) =>
    K.add(`lantai_garis_${i}`, gab([-1, 1].flatMap(s => [-1, 1].flatMap(t => [kotak(1, .08, .008, x + s * (a / 2 - .5), y + t * (b / 2 - .04), .004), kotak(.08, .92, .008, x + s * (a / 2 - .04), y + t * (b / 2 - .54), .004)]))), KUNING));
  // jalur masuk dari pintu besar ke mobil: dua garis putus-putus
  K.ulang('lantai_jalur', kotak(.1, .7, .008), DUA.flatMap(([s]) => deret(-9.2, -4, 5).map(y => [s * 1.6, y, .004])), PUTIH);

  /* ---------- empat dinding ---------- */
  const jendela = { belakang: [-12.5, -7.5, -2.5, 2.5, 7.5, 12.5], kiri: [-7.5, -2.5, 2.5, 7.5], kanan: [-7.5, -2.5, 2.5, 7.5], depan: [-12.5, 12.5] };
  const tiang = { belakang: deret(-10, 10, 5), kiri: [-5, 0, 5], kanan: [-5, 0, 5], depan: [-10, -5.62, 5.62, 10] };
  for (const [n, S] of Object.entries(SISI)) {
    const r = `r_dinding${n}`, pj = S.p + (S.p === W ? 2 * T : 0), lubJ = jendela[n].map(u => S.box(3.6, 2, 1.5, u, 0, 6.6));
    const lubP = n === 'depan' ? [S.box(pw, 2, ph + .2, 0, 0, ph / 2 - .1), S.box(1, 2, 2.2, -7.4, 0, 1.05)] : [];
    const lap = (z0, z1, d0, lub) => `${S.box(pj, T - d0, z1 - z0, 0, -(T + d0) / 2 + (d0 ? 0 : 0), (z0 + z1) / 2)}${lub.map(l => ` | cut(${l})`).join('')}`;
    K.add(`${r}_kaki`, lap(0, .9, 0, lubP), BETON);
    K.add(`${r}_tema_a_panel`, lap(.9, 5.2, 0, lubP), TEMA_A);
    K.add(`${r}_atas`, lap(5.2, H, 0, lubJ), SENG);
    const lepasPintu = u => n !== 'depan' || (Math.abs(u) > pw / 2 + .1 && Math.abs(u + 7.4) > .6);
    const rusuk = Array.from({ length: Math.round(S.p / .5) - 1 }, (_, i) => -S.p / 2 + .5 * (i + 1));
    K.ulang(`${r}_tema_a_rusuk`, S.box(.09, .035, 4.2, 0, .0175, 3.05), rusuk.filter(lepasPintu).map(u => S.at(u, 0, 0).map((v, i) => +(v - S.at(0, 0, 0)[i]).toFixed(4))), TEMA_A);
    if (n === 'depan') K.add(`${r}_tema_a_ataspintu`, S.box(1.1, .035, 2.85, -7.4, .0175, 3.72), TEMA_A);
    const potongan = n === 'depan' ? [[-W / 2, -7.95], [-6.85, -pw / 2 - .1], [pw / 2 + .1, W / 2]] : [[-S.p / 2, S.p / 2]];
    K.add(`${r}_lis`, gab(potongan.map(([a, b]) => S.box(b - a, .07, .1, (a + b) / 2, .035, .92))), BAJA);
    K.add(`${r}_tema_b_lis`, S.box(S.p, .08, .42, 0, .04, 5.4), TEMA_B);
    // tiang baja H
    K.add(`${r}_tiang`, gab(tiang[n].flatMap(u => [S.box(.24, .02, H, u, .23, H / 2), S.box(.014, .22, H, u, .11, H / 2), S.box(.36, .3, .03, u, .15, .015)])), BAJA);
    // jendela tinggi: kaca, kusen, kisi
    K.add(`${r}_jendela_kaca`, gab(jendela[n].map(u => S.box(3.56, .014, 1.46, u, -T / 2, 6.6))), KACA);
    K.add(`${r}_jendela_kusen`, gab(jendela[n].flatMap(u => [`${S.box(3.72, .1, 1.62, u, -.02, 6.6)} | cut(${S.box(3.46, 1, 1.36, u, 0, 6.6)})`, ...[-1.16, 0, 1.16].map(k => S.box(.05, .06, 1.44, u + k, -T / 2, 6.6)), S.box(3.5, .06, .05, u, -T / 2, 6.75)])), BAJA);
  }

  /* ---------- isi dinding: panel listrik, pipa, pemadam, papan alat, kipas, kain gantung ---------- */
  const B = SISI.belakang, D0 = SISI.depan, KI = SISI.kiri, KA = SISI.kanan;
  const kain = (r, S, L) => { K.add(`${r}_tema_b_kain`, gab(L.map(u => S.box(1.5, .02, 3.2, u, .1, 3.3))), TEMA_B); K.add(`${r}_kain_batang`, gab(L.flatMap(u => [4.92, 1.68].map(z => S.box(1.62, .045, .045, u, .1, z)))), BAJA); };
  kain('r_dindingbelakang', B, [-5.0 + .75 - 1.6, 5.0 - .75 + 1.6]); kain('r_dindingkiri', KI, [2.5]); kain('r_dindingkanan', KA, [3.4]);
  const panel = (r, S, u) => { K.add(`${r}_panel`, gab([S.box(.8, .24, 1.3, u, .12, 1.75, .01), S.box(.5, .2, .8, u + .85, .1, 1.95, .01)]), SALUR); K.add(`${r}_panel_pintu`, gab([S.box(.72, .02, 1.2, u, .246, 1.75, .004), S.box(.43, .02, .72, u + .85, .206, 1.95, .004)]), PUTIH);
    K.add(`${r}_panel_gagang`, gab([S.box(.03, .03, .16, u + .28, .27, 1.75, .006), S.box(.03, .03, .1, u + 1.0, .23, 1.95, .006)]), HITAM); K.add(`${r}_panel_pipa`, gab([-.25, 0, .25, .85].map(q => silinder(.025, 2.75, ...S.at(u + q, .1, 3.77), 'z', 10))), SALUR); };
  panel('r_dindingkanan', KA, -4.55 + 9.2); panel('r_dindingkiri', KI, -4.35);
  const pemadam = (r, S, u) => { const [x, y] = S.at(u, .16, 0); K.add(`${r}_pemadam`, geser(bubut([[0, .55], [.078, .55], [.084, .57], [.084, .96], [.06, 1.02], [.026, 1.04], [.026, 1.08], [0, 1.08]], 20), x, y, 0), MERAH); K.add(`${r}_pemadam_kepala`, gab([S.box(.035, .13, .03, u, .17, 1.12, .006), S.box(.03, .1, .02, u, .18, 1.17, .005), S.box(.12, .02, .3, u, .06, .8)]), HITAM); K.add(`${r}_pemadam_papan`, S.box(.34, .012, .34, u, .07, 1.62, .006), MERAH); };
  pemadam('r_dindingdepan', D0, 5.0 - 1.95); pemadam('r_dindingbelakang', B, 5.55); pemadam('r_dindingkiri', KI, 4.55);
  // pipa pemancar merah + pipa udara biru keliling
  for (const [n, S] of Object.entries(SISI)) { const l = S.p - .7; K.add(`r_dinding${n}_pipa_air`, gab([S.p === W ? silinder(.045, l, ...S.at(0, .34, 5.98 - .22), 'x', 12) : silinder(.045, l, ...S.at(0, .34, 5.98 - .22), 'y', 12), ...tiang[n].map(u => S.box(.05, .14, .06, u, .3, 5.76))]), MERAH); }
  // papan alat di dinding depan kanan (area alat dan mesin)
  K.add('r_dindingdepan_papanalat', D0.box(4.2, .03, 1.5, 12.2 - .1, .1, 1.95, .004), CAT('#5b636b', .7, .1));
  K.add('r_dindingdepan_papanalat_kunci', gab(deret(10.35, 12.25, 9).flatMap((u, i) => { const h = .24 + .035 * i; return [D0.box(.026, .012, h, u, .125, 2.52 - h / 2, .003), D0.box(.062, .014, .05, u, .127, 2.54, .008), D0.box(.056, .014, .046, u, .127, 2.5 - h, .008)]; })), SALUR);
  K.add('r_dindingdepan_papanalat_gagang', gab([...deret(12.65, 13.85, 7).map((u, i) => D0.box(.034, .034, .12, u, .14, 2.5, .008)), ...deret(12.75, 13.75, 3).map(u => D0.box(.036, .03, .26, u, .14, 1.72, .008))]), MERAH);
  K.add('r_dindingdepan_papanalat_besi', gab([...deret(12.65, 13.85, 7).map((u, i) => D0.box(.009, .009, .13 + .02 * (i % 3), u, .14, 2.38)), ...deret(12.75, 13.75, 3).map(u => D0.box(.13, .036, .05, u, .14, 1.87, .008)), ...deret(10.4, 12.2, 6).map(u => `${silinder(.075, .02, u, -D / 2 + .13, 1.6, 'y', 20)} | cut(${silinder(.05, .1, u, -D / 2 + .13, 1.6, 'y', 18)})`)]), SALUR);
  // dua kipas pembuang di dinding depan atas
  [-7.4, 7.4].forEach((u, i) => { const [x, y, z] = D0.at(u, 0, 6.7);
    K.add(`r_dindingdepan_kipas_${i}_rumah`, `${kotak(1.3, .22, 1.3, x, y + .1, z, .01)} | cut(${silinder(.55, 1, x, y, z, 'y', 32)})`, SALUR); K.add(`r_dindingdepan_kipas_${i}_dalam`, silinder(.56, .02, x, y + .005, z, 'y', 32), HITAM);
    K.add(`r_dindingdepan_kipas_${i}_kisi`, gab([...[.2, .36, .52].map(R => `torus(${R},.007,segs=32) | rot(90,0,0) | move${P(x, y + .212, z)}`), kotak(1.12, .012, .014, x, y + .212, z), kotak(.014, .012, 1.12, x, y + .212, z)]), BAJA);
    K.add(`r_kipas${i}_daun`, gab([...[0, 72, 144, 216, 288].map(a => `box(.17,.01,.42) | rot(0,0,28) | move(0,0,.29) | rot(0,${a},0) | move${P(x, y + .12, z)}`), silinder(.09, .06, x, y + .12, z, 'y', 18)]), BAJA); poros(K, `kipas${i}`, x, y + .12, z, ['z', 0, 6.283]); });

  /* ---------- pintu besar: dua daun geser di rel dalam ---------- */
  K.add('r_dindingdepan_kusenpintu', gab([...[-1, 1].map(s => D0.box(.16, .4, ph + .08, s * (pw / 2 + .08), -.12, (ph + .08) / 2)), D0.box(pw + .32, .4, .16, 0, -.12, ph + .08)]), BAJA);
  K.add('r_dindingdepan_relpintu', gab([D0.box(10.7, .07, .12, 0, .36, ph + .36), ...deret(-5.2, 5.2, 9).map(u => D0.box(.08, .36, .08, u, .18, ph + .44))]), BAJA);
  DUA.forEach(([s]) => { const id = `pintubesar${s < 0 ? 'a' : 'b'}`, u = s * 1.29, w = 2.56, h = ph + .1;
    K.add(`r_${id}_tema_b_daun`, D0.box(w - .1, .04, h - .1, u, .36, h / 2 + .02), TEMA_B);
    K.add(`r_${id}_rangka`, gab([...[-1, 1].map(q => D0.box(.1, .08, h, u + q * (w / 2 - .05), .36, h / 2 + .02)), ...[.05, h / 3, h * 2 / 3, h - .05].map(z => D0.box(w, .076, .1, u, .36, z + .02))]), BAJA);
    [0, 2].forEach(i => { const L = Math.hypot(w - .2, h / 3), a = Math.atan2(h / 3, w - .2) * 180 / Math.PI; K.add(`r_${id}_silang_${i}`, `box(${f(L - .1)},.066,.07) | rot(0,${f((i ? 1 : -1) * s * a)},0) | move${P(u, -D / 2 + .36, h * (i + .5) / 3 + .02)}`, BAJA); });
    K.add(`r_${id}_gantungan`, gab([-.85, .85].flatMap(q => [D0.box(.07, .02, .34, u + q, .44, h + .16), silinder(.075, .05, u + q, -D / 2 + .42, h + .3, 'y', 20)])), SALUR);
    K.add(`r_${id}_gagang`, pipaH([[s * .16, -D / 2 + .4, .95], [s * .16, -D / 2 + .5, .97], [s * .16, -D / 2 + .5, 1.45], [s * .16, -D / 2 + .4, 1.47]], .016, 10), KUNING);
    poros(K, id, u, -D / 2 + .36, h / 2, ['px', ...(s < 0 ? [-2.55, 0] : [0, 2.55])]); });
  // pintu orang
  K.add('r_dindingdepan_kusenorang', gab([...[-1, 1].map(s => D0.box(.08, .36, 2.19, -7.4 + s * .52, -.13, 1.095)), D0.box(1.12, .36, .08, -7.4, -.13, 2.19)]), BAJA);
  K.add('r_pintuorang_daun', D0.box(.94, .05, 2.13, -7.4, -.08, 1.075, .004), CAT('#6a7278', .5, .15)); K.add('r_pintuorang_palang', gab([D0.box(.7, .05, .06, -7.4, 0, 1.02, .01), ...[-.3, .3].map(q => D0.box(.05, .05, .12, -7.4 + q, -.03, 1.02, .008))]), MERAH);
  poros(K, 'pintuorang', -7.87, -D / 2 - .08, 0, ['y', -1.4, 0]);
  K.add('r_dindingdepan_lampukeluar', D0.box(.5, .07, .2, -7.4, .05, 2.62, .008), HITAM); K.add('r_dindingdepan_lampukeluar_muka', D0.box(.44, .012, .14, -7.4, .09, 2.62), M('skyglass', hex('#3fd07a'), .3));

  /* ---------- atap: dek, jendela atap, gording, kuda-kuda baja, saluran udara ---------- */
  const langit = [-7.5, -2.5, 2.5, 7.5].map(x => [x, 0]);
  K.add('r_atap_dek', `${kotak(W + 2 * T, D + 2 * T, .1, 0, 0, H + .05)}${langit.map(([x, y]) => ` | cut(${kotak(1.6, 9, 1, x, y, H)})`).join('')}`, DEK);
  K.add('r_atap_kaca', gab(langit.map(([x, y]) => kotak(1.7, 9.1, .014, x, y, H + .115))), KACA);
  K.add('r_atap_kusenkaca', gab(langit.flatMap(([x, y]) => [`${kotak(1.76, 9.16, .2, x, y, H + .04)} | cut(${kotak(1.6, 9, 1, x, y, H)})`, ...deret(-3, 3, 3).map(q => kotak(1.62, .05, .06, x, y + q, H + .08))])), PUTIH);
  K.ulang('r_atap_gording', kotak(W, .07, .14), deret(-9, 9, 10).map(y => [0, y, H - .075]), BAJA);
  { const zb = 6.95, za = H - .22, N = 10, L = D / N, g = [kotak(.14, D, .1, 0, 0, zb), kotak(.14, D, .1, 0, 0, za)];
    for (let i = 0; i < N; i++) { const y0 = -D / 2 + i * L, up = i % 2, a = [y0, up ? za : zb], b = [y0 + L, up ? zb : za], pj = Math.hypot(L, za - zb), sd = Math.atan2(b[1] - a[1], L) * 180 / Math.PI; g.push(`box(.06,${f(pj)},.06) | rot(${f(sd)},0,0) | move${P(0, y0 + L / 2, (za + zb) / 2)}`); }
    for (let i = 1; i < N; i++) g.push(kotak(.05, .05, za - zb, 0, -D / 2 + i * L, (za + zb) / 2));
    K.ulang('r_atap_kudakuda', gab(g), deret(-10, 10, 5).map(x => [x, 0, 0]), BAJA); }
  // saluran udara bulat menggantung di sisi belakang dan depan
  [-8.2, 8.2].forEach((y, i) => { K.add(`r_atap_salur_${i}`, gab([silinder(.32, 26, 0, y, 6.5, 'x', 26)]), SALUR); K.ulang(`r_atap_salur_${i}_gelang`, silinder(.335, .05, 0, 0, 0, 'x', 26), deret(-12.5, 12.5, 11).map(x => [x, y, 6.5]), SALUR);
    K.ulang(`r_atap_salur_${i}_corong`, gab([geser(bubut([[0, 0], [.21, 0], [.17, .1], [.14, .22], [0, .22]], 22), 0, 0, -.5)]), deret(-11.25, 11.25, 7).map(x => [x, y, 6.5]), SALUR);
    K.add(`r_atap_salur_${i}_gantung`, gab(deret(-10, 10, 5).flatMap(x => [-1, 1].map(s => silinder(.01, .5, x, y + s * .325, 6.72, 'z', 6)))), BAJA); });

  /* ---------- lampu gantung lonceng ---------- */
  const LP = [-12.5, -7.5, 7.5, 12.5].flatMap(x => [-5.6, 0, 5.6].map(y => [x, y, 5.7])).concat([[-2.5, 6.6, 5.7], [2.5, 6.6, 5.7], [-2.5, -6.6, 5.7], [2.5, -6.6, 5.7]]);
  K.ulang('r_lampu_tudung', `${bubut([[0, .42], [.07, .42], [.09, .3], [.13, .24], [.24, .14], [.3, 0], [.285, 0], [.225, .13], [.12, .225], [0, .23]], 28)}`, LP, PUTIH);
  K.ulang('r_lampu_muka', bubut([[0, .055], [.262, .055], [.255, .075], [0, .075]], 26), LP, LAMPU);
  K.ulang('r_lampu_kepala', bubut([[0, .4], [.085, .4], [.085, .56], [.03, .6], [0, .6]], 18), LP, BAJA);
  K.ulang('r_lampu_kabel', silinder(.008, H - .15 - 5.7 - .55, 0, 0, .55 + (H - .15 - 5.7 - .55) / 2, 'z', 6), LP, HITAM);

  /* ---------- rel lampu studio: rangka kotak menggantung di atas mobil + dua palang ---------- */
  const zr = 5.75, sor = [];
  const rangka = (nm, pj, arah, x, y) => { const s = .13, g = []; const m = (a, b, c, u, v, w) => (arah === 'x' ? kotak(a, b, c, x + u, y + v, zr + w) : kotak(b, a, c, x + v, y + u, zr + w));
    for (const v of [-s, s]) for (const w of [-s, s]) g.push(m(pj, .04, .04, 0, v, w)); const N = Math.round(pj / .5); for (let i = 0; i <= N; i++) { const u = -pj / 2 + .02 + (pj - .04) * i / N; g.push(m(.02, .02, 2 * s, u, -s, 0), m(.02, .02, 2 * s, u, s, 0), m(.02, 2 * s, .02, u, 0, s), m(.02, 2 * s, .02, u, 0, -s)); }
    K.add(`r_rel_${nm}`, gab(g), SALUR); };
  rangka('depan', 9.6, 'x', 0, -3.6); rangka('belakang', 9.6, 'x', 0, 3.6); rangka('kiri', 6.9, 'y', -4.65, 0); rangka('kanan', 6.9, 'y', 4.65, 0); rangka('gerai', 7, 'x', -10.2, 2.6); rangka('lou', 7, 'x', 10.2, 2.9);
  K.add('r_rel_gantung', gab([...[-4.6, 4.6].flatMap(x => [-3.6, 3.6].map(y => [x, y])), ...[-13, -7.4].map(x => [x, 2.6]), ...[7.4, 13].map(x => [x, 2.9])].map(([x, y]) => silinder(.009, H - .14 - zr - .1, x, y, (H - .14 + zr + .1) / 2, 'z', 6))), BAJA);
  // lampu sorot: kepala silinder, daun penutup, mengarah ke sasaran
  const sorot = (x, y, tx, ty, tz) => { const z = zr - .42, dx = tx - x, dy = ty - y, dz = tz - z, h = Math.hypot(dx, dy); sor.push([x, y, z, Math.atan2(h, dz) * 180 / Math.PI, Math.atan2(dy, dx) * 180 / Math.PI]); };
  [-3.4, -1.2, 1.2, 3.4].forEach(x => { sorot(x, -3.6, x * .5, 0, .6); sorot(x, 3.6, x * .5, 0, .6); }); [-1.8, 1.8].forEach(y => { sorot(-4.65, y, -1.5, 0, .7); sorot(4.65, y, 1.5, 0, .7); });
  [-12.6, -10.2, -7.8].forEach(x => sorot(x, 2.6, x, 6.5, 1.2)); [7.8, 10.2, 12.6].forEach(x => sorot(x, 2.9, x, 6.8, 1.2)); [-2.2, 2.2].forEach(x => sorot(x, 3.95, x * .4, 8, 1.4));
  const at = sor.map(q => q.slice(0, 3)), rot = sor.map(([, , , a, b]) => [0, a, b]);
  K.ulang('r_rel_sorot_badan', bubut([[0, -.2], [.06, -.2], [.095, -.16], [.1, .14], [.115, .15], [.115, .2], [.098, .2], [.095, .16], [0, .155]], 22), at, HITAM, rot);
  K.ulang('r_rel_sorot_muka', geser('cyl(.0945,.01,segs=22)', 0, 0, .168), at, LAMPU_SOROT, rot);
  K.ulang('r_rel_sorot_daun', gab([0, 90, 180, 270].map(a => `box(.18,.006,.13) | rot(24,0,0) | move(0,-.135,.255) | rot(0,0,${a})`)), at, HITAM, rot);
  K.ulang('r_rel_sorot_garpu', gab([...[-1, 1].map(s => kotak(.03, .012, .34, 0, s * .125, .13)), kotak(.03, .262, .012, 0, 0, .3), silinder(.012, .1, 0, 0, .35, 'z', 8)]), at, BAJA, rot.map(([, , b]) => [0, 0, b]));

  const e = ([x, y, z]) => [x, z, -y];
  Object.assign(K.titik, {
    lampu: LP.map(q => [...e(q), 0, 'lampu gantung']), sorot: sor.map(q => [...e(q), 0, 'lampu sorot rel']),
    area: [[0, .012, 0, Math.PI / 2, 'mobil: moncong +x (ry 90°), di atas alas 1,2 cm'], [0, 0, -7.3, 0, 'panggung-roda'], [-10.2, 0, -6.3, 0, 'gerai-marv'], [10.2, 0, -6.7, 0, 'Lou dan papan rencana'], [-11.2, 0, 1.4, Math.PI / 2, 'area las'], [11.2, 0, 1, -Math.PI / 2, 'ruang-cat (mulut ke −x)'], [-11.2, 0, 7.7, Math.PI, 'pojok-wawancara (mulut ke −z)'], [11.2, 0, 7.7, Math.PI, 'alat dan mesin']],
    cctv: [[-14, 4.6, -9.99, 0, 'pojok; putar y 0,75, kepala x 0,35'], [14, 4.6, -9.99, 0, 'putar −0,75'], [-14, 4.6, 9.99, Math.PI, 'putar −0,75'], [14, 4.6, 9.99, Math.PI, 'putar 0,75']],
    kamera: [[7, 2.2, 8.4, -1, 1, 0], [-7.5, 5, 8.5, 1, .8, -1], [0, 1.7, 9, 0, 1.6, 0]],
  });
});

if (process.argv[1]?.endsWith('kit-studio-bolt.mjs')) tulisCerita('kit-studio-bolt.mjs', ASET);
