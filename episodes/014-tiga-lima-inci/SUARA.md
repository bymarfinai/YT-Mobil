# 014 "Thirty-Five Inches" (PULSE) · Suara

31 Des 2026. ElevenLabs `eleven_v4`, izin user 31 Des 2026 (maks 850 huruf). Terpakai 812 huruf termasuk arahan nada, 18 rekaman, satu kali per kalimat, tanpa ulangan. **Disetujui user 31 Des 2026 ("Lanjut bikin video").** Suara versi lama tetap di `episodes/014-pizza-car-p4/`, tidak diubah.

- `voice.mp3` 69,5 detik, 21 giliran, 134 kata, kata-katanya sama dengan `episodes/001-pizza-car/naskah-p4-pulse.md`. Kata dicek dengan Whisper: lengkap. Pembuatnya tidak bisa mendengar; enak atau tidaknya dinilai user.
- Suara tokoh dari `motion/suara-tokoh.json`. Rico = narator. Tony tidak bicara di Part ini.
- Satu rekaman Rico dipotong jadi tiga (montase) dan satu jadi dua ("Three inches." / "Two.") supaya jatuh di gambarnya.
- Sela untuk bunyi: KREK 0–0,5 · KREK 31,8–32,7 · per 36,8–37,8 dan 39,7–40,5 · DUM 59,2–61 · klik, api, sorak, lampu mati 63,5–65,9.
- Rakit ulang: `~/kokoro/v/bin/python motion/tools/dialog-gratis.py 014-tiga-lima-inci --fonem "oven's=AH V AH N Z" --fonem "crane's=K R EY N Z" --fonem "nothing's=N AH TH IH NG Z" --fonem "floor's=F L AO R Z" --fonem "grandpa's=G R AE N D P AA Z"`
