# Aset 021: The Sunken Car, Part 1 (2 Jan 2027)

Status: **disetujui pemilik repo (2 Jan 2027)**; jangan ubah tampilannya. Lembar: `lembar.jpg` (susunan `lembar.json`). Generator: `tools/forma/kit-sunken.mjs`.

| Adegan | Kunci | Bagian bergerak / catatan |
|---|---|---|
| 1 Danau | `derek-danau`, `kait-danau` | Kait benda terpisah; tali dari ujung lengan (titik `kait`) ke blok kait digambar di engine. Susunan: `susun-angkat.json` |
| 1–3 Lumpur | `mobil-sport-lumpur` | Dipasang di titik yang sama dengan mobilnya, dikikis di engine waktu disemprot |
| 2–9 Mobil Lou | `mobil-sport-karatan` | `fl fr rl rr` (x), `kap` (x 0..−1,1), `pintual`/`pintuar` (y), `panell` (lepas utuh, di baliknya rangka), `tuas`, `tutupoli`. Tulisan pelat BIG LOU = FORMA_HIAS |
| 3 Semprot | `mesin-semprot`, `genggam-tongkat-semprot` | roda; `pelatuk`. Slang dan air digambar di engine |
| 4, 9 Kunci | `genggam-kunci-mobil-tua` | dibesarkan 1,6× supaya kebaca |
| 6 Palu | `genggam-palu` | stok |
| 7 Foto | `genggam-foto-mesin` | gambar mesin = FORMA_HIAS |
| 8 Kapur | `genggam-kapur` | garisnya digambar di engine |
| Set | `studio-bolt-2` | stok, disetujui |

Poros, batas gerak, dan titik (pelat, rangka, tutup oli, tuas, duduk, berdiri) ada di `DATA.<kunci>` generator.

## Cek

- Kompilasi `--strict` lulus; kedip ≤ 0,01% di semua benda; tekstur melar 0,0%.
- Ukuran mobil ±4,3 × 1,7 × 1,2 m (perkiraan artistik, mobil rekaan, bukan tiruan satu model).
- `potret.mjs --hias 1` = opsi baru supaya tulisan dan gambar hias ikut dipotret.

## Belum ada

- Danau, tepi, air, semprotan, lumpur yang mengalir, kabel putus, garis kapur, dompet Marv: dibuat di adegan.
- Delapan gerak baru (daftar di naskah).
- Belum dicoba dipegang tokoh atau dipasang di dalam studio.
