#!/usr/bin/env bash
# Готовит графические ассеты для сайта:
#   public/logo-gnd-mark.png  — знак-планета логотипа (шапка, подвал)
#   src/app/icon.png          — favicon (планета на фоне #1d1d1d)
#   public/logo-gnd.png       — полный логотип: bash scripts/fetch-bg.sh --full
#
#   public/ganimed-bg.png     — фон Hero/CTA скриптом НЕ создаётся:
#                               это сгенерированный арт, копируется с машины
#                               разработчика (см. DEPLOY.md, шаг 4):
#                               scp public/ganimed-bg.png user@SERVER_IP:/var/www/ganimed/public/
#
# Источник лого: https://aml.gnd-net.com/images/logo-gnd.png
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

# 3. Фон Hero — проверка наличия (в репозитории его нет)
if [ ! -f "public/ganimed-bg.png" ]; then
  echo ""
  echo "ВНИМАНИЕ: public/ganimed-bg.png отсутствует!"
  echo "Это сгенерированный арт (в репозитории не хранится)."
  echo "Скопируйте его с машины разработчика:"
  echo "  scp public/ganimed-bg.png USER@SERVER_IP:/var/www/ganimed/public/"
  echo "Без него Hero и CTA-блоки останутся без фоновой картинки (сайт продолжит работать)."
fi

echo "Готово. Ассеты на месте."
