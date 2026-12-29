// Kit benda EP001 "The Pizza Car" Part 1: jok balap, oven batu gas, troli oven, karpet jamuran, struk kuning, surat peringatan,
// kunci pas, jepit aki (merah dan hitam), penyedot debu. Tanpa merek, lambang, angka, atau tulisan (tulisan = lapisan hias, FORMA_HIAS di motion/kit/forma.js).
// Koordinat Sculta: x kanan, DEPAN di −y, z atas, meter ukuran asli. Titik adegan di DATA.titik memakai sumbu ENGINE: (x, z, −y).
//
// JOK BALAP (jok-balap): titik asal = karpet lantai mobil di bawah titik duduk. Pasang di mobil-sedan-87-* pada engine [-0.41, 0.42, -0.1], ry 0,
//   sesudah jok_sopir_* disembunyikan. PART: r_rel (rel di lantai), r_baut (4 baut rel), r_jok (jok utuh, py 0..0,6), r_sabuk (sabuk, ikut jok).
// OVEN (oven-batu-gas): MULUT OVEN di −y. Pasang di bagasi pada engine [0, 0.467, -2.28], ry 180° (mulut ke belakang mobil).
//   Ruang kosong bagasi yang terukur dari GLB mobil: dalam 0,58 m (z −1,99..−2,57), lebar 1,44 m di sudut, lantai 0,467 m, bibir belakang 0,94 m.
//   Karena itu kakinya cuma 0,53 m, lalu meja batunya melebar DI ATAS bibir bagasi. PART: r_kipas (sumbu z), r_kenop (sumbu z), r_tombol (pz).
//   Api dibuat di engine: DATA.titik.api. Terminal kabel ke aki: DATA.titik.kabel.
// TROLI (troli-oven): dek rol setinggi 0,97 m supaya oven bisa didorong melewati bibir bagasi. PART: roda r_fl r_fr r_rl r_rr (sumbu x).
// KERTAS dan BARANG GENGGAM (genggam-*): kontrak kit-genggam.mjs → titik (0,0,0) = genggaman, z searah gagang ke sisi ibu jari, depan = −y.
// PENYEDOT DEBU (penyedot-debu): pipa hisap siap dipegang di depan tabung. PART: roda r_fl r_fr r_rl r_rr (sumbu y tegak = garpunya berbelok).
//
// Ukuran perkiraan (tidak dari satu acuan nyata): oven (dibuat mengikuti bagasi), troli, karpet. Kertas dibesarkan ±20% supaya kebaca di 9:16.
// Pakai: node tools/forma/kit-pizza-p1.mjs → kompilasi satu kunci → tanam-tekstur.py (AGENTS.md §3)
import { pabrikCerita, tulisCerita, gab, potong, pipaH } from './alat-cerita.mjs';
import { kotak, silinder, bola, prismaX, prismaY, prismaZ, bubut, bubutY, deret, DUA, f, M, hex, CAT, KROM, HITAM, BESI, KARET } from './alat-perang.mjs';

export const DATA = {}, ASET = {};
const buat = pabrikCerita(ASET, DATA);
const P1 = 'Pizza Car Part 1';
/** poros bagian bergerak: koordinat Sculta → ENGINE (x, z, −y), gerak = [sumbu ENGINE, dari, sampai] */
const poros = (K, id, x, y, z, gerak) => { K.poros[id] = [x, z, -y]; K.gerak[id] = gerak; };
const P = (...a) => `(${a.map(f).join(',')})`;
const lembar = (g, t) => `sheet([${g.map(b => `[${b.map(q => P(...q)).join(',')}]`).join(',')}], t=${f(t)})`;
const cincin = (R, r, seg = 24) => `torus(${f(R)},${f(r)},segs=${seg})`;
const acak = (i, s = 0) => { const v = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return v - Math.floor(v); };
/** kurva Catmull-Rom lewat baris angka (kolom berapa pun) */
function halus(cp, n = 5, tutup = false) {
  const o = [], N = cp.length, g = i => (tutup ? cp[(i + N) % N] : cp[Math.max(0, Math.min(N - 1, i))]);
  for (let i = 0; i < (tutup ? N : N - 1); i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [g(i - 1), g(i), g(i + 1), g(i + 2)];
    o.push(b.map((_, j) => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3)));
  }
  if (!tutup) o.push(cp[N - 1]);
  return o;
}
/** putaran inst supaya sumbu z benda menghadap arah d */
const searah = ([x, y, z]) => [0, Math.acos(z / Math.hypot(x, y, z)) * 180 / Math.PI, Math.atan2(y, x) * 180 / Math.PI];
const baut = (r = .011, t = .008) => `cyl(${f(r)},${f(t)},segs=6) | add(cyl(${f(r * 1.45)},${f(t * .35)},segs=16) | move(0,0,${f(-t * .5)}))`;

/* ---------- bahan ---------- */
const CANGKANG = CAT('#1b1c1f', .28, .15);
const KAIN_MERAH = M('canvas', hex('#b3202a'), .9), SUEDE = M('canvas', hex('#26262a'), .95);
const LIS_MERAH = M('rubber', hex('#c02a30'), .6), PITA_SABUK = M('canvas', hex('#c9252c'), .85);
const BAJA = M('chrome', hex('#aeb4b8'), .32, .7), BAJA_GELAP = CAT('#3a3e43', .45, .5);
const BATA = ['#a3492f', '#8e3b28', '#b55a3a', '#7d3325'].map(c => M('brick', hex(c), .9));
const ADUKAN = M('plaster', hex('#b9ab95'), .95), BATU = M('stone', hex('#8d8a84'), .8);
const JELAGA = M('black', hex('#1b1614'), .95), LANTAI_API = M('stone', hex('#6b5d50'), .9);
const KUNING = M('brass', hex('#c1923f'), .32, .7), TEMBAGA = M('brass', hex('#b0633a'), .35, .7);

/* =====================================================================================================
   JOK BALAP: jok cangkang serat (bucket) dengan sayap bahu dan lubang sabuk
   Acuan umum jok balap: lebar 0,58 · tinggi 0,90 · alas duduk 0,21 m dari lantai (sama dengan jok lama: titik duduk mobil 0,63 − karpet 0,42).
   ===================================================================================================== */
