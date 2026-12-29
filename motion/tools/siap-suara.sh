#!/usr/bin/env bash
# Pasang alat suara dialog di luar repo (tidak butuh skill motion-format). Aman diulang.  Pakai: motion/tools/siap-suara.sh [--kokoro]
# Supertonic (kode MIT) = suara tokoh; Whisper base.en = cek kata lengkap; --kokoro = tambah model Kokoro kalau ada tokoh yang memakainya.
set -euo pipefail
K="$HOME/kokoro"; S="$HOME/sherpa"; mkdir -p "$K" "$S"; [ -x "$K/v/bin/python" ] || python3 -m venv "$K/v"
"$K/v/bin/pip" install -q sherpa-onnx kokoro-onnx soundfile numpy scipy pocketsphinx
R=https://github.com/k2-fsa/sherpa-onnx/releases/download
ambil() { [ -d "$S/$1" ] && return 0; rm -rf "$S/$1.tmp"; mkdir "$S/$1.tmp"; curl -fsSL "$2" | tar xj -C "$S/$1.tmp"; mv "$S/$1.tmp" "$S/$1"; }
ambil supertonic $R/tts-models/sherpa-onnx-supertonic-tts-int8-2026-03-06.tar.bz2 & A=$!
ambil whisper $R/asr-models/sherpa-onnx-whisper-base.en.tar.bz2 & W=$!
wait $A; wait $W
if [ "${1:-}" = --kokoro ]; then for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s "$K/$f" ] || curl -fsSL -o "$K/$f" "https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f"; done; fi
command -v ffmpeg > /dev/null || echo "ffmpeg belum ada: apt-get install -y ffmpeg"; echo "siap: $K/v/bin/python"
