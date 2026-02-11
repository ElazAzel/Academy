# Architecture Notes

## Frontend stack
- Next.js 14 (App Router)
- TypeScript strict mode
- ESLint next/core-web-vitals

## Route groups
- Public: marketing/catalog/pricing
- Auth: learner experience
- Studio: instructor + curator
- Admin: operations + enterprise

## API layer
- `/api/health`
- `/api/webhooks/payment`
- `/api/webhooks/completion`
- `/api/auth`

## Next steps
1. Подключить реальную auth (Clerk/Auth.js/Supabase Auth)
2. Ввести DB schema (Prisma + Postgres)
3. Реализовать RBAC middleware
4. Добавить UI kit и дизайн-токены
5. Подключить analytics SDK и event pipeline