buat('jok-balap', { nama: 'Jok balap', kelompok: P1, acuan: 'jok balap cangkang serat (tanpa merek)', ukuran: [.66, .8, .91], halus: 35, kotor: .2, buka: ['sabuk'],
  lukis: { besar: true, px: 1024, lumpur: 0, lepas: 1, bagian: { r_jok_tengah: { pola: 'kain' }, r_jok_kepala: { pola: 'kain' }, r_jok_cangkang: { belang: .25, aus: .02 }, r_jok_lis: { pola: 'polos' } } } }, K => {
  // tulang punggung jok: [y, z, setengah lebar, tinggi sayap samping]; dari ujung paha ke puncak kepala
  const T = halus([[-.285, .235, .222, .045], [-.25, .262, .228, .07], [-.16, .245, .232, .1], [-.03, .213, .236, .115], [.09, .205, .236, .125], [.18, .235, .232, .135], [.235, .32, .222, .14],
    [.265, .43, .222, .15], [.3, .55, .245, .155], [.335, .655, .262, .14], [.362, .735, .215, .085], [.385, .8, .17, .085], [.405, .865, .152, .075], [.412, .9, .128, .05]], 5);
  const N = T.length - 1;
  const normal = i => { const a = T[Math.max(0, i - 1)], b = T[Math.min(N, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]); return [-(b[1] - a[1]) / h, (b[0] - a[0]) / h]; };   // ke arah badan (atas/depan)
  /** titik permukaan jok: i = baris, v = −1..1 melintang, naik = geser ke badan, lebar = tambahan setengah lebar */
  const titik = (i, v, naik = 0, lebar = 0) => {
    const [y, z, w0, b] = T[i], [ny, nz] = normal(i), s = Math.abs(v), w = w0 + lebar, sg = Math.sign(v);
    const u = Math.max(0, (s - .56) / .44), x = s < .56 ? w * .78 * (s / .56) : w * (.78 + .22 * Math.sin(u * Math.PI / 2));
    const h = .014 * Math.min(1, s / .56) ** 2 + b * (1 - Math.cos(u * Math.PI / 2)) + naik;
    return [sg * x, y + ny * h, z + nz * h];
  };
  const kisi = (i0, i1, V, fn) => deret(i0, i1, i1 - i0 + 1).map(i => V.map(v => fn(Math.round(i), v)));
  const lubangSabuk = [-.085, .085].map(x => kotak(.085, .3, .032, x, .345, .66, .012, [-16, 0, 0]));
  K.add('r_jok_cangkang', potong(lembar(kisi(0, N, deret(-1, 1, 27), (i, v) => titik(i, v, -.036, .03)), .012), lubangSabuk), CANGKANG);
  // lis tepi cangkang
  const tepi = [...deret(0, N, 34).map(i => titik(Math.round(i), 1, -.03, .03)), ...deret(.8, -.8, 9).map(v => titik(N, v, -.036, .03)), ...deret(N, 0, 34).map(i => titik(Math.round(i), -1, -.03, .03)), ...deret(-.8, .8, 9).map(v => titik(0, v, -.036, .03))];
  const jarang = tepi.reduce((o, p) => (o.length && Math.hypot(...p.map((v, j) => v - o.at(-1)[j])) < .024 ? o : [...o, p]), []);
  K.add('r_jok_lis', pipaH([...jarang.slice(0, -1), jarang[0]], .0085, 8), LIS_MERAH);
  // busa: alas dan sandaran berjalur jahitan, sayap samping beludru, bantalan kepala
  const jalur = (n, d) => (i, v) => titik(i, v, -.006 + d * Math.abs(Math.sin(Math.PI * n * i / N)) ** .5 * (1 - (Math.abs(v) / .53) ** 8));
  const [p0, p1, p2, p3, p4] = [0, 22, 28, 47, 51];   // baris batas: alas · sandaran · kepala
  const V = deret(-.53, .53, 13);
  K.add('r_jok_tengah', lembar(kisi(p0, p1 + 1, V, jalur(13, .011)), .03), KAIN_MERAH);
  K.add('r_jok_tengah', potong(lembar(kisi(p2 - 2, p3, V, jalur(13, .015)), .034), lubangSabuk), KAIN_MERAH);
  DUA.forEach(([s, sd]) => [[p0, p1, 'alas'], [p2, p3, 'punggung']].forEach(([a, b, n]) => {
    const tebal = (i, v) => { const u = Math.sin(Math.PI * Math.min(1, Math.max(0, (Math.abs(v) - .58) / .4))), e = Math.min(1, Math.min(i - a, b - i) / 2); return titik(i, v, -.008 + .006 * u * e); };
    K.add(`r_jok_sayap_${n}_${sd}`, lembar(kisi(a, b, deret(.585, .985, 10).map(v => s * v), tebal), .03), SUEDE);
    // benang jahitan tebal merah di puncak sayap
    K.add(`r_jok_jahitan_${n}_${sd}`, pipaH(deret(a + 1, b - 1, 14).map(i => titik(Math.round(i), s * .8, .0145)), .0022, 5), LIS_MERAH);
  }));
  K.add('r_jok_kepala', lembar(kisi(p4, N - 2, deret(-.8, .8, 13), (i, v) => titik(i, v, .008 * (1 - v * v))), .046), SUEDE);
  // bingkai lubang sabuk
  K.add('r_jok_bingkai_sabuk', gab([-.085, .085].map(x => `${kotak(.112, .012, .054, x, .302, .672, .012, [-16, 0, 0])} | cut(${kotak(.084, .1, .03, x, .302, .672, 0, [-16, 0, 0])})`)), BAJA_GELAP);
  // dudukan samping baja berlubang + baut ke cangkang, batang geser di bawah ujung paha
  DUA.forEach(([s, sd]) => {
    const x = s * .286;
    K.add(`r_jok_dudukan_${sd}`, potong(prismaX([[-.2, .034], [.2, .034], [.2, .06], [.17, .235], [.12, .25], [-.12, .262], [-.18, .25], [-.2, .06]], x - .003, x + .003), [[-.105, .13, .038], [0, .12, .038], [.1, .115, .032]].map(([y, z, r]) => silinder(r, .1, x, y, z, 'x', 24))), BAJA_GELAP);
    K.add(`r_jok_luncur_${sd}`, kotak(.034, .42, .016, x, 0, .037, .003), BAJA);
    K.ulang(`r_jok_baut_${sd}`, `${baut(.0105, .009)} | rot(0,${s * 90},0)`, [[-.14, .232], [.13, .215]].map(([y, z]) => [x + s * .006, y, z]), BAJA);
    K.ulang(`r_jok_ganjal_${sd}`, silinder(.015, .06, 0, 0, 0, 'x', 14), [[-.14, .232], [.13, .215]].map(([y, z]) => [x - s * .031, y, z]), BAJA);
  });
  K.add('r_jok_tuas', pipaH([[-.286, -.17, .046], [-.286, -.31, .05], [-.27, -.335, .052], [.27, -.335, .052], [.286, -.31, .05], [.286, -.17, .046]], .0065, 8), BAJA);
  // rel di lantai mobil: saluran U + kaki, dengan empat baut terpisah
  DUA.forEach(([s, sd]) => {
    const x = s * .286;
    K.add(`r_rel_saluran_${sd}`, `${kotak(.05, .46, .03, x, 0, .015, .003)} | cut(${kotak(.036, .6, .022, x, 0, .0215)}) | cut(${kotak(.02, .6, .03, x, 0, .03)})`, BAJA);
    [-1, 1].forEach(u => K.add(`r_rel_kaki_${sd}`, kotak(.09, .05, .008, x, u * .245, .004, .002), BAJA_GELAP));
  });
  K.ulang('r_baut_kepala', baut(.0125, .011), [-1, 1].flatMap(s => [-1, 1].map(u => [s * .286, u * .25, .0145])), KROM);
  // sabuk empat titik: dua tali bahu lewat lubang, dua tali pinggang, gesper tengah
  const tali = (pts, w, t = .003) => lembar(halus(pts, 4).map(([x, y, z, ax = 1, ay = 0, az = 0]) => [-1, -.33, .33, 1].map(k => [x + ax * k * w / 2, y + ay * k * w / 2, z + az * k * w / 2])), t);
  const muka = (i, naik) => { const q = titik(i, 0, naik); return [q[1], q[2]]; };
  DUA.forEach(([s, sd]) => {
    const jejak = [[45, .034], [41, .036], [36, .036], [31, .037], [27, .042], [24, .05], [20, .044], [17, .036]].map(([i, n], k, L) => [s * (.085 - .05 * (k / (L.length - 1)) ** 1.2), ...muka(i, n)]);
    K.add(`r_sabuk_bahu_${sd}`, tali([[s * .085, .43, .62], [s * .085, .37, .672], ...jejak], .05), PITA_SABUK);
    K.add(`r_sabuk_pinggang_${sd}`, tali([[s * .245, .15, .305, .2, 0, 1], [s * .2, .06, .29, .3, .55, .8], [s * .12, -.03, .262, .1, .95, .3], [s * .045, -.052, .252, 0, 1, .1]], .05), PITA_SABUK);
    K.add(`r_sabuk_penyetel_${sd}`, `${kotak(.062, .012, .034, s * .075, ...(([y, z]) => [y, z])(muka(34, .04)), .004, [-16, 0, 0])}`, BAJA);
  });
  K.add('r_sabuk_gesper', `cyl(0.034,0.02,segs=26) | bevel(sharp,0.004) | add(cyl(0.02,0.012,segs=20) | move(0,0,0.014)) | rot(8,0,0) | move(0,-0.05,0.262)`, BAJA);
  poros(K, 'rel', 0, 0, 0, ['py', 0, .3]);
  poros(K, 'baut', 0, 0, 0, ['py', 0, .12]);
  poros(K, 'jok', 0, 0, 0, ['py', 0, .6]);
  poros(K, 'sabuk', 0, 0, 0, ['py', 0, 0]);
  K.anak.sabuk = 'jok';
  K.titik.duduk = [[0, .21, 0, 0, 'sopir (= titik duduk mobil)']];
  K.titik.pasang = [[-.41, .42, -.1, 0, 'letak titik asal jok di mobil-sedan-87-*']];
  K.titik.pegang = [[-.3, .3, .1, 0, 'sayap kiri, dua orang mengangkat'], [.3, .3, .1, 0, 'sayap kanan'], [0, .9, -.41, 0, 'puncak sandaran']];
});

/* =====================================================================================================
   OVEN BATU GAS
   Kaki bata 1,24 × 0,53 × 0,49 m (masuk bagasi), meja batu 1,34 × 0,73 m di atas bibir bagasi, kubah bata, cerobong. Tinggi 1,37 m.
   ===================================================================================================== */
