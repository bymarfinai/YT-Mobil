/* Bolt by Midnight · tokoh versi BARU (mesh sendiri, muka berekspresi, lima jari, normal + roughness). Resep lama di tokoh-acara.js TIDAK diganti; ini kunci terpisah.
   Pakai di motion/episodes/<EP>/tentara.json:  "tony": {"resep": "tony-baru", "klip": [...]}   → dipanggang tools/tripo/panggang-tokoh-baru.cjs, diputar motion/kit/tokoh-baru.js.
   raut = bobot 19 bentuk muka di GLB: smile smirkL frown jawOpen A I U E O MBP FV browUpL browUpR browDown browSad blinkL blinkR wide squint. Nama raut sama dengan muka lama, jadi naskah tidak perlu diubah.
   STATUS: tony-baru disetujui pemilik repo 30 Des 2026; belum dites di video utuh. rico-baru, lou-baru, dex-baru, marv-baru disetujui pemilik repo 31 Des 2026; belum dites di video utuh. */
(function (root) {
  const RAUT = {
    neutral: {}, happy: { smile: .85, squint: .25, browUpL: .25, browUpR: .25 }, smirk: { smirkL: 1, browUpL: .55, squint: .35, browDown: .15 }, grin: { smile: 1, E: .55, squint: .4, browUpL: .3, browUpR: .3 },
    deadpan: { blinkL: .42, blinkR: .42, MBP: .4 }, shock: { wide: 1, browUpL: 1, browUpR: 1, O: 1, jawOpen: .25 }, worried: { browSad: 1, frown: .5, wide: .25 }, stern: { browDown: 1, frown: .6, squint: .5, blinkL: .12, blinkR: .12 },
    angry: { browDown: 1, squint: .6, frown: .8, I: .35 }, wink: { blinkL: 1, smile: .7, smirkL: .3, browUpR: .5 }, sad: { browSad: 1, frown: 1, blinkL: .25, blinkR: .25 }, dizzy: { browSad: .6, blinkL: .5, blinkR: .2, U: .4, jawOpen: .2 },
    tegang: { browDown: 1, squint: .7, I: 1, frown: .4 }, teriak: { browDown: 1, squint: .5, jawOpen: 1, A: .5, I: .3 }, tawa: { blinkL: 1, blinkR: 1, smile: 1, A: .9, browUpL: .6, browUpR: .6 },
    tangis: { blinkL: 1, blinkR: 1, browSad: 1, frown: 1, jawOpen: .35, I: .4 }, sakit: { blinkL: 1, blinkR: 1, browDown: 1, I: 1, frown: .4 }, takut: { wide: 1, browSad: 1, browUpL: .2, browUpR: .2, frown: .5, I: .5 } };
  root.YTTokohBaru = { RAUT, RESEP: { 'tony-baru': { nama: 'Tony (versi baru)', glb: 'assets/tokoh/tony-baru.glb', ganti: 'tony', raut: 'neutral' },
    'rico-baru': { nama: 'Rico (versi baru)', glb: 'assets/tokoh/rico-baru.glb', ganti: 'rico', raut: 'grin' },
    'lou-baru': { nama: 'Lou (versi baru)', glb: 'assets/tokoh/lou-baru.glb', ganti: 'lou', raut: 'stern' },
    'dex-baru': { nama: 'Dex (versi baru)', glb: 'assets/tokoh/dex-baru.glb', ganti: 'dex', raut: 'grin' },
    'marv-baru': { nama: 'Marv (versi baru)', glb: 'assets/tokoh/marv-baru.glb', ganti: 'marv', raut: 'grin' } } };
})(typeof globalThis !== 'undefined' ? globalThis : window);
