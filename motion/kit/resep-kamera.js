/* ============ [kit] RESEP KAMERA: sudut khas 039–053 jadi fungsi siap pakai (seri Opa Jenderal) ============
   Diambil dari BIDIKAN di scene.ed episode yang disetujui (asal tiap resep ditulis di `asal`, nilainya di katalog). Status: DISETUJUI user (27 Des 2026): jangan ubah angka resep tanpa izin user; resep baru boleh ditambah.
   Aturan tetap berlaku (motion/PANDUAN.md §6, motion/SUDUT.md): satu sudut khas paling banyak 3 adegan per episode, dan paling sedikit setengah adegan S = 2.
   Resep ini memberi LETAK kamera; yang membuatnya mengagetkan tetap benda ceritanya sendiri (apa yang lewat, apa yang ada di depan lensa).
   Pasang di mana saja sebelum BIDIKAN (tidak butuh kit lain):  penanda KIT resep-kamera
     [t0, RK.mataPilot({a: t0, b: t1, benda: () => PSW})]               satu entri BIDIKAN; hasilnya t → {p, s, fov, goyang, bebas, miring} untuk bidikanDari
     benda: fungsi t → Object3D (atau Matrix4, atau 16 angka matrixWorld). Titik lokal dalam meter, +z = depan benda, +y = atas (aturan aset Forma).
     jalur: fungsi w → [x, y, z] (atau Vector3) letak benda di jam dunia. jam: fungsi t → w (mis. JW dari jamLambat), bawaan w = t.
     titik boleh [x, y, z], Vector3, atau fungsi t → salah satunya. a, b = detik awal dan akhir adegan (gerak kamera dihitung dari u = (t - a) / (b - a)).
     Enam resep terakhir (panggulIkut, panggulZoom, cctv, aksiMenempel, wawancara, drone) dari 014, disetujui user 30 Des 2026; cara pakainya di episodes/014-pizza-car-p4/KAMERA.md. BIDIK harus meneruskan `miring`, dan kit layar-acara (LA) membaca `buram`, `lensa`, `latar`.
     RK.daftar()  → nama resep;  RK.R[nama].nama / .ket / .asal   keterangan.  Lembar pratinjau: motion/resep/lembar.jpg (motion/resep/pratinjau.sh).
   node motion/kit/resep-kamera.js uji   → cek angka semua resep (tanpa browser) */
