# YS! Studio — лендинг студии красоты

<p align="center">
  <a href="https://dirtyplayboy.github.io/ys-studio/"><img src="https://img.shields.io/badge/🌐_Демо-GitHub_Pages-2ea44f?style=flat-square" alt="Демо"></a>
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white" alt="CSS">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black" alt="JS">
  <img src="https://img.shields.io/badge/License-MIT-yellow?style=flat-square" alt="MIT">
</p>

Продакшн-лендинг студии красоты **YS! Studio** (Домодедово): ногтевой сервис, подология, брови, ресницы, массаж и учебный центр.

![YS! Studio](assets/images/hero-studio.webp)

## ✨ Особенности

- Нулевые зависимости: чистые HTML, CSS и JavaScript — без сборки
- Адаптивная вёрстка, SPA-навигация по якорям
- 3D-эффекты, плавные анимации и интерактивные карточки услуг
- Отзывы из данных Яндекс.Карт (`data/reviews-data.js`)
- Оптимизированные WebP-изображения с `<link rel="preload">` для hero
- Готово к публикации на GitHub Pages или любом статическом хостинге

## 📁 Структура

```
index.html        единственная страница
styles.css        все стили (адаптив, анимации, 3D)
script.js         слайдеры, отзывы, 3D-эффекты, формы
assets/images/    фото студии и работ (jpg + webp)
data/             отзывы: reviews.json → reviews-data.js
```

## 🚀 Запуск локально

Сборка не требуется — достаточно любого статического сервера:

```bash
python -m http.server 8080
# или
npx serve .
```

Затем открыть `http://localhost:8080`.

## 🔄 Отзывы

Источник — `data/reviews.json`; `data/reviews-data.js` генерируется из него и подключается страницей.
Генерируемый файл вручную не редактируется.

## 📄 Лицензия

[MIT](LICENSE) © 2026 Evgeni Salamakha
