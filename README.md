🏛 Місцева Рада Онлайн

Агрегатор рішень місцевих рад України з можливістю фільтрації, пошуку та перегляду аналітики.

🚀 Функціонал

🔍 Пошук по назві та опису рішень 🏙 Фільтр по місту 🧭 Фільтр по напрямам діяльності 📄 Перегляд
детальної сторінки рішення 🎨 Сучасний UI (Dashboard стиль) ⚡ Швидка робота на базі Next.js

🛠 Технології ⚛️ Next.js (App Router) 💨 Tailwind CSS 🟦 TypeScript ♻️ React Hooks (useState,
useMemo)

📂 Структура проєкту app/ page.tsx decision/[id]/page.tsx

components/ DecisionCard.tsx Sidebar.tsx FilterBar.tsx

data/ mockData.ts

types/ decision.ts sidebar.ts filterBar.ts

utils/ typeColors.ts

▶️ Запуск проєкту npm install npm run dev

Відкрити в браузері:

http://localhost:3000

🎯 Особливості Фільтри працюють разом (пошук + місто + напрям) Динамічне групування даних
Масштабована структура компонентів Підготовлено під інтеграцію з API

📌 Плани розвитку 🔗 Збереження фільтрів у URL 📊 Аналітика та графіки 🌍 API інтеграція
