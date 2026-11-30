#!/usr/bin/env bash
# Загружает исходные графические ассеты и готовит их для сайта:
#   public/ganimed-bg.png     — фон Hero/CTA (планета, прозрачный фон)
#   public/logo-gnd-mark.png  — знак-планета логотипа (шапка, подвал)
#   src/app/icon.png          — favicon (планета на фоне #1d1d1d)
# Полный логотип (public/logo-gnd.png): bash scripts/fetch-bg.sh --full
#
# Источники:
#   лого — https://aml.gnd-net.com/images/logo-gnd.png
#   фон  — https://nexus-invest.fund/ganimed
#
# Запуск: bash scripts/fetch-bg.sh
set -euo pipefail

SRC_DIR="assets-src"
mkdir -p "$SRC_DIR" public src/app

# 1. Исходники (скачиваются один раз, кешируются в assets-src/)
if [ ! -f "$SRC_DIR/logo-gnd.png" ]; then
  echo "Скачиваю логотип GANYMEDE Blockchain..."
  curl -fsSL "https://aml.gnd-net.com/images/logo-gnd.png" -o "$SRC_DIR/logo-gnd.png"
fi
if [ ! -f "$SRC_DIR/ganimed-bg.png" ]; then
  echo "Скачиваю фоновую картинку Hero..."
  curl -fsSL "https://nexus-invest.fund/assets/imgs/page/homepage1/ganimed-bg.png" -o "$SRC_DIR/ganimed-bg.png"
fi

# 2. Обработка: luminance -> alpha (прозрачный фон), favicon на #1d1d1d
if command -v bun >/dev/null 2>&1; then
  bun scripts/prepare-assets.mjs ${1:-}
else
  node scripts/prepare-assets.mjs ${1:-}
fi

echo "Готово. Ассеты на месте."
