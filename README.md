# Практическая работа №1: Маршрутизация и Layouts в Next.js

Проект выполнен в рамках изучения App Router: работа со статическими и динамическими маршрутами, клиентской навигацией (`Link`, `useRouter`), а также обёртками `layout.tsx` и `template.tsx`.

## Как запустить проект

1. Установите зависимости: `npm install`
2. Запустите сервер для разработки: `npm run dev`
3. Откройте в браузере `http://localhost:3000`.

## Структура маршрутов

* `/` — Главная страница (`app/page.tsx`)
* `/about` — Страница «О нас» (`app/about/page.tsx`)
* `/blog` — Список постов (`app/blog/page.tsx`)
* `/blog/[id]` — Страница конкретного поста (`app/blog/[id]/page.tsx`)
* `/blog/[id]/comments/[commentId]` — Вложенный маршрут комментария (`app/blog/[id]/comments/[commentId]/page.tsx`)
* `/courses` — Раздел «Курсы» (`app/courses/page.tsx`)
* `/courses/[id]` — Страница выбранного курса (`app/courses/[id]/page.tsx`)
