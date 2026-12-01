#!/usr/bin/env bash
# Готовит графические ассеты для сайта:
#   public/logo-gnd-mark.png  — знак-планета логотипа (шапка, подвал)
#   src/app/icon.png          — favicon (планета на фоне #1d1d1d)
#   public/logo-gnd.png       — полный логотип: bash scripts/fetch-bg.sh --full
#   public/gndgani.png        — токены GND и GANI для Hero
#                               (как на nexus-invest.fund/ganimed)
#
# Источник лого: https://aml.gnd-net.com/images/logo-gnd.png
# Источник токенов: https://nexus-invest.fund/assets/imgs/page/homepage1/gndgani.png
# Запуск: bash scripts/fetch-bg.sh
set -euo pipefail

SRC_DIR="assets-src"
mkdir -p "$SRC_DIR" public src/app

# 1. Исходник логотипа (скачивается один раз, кешируется в assets-src/)
if [ ! -f "$SRC_DIR/logo-gnd.png" ]; then
  echo "Скачиваю логотип GANYMEDE Blockchain..."
  curl -fsSL "https://aml.gnd-net.com/images/logo-gnd.png" -o "$SRC_DIR/logo-gnd.png"
fi

# 2. Обработка лого: luminance -> alpha (прозрачный фон), favicon на #1d1d1d
if command -v bun >/dev/null 2>&1; then
  bun scripts/prepare-assets.mjs ${1:-}
else
  node scripts/prepare-assets.mjs ${1:-}
fi

# 3. Токены GND и GANI для Hero — скачивается локально, горячих ссылок нет:
if [ ! -f "public/gndgani.png" ]; then
  echo "Скачиваю токены GND и GANI (gndgani.png)..."
  curl -fsSL "https://nexus-invest.fund/assets/imgs/page/homepage1/gndgani.png" -o "public/gndgani.png"
fi

# Примечание: public/ganimed-bg.png (сгенерированный арт планеты) Hero больше
# не использует — копировать его с машины разработчика больше не нужно.

echo "Готово. Ассеты на месте."
