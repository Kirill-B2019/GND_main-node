# Деплой лендинга ГАНИМЕД на Ubuntu-сервер с Nginx

Полная инструкция «с нуля до продакшена»: Ubuntu 20.04 / 22.04 / 24.04, Nginx, HTTPS.

Архитектура: Next.js собирается в standalone-режим и слушает `127.0.0.1:3000`
(запуск через systemd), Nginx принимает 80/443, раздаёт кеш-заголовки и
проксирует запросы на приложение. База — SQLite-файл в `db/`.

---

## Шаг 0. Что нужно

- Сервер Ubuntu 20.04 / 22.04 / 24.04 (минимум 1 vCPU / 1 GB RAM / 10 GB SSD)
- Домен, направленный A-записью на IP сервера (нужен для HTTPS; без домена сайт работает по IP по HTTP)
- SSH-доступ с правами sudo

```bash
ssh root@SERVER_IP
# опционально: отдельный пользователь вместо root
adduser deploy && usermod -aG sudo deploy
su - deploy
```

---

## Шаг 0.1. Если на сервере уже что-то работает (Docker, PostgreSQL, блокчейн)

Лендинг изолирован от остальных сервисов: собственная SQLite-база (файл
`db/custom.db`, PostgreSQL не используется), приложение слушает только
`127.0.0.1:3000`, отдельный systemd-сервис. Работающий Docker с блокчейном
и PostgreSQL продолжат работать без изменений, но перед установкой проверьте:

```bash
# 1. Занятые порты — критичны 80, 443 и 3000
sudo ss -tlnp | grep -E ':(80|443|3000)\s'

# 2. Контейнеры Docker и их опубликованные порты
sudo docker ps --format 'table {{.Names}}\t{{.Ports}}'

# 3. Свободная память (сборка next build требует ~1–2 GB)
free -h
```

Интерпретация результатов:

| Результат | Действие |
|---|---|
| 80/443 свободны | деплой по инструкции ниже, существующим сервисам ничего не грозит |
| 80/443 заняты контейнером Docker | не устанавливать второй прокси: добавить наш сайт в уже работающий прокси (nginx/traefik/caddy) как новый upstream на `127.0.0.1:3000` — см. пример ниже |
| Порт 3000 занят | сменить порт: в `/etc/systemd/system/ganimed.service` (`PORT=3100`) и в `proxy_pass` конфига Nginx |
| RAM < 2 GB | добавить swap: `sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile` (плюс строка в `/etc/fstab`), либо собирать на другой машине и заливать готовую `.next/standalone` через rsync |

Пример блока для уже работающего внешнего прокси (вместо шага 7):

```nginx
# в существующий nginx/traefik/caddy добавить location/server:
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection "upgrade";
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto $scheme;
}
```

Предостережения при совместном размещении:

- **Не делайте `apt upgrade` без необходимости** — обновление `docker.io`/
  `containerd` перезапускает контейнеры. Достаточно
  `sudo apt install -y curl git nginx ufw` без полного upgrade.
- **ufw**: опубликованные порты Docker работают в обход ufw (Docker пишет свои
  правила в iptables) — включение файрвола по шагу 9 не отрежет контейнеры.
  Но проверьте после `ufw enable`, что SSH и нужные сервисы доступны.
- **nginx уже установлен** — apt просто допишет пакет, конфликтов нет;
  только не удаляйте чужие конфиги из `sites-enabled/` (шаг 7 удаляет только
  стандартную заглушку `default`).

## Шаг 1. Поставить базовый софт

> Если на сервере уже работают Docker-контейнеры (блокчейн, PostgreSQL) —
> НЕ делайте полный `apt upgrade`: обновление `docker.io`/`containerd`
> перезапускает контейнеры. Установите только нужные пакеты:

```bash
sudo apt update
sudo apt install -y curl git nginx ufw
```

## Шаг 2. Установить Bun и Node.js

```bash
# Bun — основной рантайм проекта
curl -fsSL https://bun.sh/install | bash
source ~/.bashrc
bun --version

# Node.js 20 — нужен для сборки Next.js
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs
node -v
```

## Шаг 3. Разместить код проекта

Вариант А — git (рекомендуется):

```bash
sudo mkdir -p /var/www/ganimed
sudo chown $USER:$USER /var/www/ganimed
git clone --branch main https://github.com/Kirill-B2019/GND_main-node.git /var/www/ganimed
```

Вариант Б — залить папку проекта со своей машины:

```bash
rsync -avz --exclude node_modules --exclude .next --exclude db/*.db \
  ./ user@SERVER_IP:/var/www/ganimed/
```

## Шаг 4. Графика сайта

В репозитории нет бинарной графики — её скачивает и готовит скрипт
`scripts/fetch-bg.sh`. Порядок:

```bash
cd /var/www/ganimed

# 4.1 Логотип, знак-планета и favicon — скрипт скачивает исходник
#     с aml.gnd-net.com и обрабатывает (sharp уже в зависимостях)
bash scripts/fetch-bg.sh          # + флаг --full, если нужен полный лого с текстом

# 4.2 Токены GND и GANI для Hero (public/gndgani.png) — скрипт скачивает
#     копию с nexus-invest.fund (внутри проекта, без горячих ссылок):
#     входит в шаг 4.1 (bash scripts/fetch-bg.sh)
```

Проверка: в `public/` должны лежать `gndgani.png`, `logo-gnd.png`,
`logo-gnd-mark.png`, в `src/app/` — `icon.png`.

> Порядок важен: графика должна быть на месте **до** сборки (шаг 5) —
> `next build` копирует `public/` внутрь standalone-сборки.

## Шаг 5. Зависимости, БД и сборка

```bash
cd /var/www/ganimed

# 5.1 .env
cat > .env <<'EOF'
DATABASE_URL=file:/var/www/ganimed/db/custom.db
EOF
mkdir -p db

# 5.2 Зависимости и клиент Prisma
bun install
bunx prisma generate

# 5.3 Создать/обновить SQLite-базу по пути из DATABASE_URL
bun run db:push

# 5.4 Сборка (next build + перенос static/public в .next/standalone)
bun run build
```

Проверить, что сервер стартует:

```bash
NODE_ENV=production PORT=3000 bun .next/standalone/server.js
# в другом терминале:
curl -I http://127.0.0.1:3000   # должно быть HTTP/1.1 200 OK
```

Остановить тестовый процесс (Ctrl+C) и переходить к systemd.

## Шаг 6. Автозапуск через systemd

```bash
sudo cp /var/www/ganimed/deploy/ganimed.service /etc/systemd/system/ganimed.service
sudo systemctl daemon-reload
# права: сервис работает от www-data (см. User= в ganimed.service),
# SQLite нужна запись в папку db/
sudo chown -R www-data:www-data /var/www/ganimed
sudo systemctl enable --now ganimed
systemctl status ganimed --no-pager
sudo journalctl -u ganimed -f    # логи в реальном времени, Ctrl+C — выход
```

Сервис держит приложение на `127.0.0.1:3000` и автоматически перезапускает
его при падении и после перезагрузки сервера.

> Если предпочитаете работать от своего пользователя — поменяйте
> `User=`/`Group=` в `/etc/systemd/system/ganimed.service` на `deploy`
> и пропустите `chown`.

## Шаг 7. Настроить Nginx

```bash
sudo cp /var/www/ganimed/deploy/nginx-ganimed.conf /etc/nginx/sites-available/ganimed
sudo nano /etc/nginx/sites-available/ganimed
#   → заменить your-domain.ru на ваш домен
#   → (работа только по IP: строку server_name заменить на «server_name _;»)

sudo ln -s /etc/nginx/sites-available/ganimed /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default      # убрать заглушку
sudo nginx -t                                    # проверка синтаксиса
sudo systemctl reload nginx
```

Проверка извне:

```bash
curl -I http://ВАШ_ДОМЕН_ИЛИ_IP     # HTTP/1.1 200 OK
```

В конфиг уже входят: gzip, security-заголовки, кеш-правила для `/_next/static/`
(365 дней, immutable) и картинок лендинга, WebSocket-апгрейд, `client_max_body_size 32M`.

### Шаг 7-Б. Домен уже обслуживается nginx с SSL и HTML-заглушкой

Типовая ситуация: nginx стоит на хосте, сертификат Let's Encrypt уже выпущен,
по `https://домен` отвечает статическая заглушка (файл `index.html` из `root ...`).
Задача — подключить лендинг к **существующему** server-блоку, не трогая SSL,
другие домены и Docker-контейнеры. Шаги 7 и 8 (certbot) в этом случае
**НЕ выполняются**.

Принцип: приложение разворачиваем сначала (шаги 1–6), nginx трогаем
в последнюю очередь — заглушка работает до самого переключения, даунтайма нет.

```bash
# 1) Найти server-блок домена
grep -rn "main-node.gnd-net.com" /etc/nginx/sites-enabled/ /etc/nginx/conf.d/ /etc/nginx/sites-available/

# 2) Бэкап всех конфигов nginx (путь для отката)
sudo cp -a /etc/nginx /root/nginx-backup-$(date +%F-%H%M)

# 3) Открыть найденный файл (обычно /etc/nginx/sites-available/<домен>)
sudo nano /etc/nginx/sites-available/<файл-домена>
```

Внутри server-блока с `listen 443 ssl` для этого домена:

- **СОХРАНИТЬ** все строки `listen 443 ssl`, `ssl_certificate`, `ssl_certificate_key`,
  SSL-настройки и заголовки — сертификат продолжает работать как есть;