buat('oven-batu-gas', { nama: 'Oven batu gas', kelompok: P1, acuan: 'oven pizza kubah bata portabel (ukuran perkiraan, mengikuti bagasi)', ukuran: [1.34, .74, 1.37], halus: 30, kotor: .3,
  lukis: { besar: true, px: 2048, lumpur: .12, lepas: 1, bagian: { bata: { pola: 'batu' }, adukan: { pola: 'plester' }, tabung_gas: { aus: .45, belang: .7 }, kotak_kontrol: { aus: .3 }, jelaga: { pola: 'polos' } } } }, K => {
  const zm = .56, yc = -.01, zp = .66, rm = .225;   // zm = muka meja; mulut: lengkung berpusat di z = zp, jari-jari rm
  const muka = -.375;                                // bidang muka lengkung mulut
  let nb = 0, ns = 0;
  /** pasang sekumpulan bata [[x,y,z],[rx,ry,rz]] berukuran sama, warnanya diacak ke empat bahan */
  const susun = (nama, [w, d, t], L) => {
    const B = `box${P(w, d, t)} | bevel(sharp,0.006)`;
    BATA.forEach((bhn, c) => {
      const q = L.filter((_, i) => Math.floor(acak(i + nb, 3) * 4) === c);
      if (q.length) K.ulang(`bata_${nama}s${ns}${'abcd'[c]}`, B, q.map(e => e[0]), bhn, q.map(e => e[1]));
    });
    nb += L.length;
    ns++;
  };
  // ---------- rangka baja di bawah (dua rel supaya bisa didorong di atas rol) ----------
  K.add('rangka_bawah', gab([...[-.4, .4].map(x => kotak(.08, .53, .045, x, 0, .0225, .004)), kotak(1.24, .03, .035, 0, -.25, .0325, .004), kotak(1.24, .03, .035, 0, .25, .0325, .004)]), BAJA_GELAP);
  // ---------- kaki bata, relung lengkung untuk tabung gas ----------
  const relung = (r, z, y0, y1) => prismaY([[-r, .06], [r, .06], [r, z], ...deret(0, 180, 13).slice(1, -1).map(a => [r * Math.cos(a * Math.PI / 180), z + r * Math.sin(a * Math.PI / 180)]), [-r, z]], y0, y1);
  K.add('adukan_kaki', `${kotak(1.2, .49, .44, 0, 0, .268, .004)} | cut(${relung(.175, .26, -.4, .17)})`, ADUKAN);
  K.add('jelaga_relung', `${relung(.181, .26, -.236, .176)} | cut(${relung(.168, .26, -.4, .165)})`, M('concrete', hex('#5a4a42'), .95));
  const baris = 7, tb = .0535, za = z => .05 + tb * (z + .5) + .002 * z;
  for (let r = 0; r < baris; r++) {
    const g = (r % 2) * .1, L = [], H = [], S = [], z = za(r) + r * .004;
    for (let i = -4; i <= 4; i++) {
      const x = i * .2 + g;
      if (Math.abs(x) > .53) continue;
      if (Math.abs(x) > .45) { [-.245, .245].forEach(y => H.push([[Math.sign(x) * .462, y, z], [0, 0, 0]])); continue; }
      const kena = Math.abs(x) < .29 && z < .47;
      if (!kena) L.push([[x, -.245, z], [0, 0, 0]]);
      L.push([[x, .245, z], [0, 0, 0]]);
    }
    [-1, 1].forEach(s => (r % 2 ? [-.107, 0, .107] : [-.081, .081]).forEach(y => S.push([[s * .6, y, z], [0, 0, 90]])));
    susun('kaki', [.188, .04, tb - .006], L);
    if (H.length) susun('kaki_separuh', [.118, .04, tb - .006], H);
    susun('kaki_samping', [r % 2 ? .1 : .155, .04, tb - .006], S);
    susun('kaki_sudut', [.09, .1, tb - .006], [-1, 1].flatMap(s => [-1, 1].map(u => [[s * .575, u * .215, z], [0, 0, 0]])));
  }
  // bata tegak keliling relung
  susun('relung', [.05, .046, .088], deret(0, 180, 11).map(a => { const t = a * Math.PI / 180; return [[.222 * Math.cos(t), -.247, .26 + .222 * Math.sin(t)], [0, 90 - a, 0]]; }));
  susun('relung_tiang', [.084, .046, .056], [-1, 1].flatMap(s => [.092, .155, .218].map(z => [[s * .222, -.247, z], [0, 0, 0]])));
  // tabung gas dalam relung
  K.add('tabung_gas', `${bubut([[0, .06], [.105, .06], [.125, .075], [.132, .1], [.132, .27], [.118, .315], [.075, .342], [.03, .35], [0, .35]], 28)} | move(0,-0.05,0)`, CAT('#d9762b', .45, .15));
  K.add('tabung_sabuk', `${cincin(.1325, .005, 28)} | move(0,-0.05,0.185)`, CAT('#b85f1f', .45, .15));
  K.add('tabung_kerah', `${bubut([[.062, .33], [.072, .33], [.072, .4], [.062, .4]], 24).replace('],', ',(0.062,0.33)],')} | cut(${kotak(.06, .2, .05, 0, -.15, .375)}) | move(0,-0.05,0)`, CAT('#d9762b', .45, .15));
  K.add('tabung_katup', gab([silinder(.014, .05, 0, -.05, .37, 'z', 12), silinder(.024, .014, 0, -.05, .4, 'z', 14), silinder(.01, .05, -.025, -.05, .372, 'x', 10)]), KUNING);
  // ---------- meja batu (melebar di atas bibir bagasi) ----------
  K.add('meja_batu', `${prismaZ([[-.65, -.42], [.65, -.42], [.67, -.4], [.67, .28], [.65, .3], [-.65, .3], [-.67, .28], [-.67, -.4]], .492, zm)} | bevel(sharp,0.01)`, BATU);
  // ---------- kubah berongga ----------
  const A = .43, B = .285, H = .47;   // setengah lebar, setengah dalam, tinggi (luar adukan)
  const kubah = (d, y = yc) => `sphere(1,segs=40) | scale${P(A - d, B - d, H - d)} | move(0,${f(y)},${zm})`;
  const lorong = (r, y0, y1) => prismaY([[-r, zm - .1], [r, zm - .1], [r, zp], ...deret(0, 180, 17).slice(1, -1).map(a => [r * Math.cos(a * Math.PI / 180), zp + r * Math.sin(a * Math.PI / 180)]), [-r, zp]], y0, y1);
  const badan = `${kubah(0)} | add(${lorong(.335, -.355, -.1)}) | cut(box(3,3,1) | move(0,0,${f(zm - .505)})) | cut(${kubah(.055)}) | cut(${lorong(rm, -.9, -.05)})`;
  K.add('adukan_kubah', badan, ADUKAN);
  K.add('jelaga_kubah', `${kubah(.05)} | cut(${kubah(.066)}) | cut(box(3,3,1) | move(0,0,${f(zm - .503)})) | cut(${lorong(rm - .004, -.9, -.05)})`, JELAGA);
  K.add('jelaga_lorong', `${lorong(rm + .004, -.33, -.13)} | cut(${lorong(rm - .008, -.9, .2)}) | cut(box(3,3,1) | move(0,0,${f(zm - .503)}))`, JELAGA);
  K.add('lantai_api', kotak(.44, .5, .012, 0, -.1, zm + .004, .002), LANTAI_API);
  // bata kubah: cincin demi cincin mengikuti lengkung lonjong
  const lereng = deret(4.5, 74, 11);
  lereng.forEach((e0, r) => {
    const e = e0 * Math.PI / 180, a = A * Math.cos(e), b = B * Math.cos(e), z = zm + H * Math.sin(e);
    const N = 720, T = Array.from({ length: N + 1 }, (_, i) => { const t = i / N * 2 * Math.PI; return [a * Math.cos(t), b * Math.sin(t)]; });
    const pj = [0]; for (let i = 1; i <= N; i++) pj.push(pj[i - 1] + Math.hypot(T[i][0] - T[i - 1][0], T[i][1] - T[i - 1][1]));
    const n = Math.max(5, Math.round(pj[N] / .125)), w = pj[N] / n - .009, L = [];
    for (let k = 0; k < n; k++) {
      const s = ((k + (r % 2) * .5 + .25) / n) * pj[N], i = pj.findIndex(q => q >= s), [x, y] = T[i];
      const nx = x / A ** 2, ny = y / B ** 2, nz = (z - zm) / H ** 2, l = Math.hypot(nx, ny, nz);
      if (y + yc < -.1 && Math.hypot(x, Math.max(0, z - zp)) < .3) continue;    // di depan ada lengkung mulut
      L.push([[x, y + yc, z], [-Math.asin(nz / l) * 180 / Math.PI, 0, Math.atan2(ny, nx) * 180 / Math.PI + 90]]);
    }
    susun('kubah', [w, .042, .05 - r * .0008], L);
  });
  K.add('bata_puncak', `sphere(1,segs=20) | scale(0.1,0.07,0.03) | move(0,${f(yc)},${f(zm + H - .008)})`, BATA[1]);
  // bahu lengkung mulut sampai kubah
  [-.285, -.225, -.165].forEach((y, r) => susun('bahu', [.108, .052, .042], deret(r % 2 ? 9 : 0, r % 2 ? 171 : 180, r % 2 ? 9 : 10).map(q => { const t = q * Math.PI / 180, R = .33; return [[R * Math.cos(t), y, zp + R * Math.sin(t)], [0, 90 - q, 0]]; }).filter(([[x, , z]]) => Math.abs(x) > .1)));
  susun('bahu_tiang', [.042, .108, .043], [-1, 1].flatMap(s => [.024, .073].flatMap(z => [-.27, -.155].map(y => [[s * .33, y, zm + z - .001], [0, 0, 0]]))));
  // lengkung mulut: bata baji berdiri + tiang
  susun('mulut', [.06, .075, .116], deret(0, 180, 13).map(q => { const t = q * Math.PI / 180, R = rm + .058; return [[R * Math.cos(t), muka + .03, zp + R * Math.sin(t)], [0, 90 - q, 0]]; }));
  susun('mulut_tiang', [.116, .075, .043], [-1, 1].flatMap(s => [.024, .073].map(z => [[s * (rm + .054), muka + .028, zm + z - .001], [0, 0, 0]])));
  K.add('ambang_mulut', `${kotak(.62, .05, .022, 0, -.405, zm + .009, .005)}`, BAJA_GELAP);
  // ---------- pembakar gas, pemantik ----------
  K.add('pembakar_pipa', pipaH(deret(200, -20, 15).map(q => { const t = q * Math.PI / 180; return [.27 * Math.cos(t), .0 + .15 * Math.sin(t), zm + .03]; }), .012, 8), BAJA_GELAP);
  const nosel = deret(190, -10, 11).map(q => { const t = q * Math.PI / 180; return [.27 * Math.cos(t), .15 * Math.sin(t), zm + .047]; });
  K.ulang('pembakar_nosel', bubut([[0, -.012], [.011, -.012], [.013, .002], [.008, .012], [0, .012]], 12), nosel, KUNING);
  K.add('pemantik', gab([silinder(.008, .05, .165, -.2, zm + .035, 'z', 10), silinder(.012, .012, .165, -.2, zm + .016, 'z', 10)]), M('plaster', hex('#eee9dc'), .4));
  K.add('pemantik_ujung', pipaH([[.165, -.2, zm + .058], [.165, -.198, zm + .075], [.15, -.19, zm + .082]], .0028, 6), BAJA);
  // ---------- cerobong di atas mulut (bukan di belakang: di sana ada tutup bagasi) ----------
  const yk = -.265, z0 = .955;
  susun('cerobong', [.105, .05, .05], [0, 1].flatMap(r => [[0, -.075, 0], [0, .075, 0], [-.075, 0, 90], [.075, 0, 90]].map(([x, y, q]) => [[x + (q ? 0 : (r ? .025 : -.025)), yk + y + (q ? (r ? -.025 : .025) : 0), z0 + .03 + r * .054], [0, 0, q]])));
  K.add('adukan_cerobong', kotak(.15, .15, .12, 0, yk, z0 + .04), ADUKAN);
  K.add('cerobong_pipa', `${silinder(.058, .24, 0, yk, 1.16, 'z', 28)} | cut(${silinder(.052, .3, 0, yk, 1.2, 'z', 28)})`, BAJA_GELAP);
  K.add('cerobong_gelang', gab([1.075, 1.262].map(z => `${cincin(.059, .005, 28)} | move(0,${yk},${z})`)), KUNING);
  K.add('cerobong_topi', `${bubut([[0, 1.37], [.03, 1.362], [.1, 1.328], [.1, 1.32], [0, 1.332]], 28)} | move(0,${yk},0)`, BAJA_GELAP);
  K.add('cerobong_tiang', gab([90, 210, 330].map(q => silinder(.004, .09, .05 * Math.cos(q * Math.PI / 180), yk + .05 * Math.sin(q * Math.PI / 180), 1.3, 'z', 6))), BAJA_GELAP);
  // ---------- kotak kontrol di kiri: kenop gas, tombol pemantik, lampu, selang ----------
  const xk = -.525;
  K.add('kotak_kontrol', `${kotak(.17, .12, .22, xk, -.33, zm + .108, .014)}`, CAT('#2f5d73', .4, .3));
  K.add('kontrol_pelat', kotak(.148, .004, .19, xk, -.391, zm + .11, .003), BAJA);
  K.add('kontrol_baut', gab([-1, 1].flatMap(s => [-1, 1].map(u => silinder(.005, .005, xk + s * .063, -.394, zm + .11 + u * .083, 'y', 8)))), BESI);
  K.add('r_kenop_gagang', `cyl(0.03,0.026,segs=24,axis=y) | bevel(sharp,0.003) | add(${kotak(.012, .02, .052, 0, -.018, 0, .003)}) | move(${xk},-0.407,${f(zm + .155)})`, HITAM);
  K.add('kontrol_cincin', `cyl(0.03,0.012,segs=24,axis=y) | move(${xk},-0.394,${f(zm + .06)})`, KUNING);
  K.add('r_tombol_kepala', bubutY([[0, -.004], [.022, -.004], [.022, .014], [.018, .02], [0, .022]], xk, -.396, zm + .06, 22), CAT('#d3221f', .3, .1));
  K.add('kontrol_lampu', bola(.009, .009, .009, xk + .052, -.394, zm + .11), M('skyglass', hex('#ffb347'), .3));
  K.add('selang_gas', pipaH(halus([[-.05, -.05, .372], [-.12, -.13, .385], [-.2, -.29, .4], [-.36, -.34, .4], [-.5, -.335, .45], [-.525, -.33, .5]], 5), .01, 8), KARET);
  K.add('pipa_gas', pipaH(halus([[xk + .08, -.31, zm + .05], [-.4, -.27, zm + .045], [-.35, -.18, zm + .04], [-.3, -.06, zm + .035], [-.25, -.03, zm + .03]], 5), .009, 8), TEMBAGA);
  // ---------- kipas listrik di kanan: rumah bulat, jeruji, baling-baling, motor, corong ke kubah ----------
  const xf = .525, yf = -.33, zf = zm + .145;
  const cin = (r1, r0, h, y) => `${silinder(r1, h, xf, y, zf, 'y', 36)} | cut(${silinder(r0, h + .1, xf, y, zf, 'y', 36)})`;
  K.add('kipas_rumah', cin(.122, .11, .1, yf), CAT('#2f5d73', .4, .3));
  K.add('kipas_bibir', gab([-.052, .052].map(d => `torus(0.117,0.0075,segs=36) | rot(90,0,0) | move(${xf},${f(yf + d)},${f(zf)})`)), BAJA);
  K.add('kipas_jeruji', gab([...[.035, .062, .089].map(r => `torus(${r},0.0025,segs=30) | rot(90,0,0) | move(${xf},${f(yf - .055)},${f(zf)})`), ...[0, 45, 90, 135].map(q => `box(0.23,0.004,0.004) | rot(0,${q},0) | move(${xf},${f(yf - .0565)},${f(zf)})`)]), BAJA);
  K.ulang('r_kipas_bilah', lembar(deret(.018, .1, 7).map(r => deret(-1, 1, 7).map(u => { const w = .02 + .24 * (r - .018), k = .62 - 3 * (r - .018); return [r, u * w * Math.sin(k) - .003 * u * u, u * w * Math.cos(k)]; })), .003), [0, 1, 2, 3, 4].map(() => [xf, yf - .008, zf]), KUNING, [0, 72, 144, 216, 288].map(q => [0, q, 0]));
  K.add('r_kipas_naf', bubutY([[0, -.02], [.022, -.02], [.024, .012], [.014, .026], [0, .029]], xf, yf - .008, zf, 20), HITAM);
  K.add('kipas_motor', `${bubutY([[0, -.12], [.03, -.12], [.042, -.11], [.042, -.03], [.03, -.022], [0, -.022]], xf, yf, zf, 24)}`, BAJA_GELAP);
  K.add('kipas_tiang_motor', gab([30, 150, 270].map(q => `box(0.09,0.006,0.012) | move(0.068,0,0) | rot(0,${q},0) | move(${xf},${f(yf + .032)},${f(zf)})`)), BAJA_GELAP);
  K.add('kipas_kaki', gab([kotak(.15, .1, .012, xf, yf, zm + .005, .003), prismaX([[yf - .04, zm + .008], [yf + .04, zm + .008], [yf + .03, zm + .04], [yf - .03, zm + .04]], xf - .045, xf + .045)]), BAJA_GELAP);
  K.add('kipas_corong', `loft([(0,[${lingkar(24).map(([c, s]) => `(${f(.1 * c)},${f(.1 * s)})`).join(',')}]),(0.05,[${lingkar(24).map(([c, s]) => `(${f(.075 * c)},${f(.075 * s)})`).join(',')}])]) | rot(-90,0,0) | move(${xf},${f(yf + .046)},${f(zf)})`, BAJA_GELAP);
  K.add('kipas_pipa', pipaH(halus([[xf, yf + .09, zf], [xf, yf + .16, zf], [xf - .03, yf + .235, zf], [xf - .11, yf + .275, zf], [xf - .22, yf + .285, zf]], 5), .042, 18), BAJA);
  // ---------- terminal kabel (merah + hitam) di kanan meja, kabel ke kipas dan pemantik ----------
  K.add('terminal_dudukan', kotak(.07, .1, .03, .6, -.06, zm + .014, .006), HITAM);
  [[-.028, CAT('#c22622', .45)], [.028, CAT('#222326', .5)]].forEach(([d, c], i) => {
    K.add(`terminal_${i ? 'hitam' : 'merah'}`, gab([silinder(.013, .014, .6, -.06 + d, zm + .035, 'z', 14)]), c);
    K.add(`terminal_baut_${i}`, silinder(.006, .034, .6, -.06 + d, zm + .055, 'z', 8), KUNING);
  });
  K.add('kabel_kipas', pipaH(halus([[xf, yf + .11, zf - .035], [xf + .03, yf + .14, zf - .09], [.575, -.13, zm + .012], [.59, -.095, zm + .014]], 5), .005, 6), CAT('#c22622', .6));
  K.add('kabel_pemantik', pipaH(halus([[.165, -.21, zm + .012], [.2, -.41, zm + .028], [.36, -.408, zm + .012], [.425, -.36, zm + .01], [.43, -.24, zm + .008], [.5, -.13, zm + .008], [.58, -.045, zm + .01]], 5), .0045, 6), CAT('#e0b32c', .6));
  poros(K, 'kipas', xf, yf - .008, zf, ['z', 0, 6.283]);
  poros(K, 'kenop', xk, -.407, zm + .155, ['z', -1.57, 0]);
  poros(K, 'tombol', xk, -.396, zm + .06, ['pz', -.008, 0]);
  K.titik.pasang = [[0, .467, -2.28, Math.PI, 'letak titik asal oven di mobil-sedan-87-* (lantai bagasi, mulut ke belakang)']];
  K.titik.api = [...nosel.filter((_, i) => i % 2 === 0).map(([x, y, z]) => [+x.toFixed(3), +(z + .012).toFixed(3), +(-y).toFixed(3), 0, 'nosel pembakar']), [0, .72, .37, 0, 'tengah mulut (semburan WHOOMP ke +z)'], [.15, .642, .19, 0, 'percikan pemantik'], [0, 1.31, .265, 0, 'mulut cerobong']];
  K.titik.kabel = [[.6, +(zm + .072).toFixed(3), .088, 0, 'terminal merah'], [.6, +(zm + .072).toFixed(3), .032, 0, 'terminal hitam']];
  K.titik.pegang = [[-.35, .52, .43, 0, 'dorong kiri (tepi meja)'], [.35, .52, .43, 0, 'dorong kanan (tepi meja)'], [xk, zm + .06, .418, 0, 'tombol pemantik']];
  K.titik.berdiri = [[-.4, 0, .95, Math.PI, 'pendorong kiri (di lantai, oven di troli)'], [.4, 0, .95, Math.PI, 'pendorong kanan'], [-1.05, 0, .1, Math.PI / 2, 'pendorong samping']];
  K.titik.kamera = [[.0, .95, 2.1, 0, .82, 0], [-.7, 1.2, 1.6, 0, .75, 0]];
});
function lingkar(n) { return Array.from({ length: n }, (_, i) => [Math.cos(i / n * 2 * Math.PI), Math.sin(i / n * 2 * Math.PI)]); }

