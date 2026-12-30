/* ============ [kit] LAYAR ACARA: jam, uang, nama orang, tampilan CCTV dan timelapse (acara Bolt by Midnight) ============
   Asal: jam dan uang video 011 (gaya dan ukurannya sama), sisanya baru untuk 014 (30 Des 2026). Status: MENUNGGU PENILAIAN USER.
   Butuh kit drama dan resep-kamera. Semua dihitung dari t. Cara pakai lengkap: episodes/014-pizza-car-p4/KAMERA.md
     LA.pasang({jam: [[t, jam], …], uang: [[t, nilai, 'LABEL'], …], hari: 'DAY 1', sisa: [[23.8333, '10 MIN LEFT']], muncul: 0, sembunyi: [[a, b]], nama: [[a, b, 'TONY', 'keterangan']], timelapse: [[a, b]], cctv: {cam: 'CAM 04', fps: 10}, warna, aksen})
                          sekali, SESUDAH BIDIK, EP, dan window.KARAKTER ada. jam = pecahan (22.5 = 22:30), nilai di antaranya lurus; jam 24 = MIDNIGHT.
                          uang: baris pertama = uang awal; baris berikutnya = uang jadi segitu di detik t, labelnya "LABEL −$selisih" dihitung sendiri
     LA.gambar(t)         menggantikan gambar(t) dan hud(t) di SCENE.frame: menggambar adegan, lensa CCTV, buram fokus, latar buram wawancara, lalu tulisannya
     LA.waktu(t)          jam dunia: di adegan cctv tersendat (fps rendah), di adegan lain = t. LA.gambar sudah memakainya
     LA.lompat(t, a, jeda)  timelapse: {n: langkah ke berapa, u: 0..1 di langkah itu}; pose orang dipilih dari n supaya mereka meloncat-loncat
     LA.tema({warna, aksen})  warna tulisan ikut tema episode
   Letak aman 9:16 (1080 × 1920): jam dan uang di y 150–300, nama orang di y 1080–1240 x 60–840 (di atas subtitle y 1430, di kiri tombol YouTube Shorts).
   node motion/kit/layar-acara.js uji   → cek jam, uang, dan label (tanpa browser) */