(root => {
  const PI = Math.PI, jepit = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), halus = u => { u = jepit(u); return u * u * (3 - 2 * u); }, lerp = (a, b, u) => a + (b - a) * u;
  const ar = v => Array.isArray(v) ? v : v && v.isVector3 ? [v.x, v.y, v.z] : v, tb = (a, b) => a.map((x, i) => x + b[i]), kr = (a, b) => a.map((x, i) => x - b[i]), kl = (a, s) => a.map(x => x * s);
  const cp = (a, b, u) => a.map((x, i) => lerp(x, b[i], u)), pj = a => Math.hypot(...a), sat = a => { const l = pj(a) || 1; return kl(a, 1 / l); }, silang = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nilai = (x, t) => ar(typeof x === 'function' ? x(t) : x);
  const matriks = (benda, t) => { let o = typeof benda === 'function' ? benda(t) : benda; if (o && o.isObject3D) { o.updateMatrixWorld(true); o = o.matrixWorld; } return o && o.elements ? o.elements : o; };
  const ke = (e, v) => [e[0] * v[0] + e[4] * v[1] + e[8] * v[2] + e[12], e[1] * v[0] + e[5] * v[1] + e[9] * v[2] + e[13], e[2] * v[0] + e[6] * v[1] + e[10] * v[2] + e[14]];
  const arahK = (e, v) => sat([e[0] * v[0] + e[4] * v[1] + e[8] * v[2], e[1] * v[0] + e[5] * v[1] + e[9] * v[2], e[2] * v[0] + e[6] * v[1] + e[10] * v[2]]);
  const guling = e => Math.atan2(e[1], e[5]);   // kemiringan benda di sumbu depannya (sayap turun = +)
  const uu = (o, t) => (o.b > o.a ? (t - o.a) / (o.b - o.a) : 0);
  const fovU = (f, u) => Array.isArray(f) ? lerp(f[0], f[1], u) : f;
  const arahJalur = (f, w, h = .04) => { const a = ar(f(w - h)), b = ar(f(w + h)); return sat(kr(b, a)); };
  const samping = d => { const s = silang(d, [0, 1, 0]); return pj(s) < 1e-4 ? [1, 0, 0] : sat(s); };   // kanan benda kalau menghadap d
  const jadi = (p, s, fov, o, tambah = {}) => Object.assign({p, s, fov, goyang: o.goyang ?? .01, bebas: 1}, tambah);

  // ---- alat bersama enam resep reality show (014). Semua dari t: detik yang sama = gambar yang sama ----
  const gy = (t, n) => (Math.sin(t * 2.1 + n * 1.7) + .6 * Math.sin(t * 3.7 + n * 4.1) + .35 * Math.sin(t * 6.3 + n * 2.3) + .15 * Math.sin(t * 11.9 + n * 5.9)) / 2.1;   // goyang tangan -1..1: ayun pelan + getar kecil
  const pegas = (x, hz = 1.6, redam = 3.2) => x <= 0 ? 0 : 1 - Math.exp(-redam * x) * (Math.cos(2 * PI * hz * x) + redam / (2 * PI * hz) * Math.sin(2 * PI * hz * x));   // 0 → 1, kelewatan sedikit, lalu tenang
  const tinggal = (f, t, telat, n = 8) => { let q = [0, 0, 0]; for (let i = 0; i < n; i++) q = tb(q, ar(f(t - telat * 2 * (i + .5) / n))); return kl(q, 1 / n); };   // letak rata-rata sesaat yang lalu: mulai dan berhentinya ikut halus
  const spl = (K, x) => { const n = K.length - 1; if (x <= 0) return tb(K[0], kl(kr(K[1], K[0]), x)); if (x >= n) return tb(K[n], kl(kr(K[n], K[n - 1]), x - n)); const i = Math.min(n - 1, Math.floor(x)), u = x - i, A = K[Math.max(0, i - 1)], B = K[i], C = K[i + 1], D = K[Math.min(n, i + 2)];
    return B.map((b, j) => b + .5 * u * (C[j] - A[j] + u * (2 * A[j] - 5 * b + 4 * C[j] - D[j] + u * (3 * (b - C[j]) + D[j] - A[j])))); };
  const rata = K => { const n = (K.length - 1) * 40, L = [0]; let q = spl(K, 0); for (let i = 1; i <= n; i++) { const r = spl(K, i / 40); L.push(L[i - 1] + pj(kr(r, q))); q = r; } const P = L[n] || 1; return u => { if (u <= 0 || u >= 1) return (K.length - 1) * u; const c = u * P; let i = 1; while (L[i] < c) i++; return (i - 1 + (c - L[i - 1]) / ((L[i] - L[i - 1]) || 1)) / 40; }; };   // laju rata sepanjang jalur
  const punuk = x => x <= 0 || x >= 1 ? 0 : Math.sin(PI * x) ** 2;
  const R = {
    // ---------- di dalam dan menempel di pesawat ----------
    mataPilot: { nama: 'Dari mata pilot', ket: 'Kamera di mata pilot menghadap kaca depan, panel dan bingkai kanopi di layar, cakrawala ikut miring saat pesawat berbelok', asal: '052 hook, serbu3, tebing',
      f: o => t => { const e = matriks(o.benda, t), u = halus(uu(o, t)), m = cp(o.mata ?? [0, 2.95, -.83], o.mata2 ?? tb(o.mata ?? [0, 2.95, -.83], [0, .03, .07]), u), l = cp(o.lihat ?? [0, 3.075, .07], o.lihat2 ?? tb(o.lihat ?? [0, 3.075, .07], [0, .02, 0]), u);
        return jadi(ke(e, m), ke(e, l), fovU(o.fov ?? [72, 66], u), Object.assign({goyang: .016}, o), {miring: (o.miring ?? 1.2) * guling(e)}); } },
    cerminKokpit: { nama: 'Lawan di cermin kokpit', ket: 'Kamera dekat sekali ke cermin di bingkai kanopi; yang terlihat di cermin adalah pengejar di belakang. Cermin pantul dipasang di episode', asal: '052 cermin',
      f: o => t => { const e = matriks(o.benda, t), u = halus(uu(o, t)), m = cp(o.mata ?? [.13, 3.05, -.53], o.mata2 ?? [.06, 3.11, -.37], u), l = cp(o.cermin ?? [.003, 3.175, -.13], o.cermin2 ?? [.001, 3.183, -.13], u);
        return jadi(ke(e, m), ke(e, l), fovU(o.fov ?? [54, 44], u), Object.assign({goyang: .016}, o), {miring: (o.miring ?? 1.2) * guling(e)}); } },
    hidungKaca: { nama: 'Dari hidung kaca pengebom', ket: 'Kamera di dalam hidung kaca, rangka kaca membingkai layar, laut atau sasaran di bawah dan di depan', asal: '042 foto, kabin',
      f: o => t => { const e = matriks(o.benda, t), u = halus(uu(o, t)), m = cp(o.mata ?? [0, 2.2, 6.9], o.mata2 ?? [0, 2.15, 7.2], u), l = cp(o.lihat ?? [0, .4, 30], o.lihat2 ?? [0, -1.5, 30], u);
        return jadi(ke(e, m), ke(e, l), fovU(o.fov ?? [70, 64], u), Object.assign({goyang: .012}, o), {miring: (o.miring ?? .8) * guling(e)}); } },
    atasEkor: { nama: 'Dari atas ekor ke pengejar', ket: 'Kamera di atas badan belakang menghadap ke belakang; ekor dan sirip di depan lensa, pengejar membesar di belakangnya', asal: '052 belakang',
      f: o => t => { const e = matriks(o.benda, t), u = halus(uu(o, t)), m = cp(o.dari ?? [1.75, 4.7, 1.6], o.dari2 ?? [.55, 4.1, -.2], u), l = cp(o.lihat ?? [-1.6, 3.6, -9], o.lihat2 ?? [.1, 3.5, -9], u);
        return jadi(ke(e, m), ke(e, l), fovU(o.fov ?? [58, 48], u), Object.assign({goyang: .016}, o)); } },
    lewatBidikan: { nama: 'Lewat lingkaran bidikan lawan', ket: 'Kamera di mata penembak lawan, sasaran bergoyang di dalam lingkaran bidik lalu masuk ke tengah. Cincin bidik dipasang di episode', asal: '052 tak, harap',
      f: o => t => { const e = matriks(o.penembak, t), u = halus(uu(o, t)), sv = cp(o.simpang ?? [2.4, .4, 0], o.simpang2 ?? [-.3, .2, 0], u), g = o.gelisah ?? 1, q = nilai(o.sasaran, t);
        return jadi(ke(e, o.mata ?? [0, 3.0, .15]), [q[0] + sv[0] + .5 * g * Math.sin(t * 5.3), q[1] + sv[1] + .35 * g * Math.sin(t * 6.7), q[2] + sv[2]], fovU(o.fov ?? [42, 34], u), Object.assign({goyang: .02}, o)); } },
    // ---------- menempel di benda yang melaju ----------
    ikutBelakang: { nama: 'Menempel di belakang benda yang melaju', ket: 'Kamera menempel tepat di belakang torpedo, peluru, bom, atau burung; dunia lewat, benda itu tetap di tengah sampai kena', asal: '041 torpedo, 039 burung, 047 peluru, 042 menukik',
      f: o => t => { const w = (o.jam || (x => x))(t), q = ar(o.jalur(w)), d = arahJalur(o.jalur, w), r = samping(d), u = halus(uu(o, t)), j = Array.isArray(o.jarak) ? lerp(o.jarak[0], o.jarak[1], u) : (o.jarak ?? 2.4);
        const p = tb(tb(tb(q, kl(d, -j)), [0, o.tinggi ?? .35, 0]), kl(r, o.sisi ?? 0)); return jadi(p, tb(q, kl(d, o.maju ?? 18)), fovU(o.fov ?? [52, 46], u), Object.assign({goyang: .02}, o)); } },
    depanMenoleh: { nama: 'Di depan benda sambil menoleh ke belakang', ket: 'Kamera terbang di depan peluru atau pesawat, melihat ke belakang: benda itu dan penembaknya di belakang', asal: '048 tembak',
      f: o => t => { const w = (o.jam || (x => x))(t), q = ar(o.jalur(w)), d = arahJalur(o.jalur, w), r = samping(d), u = halus(uu(o, t)), j = Array.isArray(o.jarak) ? lerp(o.jarak[0], o.jarak[1], u) : (o.jarak ?? 1.6);
        const p = tb(tb(tb(q, kl(d, j)), [0, o.tinggi ?? .25, 0]), kl(r, o.sisi ?? .35)); return jadi(p, tb(q, kl(d, -(o.belakang ?? 6))), fovU(o.fov ?? [48, 44], u), Object.assign({goyang: .02}, o)); } },
    tungganLaras: { nama: 'Menunggang laras, melihat balik ke awak', ket: 'Kamera di atas ujung laras atau ujung benda, menghadap ke belakang: laras memanjang ke awaknya yang membidik', asal: '048 meriam, 044 tank mundur',
      f: o => t => { const e = matriks(o.benda, t), u = halus(uu(o, t)), m = tb(o.ujung ?? [0, 2.1, 3.6], [0, o.tinggi ?? .28, -(o.geser ?? .3) * u]);
        return jadi(ke(e, m), ke(e, o.awak ?? [0, 1.7, -1.2]), fovU(o.fov ?? [56, 50], u), Object.assign({goyang: .012}, o)); } },
    susurLaras: { nama: 'Menyusuri laras dari moncong ke muka penembak', ket: 'Kamera mulai di depan moncong, bergeser menyusuri laras sampai muka penembak di ujungnya', asal: '044 senapan mesin',
      f: o => t => { const e = matriks(o.benda, t), u = halus(uu(o, t)), mc = o.moncong ?? [0, 1.25, 1.1], mk = o.muka ?? [0, 1.45, -.35], d = sat(kr(mc, mk)), s = [d[2], 0, -d[0]];
        const p0 = tb(tb(mc, kl(d, .18)), tb(kl(s, .14), [0, .07, 0])), p1 = tb(tb(mk, kl(d, .55)), tb(kl(s, .2), [0, .05, 0]));
        return jadi(ke(e, cp(p0, p1, u)), ke(e, cp(tb(mc, kl(d, -.3)), mk, Math.min(1, u * 1.3))), fovU(o.fov ?? [44, 36], u), Object.assign({goyang: .008}, o)); } },
    // ---------- lewat sesuatu ----------
    dalamTabung: { nama: 'Dari dalam tabung atau laras', ket: 'Kamera di dalam tabung torpedo atau laras beralur, mulutnya bulat terang, lalu dunia di luar atau benda keluar lewat lensa', asal: '046 luncur, 050 tabung, 043 tabung kosong, 047 laras',
      f: o => t => { const u = halus(uu(o, t)), m = nilai(o.mulut, t), d = sat(nilai(o.arah ?? [0, 0, 1], t)), j = lerp(o.dalam ?? 2.6, (o.dalam ?? 2.6) * (o.dorong ?? .75), u);
        return jadi(tb(m, kl(d, -j)), tb(m, kl(d, 40)), fovU(o.fov ?? [40, 36], u), Object.assign({goyang: .006}, o)); } },
    lewatCelah: { nama: 'Lewat celah atau lubang', ket: 'Kamera tepat di balik celah intip, jari-jari roda, lubang pintu, palka, atau laci: bingkai gelap di tepi, yang dilihat di tengah', asal: '044 celah intip, 049 roda katup dan palka, 051 lubang pintu, 052 celah',
      f: o => t => { const u = halus(uu(o, t)), c = nilai(o.celah, t), l = nilai(o.lihat, t), d = sat(kr(c, l)), j = lerp(o.mundur ?? .3, (o.mundur ?? .3) * (o.dorong ?? .7), u);
        return jadi(tb(c, kl(d, j)), l, fovU(o.fov ?? [46, 42], u), Object.assign({goyang: .006}, o)); } },
    balikKaca: { nama: 'Muka di balik kaca jarum', ket: 'Kamera di balik kaca alat ukur: jarum dan angka besar di depan, muka orang yang membacanya di belakang', asal: '046 baterai, 053 radio',
      f: o => t => { const u = halus(uu(o, t)), k = nilai(o.kaca, t), m = nilai(o.muka, t), d = sat(kr(k, m)), r = samping(kl(d, -1));
        return jadi(tb(tb(k, kl(d, o.jarak ?? .12)), kl(r, (o.serong ?? .03) * (1 - u))), cp(k, m, o.fokus ?? .82), fovU(o.fov ?? [42, 38], u), Object.assign({goyang: .004}, o)); } },
    // ---------- dari bawah dan dari atas ----------
    lensaTanah: { nama: 'Lensa di tanah, benda lewat di atasnya', ket: 'Kamera ditanam di tanah, salju, air, atau landasan, menengadah: rantai tank, kolong truk, sepatu bot, atau roda pesawat lewat di atas lensa', asal: '044 tank dan sepatu bot, 047 kolong truk, 053 bawah hidung',
      f: o => t => { const u = halus(uu(o, t)), c = nilai(o.titik, t), s = nilai(o.lihat, t);
        return jadi(tb(c, [0, o.tinggi ?? .07, 0]), s, fovU(o.fov ?? [74, 70], u), Object.assign({goyang: .02}, o)); } },
    bawahPerut: { nama: 'Di bawah perut yang menyapu lewat', ket: 'Kamera rendah di bawah jalur pesawat atau kapal; perut, roda, ruang bom menutup layar saat lewat di atas', asal: '051 perut pengebom, 052 perut pesawat',
      f: o => t => { const w = (o.jam || (x => x))(t), u = halus(uu(o, t)), c = nilai(o.titik, t), q = ar(o.jalur(w));
        return jadi(c, tb(q, [0, -(o.turun ?? .6), 0]), fovU(o.fov ?? [64, 60], u), Object.assign({goyang: .02}, o)); } },
    tegakLurus: { nama: 'Tegak lurus dari atas', ket: 'Kamera tepat di atas, menghadap lurus ke bawah: bentuk dan bayangan benda masuk pas ke tempatnya (dok, geladak, lingkaran jejak)', asal: '045 dok, 053 menara',
      f: o => t => { const u = halus(uu(o, t)), c = nilai(o.pusat, t), h = Array.isArray(o.tinggi) ? lerp(o.tinggi[0], o.tinggi[1], u) : (o.tinggi ?? 40), a = (o.putar ?? 0) + (o.putar2 ?? 0) * u;
        return jadi([c[0] + Math.sin(a) * h * .002, c[1] + h, c[2] + Math.cos(a) * h * .002], c, fovU(o.fov ?? 40, u), Object.assign({goyang: .004}, o)); } },
    naikLurus: { nama: 'Naik lurus dari bawah', ket: 'Kamera naik tegak dari satu titik (lubang, menara), terus menatap titik itu sampai keadaan di sekelilingnya terlihat', asal: '039 kepungan, 049 menara',
      f: o => t => { const u = halus(uu(o, t)), c = nilai(o.dari, t), h = lerp(...(o.tinggi ?? [1.6, 34]), u), g = nilai(o.geser ?? [0, 0, 0], t);
        return jadi(tb(tb(c, [0, h, 0]), kl(g, u)), nilai(o.lihat ?? c, t), fovU(o.fov ?? [60, 50], u), Object.assign({goyang: .006}, o)); } },
    turunMenembus: { nama: 'Turun menembus geladak', ket: 'Kamera turun lurus menembus geladak atau atap ke ruang di bawahnya (tangki, palka, ruang mesin), lalu mendatar', asal: '041 tangki',
      f: o => t => { const u = halus(uu(o, t)), A = nilai(o.atas, t), B = nilai(o.bawah, t), d = sat(nilai(o.arah ?? [0, 0, 1], t)), k = halus((uu(o, t) - .55) / .45);
        return jadi(cp(A, B, u), tb(tb(B, [0, -6 * (1 - k), 0]), kl(d, .01 + 8 * k)), fovU(o.fov ?? [52, 56], u), Object.assign({goyang: .006}, o)); } },
    // ---------- mundur dan lewat lensa ----------
    mundurUngkap: { nama: 'Mundur dari detail sampai semuanya terlihat', ket: 'Mulai dari detail kecil memenuhi layar (kabel bom, muka di jendela), mundur terus sampai keadaan besarnya terungkap', asal: '045 kabel bom, 053 jendela',
      f: o => t => { const u = halus(uu(o, t)), c = nilai(o.detail, t), d = sat(nilai(o.arah ?? [0, .25, 1], t)), j = lerp(...(o.jarak ?? [.35, 16]), u * u * (o.cepat ?? 1));
        return jadi(tb(c, tb(kl(d, j), [0, (o.naik ?? 0) * u, 0])), c, fovU(o.fov ?? [34, 48], u), Object.assign({goyang: .006}, o)); } },
    bendaKeLensa: { nama: 'Benda melayang lewat dekat lensa', ket: 'Kamera diam di samping lintasan; roda, bom, topi, atau selongsong terbang mendekat dan lewat persis di depan lensa', asal: '047 roda meriam, 051 bom memantul, 046 topi tenggelam, 052 selongsong',
      f: o => { let P = null; return t => { const w = (o.jam || (x => x))(t), u = halus(uu(o, t)); if (!P) { const q = ar(o.jalur(o.lewat)), d = arahJalur(o.jalur, o.lewat); P = tb(tb(q, kl(samping(d), o.jarak ?? .7)), [0, o.tinggi ?? .1, 0]); }
        return jadi(P, ar(o.jalur(Math.min(w, o.lewat - .02))), fovU(o.fov ?? 52, u), Object.assign({goyang: .01}, o)); }; } },
    mataPelaku: { nama: 'Dari mata pelakunya', ket: 'Kamera di mata orang yang berbuat, tangannya sendiri masuk layar (menulis, turun tangga, memutar katup)', asal: '039 menulis, 049 turun tangga',
      f: o => t => { const u = halus(uu(o, t)), k = nilai(o.kepala, t), l = nilai(o.lihat, t), bob = (o.langkah ?? 0) * Math.sin(t * PI * 2 * (o.hz ?? 1.8)), d = sat(kr(l, k));
        return jadi(tb(tb(k, kl(d, .09)), [0, bob, 0]), l, fovU(o.fov ?? [64, 60], u), Object.assign({goyang: .014}, o)); } },
    potongan: { nama: 'Potongan: dalam dan luar sekaligus', ket: 'Kamera tegak lurus ke bidang potong (dinding tank, tangki kapal): luar kena tembak, dalam orangnya selamat', asal: '047 dinding tank, 041 irisan tangki',
      f: o => t => { const u = halus(uu(o, t)), c = nilai(o.pusat, t), n = sat(nilai(o.normal ?? [1, 0, 0], t)), r = samping(kl(n, -1));
        return jadi(tb(tb(c, kl(n, o.jarak ?? 6)), tb([0, o.naik ?? .8, 0], kl(r, (o.geser ?? .6) * (u - .5)))), c, fovU(o.fov ?? [40, 36], u), Object.assign({goyang: .006}, o)); } },
    // ---------- gaya reality show (014): dipanggul, CCTV, menempel, wawancara, drone ----------
    panggulIkut: { nama: 'Dipanggul mengikuti orang jalan', ket: 'Kamera panggul mengikuti orang yang jalan: goyang halus, badan kamera naik turun ikut langkah, bingkainya terlambat sedikit lalu menyusul', asal: '014 kamera (uji-kamera)',
      f: o => t => { const u = halus(uu(o, t)), g = o.guncang ?? 1, tl = o.telat ?? .32, q = tinggal(o.orang, t, tl), s = tinggal(o.orang, t, tl * .45), v = pj(kr(ar(o.orang(t - tl + .1)), ar(o.orang(t - tl - .1)))) / .2, jl = jepit(v / 1.1), f = (o.hz ?? 1.75) * 2 * PI * t;
        const L = cp(o.letak ?? [.5, 1.5, 2.2], o.letak2 ?? o.letak ?? [.5, 1.5, 2.2], u), p = tb(tb(q, L), [g * (.022 * gy(t, 1) + .012 * jl * Math.sin(f / 2)), g * (.016 * gy(t, 2) + .016 * jl * Math.cos(f)), g * .022 * gy(t, 3)]);
        const S = tb(tb(s, [0, o.mata ?? 1.38, 0]), [g * .035 * gy(t + 9, 4), g * (.03 * gy(t + 9, 5) - .012 * jl * Math.cos(f + .7)), g * .035 * gy(t + 9, 6)]);
        return jadi(p, S, fovU(o.fov ?? [50, 47], u), Object.assign({goyang: 0}, o), {miring: g * .014 * gy(t, 7)}); } },
    panggulZoom: { nama: 'Dipanggul lalu zoom mendadak ke muka', ket: 'Kamera panggul melihat kejadian, lalu lensa zoom mendadak ke muka orang: kelewatan sedikit, bingkai meleset, lalu dibetulkan bersama fokusnya', asal: '014 kamera (uji-kamera)',
      f: o => t => { const g = o.guncang ?? 1, z = o.zoom ?? o.a + (o.b - o.a) * .35, lm = o.lama ?? .3, x = t - z, F = o.fov ?? [50, 17], k = pegas(x, .5 / lm, 1.3 / lm), kb = pegas(x + .05, .5 / lm, 1.7 / lm), be = halus((x - lm * 1.5) / .45), l = nilai(o.luas, t), m = nilai(o.muka, t), p0 = nilai(o.letak ?? [0, 1.5, 3], t);
        const j = pj(kr(m, p0)), mel = (o.meleset ?? .035) * j * halus(x / lm) * (1 - be), r = samping(sat(kr(m, p0))), c = tb(cp(l, m, kb), tb(kl(r, mel), [0, -.6 * mel, 0])), am = j * (.0125 - .006 * jepit(k));   // goyangannya sudut, jadi terasa lebih besar waktu lensa sudah sempit
        const p = tb(p0, [g * .018 * gy(t, 1), g * .014 * gy(t, 2), g * .018 * gy(t, 3)]), s = tb(c, [g * am * gy(t + 5, 4), g * am * gy(t + 5, 5), g * am * gy(t + 5, 6)]);
        const buram = Math.max(.75 * punuk(x / (lm * 1.7)), .55 * punuk((x - lm * 1.5) / .5));
        return jadi(p, s, F[0] * Math.pow(F[1] / F[0], k), Object.assign({goyang: 0}, o), {miring: g * .012 * gy(t, 7), buram}); } },
    cctv: { nama: 'Kamera pengawas di pojok atas', ket: 'Diam di pojok atas, lensa lebar melengkung, gambar buram berbintik dan tersendat, jam kecil di sudut. Lengkung, bintik, dan jamnya dari kit layar-acara (LA)', asal: '014 kamera (uji-kamera)',
      f: o => t => { const u = uu(o, t), p = nilai(o.pojok, t), l = nilai(o.lihat, t), a = (o.geser ?? 0) * Math.sin(PI * (u - .5)), d = kr(l, p), s = tb(p, [d[0] * Math.cos(a) - d[2] * Math.sin(a), d[1], d[0] * Math.sin(a) + d[2] * Math.cos(a)]);
        return jadi(p, s, fovU(o.fov ?? 88, u), Object.assign({goyang: 0}, o), {miring: o.miring ?? .035, lensa: 'cctv'}); } },
    aksiMenempel: { nama: 'Menempel di alat yang bergerak', ket: 'Kamera kecil dijepit di kait derek, gagang kunci, atau dongkrak: alatnya diam di layar, dunianya yang berayun dan berputar', asal: '014 kamera (uji-kamera)',
      f: o => t => { const e = matriks(o.benda, t), u = halus(uu(o, t)), g = (o.getar ?? 1) * .0035, p = tb(ke(e, o.pasang ?? [0, .1, 0]), [g * gy(t * 3, 1), g * gy(t * 3, 2), g * gy(t * 3, 3)]); let s = ke(e, o.arah ?? [0, -1, 0]), f = sat(kr(s, p)); if (Math.abs(f[1]) > .9995) { s = tb(s, [0, 0, .04 * pj(kr(s, p))]); f = sat(kr(s, p)); }
        const lp = o.atas ?? (() => { const q = sat(kr(o.arah ?? [0, -1, 0], o.pasang ?? [0, .1, 0])); return Math.abs(q[1]) > .7 ? [0, 0, -1] : [0, 1, 0]; })(), U = arahK(e, lp), r = samping(f), up = silang(r, f), th = Math.atan2(-(U[0] * r[0] + U[1] * r[1] + U[2] * r[2]), U[0] * up[0] + U[1] * up[1] + U[2] * up[2]);
        return jadi(p, s, fovU(o.fov ?? [84, 78], u), Object.assign({goyang: 0}, o), {miring: th * (o.ikut ?? 1)}); } },
    wawancara: { nama: 'Wawancara menghadap kamera', ket: 'Kaki tiga setinggi mata, orangnya di sepertiga layar, latar buram, kamera merapat pelan sekali', asal: '014 kamera (uji-kamera)',
      f: o => t => { const u = uu(o, t), m = ar(typeof o.muka === 'function' ? o.muka(o.a) : o.muka), h = sat(ar(o.hadap ?? [0, 0, 1])), jr = (o.jarak ?? 2) * (1 - (o.rapat ?? .035) * u), fv = fovU(o.fov ?? 36, u), tg = 2 * jr * Math.tan(fv * PI / 360), r = samping(kl(h, -1)), g = (o.sisi ?? -1) * tg * (o.rasio ?? 9 / 16) * (o.pertiga ?? 1 / 6);
        const p = tb(tb(m, kl(h, jr)), kl(r, -g)), s = tb(tb(m, kl(r, -g)), [0, -tg * (o.turun ?? .13), 0]); return jadi(p, s, fv, Object.assign({goyang: .0012}, o), {latar: {jarak: jr + (o.tebal ?? .55), kuat: o.latar ?? 1}}); } },
    drone: { nama: 'Drone masuk pintu atau naik ke atap', ket: 'Terbang halus sepanjang jalur: laju naik pelan, rata di tengah, mengerem panjang lalu melayang; letak, arah pandang, dan miringnya diratakan supaya tidak ada sentakan', asal: '014 kamera (uji-kamera)',
      f: o => { const K = o.lintasan.map(ar), lj = rata(K), P = u => spl(K, lj(u)), l = o.lihat, LK = Array.isArray(l) && Array.isArray(l[0]) ? l.map(ar) : null, an = o.ancang ?? 0, di = o.diam ?? .03, hl = o.halus ?? .45, na = .34, nb = .46, S3 = u => u * u * u * (1 - u / 2);
        const maju = t => { const x = jepit(uu(o, t) / (1 - di)), e = (x < na ? na * S3(x / na) : x < 1 - nb ? na / 2 + x - na : 1 - na / 2 - nb / 2 - nb * S3((1 - x) / nb)) / (1 - na / 2 - nb / 2); return e - an * punuk(x / .32); };
        const ratakan = (f, t) => { let q = [0, 0, 0], w = 0; for (let i = -5; i <= 5; i++) { const b = Math.cos(i * PI / 12) ** 2; q = tb(q, kl(ar(f(t + i * hl / 6)), b)); w += b; } return kl(q, 1 / w); }, letak = t => ratakan(v => P(maju(v)), t), arah = t => ratakan(v => LK ? spl(LK, jepit(maju(v)) * (LK.length - 1)) : nilai(l, v), t);   // rata-rata berbobot ± hl detik
        return t => { const h = .3, p = letak(t), A = kl(kr(tb(letak(t - h), letak(t + h)), kl(p, 2)), 1 / (h * h)), s = arah(t), r = samping(sat(kr(s, p))), bl = jepit((A[0] * r[0] + A[1] * r[1] + A[2] * r[2]) / 9.8, -.3, .3), gl = n => Math.sin(t * .55 + n * 2.1) * .7 + Math.sin(t * .93 + n * 4.7) * .3;   // melayang pelan, tanpa getar
          return jadi(tb(p, [.014 * gl(1), .018 * gl(2), .014 * gl(3)]), s, fovU(o.fov ?? [60, 56], halus(uu(o, t))), Object.assign({goyang: 0}, o), {miring: -(o.belok ?? .35) * bl}); }; } },  };
  const RK = { R, daftar: () => Object.keys(R), dipakai: {} };   // dipakai: 'nama|a|b' → [nama, a, b], dibaca lembar-juri.cjs untuk mencocokkan rencana dengan kode
  for (const [k, v] of Object.entries(R)) RK[k] = o => { if (!o || o.a === undefined || o.b === undefined) throw new Error('RK.' + k + ': butuh {a, b} (detik awal dan akhir adegan)'); RK.dipakai[k + '|' + o.a + '|' + o.b] = [k, o.a, o.b]; return v.f(o); };
  root.RK = RK;
  if (typeof process !== 'undefined' && process.argv && /resep-kamera\.js$/.test(process.argv[1] || '') && process.argv[2] === 'uji') {
    const M = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 3, 50, -2, 1], jalur = w => [w * 20, 4 + Math.sin(w), w * 5], benda = () => M, umum = {a: 0, b: 3, benda, penembak: benda, jalur, sasaran: [0, 50, 0], mulut: [0, 1, 0], celah: [0, 1, 0], lihat: [0, 1, 5], kaca: [0, 1.2, 0], muka: [0, 1.3, -.4], titik: [0, 0, 0], pusat: [0, 0, 0], dari: [0, 0, 0], atas: [0, 3, 0], bawah: [0, -2, 0], detail: [0, 1, 0], lewat: 1.5, kepala: [0, 1.6, 0],
      orang: w => [w, 0, .3 * w], luas: [1, 1, 0], pojok: [-5, 3.4, -4], hadap: [0, 0, 1], lintasan: [[0, 1.5, 9], [0, 1.8, 3], [2, 3, -1]]};
    let salah = 0; for (const k of RK.daftar()) { const f = RK[k](umum); for (const t of [0, 1.1, 3]) { const B = f(t), ok = [...B.p, ...B.s, B.fov].every(Number.isFinite) && pj(kr(B.p, B.s)) > 1e-3; if (!ok) { salah++; console.log('SALAH', k, t, JSON.stringify(B)); } } }
    /* sifat khas enam resep reality show, bukan cuma angkanya sah */
    { const cek = (n, ok, k = '') => { if (!ok) { salah++; console.log('SALAH', n, k); } }, B6 = ['panggulIkut', 'panggulZoom', 'cctv', 'aksiMenempel', 'wawancara', 'drone'], O = {a: 0, b: 6, ...{benda, orang: w => [1.2 * jepit(w - 1, 0, 3), 0, 0], luas: [1, 1, 0], muka: [0, 1.6, 0], letak: undefined, zoom: 2, pojok: [-5, 3.4, -4], lihat: [0, .5, 0], hadap: [0, 0, 1], lintasan: umum.lintasan}};
      for (const k of B6) { const f = RK[k](O), g = RK[k](O); let lp = 0, ls = 0; for (let i = 0; i <= 360; i++) { const t = i / 60, A = f(t), Q = g(t); if (JSON.stringify(A) !== JSON.stringify(Q)) { cek(k, false, 'detik sama, gambar beda'); break; } if (![A.miring ?? 0, A.buram ?? 0].every(Number.isFinite)) cek(k, false, 'miring/buram ' + t); if (i) { const Z = f(t - 1 / 60); lp = Math.max(lp, pj(kr(A.p, Z.p)) * 60); ls = Math.max(ls, Math.abs(A.fov - Z.fov)); } } cek(k, lp < 12, 'kamera meloncat ' + lp.toFixed(1) + ' m/dtk'); cek(k, ls < 9, 'fov meloncat ' + ls.toFixed(1)); }
      const F = Array.from({length: 361}, (_, i) => RK.panggulZoom(O)(i / 60)); cek('panggulZoom', Math.min(...F.map(x => x.fov)) < 16.8, 'tidak kelewatan'); cek('panggulZoom', Math.abs(F[300].fov - 17) < .3, 'tidak tenang lagi'); cek('panggulZoom', Math.max(...F.map(x => x.buram)) > .5 && F[60].buram === 0 && F[300].buram === 0, 'fokus');
      const I = RK.panggulIkut({...O, guncang: 0}), tt = 1.6; cek('panggulIkut', I(tt).p[0] - .5 < O.orang(tt)[0] - .1 && Math.abs(I(6).p[0] - .5 - 3.6) < .02, 'telat lalu menyusul');
      const D = RK.drone(O), J = {a: 0, b: 7, lintasan: [[-3.2, 1.75, 12.5], [-3, 1.85, 8.2], [-2.2, 2.15, 5.2], [-.4, 2.45, 3.6], [1.3, 2.5, 1.9]], lihat: [[-3, 1.35, 0], [-3, 1, -.2], [-2.9, .95, -.3]]}, H = RK.drone(J), arahD = x => sat(kr(x.s, x.p)), putar = t => pj(kr(arahD(H(t + 1 / 60)), arahD(H(t)))) * 60 * 180 / PI; let sentak = 0, guling = 0;
      for (let i = 0; i < 418; i++) { sentak = Math.max(sentak, Math.abs(putar((i + 1) / 60) - putar(i / 60)) * 60); guling = Math.max(guling, Math.abs(H((i + 1) / 60).miring - H(i / 60).miring) * 60 * 180 / PI); } cek('drone', sentak < 60, 'arah pandang tersentak ' + sentak.toFixed(0) + '°/dtk²'); cek('drone', guling < 25, 'miring melonjak ' + guling.toFixed(0) + '°/dtk'); cek('drone', RK.drone({...O, ancang: .03})(.75).p[2] > D(.75).p[2] + .02, 'ancang-ancang'); cek('drone', pj(kr(D(5.98).p, D(5.86).p)) < .012, 'tidak mengerem');
      const W = RK.wawancara(O)(0); cek('wawancara', Math.abs(W.p[1] - 1.6) < 1e-6 && Math.abs(W.p[0]) > .05 && W.latar.jarak > 2, 'letak'); }
    console.log(RK.daftar().length + ' resep kamera, ' + (salah ? salah + ' salah' : 'semua angka sah')); if (salah) process.exit(1); }
})(typeof window !== 'undefined' ? window : globalThis);