/* =====================================================================================================
   TROLI OVEN: kereta dorong berat, dek rol 0,97 m (di atas bibir bagasi 0,94 m)
   ===================================================================================================== */
buat('troli-oven', { nama: 'Troli oven', kelompok: P1, acuan: 'troli bengkel berat dengan dek rol (ukuran perkiraan)', ukuran: [1.18, .95, .97], halus: 28, kotor: .5,
  lukis: { besar: true, px: 1024, lumpur: .35, lepas: 1, bagian: { rangka: { dasar: 'logam', aus: .55 }, papan: { skala: .6 } } } }, K => {
  const CT = CAT('#d3a021', .5, .2), zd = .97, X = .53, Y = .27;
  K.add('rangka_tiang', gab([-1, 1].flatMap(s => [-1, 1].map(u => kotak(.055, .055, .72, s * X, u * Y, .54, .008)))), CT);
  K.add('rangka_dek', gab([...[-1, 1].map(u => kotak(1.16, .05, .07, 0, u * .285, .905, .008)), ...[-1, 1].map(s => kotak(.05, .53, .07, s * .565, 0, .905, .008))]), CT);
  K.add('rangka_bawah', gab([...[-1, 1].map(u => kotak(1.06, .04, .05, 0, u * Y, .27, .006)), ...[-1, 1].map(s => kotak(.04, .54, .05, s * X, 0, .27, .006))]), CT);
  K.add('rangka_silang', gab([-1, 1].map(s => pipaH([[s * X, -.24, .31], [s * X, .24, .85]], .014, 10))), CT);
  K.add('rangka_siku', gab([-1, 1].flatMap(s => [-1, 1].map(u => prismaY([[s * .505, .87], [s * .505, .72], [s * .36, .87]].sort((a, b) => 0), u * Y - .006, u * Y + .006)))), BAJA_GELAP);
  K.ulang('papan', `box(1.02,0.094,0.022) | bevel(sharp,0.004)`, deret(-.205, .205, 5).map(y => [0, y, .307]), M('planks', hex('#9a6b3d'), .85));
  // rol dek
  K.ulang('rol', silinder(.026, 1.07, 0, 0, 0, 'x', 18), deret(-.215, .215, 6).map(y => [0, y, zd - .026]), BAJA);
  K.ulang('rol_poros', silinder(.009, 1.16, 0, 0, 0, 'x', 8), deret(-.215, .215, 6).map(y => [0, y, zd - .026]), BAJA_GELAP);
  // pegangan dorong di −y (sisi yang sama dengan mulut oven)
  K.add('rangka_pegangan', pipaH([[-.53, -.28, .62], [-.53, -.46, .72], [-.53, -.545, .8], [-.51, -.57, .84], [-.47, -.58, .855], [.47, -.58, .855], [.51, -.57, .84], [.53, -.545, .8], [.53, -.46, .72], [.53, -.28, .62]], .0165, 14), CT);
  K.add('karet_pegangan', gab([-1, 1].map(s => silinder(.0215, .22, s * .24, -.58, .855, 'x', 16))), KARET);
  K.ulang('baut_dek', `${baut(.011, .009)} | rot(90,0,0)`, [-1, 1].flatMap(s => [.5, .4].map(x => [s * x, -.314, .905])), BAJA);
  // roda: garpu + roda karet
  [[-1, -1, 'fl'], [1, -1, 'fr'], [-1, 1, 'rl'], [1, 1, 'rr']].forEach(([s, u, id]) => {
    const x = s * X, y = u * Y, R = .08;
    K.add(`garpu_${id}`, gab([silinder(.034, .02, x, y, .172, 'z', 18), ...[-1, 1].map(k => prismaX([[y - .026, .166], [y + .026, .166], [y + .02, .07], [y - .02, .07]], x + k * .03 - .0025, x + k * .03 + .0025)), kotak(.065, .06, .006, x, y, .163, .001)]), BAJA);
    K.add(`r_${id}_ban`, `cyl(${R},0.038,segs=28,axis=x) | bevel(sharp,0.007) | move(${f(x)},${f(y)},${R})`, KARET);
    K.add(`r_${id}_pelek`, `cyl(0.046,0.044,segs=22,axis=x) | bevel(sharp,0.004) | cut(${gab(deret(0, 288, 5).map(q => `cyl(0.009,0.1,segs=10,axis=x) | move(0,0.028,0) | rot(${q},0,0)`))}) | move(${f(x)},${f(y)},${R})`, CAT('#b8bcbe', .5, .3));
    K.add(`poros_${id}`, silinder(.008, .076, x, y, R, 'x', 10), BAJA_GELAP);
    poros(K, id, x, y, R, ['x', 0, 6.283]);
  });
  K.titik.muatan = [[0, zd, 0, 0, 'letak titik asal oven di atas rol']];
  K.titik.pegang = [[-.24, .855, .58, 0, 'pegangan kiri'], [.24, .855, .58, 0, 'pegangan kanan']];
  K.titik.berdiri = [[-.35, 0, 1.0, Math.PI, 'pendorong kiri'], [.35, 0, 1.0, Math.PI, 'pendorong kanan']];
  K.titik.pasang = [[0, 0, -3.06, Math.PI, 'troli merapat ke buntut mobil-sedan-87-* (mulut oven ke belakang)']];
});

