# Деплой лендинга ГАНИМЕД на Ubuntu-сервер с Nginx

Пошаговая инструкция: Next.js (standalone-сборка) слушает `127.0.0.1:3000`, Nginx принимает 80/443 и проксирует на него.

---

## Шаг 0. Что нужно

- Ubuntu 20.04 / 22.04 / 24.04
- Домен, направленный A-записью на IP сервера (для HTTPS; можно и без домена — по IP)
- SSH-доступ с правами sudo

```bash
ssh root@SERVER_IP
adduser deploy && usermod -aG sudo deploy   # опционально: отдельный пользователь
```

---

## Шаг 1. Обновить систему и поставить базовый софт

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git nginx ufw
```

## Шаг 2. Установить Bun и Node.js

```bash
# Bun (основной рантайм проекта)
curl -fsSL https://bun.sh/install | bash
source ~/.bashrc
bun --version

# Node.js 20 (нужен для Next.js-сборки и на случай запуска через node)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v
```

## Шаг 3. Разместить код проекта

Вариант А — git (рекомендуется):

```bash
sudo mkdir -p /var/www/ganimed
sudo chown $USER:$USER /var/www/ganimed
git clone https://github.com/Kirill-B2019/GND_main-node.git /var/www/ganimed
```

Вариант Б — залить папку проекта локально (со своей машины):

```bash
rsync -avz --exclude node_modules --exclude .next --exclude db/*.db \
  ./ user@SERVER_IP:/var/www/ganimed/
```

## Шаг 4. Зависимости и сборка

```bash
cd /var/www/ganimed

# .env (создать, если нет)
cat > .env <<'EOF'
DATABASE_URL=file:/var/www/ganimed/db/custom.db
EOF
mkdir -p db

bash scripts/fetch-bg.sh   # фоновая картинка Hero (public/ganimed-bg.png)
bun install
bunx prisma generate
bun run db:push        # создаст SQLite-файл по пути из DATABASE_URL
bun run build          # next build + копирование static/public в .next/standalone
```

Проверить, что сервер стартует:

```bash
NODE_ENV=production PORT=3000 bun .next/standalone/server.js
# в другом терминале:
curl -I http://127.0.0.1:3000   # должно быть HTTP/1.1 200 OK
```

## Шаг 5. Автозапуск через systemd

```bash
sudo cp /var/www/ganimed/deploy/ganimed.service /etc/systemd/system/ganimed.service
sudo nano /etc/systemd/system/ganimed.service   # при необходимости поправить User/пути
sudo systemctl daemon-reload
sudo systemctl enable --now ganimed
systemctl status ganimed --no-pager
sudo journalctl -u ganimed -f   # логи, Ctrl+C для выхода
```

Сервис держит приложение на `127.0.0.1:3000` и автоматически перезапускает его при падении или перезагрузке сервера.

## Шаг 6. Настроить Nginx

```bash
sudo cp /var/www/ganimed/deploy/nginx-ganimed.conf /etc/nginx/sites-available/ganimed
sudo nano /etc/nginx/sites-available/ganimed     # заменить your-domain.ru на ваш домен
sudo ln -s /etc/nginx/sites-available/ganimed /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default      # убрать заглушку
sudo nginx -t                                    # проверка синтаксиса
sudo systemctl reload nginx
```

Проверка извне:

```bash
curl -I http://ВАШ_ДОМЕН_ИЛИ_IP     # HTTP 200
```

## Шаг 7. HTTPS (бесплатный сертификат Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.ru -d www.your-domain.ru
# certbot сам перепишет конфиг: добавит listen 443 ssl и редирект 80→443
sudo systemctl status certbot.timer   # автопродление включено
```

Если домена нет — HTTPS можно получить только с доменом; по IP сайт будет работать по HTTP.

## Шаг 8. Файрвол

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'   # 80 + 443
sudo ufw enable
sudo ufw status
```

> Порт 3000 наружу НЕ открываем — приложение доступно только через Nginx.

---

## Обновление сайта (деплой новой версии)

```bash
cd /var/www/ganimed
git pull
bash scripts/fetch-bg.sh
bun install
bunx prisma generate && bun run db:push   # если менялась схема БД
bun run build
sudo systemctl restart ganimed
```

Структура файлов деплоя:

| Файл | Куда положить |
|---|---|
| `deploy/ganimed.service` | `/etc/systemd/system/ganimed.service` |
| `deploy/nginx-ganimed.conf` | `/etc/nginx/sites-available/ganimed` |
| `scripts/fetch-bg.sh` | выполняется в папке проекта (`bash scripts/fetch-bg.sh`) |

---

## Диагностика

| Проблема | Команда |
|---|---|
| Сайт отдаёт 502 | `systemctl status ganimed` — упал ли процесс; `journalctl -u ganimed -n 50` |
| Ошибка сборки | собрать вручную `bun run build` и читать вывод |
| Порт занят | `sudo ss -tlnp | grep :3000` |
| Nginx не стартует | `sudo nginx -t` — смотреть строку ошибки |
| Сертификат истёк | `sudo certbot renew --dry-run` |

---

## Альтернатива: Docker (кратко)

Если удобнее Docker: `docker build` на базе `node:20-alpine`, внутри `bun install && bun run build`,
запуск `node .next/standalone/server.js`, а Nginx проксирует на контейнер. База SQLite монтируется
томом (`-v ganimed-db:/app/db`). Классическая связка systemd + Nginx из этого файла — проще и легче.
