#!/usr/bin/env node
/* Lembar film rapat satu gerak racikan di badan tokoh aslinya: kamera DIAM (tidak ikut pinggul), baris = sudut. Untuk menilai kaku atau tidaknya gerak.
     node tools/tripo/racik/film.cjs <galeri.html> <keluar.jpg> <klip> <dari> <sampai> <jumlah> [sudut,…] [z tengah] [y tengah] [jarak]
   LAPIS=0 = klip mentah tanpa lapisan anti-tembus. Galeri dibuat dengan --model assets/tokoh/<tokoh>.glb. Sudut 0 = depan, 1,57 = sisi kiri tokoh. */
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
(async () => { const [, , G, OUT, KL, A, B, N, SD = '1.57,.7', Z = '0', Y = '.8', J = '3.6'] = process.argv, H0 = path.resolve(G).replace(/\.html$/, '.film' + process.pid + '.html');
  fs.writeFileSync(H0, fs.readFileSync(G, 'utf8').replace('R.B.Hips.getWorldPosition(hp);const d=', () => `hp.set(0,.77/k,${+Z}/k);const d=`));
  const b = await chromium.launch(), sd = SD.split(',').map(Number), n = +N, W = +process.env.W || 220, H = Math.round(W * 1.36), t = Array.from({ length: n }, (_, i) => +A + (B - A) * i / (n - 1)), kol = Math.min(n, 12);
  const p = await b.newPage({ viewport: { width: 900, height: 900 } }); p.on('pageerror', e => { if (!/innerHTML/.test(e.message)) console.log('ERR', e.message); }); await p.addInitScript(() => { window.requestAnimationFrame = f => { window.__raf = f; return 1; }; });
  await p.goto('file://' + H0); await p.waitForFunction(() => window.__siap, null, { timeout: 60000, polling: 50 }); await p.evaluate(([k, l]) => { __pilih(k); if (l === '0') __lapis(0); }, [KL, process.env.LAPIS || '1']);
  const url = await p.evaluate(async ([sd, t, W, H, kol, Y, J]) => { const cv = document.getElementById('v'); cv.style.width = W + 'px'; cv.style.height = H + 'px'; window.__zd = J * W / H; window.__zy = Y; const br = Math.ceil(t.length / kol), c = document.createElement('canvas'); c.width = W * kol; c.height = H * br * sd.length; const x = c.getContext('2d');
    for (let r = 0; r < sd.length; r++) for (let i = 0; i < t.length; i++) { __set(t[i], sd[r]); window.__raf(); const X = (i % kol) * W, Yy = (r * br + Math.floor(i / kol)) * H; x.drawImage(cv, X, Yy, W, H); x.fillStyle = '#222'; x.font = '13px sans-serif'; x.fillText(t[i].toFixed(2), X + 5, Yy + 15); } return c.toDataURL('image/jpeg', .9); }, [sd, t, W, H, kol, +Y, +J]);
  fs.writeFileSync(OUT, Buffer.from(url.split(',')[1], 'base64')); fs.rmSync(H0); await b.close(); })().catch(e => { console.error(e); process.exit(1); });