/* =====================================================================================================
   KARPET JAMURAN: karpet lantai mobil tergulung separuh, lembap, berlumut, berjamur; ada potongan pizza membatu
   ===================================================================================================== */
buat('karpet-jamuran', { nama: 'Karpet jamuran', kelompok: P1, acuan: 'karpet lantai mobil tua (perkiraan)', ukuran: [1.07, .83, .42], halus: 45, kotor: .6,
  lukis: { besar: true, px: 2048, lumpur: .2, bagian: { karpet: { pola: 'bulu' }, lumut: { pola: 'bulu' }, keju: { pola: 'roti' }, topi: { pola: 'polos' }, batang: { pola: 'polos' }, bintik: { pola: 'polos' }, noda: { pola: 'polos' } } } }, K => {
  // garis tengah penampang (y, z): lidah di lantai dari depan → naik jadi gulungan tiga putaran
  const zc = .172, G = [];
  deret(-.62, -.02, 16).forEach(y => G.push([y, .012 + .09 * Math.max(0, (-.5 - y) / .12) ** 2 * .6 + .012 * (1 + Math.sin(y * 17)) * Math.min(1, (y + .62) * 3) * Math.min(1, -y * 5 + .1)]));
  const putar = 2.7, nS = 78;
  for (let i = 1; i <= nS; i++) { const u = i / nS, a = -Math.PI / 2 + u * putar * 2 * Math.PI, r = .16 - .118 * u; G.push([r * Math.cos(a), zc + r * Math.sin(a)]); }
  const nX = 19, tepi = s => .5 + .012 * Math.sin(s * .35) + .009 * Math.sin(s * 1.1 + 1);
  const di = (i, u) => {   // u = −1..1 melintang
    const [y, z] = G[i], x = u * tepi(i + (u > 0 ? 40 : 0)), lantai = i < 16;
    const k = lantai ? 1 : 1 + .035 * Math.sin(x * 9 + 1) * (i < 60 ? 1 : .3);
    const geser = .012 * Math.sin(x * 5 + .6);
    return lantai ? [x, y + .025 * Math.sin(x * 6) * (i < 4 ? 1 : .3), z + .01 * Math.abs(Math.sin(x * 8 + i * .5)) * (i / 16) * (1 - i / 16) * 3] : [x, y * k + geser, zc + (z - zc) * k];
  };
  K.add('karpet', lembar(G.map((_, i) => deret(-1, 1, nX).map(u => di(i, u))), .014), M('canvas', hex('#7a4a3c'), .98));
  // permukaan atas di titik (i, u) + normal keluar gulungan
  const atas = (i, u) => { const p = di(i, u), q = di(i + 1, u), w = di(i, u + .03), a = q.map((v, j) => v - p[j]), b = w.map((v, j) => v - p[j]);
    let n = [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; const l = Math.hypot(...n); n = n.map(v => v / l); if (i < 16 ? n[2] < 0 : (n[1] * p[1] + n[2] * (p[2] - zc)) < 0) n = n.map(v => -v); return { p, n }; };
  // baris gulungan yang kelihatan dari luar: putaran pertama = 16..16+nS/putar
  const luar = q => Math.round(16 + (q / 360) * nS / putar);   // q = derajat dari bawah, berlawanan jarum jam (90 = belakang, 180 = puncak, 270 = depan)
  const duduk = (i, u, d) => { const { p, n } = atas(i, u); return p.map((v, j) => v + n[j] * d); };
  // noda lembap gelap dan lumut (gundukan berbulu)
  const LUMUT = [[luar(178), -.62, .1, .075], [luar(205), -.38, .07, .05], [luar(150), .1, .085, .06], [luar(238), .45, .09, .07], [luar(190), .72, .075, .06], [luar(262), -.75, .06, .05], [9, .3, .085, .07], [6, -.55, .075, .06], [12, -.1, .05, .04], [luar(120), -.3, .08, .06]];
  /** tambalan yang mengikuti lengkung karpet: pusat (i, u), setengah ukuran a (melintang) × b (sepanjang gulungan) meter, menggembung setinggi t */
  const sela = (i, u) => { const k = Math.floor(i), w = i - k, A = atas(k, u), B = atas(k + 1, u); return { p: A.p.map((v, j) => v + (B.p[j] - v) * w), n: A.n.map((v, j) => v + (B.n[j] - v) * w) }; };
  const tambal = ([i, u, a, b], k, t, naik, tebal) => lembar(deret(-1, 1, 15).map(q => deret(-1, 1, 15).map(v => {
    const c = v * Math.sqrt(1 - q * q / 2), d = q * Math.sqrt(1 - v * v / 2), o = Math.atan2(d, c), r = Math.min(1, Math.hypot(c, d));   // kisi persegi → cakram
    const m = 1 + .16 * Math.sin(o * 3 + k) + .1 * Math.sin(o * 5 + 2 * k), { p, n } = sela(i + d * b * m / .036, u + c * a * m / .5);
    const h = naik + t * (1 - r ** 3) * (.75 + .5 * acak(Math.round((v + 1) * 7) + 31 * Math.round((q + 1) * 7), k)) - .006 * r ** 6;
    return p.map((x, j) => x + n[j] * h);
  })), tebal);
  LUMUT.forEach((L, k) => K.add('lumut', tambal(L, k, .013, .009, .006), M('canvas', hex(['#6f8a35', '#587530', '#87983f'][k % 3]), .98)));
  [[luar(170), .42, .1, .07], [luar(218), .04, .1, .06], [7.5, -.18, .12, .09], [luar(250), -.45, .08, .05], [5, .62, .1, .07]].forEach((L, k) => K.add('noda', tambal(L, k + 20, .0006, .0098, .003), M('paint', hex(k % 2 ? '#3f2d22' : '#4c4a2a'), .35)));
  // jamur: batang + topi, tiga bentuk, berkelompok
  const JAMUR = { a: { batang: bubut([[0, -.012], [.0095, -.012], [.0075, .02], [.0065, .05], [0, .05]], 12), topi: bubut([[0, .04], [.02, .042], [.036, .046], [.04, .053], [.036, .066], [.024, .078], [.01, .083], [0, .084]], 22) },
    b: { batang: bubut([[0, -.012], [.0065, -.012], [.005, .03], [.0045, .075], [0, .075]], 10), topi: bubut([[0, .066], [.014, .063], [.021, .06], [.0225, .066], [.018, .084], [.009, .097], [0, .1]], 18) },
    c: { batang: bubut([[0, -.012], [.013, -.012], [.012, .03], [.01, .036], [0, .036]], 12), topi: bubut([[0, .026], [.03, .029], [.052, .036], [.058, .043], [.05, .052], [.03, .058], [0, .06]], 24) } };
  const TANAM = [['c', luar(184), -.52], ['a', luar(176), -.44], ['b', luar(196), -.6], ['b', luar(190), -.36], ['a', luar(204), -.7], ['a', luar(182), .1], ['b', luar(170), .18], ['b', luar(192), .02], ['c', luar(215), .52], ['a', luar(228), .62], ['b', luar(206), .66], ['b', luar(222), .4], ['a', luar(186), .8],
    ['a', 9, .34], ['b', 8, .24], ['b', 10, .44], ['c', 6, -.6], ['a', 7, -.47], ['b', 5, -.7], ['b', luar(256), -.2], ['a', luar(248), -.12]];
  const WARNA = { a: ['#d98a3d', 'jingga'], b: ['#d8c79c', 'krem'], c: ['#b23a2c', 'merah'] };
  Object.entries(JAMUR).forEach(([j, J]) => {
    const L = TANAM.filter(q => q[0] === j), T = L.map(([, i, u]) => duduk(i, u, .004)), R = L.map(([, i, u], k) => { const { n } = atas(i, u), m = [n[0] + .3 * (acak(k, j.charCodeAt(0)) - .5), n[1] + .25 * (acak(k, 7) - .5), n[2] + .35]; return searah(m); });
    K.ulang(`batang_${j}`, J.batang, T, M('plaster', hex('#e6dcc3'), .8), R);
    K.ulang(`topi_${j}`, J.topi, T, M('paint', hex(WARNA[j][0]), .45), R);
    if (j === 'c') K.ulang('bintik', gab([[0, 0, .06, .008], ...deret(20, 308, 5).map((q, k) => [.03 * Math.cos(q * Math.PI / 180), .03 * Math.sin(q * Math.PI / 180), .0575, .006 + .002 * (k % 2)])].map(([x, y, z, r]) => `sphere(1,segs=10) | scale${P(r, r, r * .4)} | move${P(x, y, z)}`)), T, M('plaster', hex('#f3ecd9'), .7), R);
  });
  // potongan pizza membatu di lidah karpet
  { const x0 = .02, y0 = -.36, z0 = .046, a = 24;
    const put = q => `${q} | rot(3,-4,${a}) | move(${x0},${y0},${z0})`;
    K.add('keju', put(`${prismaZ([[-.078, .09], [.078, .09], [.052, .0], [.012, -.115], [0, -.125], [-.012, -.115], [-.05, .0]], -.007, .008)} | bevel(sharp,0.004)`), M('leather', hex('#c9963f'), .7));
    K.add('kulit_pizza', put(pipaH(halus([[-.088, .088, .006], [-.05, .102, .009], [0, .106, .01], [.05, .102, .009], [.088, .088, .006]], 4), .0165, 12)), M('leather', hex('#a86b32'), .8));
    K.add('peperoni', put(gab([[-.032, .056], [.036, .05], [.0, .0], [.004, -.062]].map(([x, y]) => `cyl(0.0185,0.007,segs=18) | bevel(sharp,0.002) | move(${x},${y},0.0095)`))), M('paint', hex('#8f2b20'), .5));
    K.add('lumut_pizza', put(gab([[-.03, .012, .017], [.026, .012, .013], [.016, -.03, .01]].map(([x, y, r]) => `sphere(1,segs=12) | scale${P(r, r * .8, .008)} | move(${x},${y},0.008)`))), M('canvas', hex('#7f9c86'), .98)); }
  K.titik.pegang = [[-.42, .17, 0, 0, 'ujung kiri gulungan (dipeluk)'], [.42, .17, 0, 0, 'ujung kanan gulungan']];
  K.titik.kamera = [[-.9, .95, 1.25, 0, .15, .15]];
});

/* =====================================================================================================
   KERTAS: struk kuning "Sal's Pizza" dan surat peringatan. Tulisan dan cap = lapisan hias (FORMA_HIAS di motion/kit/forma.js), bidangnya di DATA.titik.hias
   ===================================================================================================== */
/** kertas tipis: w × h, mulai dari z0; lekuk(u, v) = geser y; gerigi = tepi sobek */
const kertas = (w, z0, h, t, nx, nz, lekuk, gerigi = 0) => lembar(deret(0, 1, nz).map(v => deret(0, 1, nx).map((u, i) => {
  const g = gerigi * ((i % 2) - .5) * (v < .001 ? 1 : v > .999 ? -1 : 0);
  return [(u - .5) * w, lekuk(u, v), z0 + h * v + g];
})), t);
buat('genggam-struk-kuning', { nama: 'Struk kuning', kelompok: P1, acuan: 'struk kasir 80 × 200 mm, dibesarkan', ukuran: [.105, .04, .26], halus: 50, kotor: .2, lukis: { px: 512, bagian: { kertas: { pola: 'kertas', tua: .55 } } } }, K => {
  K.add('kertas', kertas(.105, -.04, .26, .0013, 29, 40, (u, v) => .012 * (2 * u - 1) ** 2 - .02 * Math.max(0, (v - .72) / .28) ** 2 - .009 * Math.max(0, (.12 - v) / .12) ** 2 + .0022 * Math.sin(v * 23 + u * 5) + .0035 * Math.exp(-(((v - .52) / .012) ** 2)), .006), M('paper', hex('#f2cf45'), .85));
  K.titik.pegang = [[0, 0, 0, 0, 'jepit di pinggir bawah']];
  K.titik.hias = [[0, .098, 0, 0, 'bidang tulisan 0,095 × 0,215 m, muka depan (FORMA_HIAS di motion/kit/forma.js)']];
});
buat('genggam-surat-peringatan', { nama: 'Surat peringatan', kelompok: P1, acuan: 'kertas surat 216 × 279 mm, dibesarkan sedikit', ukuran: [.23, .03, .31], halus: 50, kotor: .1, lukis: { px: 512, bagian: { kertas: { pola: 'kertas', tua: .12 } } } }, K => {
  const lipat = v => { const s = v * 3, a = Math.floor(Math.min(s, 2.999)), t = s - a; return .009 * (a % 2 ? 1 - t : t) * (a === 2 ? .7 : 1); };   // bekas lipatan tiga
  K.add('kertas', kertas(.23, -.045, .31, .0014, 19, 43, (u, v) => lipat(v) + .008 * (2 * u - 1) ** 2 - .03 * Math.max(0, (u + v - 1.72) / .28) ** 2 + .002 * Math.sin(u * 9 + v * 6)), M('paper', hex('#f4f1e6'), .85));
  K.titik.pegang = [[0, 0, 0, 0, 'jepit di pinggir bawah'], [-.1, .11, 0, 0, 'pinggir kiri (dua tangan)'], [.1, .11, 0, 0, 'pinggir kanan (dua tangan)']];
  K.titik.hias = [[0, .11, 0, 0, 'bidang tulisan dan cap 0,21 × 0,28 m, muka depan (FORMA_HIAS di motion/kit/forma.js)']];
});

/* =====================================================================================================
   KUNCI PAS (ujung terbuka + ujung ring), panjang ±0,28 m
   ===================================================================================================== */
buat('genggam-kunci-pas', { nama: 'Kunci pas', kelompok: P1, acuan: 'kunci kombinasi 24 mm, dibesarkan ke 310 mm', ukuran: [.0135, .066, .31], halus: 40, kotor: .3, lukis: { px: 512, bagian: { badan: { arah: 'z', karat: .12 } } } }, K => {
  const pelat = (p, t) => `extrude2d([${p.map(q => P(...q)).join(',')}], z0=${f(-t / 2)}, z1=${f(t / 2)}) | rot(90,0,90)`;   // profil (y, z), tebal di x
  const gagang = halus([[-.0115, -.115], [-.0085, -.09], [-.0085, .07], [-.014, .1], [.014, .1], [.0085, .07], [.0085, -.09], [.0115, -.115]], 5, true);
  const kepala = halus([[-.02, .088], [-.032, .108], [-.0325, .13], [-.026, .152], [-.016, .16], [.016, .16], [.026, .152], [.0325, .13], [.032, .108], [.02, .088], [0, .08]], 5, true);
  const celah = `${kotak(.05, .0265, .06, 0, 0, .03, 0)} | add(cyl(0.01325,0.05,segs=24,axis=x)) | rot(15,0,0) | move(0,0,0.126)`;
  const ring = `cyl(0.0245,0.0135,segs=36,axis=x) | bevel(sharp,0.0025) | move(0,0,-0.128)`;
  const lubang = `${gab([0, 30].map(q => `cyl(0.0158,0.06,segs=6,axis=x) | rot(${q},0,0)`))} | move(0,0,-0.128)`;
  K.add('badan', `${pelat(gagang, .0085)} | bevel(sharp,0.002) | add(${pelat(kepala, .0125)} | bevel(sharp,0.0025)) | add(${ring}) | cut(${celah}) | cut(${lubang}) | cut(${gab([-1, 1].map(s => `box(0.004,0.0075,0.15) | bevel(sharp,0.0008) | move(${f(s * .0045)},0,-0.012)`))})`, BAJA);
  K.titik.pegang = [[0, 0, 0, 0, 'tengah gagang']];
});

/* =====================================================================================================
   JEPIT AKI: dipegang Dex waktu menyambung kabel pemantik dan kipas ke aki. Kabel panjang digambar di engine dari titik.kabel
   ===================================================================================================== */
for (const [warna, hexa] of [['merah', '#c4231f'], ['hitam', '#26272a']]) buat(`genggam-jepit-aki-${warna}`, { nama: `Jepit aki ${warna}`, kelompok: P1, acuan: 'jepit kabel jumper, panjang 160 mm', ukuran: [.04, .07, .24], halus: 40, kotor: .2, lukis: { px: 512, lepas: 1 } }, K => {
  const PLASTIK = M('rubber', hex(hexa), .55), zp = .035;
  // separuh jepit: s = +1 (tetap, sisi −y) / −1 (bergerak); profil (y, z) dari gagang bawah lewat poros ke rahang
  const pelat = (p, x0, x1) => prismaX(p, x0, x1);
  const rahang = s => halus([[-.021, -.068], [-.0215, -.03], [-.013, .012], [-.004, .038], [-.0115, .06], [-.019, .078], [-.011, .098], [-.0015, .103], [-.0015, .094], [-.008, .088], [-.0095, .076], [-.004, .06], [.0045, .044], [.006, .03], [-.004, .008], [-.0135, -.03], [-.0145, -.068]], 3, true).map(([y, z]) => [s * y, z]);
  [[1, 'badan'], [-1, 'r_rahang']].forEach(([s, n]) => {
    const w = s > 0 ? .0135 : .0105;
    K.add(`${n}_logam`, gab([-1, 1].map(k => pelat(rahang(s), k * w - .0014, k * w + .0014)).concat([kotak(2 * w, .003, .02, 0, -s * .0165, .078), kotak(2 * w, .003, .05, 0, -s * .0185, -.045)])), TEMBAGA);
    K.add(`${n}_gigi`, gab(deret(.066, .098, 6).map(z => `box(${f(2 * w)},0.005,0.003) | rot(45,0,0) | move(0,${f(-s * (.0065 - Math.abs(z - .098) * .02))},${f(z)})`)), TEMBAGA);
    K.add(`${n}_gagang`, `loft([${[[-.078, .009, .006], [-.072, .015, .0085], [-.045, .017, .0095], [-.015, .0165, .009], [.004, .0155, .007]].map(([z, a, b], i) => { const y0 = -s * [.0205, .0205, .021, .018, .012][i]; return `(${z},[${lingkar(20).map(([c, q]) => P(a * Math.sign(c) * Math.abs(c) ** .6, y0 + b * Math.sign(q) * Math.abs(q) ** .7)).join(',')}])`; }).join(',')}])`, PLASTIK);
  });
  K.add('poros_pasak', silinder(.0042, .036, 0, 0, zp, 'x', 14), KROM);
  K.add('pegas', gab([-1, 0, 1].map(k => `torus(0.0085,0.0018,segs=16) | rot(0,90,0) | move(${f(k * .0042)},0,${zp - .004})`)), BAJA);
  K.add('kabel_pangkal', pipaH(halus([[0, -.0205, -.07], [0, -.021, -.09], [0, -.026, -.112], [0, -.034, -.13]], 5), .0052, 10), PLASTIK);
  poros(K, 'rahang', 0, 0, zp, ['x', -.42, 0]);
  K.titik.pegang = [[0, 0, 0, 0, 'gagang (ibu jari di atas)']];
  K.titik.kabel = [[0, -.13, .034, 0, 'pangkal kabel; sambung selang kabel di engine']];
  K.titik.jepit = [[0, .1, 0, 0, 'ujung rahang, ditempel ke kutub aki']];
});

/* =====================================================================================================
   PENYEDOT DEBU BENGKEL (basah-kering), untuk "lantai disedot"
   ===================================================================================================== */
buat('penyedot-debu', { nama: 'Penyedot debu bengkel', kelompok: P1, acuan: 'penyedot debu bengkel 30 liter (tanpa merek)', ukuran: [.47, 1.26, .95], halus: 32, kotor: .5,
  lukis: { besar: true, px: 1024, lumpur: .3, lepas: 1, bagian: { tong: { aus: .3 }, selang: { pola: 'polimer' } } } }, K => {
  const BIRU = CAT('#2c6a88', .45, .1), GELAP = M('rubber', hex('#27292c'), .6);
  K.add('tong', bubut([[0, .1], [.17, .1], [.185, .115], [.195, .3], [.2, .46], [0, .46]], 36), BAJA);
  K.add('tong_gelang', gab([.2, .33].map(z => `${cincin(.1885 + (z - .2) * .06, .0045, 36)} | move(0,0,${z})`)), BAJA_GELAP);
  K.add('tutup_bibir', bubut([[0, .45], [.212, .45], [.216, .458], [.216, .484], [.208, .494], [0, .494]], 36), GELAP);
  K.add('kepala_motor', bubut([[0, .485], [.196, .485], [.194, .53], [.17, .585], [.135, .612], [.128, .616], [0, .616]], 36), BIRU);
  K.add('kepala_tutup', bubut([[0, .61], [.118, .61], [.118, .64], [.1, .66], [0, .667]], 32), GELAP);
  K.ulang('kisi_udara', kotak(.03, .012, .006, 0, 0, 0), deret(0, 345, 24).map(q => [.1335 * Math.cos(q * Math.PI / 180), .1335 * Math.sin(q * Math.PI / 180), .612]), HITAM, deret(0, 345, 24).map(q => [0, 0, q]));
  K.add('pegangan', pipaH(halus([[-.1, 0, .64], [-.1, 0, .69], [-.075, 0, .715], [.075, 0, .715], [.1, 0, .69], [.1, 0, .64]], 4), .013, 12), GELAP);
  K.add('saklar', kotak(.045, .02, .022, .0, -.166, .59, .004, [40, 0, 0]), CAT('#c4231f', .4));
  DUA.forEach(([s, sd]) => { K.add(`kait_${sd}`, gab([kotak(.02, .05, .09, s * .216, 0, .455, .005), kotak(.012, .036, .03, s * .228, 0, .492, .004)]), GELAP); });
  // kaki roda
  K.add('alas', `${bubut([[0, .085], [.2, .085], [.205, .1], [.2, .118], [0, .118]], 36)} | add(${gab([45, 135, 225, 315].map(q => `box(0.12,0.07,0.03) | bevel(sharp,0.008) | move(0.2,0,0.098) | rot(0,0,${q})`))})`, GELAP);
  [[225, 'fl'], [315, 'fr'], [135, 'rl'], [45, 'rr']].forEach(([q, id]) => {
    const x = .225 * Math.cos(q * Math.PI / 180), y = .225 * Math.sin(q * Math.PI / 180);
    K.add(`r_${id}_garpu`, gab([silinder(.012, .03, x, y, .076, 'z', 12), kotak(.034, .03, .006, x, y + .006, .066, .001), ...[-1, 1].map(k => kotak(.004, .022, .045, x + k * .016, y + .012, .046, .001))]), BAJA);
    K.add(`r_${id}_ban`, `cyl(0.03,0.022,segs=20,axis=x) | bevel(sharp,0.004) | move(${f(x)},${f(y + .014)},0.03)`, KARET);
    poros(K, id, x, y, .066, ['y', -3.14, 3.14]);
  });
  // selang beralur dari lubang tong ke gagang, lalu pipa dan kepala hisap di lantai
  const JALUR = halus([[0, -.19, .36], [0, -.27, .36], [.06, -.36, .4], [.17, -.4, .52], [.2, -.36, .7], [.14, -.33, .86], [.05, -.4, .925], [0, -.49, .9]], 9);
  K.add('lubang_hisap', `${silinder(.034, .05, 0, -.2, .36, 'y', 20)} | add(${silinder(.045, .014, 0, -.19, .36, 'y', 20)})`, GELAP);
  K.add('selang', pipaH(JALUR, .0185, 12), GELAP);
  { const L = [], R = []; let sisa = 0; for (let i = 1; i < JALUR.length; i++) { const a = JALUR[i - 1], d = JALUR[i].map((v, j) => v - a[j]), h = Math.hypot(...d); while (sisa < h) { L.push(a.map((v, j) => v + d[j] * sisa / h)); R.push(searah(d)); sisa += .0135; } sisa -= h; } K.ulang('selang_alur', cincin(.0195, .0038, 14), L.slice(1, -1), M('rubber', hex('#3b3f44'), .55), R.slice(1, -1)); }
  const p0 = [0, -.47, .915], p1 = [0, -.98, .075];
  const di = u => p0.map((v, j) => v + (p1[j] - v) * u);
  K.add('pipa_hisap', pipaH([di(.13), di(1)], .0165, 16), BAJA);
  K.add('pipa_gagang', `${pipaH([di(-.02), di(.2)], .0215, 14)} | add(${pipaH([di(.52), di(.57)], .0205, 14)})`, GELAP);
  K.add('kepala_hisap', `${prismaX([[-1.045, .012], [-1.04, .045], [-1.0, .066], [-.955, .07], [-.93, .05], [-.925, .012]], -.15, .15)} | bevel(sharp,0.006)`, GELAP);
  K.add('kepala_sikat', gab([-1.036, -.936].map(y => kotak(.28, .008, .012, 0, y, .006, .001))), HITAM);
  K.titik.pegang = [[...[di(.09)].map(([x, y, z]) => [x, +z.toFixed(3), +(-y).toFixed(3)])[0], 0, 'gagang pipa hisap'], [0, .715, 0, 0, 'pegangan atas tong']];
  K.titik.berdiri = [[.35, 0, .45, 0, 'pemakai, di samping pipa']];
});

if (import.meta.url === `file://${process.argv[1]}`) tulisCerita('kit-pizza-p1.mjs', ASET);
