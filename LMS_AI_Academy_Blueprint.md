# AI Academy Platform Blueprint (MVP → v1 → Scale)

## Vision & ICP (B2C/B2B)

### 1) Миссия
Сделать внедрение AI в бизнес и личную работу измеримым, безопасным и массовым: от первого результата за 7 дней до системного роста навыков команды за 90 дней.

### 2) Ценностное предложение
- **B2C:** понятный маршрут «диагностика → практика → проект → сертификат/портфолио», чтобы быстро применить AI в профессии.
- **B2B:** корпоративная система развития AI-компетенций с контролем прогресса, качества, комплаенса и ROI.

### 3) Key learning outcomes (измеримые)
1. Ученик внедрил минимум **3 AI-сценария** в работу/учёбу.
2. Сокращение времени на целевые задачи минимум на **20%** (self-report + manager validation для B2B).
3. Выполнен capstone-проект с rubric score не ниже **75/100**.
4. Освоены базовые практики AI-safety: приватность, фактчекинг, ограничения LLM.
5. Сформирован персональный AI-стек (инструменты + workflow + шаблоны).

### 4) ICP

#### B2C ICP
- Специалисты 20–40: маркетинг, продажи, HR, аналитика, ops, продакт, фриланс.
- Студенты старших курсов, junior/middle роли.
- Боль: «много контента, мало результата», нет системной практики и фидбека.

#### B2B ICP
- SMB/enterprise с 50–5000 сотрудников.
- Заказчики: L&D, HRD, Digital Transformation, функциональные руководители.
- Боль: низкая AI-adoption, отсутствие стандарта обучения и оценки влияния.

### 5) Варианты позиционирования
1. **AI Skills-to-Results Academy** — «Не учим AI, а доводим до результата в работе». (B2C)
2. **Enterprise AI Enablement Academy** — «Обучение, которое конвертируется в KPI команды». (B2B)
3. **Dual Platform** — единая академия для частных пользователей и корпоративных клиентов.

### 6) North Star Metric
**Result Milestone Rate (30d):** доля активных учеников, которые в течение 30 дней завершили подтверждённый практический AI-кейс.

### 7) KPI продукта (7)
1. **Activation D7** = onboarding + 1 урок + 1 практикум + 1 сообщение/взаимодействие.
2. **Time-to-Value** = медиана дней до первого внедрения.
3. **Course Completion Rate** / **Program Completion Rate**.
4. **Weekly Active Learners (WAL)** + stickiness WAU/MAU.
5. **Homework Quality Score** (rubric-based).
6. **Retention M1/M3** (B2C) и **Seat Utilization** (B2B).
7. **NPS/CSAT** после модуля и после программы.

---

## Architecture: сущности и связи (ERD в текстовом виде)

### 1) Доменные блоки
- **Identity & Access:** User, Role, Permission, Session, OAuthIdentity, Device.
- **Org & B2B:** Organization, Team, Membership, SeatLicense, Contract.
- **Learning Core:** Program, Course, Module, Lesson, Activity, Prerequisite, LearningPath.
- **Assessment:** Quiz, QuestionBank, Attempt, Submission, Rubric, Grade, ReviewerDecision.
- **Cohort & Communication:** Cohort, Enrollment, ChatRoom, Message, Announcement, LiveSession.
- **Commerce:** Product, PricePlan, Subscription, Order, Payment, Invoice, PromoCode.
- **Credentialing:** CertificateRule, Certificate, Badge, SkillTag.
- **Support & Moderation:** Ticket, Complaint, ModerationAction, Ban.
- **Analytics & Security:** EventLog, AuditLog, SecurityEvent, FraudSignal.
- **Integrations:** SSOConfig, SCIMProvisioning, WebhookEndpoint, CRMContactSync.