(root => {
  const jp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), hl = (a, b, x) => { const u = jp((x - a) / (b - a)); return u * u * (3 - 2 * u); }, pl = (d, s = 1) => d < 0 ? 0 : d < .05 ? d / .05 : Math.exp(-(d - .05) * 4 / s);
  const antar = (K, t) => { if (K.length < 2 || t <= K[0][0]) return K[0][1]; let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return b > a ? x + (y - x) * jp((t - a) / (b - a)) : y; };
  const saat = (K, h) => { if (K[0][1] >= h) return K[0][0]; for (let i = 1; i < K.length; i++) if (K[i][1] >= h) { const [a, x] = K[i - 1], [b, y] = K[i]; return a + (b - a) * (h - x) / (y - x); } return Infinity; };   // detik jam itu tercapai
  const dua = n => String(n).padStart(2, '0'), jamTeks = (h, per = 5) => { if (h >= 24 - 1e-6) return 'MIDNIGHT'; const m = Math.min(Math.floor((h * 60 + .02) / per) * per, 1440 - per); return dua(Math.floor(m / 60)) + ':' + dua(m % 60); };
  const jamDetik = s => { s = Math.floor(s + .001); return dua(Math.floor(s / 3600) % 24) + ':' + dua(Math.floor(s / 60) % 60) + ':' + dua(s % 60); };
  const rp = n => '$' + Math.round(n).toLocaleString('en-US'), SISA = [[23, '1 HOUR LEFT'], [23.5, '30 MIN LEFT'], [23 + 50 / 60, '10 MIN LEFT']];
  const uangDi = (U, t) => { let n = U[0][1], label = '', w = -9; for (let i = 1; i < U.length; i++) if (t >= U[i][0]) { const b = U[i][1], a = U[i - 1][1]; n = a + (b - a) * jp((t - U[i][0]) / .5); w = U[i][0]; label = t < w + 2.4 && U[i][2] ? `${U[i][2]} ${b < a ? '−' : '+'}${rp(Math.abs(b - a))}` : ''; } return {n, label, w}; };
  const sisaDi = (S, h) => h >= 24 - 1e-6 ? '' : (S.filter(s => h >= s[0] - 1e-6).pop() || [0, ''])[1];
  const kocok = n => { const x = Math.sin(n * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

  const CSS = `#la{position:absolute;inset:0;z-index:7;pointer-events:none;--w:#FFF4DA;--a:#FFB02E;color:var(--w);font-family:'Schibsted Grotesk',sans-serif;font-weight:800;font-variant-numeric:tabular-nums;text-shadow:0 3px 5px rgba(5,8,12,.75),0 0 26px rgba(5,8,12,.6)}
#la>div{position:absolute;opacity:0}#la-atas{left:60px;right:60px;top:150px;display:flex;justify-content:space-between;align-items:flex-start}#la-atas>div{font-size:92px;line-height:1;white-space:nowrap}#la-atas small{display:block;font-size:38px;letter-spacing:.06em;margin-top:10px;color:var(--a)}
#la-uang{transform-origin:0 0}#la-jam{text-align:right;transform-origin:100% 0}#la-jam.akhir small{font-size:50px;letter-spacing:.03em}
#la-nama{left:60px;top:1080px;max-width:780px;padding:4px 0 6px 34px}#la-nama i{position:absolute;left:0;top:0;bottom:0;width:12px;background:var(--a);transform-origin:50% 100%}#la-nama b{display:block;font-size:96px;line-height:1;letter-spacing:.01em}#la-nama span{display:block;margin-top:10px;font-size:42px;line-height:1.1;font-weight:700;letter-spacing:.02em}
#la-cctv{left:60px;right:60px;top:150px;display:flex;justify-content:space-between;font-size:44px;line-height:1.25;letter-spacing:.05em;color:#EAF4E6;text-shadow:0 0 3px #000,0 2px 6px rgba(0,0,0,.8)}#la-cctv div+div{text-align:right}#la-cctv i{display:inline-block;width:26px;height:26px;border-radius:50%;background:#FF3B30;margin-right:14px}
#la-tl{left:60px;top:392px;display:flex;align-items:center;gap:16px;font-size:38px;letter-spacing:.1em;line-height:1}#la-tl svg{width:52px;height:34px;fill:var(--a);filter:drop-shadow(0 2px 4px rgba(5,8,12,.8))}#la-kedip{inset:0;background:#0a0806}`;
  let O = null, D = null, LAMA = {}, TEKS = null, BHN = null, LB = null;
  const el = id => document.getElementById(id), isi = (id, h) => { if (LAMA[id] !== h) { LAMA[id] = h; el(id).innerHTML = h; } };
  const jd = (L, t) => (L || []).find(([a, b]) => t >= a && t < b);
  const tema = w => { if (w.warna) D.style.setProperty('--w', w.warna); if (w.aksen) D.style.setProperty('--a', w.aksen); };
  function pasang(o) { O = Object.assign({hari: 'DAY 1', sisa: SISA, muncul: 0, per: 5}, o); O.cctv = Object.assign({cam: 'CAM 04', fps: 10, lengkung: .34, halus: 430}, o.cctv);
    if (!D) { const s = document.createElement('style'); s.textContent = CSS; document.head.appendChild(s); D = document.createElement('div'); D.id = 'la'; D.innerHTML = '<div id="la-kedip"></div><div id="la-atas"><div id="la-uang"></div><div id="la-jam"></div></div><div id="la-nama"><i></i><b></b><span></span></div><div id="la-cctv"><div></div><div></div></div><div id="la-tl"><svg viewBox="0 0 52 34"><path d="M0 0L26 17L0 34ZM26 0L52 17L26 34Z"/></svg><span>TIMELAPSE</span></div>'; document.getElementById('gelap').before(D);
      const asli = root.KARAKTER; root.KARAKTER = (t, nama) => { S.background = null; if (asli) asli(t, nama); const B = BIDIK(t); if (B.latar) latar(B.latar); }; }
    O.catat = O.jam ? [O.muncul, ...O.sisa.map(s => saat(O.jam, s[0])), saat(O.jam, 24)].filter(t => t > O.jam[0][0] || t === O.muncul) : []; tema(O); }

  /* latar buram wawancara: semua yang lebih jauh dari `jarak` digambar dulu, diburamkan, lalu jadi latar; orangnya digambar tajam di depannya */
  function latar({jarak, kuat = 1}) { if (!LB) { const b = () => new THREE.WebGLRenderTarget(W / 4, H / 4, {type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter}); LB = [b(), b()]; }
    const n = cam.near, f = cam.far; cam.near = jarak; cam.updateProjectionMatrix(); REN.setRenderTarget(LB[0]); REN.render(S, cam); for (const s of [1, 1.6, 2.4]) blur2(LB[0], LB[1], s * kuat); cam.near = n; cam.far = Math.min(f, jarak); cam.updateProjectionMatrix(); S.background = LB[0].texture; kubah.visible = false; }

  /* lensa: dijalankan di atas gambar yang sudah jadi. mode 1 = CCTV (melengkung, kotak-kotak halus, garis, bintik, warna pudar); buram = fokus meleset */
  function lensa(t, B) { const cc = B.lensa === 'cctv', br = B.buram || 0; if (!cc && br < .01) return; const w = REN.domElement.width, h = REN.domElement.height;
    if (!TEKS || TEKS.image.width !== w || TEKS.image.height !== h) { if (TEKS) TEKS.dispose(); TEKS = new THREE.DataTexture(null, w, h, THREE.RGBFormat); TEKS.minFilter = TEKS.magFilter = THREE.LinearFilter; TEKS.generateMipmaps = false; TEKS.needsUpdate = true; }
    if (!BHN) BHN = sq(`uniform sampler2D g;uniform float br,cc,k,ns,hl,as;varying vec2 vUv;
      float ac(vec2 p){p=fract(p*vec2(.1031,.1030)+ns*.137);p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
      vec3 ambil(vec2 u){return texture2D(g,clamp(u,.001,.999)).rgb;}
      void main(){vec3 c;
       if(cc>.5){vec2 d=(vUv-.5)*vec2(as,1.);float r2=dot(d,d),mx=.25*(1.+as*as);vec2 u=.5+(vUv-.5)*(1.+k*r2*4.)/(1.+k*mx*4.);
        vec2 n=vec2(hl*as,hl),q=(floor(u*n)+.5)/n,s=.5/n;c=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.);c+=ambil(mix(q,u,.55)+o*s*1.1);}c*=.25;
        c.r=mix(c.r,ambil(u+vec2(2.2/n.x,0.)).r,.45);c.b=mix(c.b,ambil(u-vec2(2.2/n.x,0.)).b,.45);
        float l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,.42)*vec3(.93,1.04,.96);c=.035+c*.84;
        vec2 bl=floor(u*n*.6);c+=(ac(bl)-.5)*.13*(1.25-l)+(ac(bl.yy*vec2(1.,3.))-.5)*.022;
        c*=.94+.06*sin(u.y*n.y*3.14159);float jl=abs(fract(u.y-ns*.031)-.5);c+=.03*smoothstep(.04,0.,jl);
        c*=1.-.62*smoothstep(.55,1.02,sqrt(r2/mx));}
       else{c=vec3(0.);float m=0.;for(int i=0;i<28;i++){float f=float(i),r=sqrt((f+.5)/28.),a=f*2.39996;vec2 o=vec2(cos(a),sin(a))*r*br*.021;c+=ambil(vUv+o*vec2(1.,as));m+=1.;}c/=m;}
       gl_FragColor=vec4(c,1.);}`, {g: {value: null}, br: {value: 0}, cc: {value: 0}, k: {value: 0}, ns: {value: 0}, hl: {value: 430}, as: {value: 9 / 16}});
    REN.setRenderTarget(null); REN.copyFramebufferToTexture(new THREE.Vector2(0, 0), TEKS); const U = BHN.uniforms; U.g.value = TEKS; U.br.value = br; U.cc.value = cc ? 1 : 0; U.k.value = O.cctv.lengkung; U.ns.value = Math.round(t * O.cctv.fps) % 97; U.hl.value = O.cctv.halus; U.as.value = w / h; lewat(BHN, null); }

  const waktu = t => { if (BIDIK(t).lensa !== 'cctv') return t; const a = ADEGAN[adegan(t)][0]; return a + Math.floor((t - a) * O.cctv.fps + .001) / O.cctv.fps; };
  const lompat = (t, a, jeda = .25) => { const x = Math.max(0, (t - a) / jeda + 1e-6), n = Math.floor(x); return {n, u: x - n}; };
  function gbr(t) { const w = waktu(t), B = BIDIK(w); gambar(w); lensa(w, B); tulis(t, B.lensa === 'cctv'); }
  function tulis(t, cc = false) { const semb = jd(O.sembunyi, t), al = cc || semb ? 0 : hl(O.muncul, O.muncul + .2, t); el('la-atas').style.opacity = al;
    if (O.uang) { const {n, label, w} = uangDi(O.uang, t); isi('la-uang', `${rp(n)}<small>${label || '&nbsp;'}</small>`); el('la-uang').style.transform = `scale(${1 + .3 * Math.max(pl(t - w - .5, .7), t < O.muncul + 1 ? pl(t - O.muncul, .8) : 0)})`; }
    if (O.jam) { const h = antar(O.jam, t), s = sisaDi(O.sisa, h); isi('la-jam', `${jamTeks(h, O.per)}<small>${s || O.hari}</small>`); el('la-jam').className = s === O.sisa[O.sisa.length - 1][1] ? 'akhir' : ''; el('la-jam').style.transform = `scale(${1 + (h >= 24 - 1e-6 ? .06 : .25) * O.catat.reduce((m, a) => Math.max(m, pl(t - a, .8)), 0)})`; }
    { const N = cc ? null : jd(O.nama, t), e = el('la-nama'); if (N) { const m = Math.min(hl(N[0], N[0] + .35, t), 1 - hl(N[1] - .25, N[1], t)); e.style.opacity = m; e.style.transform = `translateX(${(1 - m) * -70}px)`; e.children[0].style.transform = `scaleY(${hl(N[0] + .05, N[0] + .4, t)})`; const k = N[2] + '|' + (N[3] || ''); if (LAMA.nama !== k) { LAMA.nama = k; e.children[1].textContent = N[2]; e.children[2].textContent = N[3] || ''; } } else e.style.opacity = 0; }
    { const e = el('la-cctv'); e.style.opacity = cc ? 1 : 0; if (cc) { const a = ADEGAN[adegan(t)][0], d = (O.jam ? antar(O.jam, a) : 0) * 3600 + (t - a), k = O.cctv.cam + jamDetik(d); if (LAMA.cctv !== k) { LAMA.cctv = k; e.children[0].innerHTML = `<i></i>REC<br>${O.cctv.cam}`; e.children[1].innerHTML = `${jamDetik(d)}<br>${O.hari}`; } e.children[0].children[0].style.opacity = Math.floor(t * 1.5) % 2 ? .15 : 1; } }
    { const T = cc ? null : jd(O.timelapse, t); el('la-tl').style.opacity = T ? hl(T[0], T[0] + .15, t) : 0; el('la-kedip').style.opacity = T ? .1 * kocok(lompat(t, T[0], T[2] || .25).n) : 0; } }

  const LA = {pasang, tema, gambar: gbr, waktu, lompat, tulis, antar, saat, jamTeks, jamDetik, uangDi, sisaDi, SISA}; root.LA = LA;
  if (typeof process !== 'undefined' && process.argv && /layar-acara\.js$/.test(process.argv[1] || '') && process.argv[2] === 'uji') { let salah = 0, n = 0; const sama = (a, b, k) => { n++; if (a !== b) { salah++; console.log('SALAH', k, '→', a, 'seharusnya', b); } };
    const J = [[0, 17], [10, 21], [20, 22.5], [30, 23 + 50 / 60], [35, 24], [40, 24]], U = [[0, 1500], [5, 1200, 'SPRINGS & STEEL']];
    sama(jamTeks(17), '17:00', 'jam 17'); sama(jamTeks(22.5), '22:30', 'jam 22.5'); sama(jamTeks(23 + 50 / 60), '23:50', 'jam 23:50'); sama(jamTeks(23.999), '23:55', 'sebelum tengah malam'); sama(jamTeks(23.99995), '23:55', 'sekejap sebelum tengah malam'); sama(jamTeks(24), 'MIDNIGHT', 'tengah malam'); sama(jamTeks(antar(J, 10)), '21:00', 'kunci jam'); sama(jamTeks(antar(J, 99)), 'MIDNIGHT', 'sesudah habis');
    sama(sisaDi(SISA, antar(J, 30)), '10 MIN LEFT', 'sisa'); sama(sisaDi(SISA, 22.9), '', 'belum sisa'); sama(sisaDi(SISA, 24), '', 'habis'); sama(Math.round(saat(J, 24) * 100), 3500, 'detik tengah malam'); sama(uangDi(U, 4.9).label, '', 'sebelum beli'); sama(uangDi(U, 5.1).label, 'SPRINGS & STEEL −$300', 'label'); sama(uangDi(U, 5.6).n, 1200, 'uang'); sama(uangDi(U, 9).label, '', 'label habis'); sama(jamDetik(22 * 3600 + 5 * 60 + 9.99), '22:05:09', 'jam cctv'); sama(lompat(1.3, 1, .25).n, 1, 'lompat');
    console.log('layar-acara: ' + n + ' cek, ' + (salah ? salah + ' salah' : 'semua benar')); if (salah) process.exit(1); }
})(typeof window !== 'undefined' ? window : globalThis);
