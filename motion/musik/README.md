# Musik per suasana

8 potongan salinan YT-Ronaldo (f744c69; di sana disetujui user 27 Des 2026): `tegang`, `menunggu`, `menang`, `kalah`, `haru`, `kilas-balik`, `misteri`, `harapan`. Contoh 12 detik ada di folder ini; panjangnya bebas lewat `motion/kit/musik.py`. Montase kerja bengkel: `musik_montase` di `motion/kit/racikan.py`.
```python
import musik
C(12.0, musik.untuk_campur('haru', 20), .3, nama='musik haru')
```
Pasang sekali: `apt-get install -y fluidsynth musescore-general-soundfont-lossless` (alat musik rekaman, lisensi MIT). Not karangan sendiri. Satu video pakai satu nada dasar (`kunci_nada` sama).
