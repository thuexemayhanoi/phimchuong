#!/bin/sh
# Một lệnh làm trọn một phim, khâu nào xong rồi thì bỏ qua:  sh xuong/lam.sh <thư mục phim> [--nhanh]
# --nhanh: quay 360x640 để xem thử.   QUAY="--net" sh xuong/lam.sh ...: thêm tùy chọn cho khâu quay.   Cần: node, ffmpeg, Google Chrome, python3 có numpy scipy opencv, giọng ở ~/.vieneu-tts. Không cần card đồ họa, không gọi API.
set -e; D="$1"; X="$(cd "$(dirname "$0")" && pwd)"; PY="${PY_GIONG:-$HOME/.vieneu-tts/venv/bin/python}"
"$PY" "$X/giong.py" "$D"; node "$X/lap.mjs" "$D"; node "$X/soat.mjs" "$D" | head -1; "$PY" "$X/tron.py" "$D"; "$PY" "$X/nghe.py" "$D" | tail -1
ID=$(python3 -c "import json,sys;print(json.load(open(sys.argv[1]+'/ra/phim.json'))['id'])" "$D")
if [ "$2" = "--nhanh" ]; then node "$X/quay.mjs" "$D/ra/phim.json" "$D/ra/thu" --moi .5 --w 360 --h 640 --N 1 --tl 1; echo "ảnh xem thử ở $D/ra/thu"; exit 0; fi
rm -rf "$D/ra/doan"; node "$X/quay.mjs" "$D/ra/phim.json" "$D/ra/khung" $QUAY; python3 "$X/ghep.py" "$D"; python3 "$X/qa.py" "$D" "$D/ra/$ID.mp4"
