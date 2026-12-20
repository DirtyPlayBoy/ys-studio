# AGENTS.md — YS Studio

Статический лендинг студии красоты YS! Studio (Домодедово). Без сборки и зависимостей.

## Структура

- `index.html` — единственная страница
- `styles.css`, `script.js` — стили и интерактив
- `assets/images/` — фото (jpg + webp-дубли)
- `data/` — отзывы: `reviews.json` (источник) → `reviews-data.js` (генерируемый)

## Команды

- Локальный просмотр: `python -m http.server 8080` или `npx serve .`

## Правила

- `scripts/` и `index.restored-from-transcript.html` — служебные, в git не попадают (gitignore).
- Не редактировать `data/reviews-data.js` руками — он генерируется скриптом синхронизации отзывов.
- Правки стилей вести в `styles.css`, версию кэша обновлять в `styles.css?v=N`.
