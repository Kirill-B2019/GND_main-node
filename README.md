# ГАНИМЕД — смарт-блокчейн экосистемы НЕКСУС

Одностраничный лендинг блокчейна ГАНИМЕД: токенизация RWA, экологические и гуманитарные токены, майнинг собственной ЦФА **mGND** (259-ФЗ, налогообложение — 282-ФЗ).

> KB @CerberRus — Nexus Invest Team

---

## Технологии

| Слой | Стек |
|---|---|
| Framework | Next.js 16 (App Router, standalone output) |
| Язык | TypeScript 5 |
| Стиль | Tailwind CSS 4, shadcn/ui, Lucide-иконки |
| Шрифты | Manrope + JetBrains Mono (next/font) |
| i18n | RU/EN, хранение выбора в cookie `ganimed-lang`, по умолчанию русский |
| БД | Prisma ORM + SQLite (задел под будущие сервисы) |

## Секции лендинга

1. **Hero** — фоновая графика `ganimed-bg.png` с анимацией zoom (18с), статус-строка сети (chain_id `ganimed-1`, VM: EVM + WASM + Move)
2. **Опоры** — 6 технологических фундаментов (GND-st1 + KYC, гибридный PoSA, AI, circuit-breakers, 3 VM)
3. **Характеристики** — TPS 1500–5000, финальность ≤10с, ГОСТ Р 34.10/34.11/34.12, СКЗИ ФСБ
4. **Токены** (7, с фильтром по категориям):
   - **GND** — утилитарный (газ, стейкинг, DeFi)
   - **GANI** — управление (DAO, vote-escrow)
   - **mGND** — майнинг · собственная ЦФА (259-ФЗ · 282-ФЗ)
   - **iGND** — индексный: корзина RWA, авторебалансировка, **смягчение последствий инвестиционных рисков**
   - **GND-RWA** — утилитарное цифровое право (pause/freeze/cap)
   - **GND-ECO** — экологические токены (углеродные единицы 296-ФЗ)
   - **GND-HUM** — гуманитарные токены (адресные пожертвования, прозрачность end-to-end)
5. **Майнинг mGND** — как майнятся собственные ЦФА: 5 шагов (узел → залог → PoSA → выпуск → использование), APR 8–21%, правовой контур (реестр ЦФА, оператор ИС, 259-ФЗ / 282-ФЗ)
6. **AI-управление** — GNN, аномалии, маршрутизация, комплаенс (115-ФЗ)
7. **Шардинг** — State + Execution, 4–128 шард, Beacon-слой
8. **Кросс-чейн мосты** — GANIMED-cross, IBC, LayerZero, Wormhole V2
9. **Архитектура** — 5 слоёв (L0 libp2p+ГОСТ → L4 приложения)
10. **Roadmap** — 7 фаз, фаза 4 готова
11. **Экосистема НЕКСУС** — 6 продуктов (ГАНИМЕД, НЕКСУС, СФОРДЕКС, НЕКСУС-ДЕПО, Marketplace, НЕКСУС-Лаборатория)
12. **CTA + Footer** — правовые ссылки и подпись

## Локальный запуск

```bash
bun install
bash scripts/fetch-bg.sh       # скачивает фоновую картинку Hero в public/
cp .env.example .env          # или создайте .env: DATABASE_URL=file:./db/custom.db
mkdir -p db
bun run db:push               # инициализация SQLite
bun run dev                   # http://localhost:3000
```

## Сборка для production

```bash
bash scripts/fetch-bg.sh       # если ещё не выполнялся
bun run build                 # next build (standalone) + копирование static/public
bun run start                 # запуск .next/standalone/server.js на 3000
```

## Деплой на Ubuntu + Nginx

Полная пошаговая инструкция — **[DEPLOY.md](./DEPLOY.md)**: Bun/Node, сборка, systemd-сервис
(`deploy/ganimed.service`), reverse-proxy Nginx (`deploy/nginx-ganimed.conf`),
HTTPS через certbot, файрвол ufw, диагностика.

Кратко:

```bash
sudo cp deploy/ganimed.service /etc/systemd/system/
sudo cp deploy/nginx-ganimed.conf /etc/nginx/sites-available/ganimed
sudo ln -s /etc/nginx/sites-available/ganimed /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo systemctl enable --now ganimed
```

## Структура проекта

```
src/
  app/            # page.tsx (сборка секций), layout.tsx, globals.css (тема + анимации)
  components/     # landing/* — все секции лендинга
  lib/            # translations.ts (RU/EN), lang-store.ts (cookie), use-t.ts
  components/ui/  # shadcn/ui
deploy/
  ganimed.service     # systemd-юнит
  nginx-ganimed.conf  # reverse-proxy конфиг
scripts/
  fetch-bg.sh         # загрузка фоновой картинки Hero в public/
DEPLOY.md             # инструкция деплоя Ubuntu + Nginx
```

> Фоновая картинка Hero (`public/ganimed-bg.png`) не хранится в репозитории —
> скачайте её один раз скриптом `bash scripts/fetch-bg.sh` (источник: nexus-invest.fund/ganimed).
> Без неё Hero работает (тёмный фон), но без графики.

---

© НЕКСУС-ИНВЕСТ ФОНД · KB @CerberRus — Nexus Invest Team