### 2) Ключевые связи
- User M:N Organization через Membership.
- Organization 1:N Team; Team 1:N Membership.
- Program 1:N Course; Course 1:N Module; Module 1:N Lesson; Lesson 1:N Activity.
- User M:N Course/Program через Enrollment.
- Cohort 1:N Enrollment; Cohort N:1 Instructor/Curator.
- Activity 1:N Submission; Submission 0..N Grade.
- Quiz 1:N Attempt; QuestionBank 1:N Question.
- Completion правил курса/программы → Certificate/Badge.
- Organization 1:N SeatLicense/Contract.
- Все административные действия пишутся в AuditLog.

### 3) Минимальная логическая схема БД (таблицы)
- `users, roles, permissions, user_roles`
- `organizations, memberships, teams, seat_licenses`
- `programs, courses, modules, lessons, activities`
- `enrollments, cohorts, cohort_members`
- `quizzes, questions, attempts, submissions, grades, rubrics`
- `chat_rooms, chat_messages, announcements`
- `orders, payments, subscriptions, invoices, promo_codes`
- `certificates, badges, certificate_rules`
- `event_logs, audit_logs, security_events, fraud_signals`

---

## Роли и права (таблица)

| Роль | Доступы (что может) | Ограничения |
|---|---|---|
| **Админ (обязательная)** | Полный контроль платформы: пользователи, роли, курсы, биллинг, доступы, модерация, интеграции, сертификаты, шаблоны уведомлений, назначения преподавателей/кураторов | Действия подлежат audit-log; доступ к PII/финданным по policy и least privilege |
| **Пользователь/Ученик (обязательная)** | Регистрация/логин, профиль, покупка, прохождение уроков, тесты, дз, загрузки, чат, календарь, сертификаты, заметки, закладки, конспект, рекомендации, персональный план | Нет управления чужими данными/оценками/ролями; лимиты попыток и anti-cheat |
| **Преподаватель (обязательная)** | Создание и версионирование контента, банк вопросов, prereq, квизы/дз, проверка, rubric scoring, объявления, аналитика группы, AI-генератор заданий (с human review), плагиат-check | Нет доступа к глобальному биллингу и орг-настройкам вне назначений |
| **Куратор (обязательная)** | Ведение когорты, ответы в чате, soft-review дз, теги проблем, SLA, персональные nudges, эскалация в support/преподавателю, отчеты по рискам | Не выставляет финальную сертификационную оценку без права ассессора |
| **Менеджер компании / HR** | Импорт сотрудников, seat management, назначение обучения, просмотр dashboard/отчетов, выгрузки в CSV | Только в рамках своей организации |
| **Автор контента** | Создание материалов, шаблонов, кейсов, чек-листов, версий контента | Не проводит проверки и не управляет когортой |
| **Модератор сообщества** | Модерация чатов/форума, жалобы, mute/ban, токсичность/спам контроль | Нет доступа к финансам и оценкам |
| **Ревьюер/Ассессор** | Проверка capstone и экзаменов, итоговые rubric-оценки, рекомендации к сертификату | Не редактирует учебный контент |
| **Support/Оператор** | Тикеты, восстановление доступа, SLA поддержки, эскалации инцидентов | Ограниченный доступ к данным по scoped policy |
| **Billing Admin / Финансовый менеджер** | Тарифы, инвойсы, возвраты, сверка платежей, налоговые документы | Нет доступа к академическим оценкам |
| **Security/Compliance Officer** | Политики доступа, расследование нарушений, anti-fraud, аудит-логи | Не изменяет учебные программы |

### Обязательные расширения платформы по ролям
- Аудит-лог всех критичных действий.
- Антифрод сигнализация (подозрительные логины, массовые попытки, злоупотребление промокодами).
- Управление жалобами/банами и апелляциями.
- Шаблоны email/push/telegram с версионированием.
- SLA-матрица для куратора и поддержки.

---

## Функции по модулям (MVP / v1 / v2)

### 1) Learning Experience