- **СОХРАНИТЬ** `location /.well-known/acme-challenge/` (если есть) — через него
  продлевается сертификат;
- **ЗАМЕНИТЬ** отдачу заглушки (строки `root /var/www/...;` + `index index.html;`
  или `try_files ... /index.html;`) на проксирование:

```nginx
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location /_next/static/ {
        proxy_pass http://127.0.0.1:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
```

Server-блок с `listen 80` (редирект на HTTPS) и все прочие server-блоки
не менять. Если certbot добавил свои строки в `location /` — удалить только
их вместе с заглушкой, блоки `ssl_*` не трогать.

```bash
# 4) Проверить и применить без разрыва соединений
sudo nginx -t && sudo systemctl reload nginx
# reload, НЕ restart: при ошибке конфига nginx продолжит работать по-старому

# 5) Проверить сайт и продление сертификата
curl -sI https://main-node.gnd-net.com | head -1   # HTTP/2 200
sudo certbot renew --dry-run                        # certbot заново НЕ запускать!
```

Откат (если что-то пошло не так):

```bash
sudo rm -rf /etc/nginx
sudo cp -a /root/nginx-backup-<дата> /etc/nginx
sudo nginx -t && sudo systemctl reload nginx
# сайт вернётся к заглушке, приложение продолжает работать на 127.0.0.1:3000
```

## Шаг 8. HTTPS (бесплатный сертификат Let's Encrypt)

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.ru -d www.your-domain.ru
# certbot сам перепишет конфиг: добавит listen 443 ssl и редирект 80→443
sudo systemctl status certbot.timer   # автопродление включено
```

Проверить автопродление: `sudo certbot renew --dry-run`.
Без домена HTTPS недоступен — по IP сайт работает по HTTP.

## Шаг 9. Файрвол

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
# код обновляем от имени владельца файлов (www-data):
sudo -u www-data git -C /var/www/ganimed pull
cd /var/www/ganimed
sudo -u www-data bash scripts/fetch-bg.sh        # лого/иконка/токены Hero, если изменились
# ganimed-bg.png больше не нужен: Hero использует gndgani.png (шаг 4)
sudo -u www-data bun install
sudo -u www-data bunx prisma generate
sudo -u www-data bun run db:push                 # только если менялась схема БД
sudo -u www-data bun run build
sudo systemctl restart ganimed
```

## Резервная копия базы (SQLite)

```bash
sqlite3 /var/www/ganimed/db/custom.db ".backup '/root/backup-$(date +%F).db'"
# или просто скопировать файл, остановив сервис:
sudo systemctl stop ganimed && cp /var/www/ganimed/db/custom.db /root/backup.db && sudo systemctl start ganimed
```

Структура файлов деплоя:

| Файл | Куда положить |
|---|---|
| `deploy/ganimed.service` | `/etc/systemd/system/ganimed.service` |
| `deploy/nginx-ganimed.conf` | `/etc/nginx/sites-available/ganimed` |
| `scripts/fetch-bg.sh` | выполняется в папке проекта (`bash scripts/fetch-bg.sh`) |
| `public/gndgani.png` | скачивается скриптом `scripts/fetch-bg.sh` (копия с nexus-invest.fund) |

---

## Диагностика

| Проблема | Команда |
|---|---|
| Сайт отдаёт 502 | `systemctl status ganimed` — упал ли процесс; `sudo journalctl -u ganimed -n 50` |
| 502 после сборки | проверить, что `.next/standalone/server.js` существует (`bun run build` прошёл без ошибок) |
| Ошибка сборки | собрать вручную `bun run build` и читать вывод |
| Порт занят | `sudo ss -tlnp | grep :3000` |
| Nginx не стартует | `sudo nginx -t` — смотреть строку ошибки |
| SQLite: readonly database | права на `db/`: `sudo chown -R www-data:www-data /var/www/ganimed/db` |
| Сертификат истёк | `sudo certbot renew --dry-run` |
| Не открывается по IP | A-запись домена/IP; `sudo ufw status`; `server_name _;` в конфиге Nginx |

## Быстрая проверка всего стека

```bash
systemctl is-active ganimed     # active
curl -I http://127.0.0.1:3000   # 200
sudo nginx -t                   # syntax is ok
curl -I http://localhost        # 200 (через Nginx)
curl -sI https://your-domain.ru | head -1   # HTTP/2 200 (после certbot)
```

---

## Альтернатива: Docker (кратко)

Если удобнее Docker: `docker build` на базе `node:20-alpine`, внутри
`bun install && bun run build`, запуск `node .next/standalone/server.js`,
а Nginx проксирует на контейнер. База SQLite монтируется томом
(`-v ganimed-db:/app/db`), графика — томом или в образе. Классическая связка
systemd + Nginx из этого файла — проще и легче.
