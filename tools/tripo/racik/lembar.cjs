#!/usr/bin/env node
/* Lembar gambar gerak racikan: tiap gerak dalam beberapa pose berurutan, dari satu atau beberapa sudut (baris = sudut). Dipotret di halaman galeri.
     node tools/tripo/racik/lembar.cjs <galeri.html> <folder keluar> <kerja.json>
   kerja.json = [{ nama, tokoh: 'lou' | {resep}, klip: 'tripo:x', waktu: [detik…] | jumlah, sudut: [radian…], jarak: 3.2, tinggi: .8, lebar: 300, raut, fokus: 'RightHand', aset: 'assets/forma' }]
   aset = folder GLB: benda bernama genggam-<x> diganti model aslinya, bagian pengganti (ganti:1) disembunyikan.
   sudut 0 = dari depan, 1,57 = dari kiri tokoh (+x), −1,57 = dari kanannya. Empat halaman sekaligus; gambar hanya dihitung waktu diminta (RAF ditahan). */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => { const [, , G, KE, KJ] = process.argv, L = JSON.parse(fs.readFileSync(KJ, 'utf8')), antre = L.slice(); fs.mkdirSync(KE, { recursive: true });
  // salinan galeri dengan kait untuk memasang model asli pada benda klip (galerinya sendiri tidak diubah)
  const H0 = path.resolve(G).replace(/\.html$/, '.lembar.html'); fs.writeFileSync(H0, fs.readFileSync(G, 'utf8').replace('let BD=null;', () => `let BD=null;window.__bendaKini=()=>BD?BD.userData.L:[];window.__pasangAset=async(n,d)=>{const g=(await muat(d)).scene;BD.userData.L.forEach((b,i)=>{const me=BD.children[i];if(b.ganti&&b.nama!=='pita')me.visible=false;if(b.nama!==n)return;me.geometry=new T.BufferGeometry();const a=g.clone(true);a.traverse(o=>{if(/^r_(pita|ujung)/.test(o.name))o.visible=false});a.scale.multiplyScalar(1/k);me.add(a)})};`));
  const b = await chromium.launch(), kerja = async () => { let p = null, tk = null; while (antre.length) { const o = antre.shift(), W = o.lebar || 300, H = o.tegak || Math.round(W * 1.3);
    if (!p) { p = await b.newPage({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 1 }); p.on('pageerror', e => { if (!/innerHTML/.test(e.message)) console.log('ERR', o.nama, e.message); });
      await p.addInitScript(() => { window.requestAnimationFrame = f => { window.__raf = f; return 1; }; window.__latar = ['#e9dfc9', '#d6c7a6']; }); await p.goto('file://' + H0); await p.waitForFunction(() => window.__siap, null, { timeout: 60000, polling: 50 }); }
    const nt = JSON.stringify(o.tokoh || 'infantri'); if (nt !== tk) { tk = nt; await p.evaluate(r => { window.__siap = 0; __resep(typeof r === 'string' ? { ...YTRagamTripo.RESEP[r] } : r); }, o.tokoh || 'infantri'); await p.waitForFunction(() => window.__siap, null, { timeout: 60000, polling: 50 }); }
    await p.evaluate(k => __pilih(k), o.klip); await p.waitForTimeout(30); if (await p.evaluate(k => !!__K[k].pasangan, o.klip)) await p.waitForFunction(() => __pasanganSemua(), null, { timeout: 60000, polling: 50 });
    if (o.aset) { const L = (await p.evaluate(k => __bendaKini().map(b => b.nama || ''), o.klip)).filter(n => /^genggam-/.test(n) && fs.existsSync(path.join(o.aset, n + '.glb'))); for (const n of L) await p.evaluate(([n, d]) => __pasangAset(n, d), [n, fs.readFileSync(path.join(o.aset, n + '.glb')).toString('base64')]); }
    const url = await p.evaluate(async o => { const cv = document.getElementById('v'), D = __dur(), n = Array.isArray(o.waktu) ? o.waktu : Array.from({ length: o.waktu || 6 }, (_, i) => D * i / (__sekali() ? (o.waktu || 6) - 1 : (o.waktu || 6))), A = o.sudut || [.6];
      cv.style.width = o.W + 'px'; cv.style.height = o.H + 'px'; window.__zd = o.jarak || 3.4; window.__zy = o.tinggi || .82; window.__fokus = o.fokus || null; const ek = document.getElementById('ek'); ek.value = o.raut || '';
      const c = document.createElement('canvas'); c.width = o.W * n.length; c.height = (o.H + 20) * A.length; const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
    
      for (let r = 0; r < A.length; r++) for (let i = 0; i < n.length; i++) { __set(n[i], A[r]); window.__raf(); x.drawImage(cv, i * o.W, r * (o.H + 20) + 20, o.W, o.H); x.fillStyle = '#333'; x.font = '14px sans-serif'; x.fillText((i ? '' : o.nama + ' · ') + n[i].toFixed(2) + ' dtk', i * o.W + 6, r * (o.H + 20) + 15); }
      return c.toDataURL('image/jpeg', .88); }, { ...o, W, H });
    fs.writeFileSync(path.join(KE, o.nama + '.jpg'), Buffer.from(url.split(',')[1], 'base64')); } };
  await Promise.all(Array.from({ length: Math.min(4, L.length) }, kerja)); await b.close(); })().catch(e => { console.error(e); process.exit(1); });