#### MVP (Must-have)
- Каталог программ/курсов с фильтрами.
- Course player: видео/текст/файлы/квизы.
- Домашние задания: text/link/file/code.
- Проверка и статусы: submitted/rework/approved.
- Прогресс по урокам/модулям/курсам.
- Чат курса + базовая модерация.
- Сертификат по completion rules.

#### v1 (Should-have)
- Когорты, дедлайны, календарь, live sessions.
- Peer-review, pre/post тесты, диагностика уровня.
- Адаптивные ветки по prereq и pre-test.
- Портфолио проектов + публичный профиль работ.

#### v2 (Nice-to-have)
- Mastery-based progression.
- AI-дебаты/симуляции ролей (sales/HR/ops).
- Career path navigator (job roles → skill gaps).

### 2) Content Authoring

#### MVP
- Редактор контента (markdown + media).
- Конструктор курса: программа → курс → модуль → урок → активность.
- Банк вопросов и шаблоны заданий.

#### v1
- Версионирование контента с diff.
- A/B контента по когортам.
- Импорт/экспорт контента, базовый SCORM import.

#### v2
- Co-authoring в реальном времени.
- Автогенерация уроков/квизов из методматериалов.

### 3) Assessment & Quality

#### MVP
- Квизы (single/multi), открытые вопросы.
- Рубрики и оценки преподавателя.
- Антиплагиат (текстовый baseline).

#### v1
- Античит: random questions, таймеры, ограничение попыток, порядок вопросов.
- Code plagiarism + similarity check.
- Калибровка оценивания между ассессорами.

#### v2
- Прокторинг-интеграции для high-stakes экзаменов.
- Психометрический анализ качества вопросов.

### 4) Community & Support

#### MVP
- Чат курса, объявления.
- Тикет-система поддержки.

#### v1
- Форум/knowledge base.
- SLA, автоэскалации, макросы ответов.

#### v2
- Community reputation graph.
- AI-суммаризация обсуждений и weekly digest.

### 5) Commerce & Monetization

#### MVP
- Разовые покупки, базовая подписка, промокоды.
- Инвойсы/чеки, статусы оплат.

#### v1
- B2B лицензии (seat-based), контрактные тарифы.
- Семейство тарифов, trial, grace periods.

#### v2
- Usage-based pricing для AI-функций.
- Партнерские/реферальные кабинеты.

### 6) Enterprise/B2B

#### MVP
- Базовые B2B аккаунты и массовое назначение курсов.

#### v1
- SSO (SAML/OIDC), SCIM.
- HR-dashboard, департаменты, manager view.

#### v2
- Компетентностная модель организации, skill heatmap.
- Интеграция с HRIS/ATS.

### 7) Integrations & Platform API

#### MVP
- Публичный API для enrollment/progress read.
- Webhooks: payment, completion, certificate_issued.

#### v1
- CRM sync (HubSpot/Bitrix/amo), email providers, Telegram bot.
- Zoom/Meet integration + attendance sync.

#### v2
- Marketplace интеграций.
- iPaaS-коннекторы (Zapier/Make-like).

### 8) Security/Compliance

#### MVP
- 2FA для админов/преподавателей.
- RBAC и audit-log.
- GDPR-like consent, политика хранения данных.

#### v1
- DLP-правила и risk scoring.
- Расширенный anti-fraud и security alerts.

#### v2
- SOC2-ready controls, external pentest cadence.

### SCORM/xAPI стратегия
- **MVP:** не блокер, если контент в native LMS.
- **v1:** xAPI-first для единого слоя событий и внешних активностей.
- **SCORM:** поддерживать импорт для enterprise с legacy LMS.

---

## Контент-модель и требования

### Иерархия
**Программа → Курс → Модуль → Урок → Шаг/Активность**

