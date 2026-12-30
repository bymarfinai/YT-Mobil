# Uji Tony baru di video utuh (30 Des 2026)

Salinan 014 dengan satu beda: `"tony": {"resep": "tony-baru"}`, kit `tokoh-baru` sesudah `tentara`, dan `tokohBaru('tony', …)`. Video 014 sendiri tidak diubah. Adegan yang direkam: `curhat` (62,4–67) dan `lega` (5,9–9,3).

| Yang dilihat | Hasil |
|---|---|
| Pasang kit di perender utuh | Jalan, tanpa galat |
| Tinggi berdiri | 1,70 m (Lou 1,73, Dex 1,75; Tony lama 1,74 karena kepalanya besar) |
| Kaki | 2–3 mm dari lantai (Tony lama 14–17 mm) |
| Duduk (`wawancara`) | pantat di bangku; telapak kaki 2 cm di atas lantai karena bangkunya 0,47 m, sama dengan Tony lama, di luar bingkai |
| Mulut waktu bicara | Mengikuti dialog dan berhenti waktu diam. Raut `happy` tadinya hilang waktu bicara dan kalimat bercandanya terbaca cemas (senyum diredam 45%). **Sudah dibetulkan** di `tokoh-baru.js`: senyum dipertahankan, alis naik, rahang membuka lebih lebar |
| Tembus benda | `cek-tembus --ketat` semua 18 adegan: 0. Episode bernama `uji-*` tanpa `--ketat` dicek longgar |
| Waktu gambar | 1,63 dtk per gambar (lama) dan 1,70 (baru); `tentara-data.js` +1,5 MB |
| Tangan | **Cacat:** klip `wawancara`, tangan kiri masuk ke paha dan jempolnya tembus. `cek-tembus` tidak menangkapnya. Di sini ditutup di adegan: `raih(A, 'Left', …)` ke atas paha |

Cara menutupnya, dipanggil sesudah `pose('wawancara', …)`:

```js
const pahaTony = () => { const A = O.tony, a = A.tulang('LeftUpLeg').clone(), b = A.tulang('LeftLeg').clone(), f = b.clone().sub(a).normalize(), c = a.lerp(b, .74); c.y += .078; raih(A, 'Left', c, {jari: [f.x, f.y - .12, f.z], telapak: [0, -1, 0]}); };
```
