#!/usr/bin/env bash
# Bangun tokoh turunan Tony baru: bash tools/tokoh-baru/buat.sh <rico|lou|dex|marv> <folder kerja di LUAR repo>   → <folder kerja>/<nama>-baru.glb
# Perlu sekali saja di folder kerja: python3 + numpy scipy pillow (PY=... kalau venv) dan `npm i @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions meshoptimizer`. Jangan npm install di repo.
set -euo pipefail
D=$(cd "$(dirname "$0")" && pwd); n=$1; K=$(cd "$2" && pwd); PY=${PY:-python3}; W=$K/$n
mkdir -p "$W"; tar -C "$W" -xJf "$D/sumber.tar.xz"; cp "$D/rakit.mjs" "$K/rakit-tokoh.mjs"; cd "$W"; export TOKOH=t_$n PYTHONDONTWRITEBYTECODE=1
"$PY" "$D/turun.py"; "$PY" "$D/tekstur.py" >/dev/null; "$PY" "$D/rakit.py" | tail -2; node "$K/rakit-tokoh.mjs" | tail -1; cp model/tony-muka.glb "$K/$n-baru.glb"