### Типы активностей (16)
1. Video (URL, duration, subtitles, transcript, watermark flag)
2. Text (body, reading_time, glossary_refs)
3. Audio (file, transcript)
4. Slide/PDF (asset_id, notes)
5. Quiz (pool_id, attempts_limit, timer_sec)
6. Open question (rubric_id, word_limit)
7. File assignment (file_types, max_size_mb)
8. Link assignment (url, validation_rule)
9. Code assignment (repo_link, language, tests_config)
10. Case study (brief, deliverables, rubric)
11. Lab/sandbox (environment, timeout, checkpoints)
12. Peer-review task (criteria, anonymous, min_reviews)
13. Live session (provider, join_url, start_at, duration)
14. Survey/reflection (type=NPS/CSAT/confidence)
15. Pre-test/Post-test (diagnostic profile)
16. Checklist/template (download + proof submission)

### Что ещё обязательно
- Кейсы по индустриям (retail, finance, HR, ops, legal).
- Шаблоны промптов и SOP-чеклисты.
- Проект/портфолио как requirement для advanced.
- Библиотека ресурсов и глоссарий.

### Требования к контенту (NFR для LX)
- LCP страницы урока ≤ 2.5с на 4G.
- Видео с adaptive bitrate + субтитры RU/EN/KZ.
- WCAG 2.1 AA (контраст, alt, keyboard, captions).
- Mobile-first, корректная работа в портретном режиме.
- Download controls: signed URLs, expiring links, watermark.

---

## User journeys

### 1) B2C: регистрация → сертификат
1. Регистрация (email/social), подтверждение, принятие политики.
2. Диагностика цели и уровня (pre-test 5–10 мин).
3. Каталог + персональная рекомендация (2–3 трека).
4. Оплата (разовая/подписка/промокод).
5. Онбординг в курс: roadmap + дедлайны + календарь.
6. Прохождение уроков, квизов, лабораторий.
7. Сдача дз, получение feedback/rework.
8. Post-test + capstone, расчет финального score.
9. Выпуск сертификата/бейджа, предложение следующего трека.

### 2) B2B: организация → отчёт
1. Создание организации и настройка домена/SSO.
2. Импорт сотрудников (CSV/SCIM/API), распределение по командам.
3. Назначение обязательных и elective программ.
4. Сопровождение (куратор, менеджер, авто-напоминания).
5. Мониторинг прогресса и рисков оттока.
6. Отчёт руководителю: completion, quality, time-to-value, ROI proxy.
7. План следующей волны обучения и skill-gap closure.

### 3) Преподаватель: создание → управление
1. Создает структуру курса и outcomes.
2. Добавляет уроки/активности, рубрики, prereq.
3. Настраивает оценки, дедлайны, anti-cheat.
4. Публикует и открывает набор в когорту.
5. Проверяет дз, комментирует, проводит live.
6. Анализирует drop-off и обновляет версии контента.

### 4) Куратор: сопровождение → эскалация
1. Получает SLA и список учеников когорты.
2. Мониторит dashboard рисков (inactive, overdue, low score).
3. Делает персональные nudges по шаблонам.
4. Эскалирует: tech issues/support, academic issues/instructor.
5. Отправляет weekly отчет по группе (проблемы/достижения/действия).

---

## Аналитика и метрики

### 1) Event taxonomy (минимум для запуска)
- Identity: `user_registered`, `login_succeeded`, `2fa_enabled`
- Commerce: `product_viewed`, `checkout_started`, `payment_succeeded`, `refund_created`
- Learning: `lesson_started`, `lesson_completed`, `activity_submitted`, `activity_graded`
- Assessment: `quiz_started`, `quiz_completed`, `quiz_failed`, `retake_started`
- Community: `chat_message_sent`, `message_reported`, `moderation_action`
- Cohort/live: `live_joined`, `attendance_marked`
- Credential: `certificate_issued`, `badge_awarded`
- AI: `ai_tutor_invoked`, `ai_hint_accepted`, `ai_feedback_disputed`
- Support/security: `ticket_created`, `ticket_resolved`, `security_alert_triggered`

