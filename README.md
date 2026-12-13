# Post Blog

Веб-застосунок на Node.js, Express.js і MongoDB, де можна створювати, переглядати, редагувати та видаляти пости. Реалізовано за патерном MVC.

## Технології
Node.js, Express, EJS, MongoDB Atlas, Mongoose

## Структура
- `models/` - модель Post (Model)
- `views/` - EJS-шаблони (View)
- `controllers/` - логіка (Controller)
- `routes/` - маршрути

## Як запустити локально
1. Встановити Node.js (v20 або новіше).
2. Клонувати репозиторій і перейти в папку:
   ```
   git clone https://github.com/ТВІЙ_НІК/post-blog.git
   cd post-blog
   ```
3. Встановити залежності: `npm install`
4. Створити файл `.env` у корені з рядком підключення до MongoDB:
   ```
   MONGO_URI=твій_рядок_підключення
   ```
5. Запустити: `npm run dev`
6. Відкрити http://localhost:3000

## Деплой
Посилання на задеплоєний застосунок: (додам після деплою)