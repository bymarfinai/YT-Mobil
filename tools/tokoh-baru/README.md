# Tokoh turunan Tony baru

Rico, Lou, Dex, dan Marv versi baru dibuat dari badan, rangka, dan bentuk muka `tony-baru`, tanpa kredit. Karena rangkanya sama, semua gerak Tony langsung jalan.

- `t_<nama>.py`: resep satu tokoh. Warna, bentuk badan dan muka, serta bagian tempelan (rambut, kumis, janggut, kacamata, topi, kerah, kancing).
- `bentuk3d.py`: pembuat bagian tempelan. `gundul.py`: kulit kepala tanpa rambut. `turun.py` → `tekstur.py` → `rakit.py` → `rakit.mjs`: bentuk, gambar kulit, bobot tulang, GLB.
- `sumber.tar.xz`: data badan Tony (bentuk, rangka, UV).
- `buat.sh`: menjalankan semuanya, sekitar satu menit per tokoh.

Tokoh baru lain: salin satu `t_*.py`, ubah, jalankan `buat.sh`, taruh GLB di `assets/tokoh/`, lalu daftarkan di `engine/tokoh-baru.js`. Mata, hidung, dan mulut tetap satu mesh muka (dibentuk lewat `lengkung`), supaya raut tidak bersambungan.