### 2) Ролевые дашборды
- **Админ:** выручка, CAC payback proxy, activation, retention, incidents.
- **Преподаватель:** успеваемость, качество дз, сложные уроки, rework rate.
- **Куратор:** SLA ответа, риск-скор, вовлеченность по студентам.
- **Компания (HR):** completion by department, adoption, skill-gap delta.
- **Пользователь:** личный прогресс, дедлайны, прогноз завершения, рекомендации.

### 3) Метрики обучения
- Completion rate (урок/модуль/курс/программа).
- Time-on-task, median learning session.
- Drop-off heatmap по урокам.
- Homework quality score и rework ratio.
- Engagement index (контент + практика + комьюнити).
- Result Milestone Rate и Time-to-Value.

---

## Нефункциональные требования

### Производительность и масштабирование
- p95 API < 400ms (read), < 800ms (write).
- Горизонтальное масштабирование stateless-сервисов.
- Асинхронные очереди для тяжелых задач (уведомления, сертификаты, аналитика).

### Безопасность и приватность
- Шифрование at-rest/in-transit.
- RBAC + scoped access + session management.
- 2FA для чувствительных ролей.
- GDPR-like: consent, data export/delete, retention policy.

### Резервирование и отказоустойчивость
- Ежедневные backup + PITR.
- RTO ≤ 4 часа, RPO ≤ 15 минут.
- Регулярные DR-тесты.

### Модерация и контент-политика
- Политика UGC и академической честности.
- Workflow жалоб, санкций и апелляций.
- Логи модерации с причиной и сроком действия.

### Авторские права и соответствие
- Реестр лицензий контента.
- DMCA-like takedown flow.
- Маркировка AI-generated материалов.

### Доступность и мобильность
- WCAG 2.1 AA baseline.
- Mobile web/PWA, low-bandwidth режим.

---

## AI-слой (дифференциация платформы)

### AI-функции для обучения
1. Персональные рекомендации курсов/уроков/практик.
2. AI-тьютор (RAG по материалам, FAQ, политике курса).
3. Автопроверка части домашних (низкий/средний stakes).
4. Генератор отраслевых кейсов и данных для практики.
5. Разбор ошибок и персональные подсказки next-step.

### AI-функции для преподавателей/операций
1. Генератор банка вопросов и рубрик.
2. Суммаризация чатов и live-сессий.
3. Авто-классификация тикетов и приоритизация эскалаций.
4. Детектор плагиата + требование explainability: «объясни как сделал».

### Ограничения и дисклеймеры
- AI-ответы не являются юридической/финансовой/медицинской истиной.
- Финальные high-stakes оценки — только с human-in-the-loop.
- Каждая AI-оценка должна иметь объяснение критериев и confidence.
- Возможность апелляции обязательна.
- Запрещен ввод чувствительных данных без маскирования/анонимизации.

---

## Риски и решения

1. **Низкая доходимость:** cohort-механики, кураторский SLA, weekly nudges.
2. **Низкая прикладная ценность:** обязательный capstone с KPI до/после.
3. **Сложность продукта:** строгий feature-gate MVP → v1 → v2.
4. **AI-hallucinations:** RAG + цитаты источников + ручная валидация.
5. **Enterprise-security барьеры:** SSO, audit, DPA, data residency options.
6. **Проблемы монетизации:** гибрид pricing (subscription + one-off + B2B seats).
7. **Контент-устаревание:** quarterly review и version lifecycle policy.

---

## План запуска на 90 дней

### Этап 1 (Дни 1–30): Foundation + MVP Core
- Утвердить ICP и JTBD (10 B2C интервью, 5 B2B discovery calls).
- Спроектировать IA, ERD, RBAC, event schema, UX-прототипы.
- Разработать MVP: auth, catalog, player, quizzes/HW, chat, payments, admin.
- Подготовить 2 флагманских курса (Beginner + Intermediate).
- Настроить базовые аналитические дашборды.

