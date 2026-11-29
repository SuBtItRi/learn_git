import type { Module } from './types';

/**
 * Модули по ОП МВЭК 09.02.07 «Информационные системы и программирование»
 * (квалификация: разработчик веб и мультимедийных приложений).
 * Источник: ОП СПО МВЭК 2025, дисциплины + ПМ.05 / ПМ.08 / ПМ.09.
 */
export const mvekModules: Module[] = [
  {
    id: 'algo',
    title: 'Алгоритмы',
    subtitle: 'ОП: основы алгоритмизации и программирования',
    accent: '#A34460',
    lessons: [
      {
        id: 'algo-1',
        title: 'Что такое алгоритм',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Алгоритм — понятный набор шагов для решения задачи. В коде это функции, условия и циклы.' },
          { type: 'list', items: ['Конечность', 'Однозначность шагов', 'Результат', 'Подходит для исполнителя (компьютера)'] },
          { type: 'callout', text: 'Сначала думай шагами на бумаге, потом пиши код — так учат в колледже и на работе.' },
        ],
        practice: [
          { id: 'algo-1-q1', kind: 'choice', prompt: 'Алгоритм — это…', options: ['Последовательность шагов решения', 'Картинка сайта', 'Пароль от Wi‑Fi'], answer: 'Последовательность шагов решения' },
          { id: 'algo-1-c1', kind: 'code', prompt: 'Функция isAdult(age): верни true, если age >= 18', starterCode: 'function isAdult(age) {\n  \n}', mustInclude: ['function isadult', 'return age >= 18'] },
        ],
      },
      {
        id: 'algo-2',
        title: 'Линейные, ветвления, циклы',
        minutes: 9,
        theory: [
          { type: 'p', text: 'Три базовые структуры: подряд (линейно), if/else (ветвление), while/for (цикл). Из них собирают почти всё.' },
          { type: 'code', code: `let sum = 0;\nfor (let i = 1; i <= 5; i++) {\n  sum += i;\n}` },
        ],
        practice: [
          { id: 'algo-2-c1', kind: 'code', prompt: 'Цикл for от 1 до 3 с console.log(i)', starterCode: '', mustInclude: ['for (let i = 1; i <= 3; i++)', 'console.log(i)'] },
          { id: 'algo-2-q1', kind: 'choice', prompt: 'Ветвление в коде — это…', options: ['if / else', 'только CSS', 'только HTML'], answer: 'if / else' },
        ],
      },
      {
        id: 'algo-3',
        title: 'Сложность «на пальцах»',
        minutes: 8,
        theory: [
          { type: 'p', text: 'O(n) — чем больше данных, тем дольше примерно пропорционально. Два вложенных цикла по n — уже около O(n²). Для веба чаще важнее читаемость, но понимать полезно.' },
          { type: 'callout', text: 'Не оптимизируй рано. Сначала правильный результат, потом скорость.' },
        ],
        practice: [
          { id: 'algo-3-q1', kind: 'choice', prompt: 'Два вложенных цикла по n обычно…', options: ['Близко к O(n²)', 'Всегда O(1)', 'Удаляют базу'], answer: 'Близко к O(n²)' },
          { id: 'algo-3-c1', kind: 'code', prompt: 'Функция sum(arr): сложи все числа массива', starterCode: 'function sum(arr) {\n  let total = 0;\n  \n  return total;\n}', mustInclude: ['for', 'total +=', 'return total'] },
        ],
      },
      {
        id: 'algo-4',
        title: 'Поиск и сортировка (идея)',
        minutes: 9,
        theory: [
          { type: 'p', text: 'Линейный поиск — смотрим по очереди. Бинарный — только в отсортированном массиве, деля пополам. sort() в JS уже есть, но важно понимать идею.' },
          { type: 'code', code: `const found = list.find((x) => x.id === 5);` },
        ],
        practice: [
          { id: 'algo-4-c1', kind: 'code', prompt: 'Найди первый элемент > 10 через find', starterCode: 'const nums = [3, 12, 8];\nconst hit = nums.', mustInclude: ['nums.find', '> 10'] },
        ],
      },
    ],
  },
  {
    id: 'db',
    title: 'Базы данных',
    subtitle: 'ОП: основы проектирования баз данных',
    accent: '#C45C7A',
    lessons: [
      {
        id: 'db-1',
        title: 'Зачем БД и что такое таблица',
        minutes: 8,
        theory: [
          { type: 'p', text: 'База данных хранит структурированные данные: пользователи, заказы, уроки. Таблица — строки (записи) и столбцы (поля).' },
          { type: 'list', items: ['id — уникальный ключ', 'Связи между таблицами', 'SQL — язык запросов'] },
        ],
        practice: [
          { id: 'db-1-q1', kind: 'choice', prompt: 'Строка таблицы — это…', options: ['Одна запись', 'CSS-файл', 'Роутер'], answer: 'Одна запись' },
          { id: 'db-1-c1', kind: 'code', prompt: 'SQL: выбрать все из users', starterCode: '', mustInclude: ['select', 'from users'], hint: 'SELECT * FROM users;' },
        ],
      },
      {
        id: 'db-2',
        title: 'SELECT, WHERE, ORDER BY',
        minutes: 9,
        theory: [
          { type: 'code', label: 'Примеры', code: `SELECT name, email FROM users WHERE active = 1;\nSELECT * FROM lessons ORDER BY id DESC;` },
          { type: 'callout', text: 'WHERE фильтрует, ORDER BY сортирует. Не путай.' },
        ],
        practice: [
          { id: 'db-2-c1', kind: 'code', prompt: 'Выбери title из lessons где done = 1', starterCode: '', mustInclude: ['select title', 'from lessons', 'where done = 1'] },
        ],
      },
      {
        id: 'db-3',
        title: 'INSERT, UPDATE, DELETE',
        minutes: 8,
        theory: [
          { type: 'code', code: `INSERT INTO users (name, email) VALUES ('Мира', 'm@ex.ru');\nUPDATE users SET name = 'Аня' WHERE id = 1;\nDELETE FROM users WHERE id = 2;` },
        ],
        practice: [
          { id: 'db-3-c1', kind: 'code', prompt: 'Добавь в users имя Кодшаг', starterCode: '', mustInclude: ['insert into users', 'кодшаг'] },
          { id: 'db-3-q1', kind: 'choice', prompt: 'UPDATE без WHERE опасен тем, что…', options: ['Может изменить все строки', 'Удалит CSS', 'Отключит интернет'], answer: 'Может изменить все строки' },
        ],
      },
      {
        id: 'db-4',
        title: 'Ключи и связи',
        minutes: 9,
        theory: [
          { type: 'p', text: 'PRIMARY KEY уникально идентифицирует строку. FOREIGN KEY ссылается на другую таблицу: заказ → пользователь.' },
          { type: 'callout', text: 'Нормализация: не копируй одни и те же данные в десяти местах.' },
        ],
        practice: [
          { id: 'db-4-q1', kind: 'choice', prompt: 'FOREIGN KEY нужен, чтобы…', options: ['Связать таблицы', 'Сжать картинки', 'Красить кнопки'], answer: 'Связать таблицы' },
          { id: 'db-4-c1', kind: 'code', prompt: 'JOIN: users и orders по users.id = orders.user_id, выбери name', starterCode: 'SELECT users.name\nFROM users\n', mustInclude: ['join orders', 'users.id = orders.user_id'] },
        ],
      },
      {
        id: 'db-5',
        title: 'БД и frontend',
        minutes: 7,
        theory: [
          { type: 'p', text: 'Браузер почти никогда не ходит в SQL напрямую. Обычно: React → API (сервер) → база. На фронте ты работаешь с JSON.' },
        ],
        practice: [
          { id: 'db-5-c1', kind: 'code', prompt: 'async loadUsers: await fetch("/api/users") и return res.json()', starterCode: 'const loadUsers = async () => {\n  const res = await fetch("/api/users");\n  \n};', mustInclude: ['return res.json()'] },
        ],
      },
    ],
  },
  {
    id: 'networks',
    title: 'Сети',
    subtitle: 'ОП: компьютерные сети',
    accent: '#8A6674',
    lessons: [
      {
        id: 'net-1',
        title: 'Клиент, сервер, IP, DNS',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Твой телефон — клиент. Сайт лежит на сервере. DNS переводит имя (subtitri.github.io) в IP-адрес.' },
          { type: 'list', items: ['HTTP/HTTPS — протокол страниц', 'HTTPS = шифрование', 'Порт 443 — обычный HTTPS'] },
        ],
        practice: [
          { id: 'net-1-q1', kind: 'choice', prompt: 'DNS делает…', options: ['Имя сайта → IP', 'Компилирует React', 'Рисует CSS'], answer: 'Имя сайта → IP' },
          { id: 'net-1-c1', kind: 'code', prompt: 'fetch по https://api.example.com/ping', starterCode: '', mustInclude: ['fetch("https://api.example.com/ping")'] },
        ],
      },
      {
        id: 'net-2',
        title: 'HTTP-методы и статус-коды',
        minutes: 9,
        theory: [
          { type: 'list', items: ['GET — прочитать', 'POST — создать', 'PUT/PATCH — обновить', 'DELETE — удалить', '200 ок, 404 нет, 500 ошибка сервера', '401/403 — нет доступа'] },
        ],
        practice: [
          { id: 'net-2-q1', kind: 'choice', prompt: '404 значит…', options: ['Не найдено', 'Всё отлично', 'Сервер в огне всегда'], answer: 'Не найдено' },
          { id: 'net-2-c1', kind: 'code', prompt: 'POST fetch на /api/lessons с method: "POST"', starterCode: 'fetch("/api/lessons", {\n  \n});', mustInclude: ['method: "post"'] },
        ],
      },
      {
        id: 'net-3',
        title: 'JSON и API',
        minutes: 8,
        theory: [
          { type: 'p', text: 'API — договор «как просить данные». JSON — текстовый формат объектов для обмена.' },
          { type: 'code', code: `{\n  "id": 1,\n  "title": "HTML"\n}` },
        ],
        practice: [
          { id: 'net-3-c1', kind: 'code', prompt: 'Распарсь строку jsonText через JSON.parse', starterCode: 'const jsonText = \'{"ok":true}\';\nconst data = ', mustInclude: ['json.parse(jsontext)'] },
        ],
      },
      {
        id: 'net-4',
        title: 'Безопасность в сети (минимум)',
        minutes: 8,
        theory: [
          { type: 'list', items: ['Не храни пароли в коде фронта', 'HTTPS обязателен для логина', 'Не доверяй данным с клиента без проверки на сервере', 'XSS — опасный HTML/JS от пользователя'] },
        ],
        practice: [
          { id: 'net-4-q1', kind: 'choice', prompt: 'Пароль в React-бандле — это…', options: ['Плохо: его увидят все', 'Отличная идея', 'Нужно для CSS'], answer: 'Плохо: его увидят все' },
        ],
      },
    ],
  },
  {
    id: 'os-hw',
    title: 'ОС и железо',
    subtitle: 'ОП: ОС и среды, архитектура аппаратных средств',
    accent: '#D98AA3',
    lessons: [
      {
        id: 'os-1',
        title: 'Что делает операционная система',
        minutes: 7,
        theory: [
          { type: 'p', text: 'ОС (Windows, macOS, Linux, Android, iOS) управляет памятью, процессами, файлами и устройствами. Браузер работает «поверх» ОС.' },
        ],
        practice: [
          { id: 'os-1-q1', kind: 'choice', prompt: 'ОС нужна, чтобы…', options: ['Управлять ресурсами компьютера', 'Заменять HTML', 'Рисовать только кнопки'], answer: 'Управлять ресурсами компьютера' },
        ],
      },
      {
        id: 'os-2',
        title: 'Процессор, память, диск',
        minutes: 8,
        theory: [
          { type: 'list', items: ['CPU считает', 'RAM — быстрая временная память', 'Диск — долгое хранение', 'Для веба важны сеть и производительность JS в браузере'] },
        ],
        practice: [
          { id: 'os-2-q1', kind: 'choice', prompt: 'RAM при выключении…', options: ['Очищается (данные не держатся)', 'Вечно хранит фильмы', 'Заменяет DNS'], answer: 'Очищается (данные не держатся)' },
        ],
      },
      {
        id: 'os-3',
        title: 'Файлы, пути, терминал',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Проект — папка с файлами. Терминал: cd, ls/dir, npm. Пути: src/App.tsx относительно корня проекта.' },
          { type: 'code', code: `cd frontend-path\nnpm run dev` },
        ],
        practice: [
          { id: 'os-3-c1', kind: 'code', prompt: 'Команда перехода в папку app', starterCode: '', mustInclude: ['cd app'] },
        ],
      },
      {
        id: 'os-4',
        title: 'Среда выполнения JS',
        minutes: 7,
        theory: [
          { type: 'p', text: 'В браузере JS крутит движок (V8 и др.). На сервере часто Node.js — тот же язык, другой набор API (нет document, есть fs).' },
        ],
        practice: [
          { id: 'os-4-q1', kind: 'choice', prompt: 'document есть…', options: ['В браузере', 'Обязательно в любом Node-скрипте', 'Только в SQL'], answer: 'В браузере' },
        ],
      },
    ],
  },
  {
    id: 'it',
    title: 'Информационные технологии',
    subtitle: 'ОП: информационные технологии',
    accent: '#E8B7C6',
    lessons: [
      {
        id: 'it-1',
        title: 'Данные, информация, ИС',
        minutes: 7,
        theory: [
          { type: 'p', text: 'Информационная система = люди + процессы + данные + программы. Сайт Кодшаг — маленькая ИС обучения.' },
        ],
        practice: [
          { id: 'it-1-q1', kind: 'choice', prompt: 'ИС включает…', options: ['Данные, программы, процессы', 'Только кабель', 'Только кнопку Like'], answer: 'Данные, программы, процессы' },
        ],
      },
      {
        id: 'it-2',
        title: 'ПО: системное и прикладное',
        minutes: 7,
        theory: [
          { type: 'list', items: ['Системное: ОС, драйверы', 'Прикладное: браузер, редактор, ваш сайт', 'Облако: сервер где-то в интернете'] },
        ],
        practice: [
          { id: 'it-2-q1', kind: 'choice', prompt: 'Браузер Chrome — это…', options: ['Прикладное ПО', 'Оперативная память', 'Протокол DNS'], answer: 'Прикладное ПО' },
        ],
      },
      {
        id: 'it-3',
        title: 'Жизненный цикл ПО',
        minutes: 8,
        theory: [
          { type: 'list', items: ['Анализ → проектирование → разработка → тест → внедрение → сопровождение', 'Гибкие методы (Agile): короткие итерации', 'Git помогает сопровождать изменения'] },
        ],
        practice: [
          { id: 'it-3-q1', kind: 'choice', prompt: 'После разработки обычно идёт…', options: ['Тестирование', 'Покупка монитора обязательна', 'Удаление git'], answer: 'Тестирование' },
        ],
      },
      {
        id: 'it-4',
        title: 'Информационная безопасность (вводная)',
        minutes: 8,
        theory: [
          { type: 'list', items: ['Конфиденциальность', 'Целостность', 'Доступность', 'Резервные копии', 'Обновления'] },
        ],
        practice: [
          { id: 'it-4-c1', kind: 'code', prompt: 'Комментарий в JS: никогда не коммить .env с секретами', starterCode: '', mustInclude: ['//', '.env'] },
        ],
      },
    ],
  },
  {
    id: 'math-it',
    title: 'Математика для ИТ',
    subtitle: 'ОП: высшая, дискретная, вероятность, численные методы',
    accent: '#A34460',
    lessons: [
      {
        id: 'math-1',
        title: 'Логика: И, ИЛИ, НЕ',
        minutes: 8,
        theory: [
          { type: 'p', text: 'В коде и в дискретной математике: && (и), || (или), ! (не). Таблицы истинности помогают не путаться в условиях.' },
          { type: 'code', code: `const canOpen = isUser && !isBanned;` },
        ],
        practice: [
          { id: 'math-1-c1', kind: 'code', prompt: 'canEdit = isOwner || isAdmin', starterCode: 'const isOwner = true;\nconst isAdmin = false;\nconst canEdit = ', mustInclude: ['isowner || isadmin'] },
        ],
      },
      {
        id: 'math-2',
        title: 'Множества и массивы',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Множество — уникальные элементы. В JS: Set. Пересечение, объединение — идеи из дискретной математики.' },
          { type: 'code', code: `const set = new Set([1, 1, 2]); // {1, 2}` },
        ],
        practice: [
          { id: 'math-2-c1', kind: 'code', prompt: 'Создай Set из массива [1,1,2]', starterCode: '', mustInclude: ['new set([1, 1, 2])'] },
        ],
      },
      {
        id: 'math-3',
        title: 'Вероятность «для жизни»',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Вероятность от 0 до 1. В А/B тестах и играх: Math.random(). Среднее, медиана — из статистики.' },
          { type: 'code', code: `const dice = 1 + Math.floor(Math.random() * 6);` },
        ],
        practice: [
          { id: 'math-3-c1', kind: 'code', prompt: 'Случайное число 0..1 через Math.random', starterCode: 'const r = ', mustInclude: ['math.random()'] },
        ],
      },
      {
        id: 'math-4',
        title: 'Численные методы: идея',
        minutes: 7,
        theory: [
          { type: 'p', text: 'Численные методы — приближённый счёт, когда точную формулу сложно. Компьютер итерирует, пока ошибка мала.' },
          { type: 'callout', text: 'Для веба чаще важны округления денег и координат, чем интегралы — но предмет в ОП есть.' },
        ],
        practice: [
          { id: 'math-4-q1', kind: 'choice', prompt: 'Численный метод обычно…', options: ['Приближает результат итерациями', 'Рисует только CSS', 'Отключает HTTPS'], answer: 'Приближает результат итерациями' },
        ],
      },
    ],
  },
  {
    id: 'web-design',
    title: 'Дизайн веба',
    subtitle: 'ПМ.08 Разработка дизайна веб-приложений',
    accent: '#C45C7A',
    lessons: [
      {
        id: 'wd-1',
        title: 'UX: удобство важнее украшений',
        minutes: 8,
        theory: [
          { type: 'list', items: ['Понятная цель экрана', 'Крупные кнопки на телефоне', 'Мало отвлекающего', 'Текст читается без лупы'] },
          { type: 'callout', text: 'Мира говорит: сначала сценарий пользователя, потом «красота».' },
        ],
        practice: [
          { id: 'wd-1-q1', kind: 'choice', prompt: 'UX в первую очередь про…', options: ['Удобство человека', 'Только градиенты', 'Только SQL'], answer: 'Удобство человека' },
        ],
      },
      {
        id: 'wd-2',
        title: 'Визуальная иерархия',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Главное крупнее и контрастнее. Один главный CTA. Отступы группируют смысловые блоки (как в бенто-карточках Кодшага).' },
        ],
        practice: [
          { id: 'wd-2-c1', kind: 'code', prompt: 'CSS: .title с font-size 28px и font-weight 700', starterCode: '.title {\n\n}', mustInclude: ['font-size: 28px', 'font-weight: 700'] },
        ],
      },
      {
        id: 'wd-3',
        title: 'Цвет и доступный контраст',
        minutes: 7,
        theory: [
          { type: 'p', text: 'Текст должен читаться на фоне. Не передавай смысл только цветом (добавь иконку/текст).' },
        ],
        practice: [
          { id: 'wd-3-q1', kind: 'choice', prompt: 'Плохой контраст — это…', options: ['Светло-серый текст на белом', 'Чёрный на белом', 'Белый на тёмно-розовом с запасом'], answer: 'Светло-серый текст на белом' },
        ],
      },
      {
        id: 'wd-4',
        title: 'Макет: wireframe → UI',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Сначала схематичный каркас (wireframe), потом стиль. В колледже часто Figma/аналоги. На телефоне можно набросать блоками в HTML.' },
        ],
        practice: [
          { id: 'wd-4-c1', kind: 'code', prompt: 'Секции header, main, footer с текстами Шапка / Контент / Низ', starterCode: '', mustInclude: ['<header>', 'шапка', '<main>', 'контент', '<footer>', 'низ'] },
        ],
      },
      {
        id: 'wd-5',
        title: 'Анимация без вреда',
        minutes: 7,
        theory: [
          { type: 'p', text: '2–3 осмысленные анимации лучше, чем мигание всего. Уважай prefers-reduced-motion.' },
          { type: 'code', code: `@media (prefers-reduced-motion: reduce) {\n  * { animation: none !important; }\n}` },
        ],
        practice: [
          { id: 'wd-5-c1', kind: 'code', prompt: 'Медиазапрос prefers-reduced-motion: reduce', starterCode: '', mustInclude: ['@media (prefers-reduced-motion: reduce)'] },
        ],
      },
    ],
  },
  {
    id: 'is-design',
    title: 'Проектирование ИС',
    subtitle: 'ПМ.05 Проектирование и разработка ИС',
    accent: '#A34460',
    lessons: [
      {
        id: 'is-1',
        title: 'Требования: что строим',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Функциональные требования — «что система умеет». Нефункциональные — скорость, безопасность, доступность.' },
          { type: 'list', items: ['Пользовательские истории', 'Критерии приёмки', 'Ограничения'] },
        ],
        practice: [
          { id: 'is-1-q1', kind: 'choice', prompt: '«Страница открывается < 2 сек» — это…', options: ['Нефункциональное требование', 'Картинка PNG', 'Только HTML-тег'], answer: 'Нефункциональное требование' },
        ],
      },
      {
        id: 'is-2',
        title: 'Роли и сценарии',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Кто пользуется? Ученик, админ… Для каждой роли — сценарий: цель → шаги → результат.' },
        ],
        practice: [
          { id: 'is-2-c1', kind: 'code', prompt: 'Объект story: role "ученик", goal "пройти урок"', starterCode: 'const story = ', mustInclude: ['role:', 'ученик', 'goal:', 'пройти урок'] },
        ],
      },
      {
        id: 'is-3',
        title: 'Модель данных',
        minutes: 9,
        theory: [
          { type: 'p', text: 'Сущности: User, Lesson, Progress. Связи: у пользователя много прогрессов. Это мост к БД.' },
        ],
        practice: [
          { id: 'is-3-c1', kind: 'code', prompt: 'Массив lessons из двух объектов с id и title', starterCode: 'const lessons = ', mustInclude: ['id:', 'title:'] },
        ],
      },
      {
        id: 'is-4',
        title: 'Тестирование ИС',
        minutes: 8,
        theory: [
          { type: 'list', items: ['Ручной тест сценария', 'Проверка форм', 'Крайние случаи', 'Регресс: старое не сломалось'] },
        ],
        practice: [
          { id: 'is-4-q1', kind: 'choice', prompt: 'Регресс-тест проверяет…', options: ['Что старое ещё работает', 'Только цвет логотипа', 'Скорость Wi‑Fi соседа'], answer: 'Что старое ещё работает' },
        ],
      },
      {
        id: 'is-5',
        title: 'Сопровождение',
        minutes: 7,
        theory: [
          { type: 'p', text: 'После релиза: багфиксы, мониторинг, бэкапы, обучение пользователей. Логи помогают искать ошибки.' },
        ],
        practice: [
          { id: 'is-5-c1', kind: 'code', prompt: 'console.error с текстом Ошибка загрузки', starterCode: '', mustInclude: ['console.error', 'ошибка загрузки'] },
        ],
      },
    ],
  },
  {
    id: 'web-pro',
    title: 'Веб-приложения',
    subtitle: 'ПМ.09 Проектирование, разработка и оптимизация',
    accent: '#C45C7A',
    lessons: [
      {
        id: 'wp-1',
        title: 'Архитектура фронта',
        minutes: 8,
        theory: [
          { type: 'list', items: ['Компоненты', 'Маршруты', 'Состояние', 'Слой API', 'Стили'] },
          { type: 'callout', text: 'Кодшаг сам по себе — учебный пример такой архитектуры.' },
        ],
        practice: [
          { id: 'wp-1-q1', kind: 'choice', prompt: 'Роутинг нужен, чтобы…', options: ['Показывать разные экраны по URL', 'Варить кофе', 'Заменить CPU'], answer: 'Показывать разные экраны по URL' },
        ],
      },
      {
        id: 'wp-2',
        title: 'Оптимизация загрузки',
        minutes: 9,
        theory: [
          { type: 'list', items: ['Сжать картинки', 'Ленивая подгрузка', 'Меньше JS в бандле', 'Кэш', 'Измерять, не гадать'] },
        ],
        practice: [
          { id: 'wp-2-c1', kind: 'code', prompt: 'img с loading="lazy" и src="photo.jpg"', starterCode: '', mustInclude: ['<img', 'src="photo.jpg"', 'loading="lazy"'] },
        ],
      },
      {
        id: 'wp-3',
        title: 'PWA и офлайн-идеи',
        minutes: 8,
        theory: [
          { type: 'p', text: 'PWA: манифест + service worker. Можно «Установить на домашний экран». Полный офлайн сложнее — нужен кэш стратегий.' },
        ],
        practice: [
          { id: 'wp-3-q1', kind: 'choice', prompt: 'Для установки на домашний экран нужен…', options: ['manifest + SW (часто)', 'Только <marquee>', 'Только Python'], answer: 'manifest + SW (часто)' },
        ],
      },
      {
        id: 'wp-4',
        title: 'Формы, валидация, UX ошибок',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Показывай ошибку рядом с полем. required и type="email" помогают, но сервер всё равно проверяет.' },
        ],
        practice: [
          { id: 'wp-4-c1', kind: 'code', prompt: 'input type="email" required', starterCode: '', mustInclude: ['<input', 'type="email"', 'required'] },
        ],
      },
      {
        id: 'wp-5',
        title: 'Мультимедиа в вебе',
        minutes: 7,
        theory: [
          { type: 'p', text: 'Квалификация МВЭК — веб и мультимедиа: изображения, видео, аудио. Всегда alt/подписи, не автозапуск звука без спроса.' },
          { type: 'code', code: `<video controls src="intro.mp4"></video>` },
        ],
        practice: [
          { id: 'wp-5-c1', kind: 'code', prompt: 'video с controls и src="intro.mp4"', starterCode: '', mustInclude: ['<video', 'controls', 'src="intro.mp4"'] },
        ],
      },
      {
        id: 'wp-6',
        title: 'Итоговый чеклист веб-разработчика',
        minutes: 8,
        theory: [
          { type: 'list', items: ['Семантика HTML', 'Адаптив', 'Доступность', 'Состояние и API', 'Безопасность азов', 'Git + деплой', 'Тест сценария руками'] },
          { type: 'callout', text: 'Это ядро ПМ.09 + фронтенд-навыков из вашей программы МВЭК.' },
        ],
        practice: [
          { id: 'wp-6-c1', kind: 'code', prompt: 'JSX: список checkmarks.map в <li key={c}>', starterCode: 'const checkmarks = ["HTML", "CSS"];\nreturn (\n  <ul>\n    {checkmarks.map((c) => (\n      \n    ))}\n  </ul>\n);', mustInclude: ['key={c}', '{c}'] },
        ],
      },
    ],
  },
  {
    id: 'pro-soft',
    title: 'Профессия',
    subtitle: 'ОП: право, экономика, стандарты, менеджмент, рынок труда',
    accent: '#8A6674',
    lessons: [
      {
        id: 'pro-1',
        title: 'Право: персональные данные',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Если собираешь email/имя — это персональные данные. Нужны политика, согласие, аккуратное хранение. Пароли — только в виде хеша на сервере.' },
        ],
        practice: [
          { id: 'pro-1-q1', kind: 'choice', prompt: 'Email пользователя — это…', options: ['Персональные данные', 'Публичный CSS', 'Не информация'], answer: 'Персональные данные' },
        ],
      },
      {
        id: 'pro-2',
        title: 'Экономика IT-отрасли (кратко)',
        minutes: 7,
        theory: [
          { type: 'list', items: ['Продукт vs заказчик', 'Подписка / лицензия / реклама', 'Себестоимость разработки — время команды'] },
        ],
        practice: [
          { id: 'pro-2-q1', kind: 'choice', prompt: 'Подписка SaaS — это…', options: ['Плата за доступ к сервису регулярно', 'Только кабель', 'Вид HTML-тега'], answer: 'Плата за доступ к сервису регулярно' },
        ],
      },
      {
        id: 'pro-3',
        title: 'Стандарты и документация',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Документоведение: ТЗ, README, комментарии к API. Стандарт кодирования в команде снижает хаос. Сертификация ПО — отдельная тема для крупных систем.' },
        ],
        practice: [
          { id: 'pro-3-c1', kind: 'code', prompt: 'Markdown-заголовок: # Кодшаг', starterCode: '', mustInclude: ['# кодшаг'] },
        ],
      },
      {
        id: 'pro-4',
        title: 'Менеджмент и команда',
        minutes: 7,
        theory: [
          { type: 'list', items: ['Задачи в трекере', 'Дедлайны', 'Код-ревью', 'Стендапы', 'Уважение к коллегам'] },
        ],
        practice: [
          { id: 'pro-4-q1', kind: 'choice', prompt: 'Код-ревью нужен, чтобы…', options: ['Ловить ошибки и делиться знанием', 'Удалять git', 'Отключать монитор'], answer: 'Ловить ошибки и делиться знанием' },
        ],
      },
      {
        id: 'pro-5',
        title: 'Рынок труда и рост',
        minutes: 8,
        theory: [
          { type: 'p', text: 'Для джуна важны: проекты на GitHub, база HTML/CSS/JS, умение учиться. МВЭК даёт квалификацию веб-разработчика — портфолио усиливает диплом.' },
          { type: 'callout', text: 'Мира: лучше 3 маленьких законченных проекта, чем один вечный «почти готов».' },
        ],
        practice: [
          { id: 'pro-5-q1', kind: 'choice', prompt: 'Что сильнее помогает джуну?', options: ['Реальные проекты + база', 'Только сертификат без практики', 'Выучить все фреймворки за выходные'], answer: 'Реальные проекты + база' },
          { id: 'pro-5-c1', kind: 'code', prompt: 'Объект resume с field "frontend" и level "junior"', starterCode: 'const resume = ', mustInclude: ['field:', 'frontend', 'level:', 'junior'] },
        ],
      },
      {
        id: 'pro-6',
        title: 'Финансовая грамотность разработчика',
        minutes: 7,
        theory: [
          { type: 'list', items: ['Ставка / оклад', 'Налоги самозанятого', 'Подушка безопасности', 'Не хранить все деньги в одном месте'] },
        ],
        practice: [
          { id: 'pro-6-q1', kind: 'choice', prompt: 'Подушка безопасности — это…', options: ['Запас денег на непредвиденное', 'CSS padding', 'Вид роутера'], answer: 'Запас денег на непредвиденное' },
        ],
      },
    ],
  },
];
