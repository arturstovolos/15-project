# ЛР 15 — The Wild Oasis (Next.js + Supabase)

## Запуск

1. Встановіть Node.js (якщо ще не встановлено).
2. У папці проєкту виконайте `npm install`.
3. Скопіюйте `.env.example` у `.env.local`.
4. Вставте `SUPABASE_URL` і `SUPABASE_KEY` з налаштувань вашого Supabase-проєкту.
5. Запустіть `npm run dev` і відкрийте http://localhost:3000.

> `SUPABASE_KEY` — серверний Service Role secret. Не додавайте до нього префікс `NEXT_PUBLIC_`, не передавайте його у клієнтські компоненти та не публікуйте `.env.local`.

## Що зроблено в ЛР 15

- Додані вкладені маршрути `/account/reservations` та `/account/profile`.
- Доданий спільний layout для `/account` з бічною навігацією.
- Підключена конфігурація Supabase та сервіс завантаження даних.
- Сторінка `/cabins` отримує дані через `getCabins()` і відображає їх через `CabinsList` та `Suspense`.
- Додані динамічний маршрут `/cabins/[cabinId]` і `generateMetadata()`.
- Зображення домиків відображаються через `next/image`; зовнішній Supabase Storage hostname дозволений у `next.config.mjs`.
- Додані Spinner, окремий loader для cabins та Error Boundary з `reset()`.

## Supabase

Створіть таблиці `cabins`, `guests`, `settings` і `bookings` за структурою з методички. У `bookings` поля `cabinId` та `guestId` мають бути зовнішніми ключами на `cabins.id` та `guests.id`. Створіть публічні Storage buckets `avatars` і `cabin-images` та завантажте зображення домиків. У таблиці `cabins` поле `image` має містити повний публічний URL зображення.

До підключення Supabase сторінка cabins показує повідомлення про відсутність даних; это ожидаемо, так как доступы и записи в базе данных индивидуальны.