### Этап 2 (Дни 31–60): Pilot + Hard Feedback Loop
- Запустить пилот: 100 B2C пользователей + 2–3 B2B клиента.
- Включить кураторские процессы, SLA, шаблоны коммуникации.
- Собирать NPS/CSAT и причины drop-off на каждом модуле.
- Быстрые итерации: UX/course fixes каждые 7 дней.
- Ввести сертификаты и отчеты для HR/преподавателей.

### Этап 3 (Дни 61–90): Scale Readiness
- Запустить маркетинговые страницы, CRM sync, промо-механику.
- Добавить v1-priority: SSO, live-сессии, multilingual RU/EN/KZ.
- Провести performance/security тестирование + DR rehearsal.
- Сформировать roadmap 6 месяцев: контент-матрица, enterprise pipeline.

---

## Входные допущения (использованы по умолчанию)
- География: Казахстан/СНГ.
- Языки интерфейса/контента: RU/EN/KZ.
- Mobile-first стратегия.
- Монетизация: подписка + разовые покупки + B2B лицензии.
- Формат обучения: self-paced + cohort с куратором.

---

## Что можно сразу отдавать в разработку

### Discovery artifacts
- ICP/JTBD и value proposition canvas.
- Приоритизированный backlog MVP/v1/v2.
- Definition of Done для модулей.

### Product/UX artifacts
- IA сайта/приложения.
- User flows (B2C/B2B/Instructor/Curator).
- Wireframes ключевых экранов:
  - onboarding,
  - каталог,
  - курс-плеер,
  - дз/feedback,
  - admin,
  - HR dashboard.

### Engineering artifacts
- ERD + API contracts (OpenAPI).
- Event schema и data contracts.
- Security baseline и observability checklist.
- Release plan: alpha → beta → GA.

---

## UX/UI Blueprint 2026 (полный слой дизайна платформы)

### 1) Product UX principles (каноны 2026)
1. **Outcome-first UX:** каждый экран ведет к конкретному результату обучения.
2. **Cognitive load control:** один основной CTA на экран, progressive disclosure.
3. **AI-transparent UX:** любые AI-решения помечены, объяснимы и оспариваемы.
4. **Accessibility by default:** дизайн сразу под WCAG 2.2 AA (с fallback на 2.1 AA).
5. **Mobile-first then desktop-enhanced:** критические сценарии доступны с телефона.
6. **Latency-aware UX:** skeletons, optimistic updates, offline-safe drafts.
7. **Trust-centric flows:** явные состояния оплаты, оценивания, сертификации.

### 2) Information Architecture (IA)

#### Public zone
- Главная
- Каталог программ
- Страницы программ/курсов
- Корпоративные решения (B2B)
- Цены
- Блог/ресурсы
- FAQ/контакты

#### Auth zone (Learner)
- Dashboard
- Мои программы
- Курс-плеер
- Практика/лабы
- Задания и проверки
- Календарь
- Сообщество (чат/форум)
- Сертификаты и портфолио
- Профиль/настройки/биллинг

#### Auth zone (Instructor/Curator)
- Instructor Studio (курсы, версии, задания)
- Grading Center
- Cohort Manager
- Communication Hub
- Analytics

#### Admin/Enterprise zone
- Admin Console
- Users & Roles
- Org/Seats/Contracts
- Payments/Invoices
- Moderation & Complaints
- Integrations & API
- Security/Audit

### 3) Sitemap / навигация
- Primary nav (desktop): `Каталог | Мои курсы | Практика | Сообщество | Для бизнеса`
- Utility nav: `Уведомления | Календарь | Поддержка | Профиль`
- Secondary nav (в курсе): `Обзор | Уроки | Задания | Обсуждения | Ресурсы | Прогресс`
- Mobile bottom nav (5 табов): `Главная | Курсы | Практика | Чат | Профиль`

### 4) Экранная матрица (screen inventory)

