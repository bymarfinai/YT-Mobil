// Pratinjau tokoh acara: render beberapa tokoh berdampingan, masing-masing dengan satu gerak Tripo.
// Pakai: node tools/tokoh/pratinjau.cjs out.png '[["rico","bicara_tangan"],["lou","fold_arms"]]' [sudut radian, 0 = depan] [fase gerak 0..1] [kamera x,y,z,tx,ty,tz,lensa]
// Dengan barang di tangan kanan: '[["tony","idle","struk-kuning"],["tony","idle","surat-peringatan","acung"]]' (kunci dan sikap di engine/barang-tangan.js)
// Resep tokoh di engine/tokoh-acara.js (dan stok di orang-tripo.js, orang-tambahan.js). Butuh playwright (npm install).
const { chromium } = require('playwright'), http = require('http'), fs = require('fs'), path = require('path');
const AKAR = path.resolve(__dirname, '../..');
const [out = 'pratinjau.png', isi = '[["rico","idle"],["lou","idle"],["dex","idle"]]', sudut = 0, fase = .45, kam = ''] = process.argv.slice(2);
const jenis = p => p.endsWith('.js') ? 'text/javascript' : p.endsWith('.html') ? 'text/html' : p.endsWith('.json') ? 'application/json' : 'application/octet-stream';
const srv = http.createServer((q, r) => {
  const p = path.join(AKAR, decodeURIComponent(q.url.split('?')[0]));
  if (!p.startsWith(AKAR)) { r.writeHead(403); return r.end(); }
  fs.readFile(p, (e, b) => { if (e) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': jenis(p) }); r.end(b); });
}).listen(0, async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const pg = await b.newPage({ viewport: { width: 1500, height: 560 } });
  pg.on('pageerror', e => console.log('galat halaman:', e.message));
  await pg.goto(`http://localhost:${srv.address().port}/tools/tokoh/pratinjau.html?isi=${encodeURIComponent(isi)}&sudut=${sudut}&fase=${fase}&kam=${kam}`);
  await pg.waitForFunction(() => window.__selesai, null, { timeout: 180000 });
  console.log(await pg.evaluate(() => window.__selesai.join(' | ')));
  await (await pg.$('canvas')).screenshot({ path: out });
  await b.close(); srv.close();
});
