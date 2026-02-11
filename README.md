# AI Academy Platform (Vercel-ready scaffold)

Стартовая структура проекта для развёртывания на **Vercel** с использованием **Next.js App Router**.

## Быстрый старт

```bash
npm install
npm run dev
```

## Скрипты

- `npm run dev` — локальный запуск
- `npm run build` — production build
- `npm run start` — запуск собранного приложения
- `npm run lint` — линтинг
- `npm run typecheck` — проверка TS-типов
- `npm run check` — typecheck + lint

## Ключевая структура

- `app/(public)` — публичные страницы
- `app/(auth)` — кабинет ученика
- `app/(studio)` — зоны преподавателя/куратора
- `app/(admin)` — админка и enterprise-разделы
- `app/api` — API routes и webhooks
- `components` — UI и feature-компоненты
- `lib` — типы, утилиты, константы, analytics/auth слой
- `docs` — архитектурные заметки

## Deploy

Проект настроен для деплоя в Vercel через `vercel.json`.