#### Learner (MVP)
1. Onboarding + skill diagnostic
2. Catalog + filters
3. Course details
4. Checkout / payment status
5. Dashboard
6. Lesson player (video/text/audio)
7. Quiz screen
8. Assignment submission
9. Feedback / grade details
10. Course chat
11. Calendar
12. Certificates
13. Profile settings
14. Support ticket

#### Instructor/Curator
1. Course builder
2. Lesson/activity editor
3. Question bank
4. Assignment queue
5. Rubric grading sheet
6. Cohort health dashboard
7. Announcement composer
8. Chat moderation panel

#### Admin/B2B
1. User management
2. Role matrix + grants
3. Org/department seat allocator
4. Billing console
5. Audit log viewer
6. Security alerts
7. Integrations setup
8. HR learning report

### 5) Core user flows (UX flow canon)

#### A. Learner quick-start (<= 7 минут до первого value)
`Signup → Diagnostic → Recommended Path → Enroll/Buy → First lesson → First practice`
- KPI: activation D1/D7
- Friction budget: максимум 1 обязательная форма до старта урока.

#### B. Assignment lifecycle
`Open task → Prepare → Submit draft → AI pre-check (optional) → Final submit → Review → Rework/Approve`
- Всегда показывать rubric до отправки.
- Отдельный статус: “На проверке”, ETA по SLA.

#### C. B2B manager flow
`Create org → Add users → Assign track → Track progress → Export report`
- Wizard на 4 шага.
- Default templates по ролям (Sales/HR/Ops/Leadership).

#### D. Instructor publish flow
`Create course skeleton → Add modules → Add assessments → QA preview → Publish cohort`
- Gate: до публикации все outcomes и rubric должны быть заполнены.

### 6) Design system 2026

### 6.1 Tokens (пример)
- **Color roles:** `bg/base`, `bg/elevated`, `text/primary`, `text/secondary`, `brand/primary`, `state/success|warning|error|info`
- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64
- **Radius:** 8 (inputs), 12 (cards), 16 (modals)
- **Elevation:** e1/e2/e3 + focus ring token
- **Typography:**
  - Heading: 32/40, 24/32, 20/28
  - Body: 16/24, 14/20
  - Caption: 12/16
- **Motion:** 120–220ms standard, 280ms complex transitions

### 6.2 Components (обязательный набор)
- Navigation: topbar, sidebar, tabs, breadcrumbs
- Inputs: text, select, combobox, date, tag input, file upload, code input
- Actions: primary/secondary/ghost buttons, segmented control
- Data: tables, cards, list rows, progress bars, stat widgets
- Learning: lesson progress rail, rubric matrix, attempt timer, streak widget
- Feedback: toast, inline validation, error summary, empty states
- Collaboration: chat bubble, thread, mention picker, moderation badge
- AI UI: prompt box, source citations, confidence chip, “human review” badge

### 6.3 States (для каждого компонента)
- Default / Hover / Focus / Active / Disabled / Loading / Error / Success
- Keyboard-first navigation и visible focus ring обязательны.

### 7) UX writing & microcopy
- Ясные action labels: «Начать практику», «Отправить на проверку», «Запросить пересмотр».
- Ошибки: причина + решение + next step.
- AI disclaimer pattern:
  - “AI может ошибаться. Проверьте источники перед применением.”
  - “Финальная оценка подтверждается преподавателем.”
- Тон: поддерживающий, конкретный, без «обвиняющего» языка.

### 8) Формы и валидация
- Inline validation + summary сверху формы.
- Autosave для длинных ответов каждые 10–15 секунд.
- File upload:
  - drag&drop + retry
  - индикатор прогресса
  - проверка формата/размера до отправки
- Checkout form:
  - masked inputs
  - мгновенная проверка ошибок
  - понятные статусы платежа (processing/success/fail).

