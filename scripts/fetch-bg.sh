#!/usr/bin/env bash
# Скачивает фоновую картинку Hero (ganimed-bg.png) в public/
# Источник: https://nexus-invest.fund/ganimed
# Запуск: bash scripts/fetch-bg.sh
set -euo pipefail

URL="https://nexus-invest.fund/assets/imgs/page/homepage1/ganimed-bg.png"
OUT="public/ganimed-bg.png"

mkdir -p public

if [ -f "$OUT" ]; then
  echo "OK: $OUT уже существует ($(wc -c < "$OUT") байт)"
  exit 0
fi

curl -fsSL "$URL" -o "$OUT"
echo "OK: скачано $OUT ($(wc -c < "$OUT") байт)"
