#!/bin/sh
# Chốt một lô trước khi commit: manifest → Excel → checkpoint → manifest lần cuối → soát lại.   sh cong-cu/chot-lo.sh
# TINH_LAI: lệnh tính lại công thức Excel bằng LibreOffice (không có thì Excel tự tính khi mở).
set -e; cd "$(dirname "$0")/.."; X=matrix/Lang-Chuong-200-chu-de-va-tai-san.xlsx
python3 cong-cu/kiem-ke.py; python3 cong-cu/lap-excel.py "$X"; [ -n "$TINH_LAI" ] && $TINH_LAI "$X" 180 | tr -d '\n ' && echo
python3 cong-cu/checkpoint.py; python3 cong-cu/kiem-ke.py >/dev/null; python3 cong-cu/kiem-ke.py --soat; find cong-cu xuong -name __pycache__ -prune -exec rm -r {} + 2>/dev/null || true