### 9) Accessibility стандарт
- Контраст текста минимум 4.5:1.
- Full keyboard support (tab order, skip links, logical landmarks).
- ARIA labels для интерактивных элементов.
- Субтитры и transcript для видео/аудио.
- Не использовать цвет как единственный носитель смысла.
- Проверка: axe + ручной screen reader smoke-test на ключевых флоу.

### 10) Responsive + adaptive
- Breakpoints: 360, 768, 1024, 1280, 1440.
- Mobile приоритет:
  - Lesson player: sticky progress + mini TOC
  - Quiz: один вопрос на экран, крупные tap targets
  - Chat: быстрые шаблоны ответов
- Desktop enhancements:
  - split-view (контент + заметки/чат)
  - массовые операции в админке

### 11) Performance UX
- Skeleton placeholders для каталога, уроков, таблиц.
- Optimistic UI для чата/реакций.
- Progressive media loading + adaptive bitrate.
- Error recovery patterns:
  - “Повторить”
  - “Сохранить черновик локально”
  - “Продолжить с места остановки”.

### 12) Anti-cheat UX patterns
- Randomized quiz order с явным таймером и предупреждением.
- Locked navigation для high-stakes тестов (опционально для enterprise).
- Попытки/санкции объясняются до начала теста.
- Appeal flow после флага anti-cheat.

### 13) Trust & Safety UX
- Центр жалоб/апелляций с трекингом статуса.
- Видимые бейджи модерации и причины скрытия контента.
- Security center:
  - активные сессии
  - история входов
  - устройства
  - быстрый logout all.

### 14) Analytics-ready UX instrumentation map
Для каждого ключевого экрана фиксировать:
- `viewed`
- `cta_clicked`
- `form_submitted`
- `error_shown`
- `completed`

Пример:
- `lesson_viewed`
- `practice_started`
- `assignment_submitted`
- `grade_viewed`
- `certificate_downloaded`

### 15) Figma/DesignOps handoff стандарт

### 15.1 Структура Figma
- `00_Foundations` (tokens, typography, grid)
- `01_Components` (variants + states)
- `02_Patterns` (flows)
- `03_Screens_MVP`
- `04_Screens_v1`
- `05_Prototypes`
- `06_Handoff` (spec + redlines)

### 15.2 Governance
- Design RFC для всех крупных изменений.
- Versioning компонентов (semver).
- Weekly design QA с FE lead.

### 15.3 Acceptance criteria для UI задач
- Соответствие design tokens.
- Доступность пройдена (авто + ручной smoke-test).
- Pixel/spacing tolerance <= 2px на ключевых экранах.
- Все состояния компонента реализованы.
- Event instrumentation подключен.

### 16) UX backlog (MVP first)

#### MVP UX/UI
- IA + sitemap + nav model
- 14 learner screens
- 8 instructor/curator screens
- 8 admin/B2B screens
- Component library v1
- Light/Dark themes
- Accessibility baseline

#### v1 UX/UI
- Adaptive learning flow screens
- Peer-review UX
- Enterprise onboarding wizard
- Advanced dashboards

#### v2 UX/UI
- Skill graph visualizations
- AI simulation experiences
- Marketplace UX

### 17) UX roadmap на 90 дней (в связке с продуктом)

#### Дни 1–30
- UX research + JTBD maps
- IA, key flows, low-fi wireframes
- Design system foundations
- MVP clickable prototype

#### Дни 31–60
- Hi-fi screens для MVP
- Usability tests (5 B2C + 3 B2B)
- Accessibility pass 1
- FE handoff wave 1

#### Дни 61–90
- UI polish + motion + empty states
- Dashboard UX + B2B wizard
- Accessibility pass 2 + QA
- FE handoff wave 2, beta ready

### 18) Definition of Done for UX/UI (2026)
- Пользователь проходит целевой флоу без помощи <= 3 минуты на критичный сценарий.
- SUS >= 78 для learner core flow.
- Ошибки формы < 5% на checkout и assignment submission.
- A11y violations critical = 0 на ключевых экранах.
- Design debt backlog и owner назначены.
