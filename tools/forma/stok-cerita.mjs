// Aset per episode YT-Mobil (bukan stok alutsista): gabungan DATA dari kit per episode, bentuk datanya sama dengan stok-alutsista.mjs.
// Dipakai potret.mjs dan nanti adegan: poros, gerak, anak, titik, draf tiap aset ada di sini. Tidak menulis berkas apa pun saat diimpor.
import fs from 'node:fs';
export const KIT = { '000': 'kit-mobil-bengkel.mjs', '001': 'kit-mobil-sipil.mjs', '011': 'kit-pizza-p1.mjs', '000s': 'kit-studio-bolt.mjs', '014': 'kit-pizza-p4.mjs', '014v': 'kit-van.mjs', '014s': 'kit-studio2.mjs', '021': 'kit-sunken.mjs' };   // YT-Mobil: 000 = set tetap acara (dipakai semua episode), 001 = Pizza Car (mobil), 011 = benda Pizza Car Part 1, 000s = studio besar (set tetap naskah 8 Part), 014 = Part 4
export const DATA = {}, ASAL = {};
for (const [ep, k] of Object.entries(KIT)) {
  const u = new URL(k, import.meta.url);
  if (!fs.existsSync(u)) continue;
  try {
    for (const [kunci, d] of Object.entries((await import(u)).DATA || {})) { DATA[kunci] = d; ASAL[kunci] = ep; }
  } catch (e) { console.error('kit dilewati:', k, e.message.split('\n')[0]); }
}
const ada = k => fs.existsSync(new URL(`../../assets/forma/${k}.glb`, import.meta.url));
export const STOK = Object.entries(DATA).map(([kunci, d]) => { const r = { kunci, halus: 24, kotor: .5, poros: {}, anak: {}, gerak: {}, titik: {}, buka: [], ...d }; r.isi = d.isi ?? (ada(kunci + '-dalam') ? kunci + '-dalam' : undefined); return r; });
