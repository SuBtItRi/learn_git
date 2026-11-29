import {
  choice,
  expandTopic,
  fill,
  resetLessonFactoryIds,
  writeCode,
} from './lessonFactory';
import type { Block, Practice } from './types';

resetLessonFactoryIds();

function exam(idPrefix: string, items: Omit<Practice, 'id'>[]): Practice[] {
  return items.map((item, i) => ({ ...item, id: `${idPrefix}-exam-${i + 1}` }));
}

const block1Lessons = [
  ...expandTopic({
    blockId: 'b1',
    slug: 'html-intro',
    title: 'HTML — скелет страницы',
    intro: [
      'HTML — язык разметки. Ты описываешь структуру: заголовок, абзац, кнопка. Это фундамент всего веба и старт программы МВЭК для веб-разработчика.',
      'Браузер читает теги и рисует страницу. Без HTML не будет ни CSS, ни React.',
    ],
    tip: 'Мира: представь HTML как каркас дома — пока нет стен, обои рано клеить.',
    sample: `<!DOCTYPE html>\n<html lang="ru">\n<head><meta charset="UTF-8" /><title>Кодшаг</title></head>\n<body><h1>Привет</h1></body>\n</html>`,
    practices: [
      choice('x', 'HTML — это…', ['Язык разметки', 'База данных', 'ОС'], 'Язык разметки'),
      writeCode('x', 'Напиши h1 с текстом Привет', ['<h1>', 'привет', '</h1>']),
    ],
    drillTitles: ['Ещё раз: заголовок h1', 'Тренировка: структура страницы'],
  }),
  ...expandTopic({
    blockId: 'b1',
    slug: 'tags',
    title: 'Основные теги',
    intro: ['Самые частые теги: h1–h6, p, a, img, button, ul/ol/li, div, section, header, nav, main, footer.'],
    points: ['a — ссылка (href)', 'img — src + alt', 'button — действие', 'nav — меню'],
    sample: `<nav><a href="/path">Путь</a></nav>`,
    practices: [
      choice('x', 'Тег навигации?', ['<nav>', '<span>', '<b>'], '<nav>'),
      writeCode('x', 'Ссылка «Уроки» на /path', ['<a', 'href="/path"', 'уроки', '</a>']),
      writeCode('x', 'Картинка cat.jpg с alt Кот', ['src="cat.jpg"', 'alt="кот"'], '<img  />'),
    ],
    drillTitles: ['Практика ссылок', 'Практика картинок', 'Практика nav'],
  }),
  ...expandTopic({
    blockId: 'b1',
    slug: 'forms',
    title: 'Формы и поля',
    intro: ['Форма собирает ввод. Связывай label и input через for/id. type="email" удобен на телефоне.'],
    sample: `<label for="email">Email</label>\n<input id="email" type="email" required />`,
    practices: [
      choice('x', 'Зачем for/id у label?', ['Фокус по клику на текст', 'Ускоряет Wi‑Fi', 'Нужен SQL'], 'Фокус по клику на текст'),
      writeCode('x', 'input id="name" type="text"', ['<input', 'id="name"', 'type="text"']),
      writeCode('x', 'Кнопка type="submit" с текстом Отправить', ['<button', 'type="submit"', 'отправить', '</button>']),
    ],
    drillTitles: ['Поля формы ещё раз', 'Submit-кнопка'],
  }),
  ...expandTopic({
    blockId: 'b1',
    slug: 'lists',
    title: 'Списки и семантика',
    intro: ['ul/ol + li. Семантика: header, main, footer помогают людям и поисковикам.'],
    sample: `<main><ul><li>HTML</li><li>CSS</li></ul></main>`,
    practices: [
      writeCode('x', 'Маркированный список: Чай, Кофе', ['<ul>', '<li>чай</li>', '<li>кофе</li>', '</ul>']),
      fill('x', 'Тег нумерованного списка', 'ol'),
      writeCode('x', 'header с текстом Кодшаг и main с Урок', ['<header>', 'кодшаг', '<main>', 'урок']),
    ],
    drillTitles: ['Списки: закрепление', 'header/main: закрепление'],
  }),
  ...expandTopic({
    blockId: 'b1',
    slug: 'attrs',
    title: 'Атрибуты и class',
    intro: ['Атрибуты настраивают тег: href, class, id, alt. class — мост к CSS.'],
    practices: [
      choice('x', 'class нужен для…', ['Стилей и поиска в JS', 'Шифрования', 'DNS'], 'Стилей и поиска в JS'),
      writeCode('x', 'button class="primary" текст Далее', ['<button', 'class="primary"', 'далее', '</button>']),
      writeCode('x', 'p с class="lead"', ['<p', 'class="lead"', '</p>'], '<p></p>'),
    ],
    drillTitles: ['Классы на кнопках', 'Классы на тексте', 'Атрибуты: повтор'],
  }),
];

const block2Lessons = [
  ...expandTopic({
    blockId: 'b2',
    slug: 'css-intro',
    title: 'CSS подключает стиль',
    intro: ['CSS описывает внешний вид. Селекторы: тег, .класс, #id. В проектах почти всегда классы.'],
    sample: `h1 { color: #c45c7a; }\n.btn { padding: 12px 20px; }`,
    practices: [
      choice('x', 'Селектор класса card?', ['.card', '#card', 'card'], '.card'),
      writeCode('x', 'Все p цветом #4a2d38', ['p {', 'color: #4a2d38'], 'p {\n\n}'),
    ],
    drillTitles: ['Цвет текста', 'Селекторы ещё раз'],
  }),
  ...expandTopic({
    blockId: 'b2',
    slug: 'box',
    title: 'Box model',
    intro: ['Контент → padding → border → margin. padding внутри, margin снаружи.'],
    sample: `.card { padding: 16px; margin: 12px 0; border: 1px solid #e3c4cf; }`,
    practices: [
      choice('x', 'padding — это…', ['Внутренний отступ', 'Внешний отступ', 'Шрифт'], 'Внутренний отступ'),
      writeCode('x', '.box padding 20px и margin 10px', ['.box', 'padding: 20px', 'margin: 10px'], '.box {\n\n}'),
    ],
    drillTitles: ['Отступы: тренировка', 'Border: тренировка'],
  }),
  ...expandTopic({
    blockId: 'b2',
    slug: 'flex',
    title: 'Flexbox',
    intro: ['display:flex — ряд или столбец. gap, justify-content, align-items — выравнивание.'],
    sample: `.row { display: flex; gap: 12px; align-items: center; }`,
    practices: [
      choice('x', 'Столбик flex?', ['flex-direction: column', 'display: column', 'float: stack'], 'flex-direction: column'),
      writeCode('x', '.row: flex и gap 12px', ['display: flex', 'gap: 12px'], '.row {\n\n}'),
      writeCode('x', 'justify-content: space-between у .nav', ['justify-content: space-between'], '.nav {\n  display: flex;\n\n}'),
    ],
    drillTitles: ['Flex gap', 'Flex column', 'Space-between'],
  }),
  ...expandTopic({
    blockId: 'b2',
    slug: 'grid',
    title: 'CSS Grid',
    intro: ['Grid — двумерная сетка. 1fr — доля свободного места.'],
    sample: `.g { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }`,
    practices: [
      writeCode('x', 'Сетка 2 колонки 1fr 1fr, gap 16px', ['display: grid', 'grid-template-columns: 1fr 1fr', 'gap: 16px'], '.grid {\n\n}'),
    ],
    drillTitles: ['Grid повтор 1', 'Grid повтор 2'],
  }),
  ...expandTopic({
    blockId: 'b2',
    slug: 'vars',
    title: 'CSS-переменные и адаптив',
    intro: ['Переменные в :root. Media queries меняют стили на большой ширине. Mobile first.'],
    sample: `:root { --brand: #c45c7a; }\n@media (min-width: 768px) { .wrap { padding: 32px; } }`,
    practices: [
      fill('x', 'Как взять --x?', 'var(--x)'),
      writeCode('x', ':root с --accent #c45c7a и .t color var(--accent)', [':root', '--accent: #c45c7a', 'color: var(--accent)']),
      writeCode('x', '@media min-width 700px: .box width 600px', ['@media (min-width: 700px)', 'width: 600px']),
    ],
    drillTitles: ['Переменные ещё раз', 'Media query ещё раз', 'Адаптив: закрепление'],
  }),
];

const block3Lessons = [
  ...expandTopic({
    blockId: 'b3',
    slug: 'js-vars',
    title: 'Переменные JS',
    intro: ['const по умолчанию, let если меняем. Сравнение через ===.'],
    sample: `const name = 'Мира';\nlet score = 0;\nscore += 1;`,
    practices: [
      choice('x', 'Не переназначаем — берём…', ['const', 'var', 'define'], 'const'),
      writeCode('x', 'const city = Москва', ['const city=', 'москва']),
      writeCode('x', 'let n = 1 и затем n = n + 1', ['let n = 1', 'n = n + 1']),
    ],
    drillTitles: ['const тренировка', 'let тренировка', '=== запомни'],
  }),
  ...expandTopic({
    blockId: 'b3',
    slug: 'functions',
    title: 'Функции и условия',
    intro: ['Функция — кусок логики. if/else — ветвление. Стрелочные функции везде во frontend.'],
    sample: `const double = (n) => n * 2;\nif (score >= 70) return 'ok';`,
    practices: [
      writeCode('x', 'double(n) возвращает n*2', ['const double', 'return n * 2'], 'const double = (n) => {\n  \n};'),
      fill('x', 'Слово возврата значения', 'return'),
      writeCode('x', 'isAdult(age) age>=18', ['function isadult', 'return age >= 18'], 'function isAdult(age) {\n  \n}'),
    ],
    drillTitles: ['Функции: ещё', 'Условия: ещё', 'return: ещё'],
  }),
  ...expandTopic({
    blockId: 'b3',
    slug: 'arrays',
    title: 'Массивы map/filter',
    intro: ['Массив — список. map преобразует, filter отбирает. Это база для React-списков.'],
    sample: `[1,2,3].map(n => n*2)\n[1,2,3].filter(n => n>1)`,
    practices: [
      choice('x', 'filter…', ['Оставляет по условию', 'Красит CSS', 'Удаляет git'], 'Оставляет по условию'),
      writeCode('x', 'map titles из lessons', ['lessons.map', '.title'], 'const lessons = [{title:"A"}];\nconst titles = '),
      writeCode('x', 'filter n > 10', ['.filter', '> 10'], 'const nums = [3,12];\nconst big = nums'),
    ],
    drillTitles: ['map закрепление', 'filter закрепление', 'цепочки методов'],
  }),
  ...expandTopic({
    blockId: 'b3',
    slug: 'objects',
    title: 'Объекты и циклы',
    intro: ['Объект хранит поля. for...of перебирает массив.'],
    sample: `const user = { name: 'Мира', age: 20 };\nfor (const x of list) console.log(x);`,
    practices: [
      writeCode('x', 'user name Мира age 20', ['const user', 'name:', 'мира', 'age:', '20']),
      writeCode('x', 'for...of по colors с console.log', ['for (const', 'of colors', 'console.log'], "const colors=['pink'];\n"),
    ],
    drillTitles: ['Объекты ещё', 'Циклы ещё'],
  }),
  ...expandTopic({
    blockId: 'b3',
    slug: 'async',
    title: 'async/await и ошибки',
    intro: ['await ждёт промис. try/catch ловит ошибки сети и JSON.'],
    sample: `const load = async () => {\n  try {\n    const res = await fetch('/api');\n    return await res.json();\n  } catch (e) {\n    console.error(e);\n  }\n};`,
    practices: [
      choice('x', 'await нужен чтобы…', ['Подождать промис', 'Удалить HTML', 'Сжать PNG'], 'Подождать промис'),
      writeCode('x', 'async load с await fetch("/api")', ['async', 'await fetch("/api")'], 'const load = async () => {\n  \n};'),
      writeCode('x', 'try { risky() } catch с console.error', ['try {', 'risky()', 'catch', 'console.error']),
    ],
    drillTitles: ['fetch ещё раз', 'try/catch ещё раз'],
  }),
];

const block4Lessons = [
  ...expandTopic({
    blockId: 'b4',
    slug: 'dom-basics',
    title: 'DOM и события',
    intro: ['DOM — дерево элементов. querySelector находит узел, addEventListener слушает клики.'],
    sample: `document.querySelector('#go').addEventListener('click', () => alert('ok'));`,
    practices: [
      choice('x', 'Клик вешают через…', ['addEventListener("click", fn)', 'on("tap")', 'clickify'], 'addEventListener("click", fn)'),
      writeCode('x', '#out textContent = Готово', ['textcontent = "готово"'], 'const out = document.querySelector("#out");\n'),
    ],
    drillTitles: ['querySelector', 'textContent', 'click handler'],
  }),
  ...expandTopic({
    blockId: 'b4',
    slug: 'dom-forms',
    title: 'Формы в DOM',
    intro: ['submit перезагружает страницу. preventDefault останавливает это.'],
    sample: `form.addEventListener('submit', (e) => { e.preventDefault(); });`,
    practices: [
      writeCode('x', 'event.preventDefault в submit', ['event.preventdefault()'], 'form.addEventListener("submit", (event) => {\n  \n});'),
    ],
    drillTitles: ['preventDefault повтор', 'FormData идея'],
  }),
  ...expandTopic({
    blockId: 'b4',
    slug: 'dom-class',
    title: 'classList и создание узлов',
    intro: ['classList.toggle/add. createElement + append — создать элемент из JS.'],
    sample: `el.classList.add('active');\nconst p = document.createElement('p');`,
    practices: [
      writeCode('x', 'Добавь class active', ['classlist.add("active")'], 'const el = document.querySelector(".c");\n'),
      writeCode('x', 'Создай p текст Урок и append в box', ["createelement('p')", 'урок', 'box.append'], 'const box = document.querySelector("#box");\n'),
    ],
    drillTitles: ['classList', 'createElement', 'append'],
  }),
];

const block5Lessons = [
  ...expandTopic({
    blockId: 'b5',
    slug: 'algo-intro',
    title: 'Алгоритмы: шаги решения',
    intro: ['Алгоритм — конечные однозначные шаги. Сначала логика, потом код. Это ОП «Основы алгоритмизации» МВЭК.'],
    practices: [
      choice('x', 'Алгоритм — это…', ['Шаги решения задачи', 'Только CSS', 'Роутер'], 'Шаги решения задачи'),
      writeCode('x', 'sum(arr) сумма элементов', ['for', 'total +=', 'return total'], 'function sum(arr) {\n  let total = 0;\n  \n  return total;\n}'),
    ],
    drillTitles: ['Линейный алгоритм', 'Сумма массива', 'Условия в алгоритме'],
  }),
  ...expandTopic({
    blockId: 'b5',
    slug: 'algo-struct',
    title: 'Ветвления и циклы в алгоритмах',
    intro: ['Три структуры: линейная, ветвление, цикл. Сложность: вложенные циклы тяжелее.'],
    practices: [
      choice('x', 'Два вложенных цикла по n ≈', ['O(n²)', 'O(1)', 'HTML'], 'O(n²)'),
      writeCode('x', 'for i от 1 до 3 console.log', ['for (let i = 1; i <= 3; i++)', 'console.log(i)']),
    ],
    drillTitles: ['Цикл for', 'Ветвление if', 'Сложность идея'],
  }),
  ...expandTopic({
    blockId: 'b5',
    slug: 'algo-search',
    title: 'Поиск в данных',
    intro: ['find/filter — поиск в массиве. Бинарный поиск — только по отсортированному.'],
    practices: [
      writeCode('x', 'find первый > 10', ['.find', '> 10'], 'const nums=[3,12];\nconst hit = nums'),
    ],
    drillTitles: ['find практика', 'filter как поиск', 'Сортировка идея'],
  }),
];

const block6Lessons = [
  ...expandTopic({
    blockId: 'b6',
    slug: 'react-intro',
    title: 'React: компоненты',
    intro: ['Компонент — функция с JSX. props — входы. Современный UI-стандарт.'],
    sample: `function Card({ title }) {\n  return <h2>{title}</h2>;\n}`,
    practices: [
      choice('x', 'props — это…', ['Входные данные', 'SQL таблица', 'DNS'], 'Входные данные'),
      writeCode('x', 'Hello с <h1>Привет</h1>', ['function hello', '<h1>', 'привет'], 'function Hello() {\n  return (\n  );\n}'),
    ],
    drillTitles: ['JSX повтор', 'props повтор', 'Компонент карточки'],
  }),
  ...expandTopic({
    blockId: 'b6',
    slug: 'state',
    title: 'useState',
    intro: ['state хранит данные экрана. Меняй через setX, не напрямую.'],
    sample: `const [n, setN] = useState(0);`,
    practices: [
      fill('x', 'Хук состояния', 'useState'),
      writeCode('x', 'счётчик +1', ['usestate(0)', 'setcount(count + 1)'], 'const [count, setCount] = useState(0);\n<button onClick={() => }>{count}</button>'),
    ],
    drillTitles: ['useState ещё', 'Кнопка-переключатель', 'Инпут и state'],
  }),
  ...expandTopic({
    blockId: 'b6',
    slug: 'lists-effects',
    title: 'Списки, key, useEffect',
    intro: ['map + key. useEffect — побочки: title, fetch, таймеры.'],
    sample: `useEffect(() => { document.title = 'Кодшаг'; }, []);`,
    practices: [
      writeCode('x', 'li key={item.id}', ['key={item.id}', '{item.title}'], 'items.map((item) => (\n  \n))'),
      writeCode('x', 'useEffect [] и console.log hi', ['useeffect(() =>', 'console.log("hi")', '}, [])']),
    ],
    drillTitles: ['key практика', 'useEffect практика', 'Список уроков'],
  }),
  ...expandTopic({
    blockId: 'b6',
    slug: 'react-forms',
    title: 'Формы и подъём state',
    intro: ['Контролируемый input: value + onChange. Общий state — у родителя.'],
    practices: [
      writeCode('x', 'input value={text} onChange setText', ['value={text}', 'settext(e.target.value)'], 'const [text, setText] = useState("");\n<input  />'),
      writeCode('x', '<Card title="Урок" />', ['<card', 'title="урок"'], 'return (\n  <Card  />\n);'),
    ],
    drillTitles: ['Контролируемый инпут', 'Props вниз', 'Родительский state'],
  }),
];

const block7Lessons = [
  ...expandTopic({
    blockId: 'b7',
    slug: 'db-intro',
    title: 'Базы данных: таблицы',
    intro: ['БД хранит записи в таблицах. SQL — язык запросов. Предмет ОП МВЭК «Основы проектирования БД».'],
    practices: [
      choice('x', 'Строка таблицы —', ['Запись', 'CSS', 'DNS'], 'Запись'),
      writeCode('x', 'SELECT все из users', ['select', 'from users']),
    ],
    drillTitles: ['SELECT *', 'Что такое столбец', 'Первичный ключ идея'],
  }),
  ...expandTopic({
    blockId: 'b7',
    slug: 'sql-read',
    title: 'SELECT WHERE ORDER',
    intro: ['WHERE фильтрует, ORDER BY сортирует.'],
    sample: `SELECT title FROM lessons WHERE done = 1 ORDER BY id;`,
    practices: [
      writeCode('x', 'title из lessons where done=1', ['select title', 'from lessons', 'where done = 1']),
    ],
    drillTitles: ['WHERE практика', 'ORDER BY практика', 'Выбор столбцов'],
  }),
  ...expandTopic({
    blockId: 'b7',
    slug: 'sql-write',
    title: 'INSERT UPDATE DELETE',
    intro: ['Изменение данных. Без WHERE update/delete опасны.'],
    practices: [
      writeCode('x', 'INSERT users имя Кодшаг', ['insert into users', 'кодшаг']),
      choice('x', 'UPDATE без WHERE…', ['Может затронуть все строки', 'Безопасен всегда', 'Удаляет CSS'], 'Может затронуть все строки'),
    ],
    drillTitles: ['INSERT', 'UPDATE', 'DELETE осторожно'],
  }),
  ...expandTopic({
    blockId: 'b7',
    slug: 'sql-join',
    title: 'Связи и JOIN',
    intro: ['FOREIGN KEY связывает таблицы. JOIN склеивает строки по ключу.'],
    practices: [
      choice('x', 'FOREIGN KEY…', ['Связывает таблицы', 'Это цвет', 'Это flex'], 'Связывает таблицы'),
      writeCode('x', 'JOIN users и orders', ['join orders', 'users.id = orders.user_id'], 'SELECT users.name FROM users\n'),
    ],
    drillTitles: ['JOIN повтор', 'Ключи повтор', 'БД и JSON на фронте'],
  }),
];

const block8Lessons = [
  ...expandTopic({
    blockId: 'b8',
    slug: 'net-intro',
    title: 'Сети: клиент и сервер',
    intro: ['Клиент (браузер) ↔ сервер. DNS имя→IP. HTTPS шифрует. ОП «Компьютерные сети».'],
    practices: [
      choice('x', 'DNS…', ['Имя → IP', 'Компилирует React', 'Пишет CSS'], 'Имя → IP'),
      writeCode('x', 'fetch https api ping', ['fetch("https://api.example.com/ping")']),
    ],
    drillTitles: ['HTTP идея', 'HTTPS зачем', 'Порты идея'],
  }),
  ...expandTopic({
    blockId: 'b8',
    slug: 'http',
    title: 'HTTP методы и коды',
    intro: ['GET/POST/PUT/DELETE. 200 ок, 404 нет, 500 ошибка сервера, 401/403 доступ.'],
    practices: [
      choice('x', '404…', ['Не найдено', 'Успех', 'Только CSS'], 'Не найдено'),
      writeCode('x', 'POST method на /api/lessons', ['method: "post"'], 'fetch("/api/lessons", {\n  \n});'),
    ],
    drillTitles: ['GET vs POST', 'Статус 500', 'JSON ответ'],
  }),
  ...expandTopic({
    blockId: 'b8',
    slug: 'api-json',
    title: 'API и JSON',
    intro: ['API — правила обмена. JSON — формат объектов.'],
    practices: [
      writeCode('x', 'JSON.parse(jsonText)', ['json.parse(jsontext)'], 'const jsonText=\'{"ok":true}\';\nconst data = '),
      writeCode('x', 'loadUsers: return res.json()', ['return res.json()'], 'const loadUsers = async () => {\n  const res = await fetch("/api/users");\n  \n};'),
    ],
    drillTitles: ['parse', 'stringify идея', 'Ошибки сети'],
  }),
  ...expandTopic({
    blockId: 'b8',
    slug: 'sec',
    title: 'Безопасность в сети',
    intro: ['Не свети секреты во фронте. Не доверяй вводу без серверной проверки. XSS опасен.'],
    practices: [
      choice('x', 'Пароль в бандле React…', ['Плохо — увидят все', 'Отлично', 'Нужно для flex'], 'Плохо — увидят все'),
    ],
    drillTitles: ['Секреты', 'XSS идея', 'HTTPS'],
  }),
];

const block9Lessons = [
  ...expandTopic({
    blockId: 'b9',
    slug: 'os',
    title: 'Операционные системы',
    intro: ['ОС управляет процессами, памятью, файлами. Браузер работает поверх ОС. ОП МВЭК.'],
    practices: [
      choice('x', 'ОС нужна чтобы…', ['Управлять ресурсами', 'Заменить HTML', 'Быть кнопкой'], 'Управлять ресурсами'),
      writeCode('x', 'cd app', ['cd app']),
    ],
    drillTitles: ['Процессы', 'Файлы', 'Терминал'],
  }),
  ...expandTopic({
    blockId: 'b9',
    slug: 'hw',
    title: 'Железо: CPU RAM диск',
    intro: ['CPU считает, RAM временно, диск долго. Для веба критичны сеть и тяжёлый JS.'],
    practices: [
      choice('x', 'RAM при выключении…', ['Очищается', 'Хранит вечно', 'Это DNS'], 'Очищается'),
    ],
    drillTitles: ['CPU', 'Диск', 'Производительность'],
  }),
  ...expandTopic({
    blockId: 'b9',
    slug: 'it-math',
    title: 'ИТ и логика',
    intro: ['ИС = данные+программы+процессы. Логика && || !. Math.random для случайности.'],
    practices: [
      choice('x', 'ИС включает…', ['Данные, программы, процессы', 'Только кабель', 'Только Like'], 'Данные, программы, процессы'),
      writeCode('x', 'canEdit = isOwner || isAdmin', ['isowner || isadmin'], 'const canEdit = '),
      writeCode('x', 'Math.random()', ['math.random()'], 'const r = '),
    ],
    drillTitles: ['Логическое И', 'Множества Set', 'Жизненный цикл ПО'],
  }),
];

const block10Lessons = [
  ...expandTopic({
    blockId: 'b10',
    slug: 'ux',
    title: 'UX основы (ПМ.08)',
    intro: ['Удобство важнее декора. Крупные кнопки, ясная цель экрана, мало шума.'],
    practices: [
      choice('x', 'UX про…', ['Удобство человека', 'Только градиенты', 'SQL'], 'Удобство человека'),
      writeCode('x', '.title 28px weight 700', ['font-size: 28px', 'font-weight: 700'], '.title {\n\n}'),
    ],
    drillTitles: ['Иерархия', 'CTA', 'Мобильные зоны'],
  }),
  ...expandTopic({
    blockId: 'b10',
    slug: 'visual',
    title: 'Цвет, контраст, макет',
    intro: ['Контраст текста. Wireframe → UI. Не смысл одним только цветом.'],
    practices: [
      choice('x', 'Плохой контраст…', ['Серый на белом', 'Чёрный на белом', 'Белый на тёмном с запасом'], 'Серый на белом'),
      writeCode('x', 'header/main/footer Шапка Контент Низ', ['<header>', 'шапка', '<main>', 'контент', '<footer>', 'низ']),
    ],
    drillTitles: ['Контраст', 'Wireframe в HTML', 'Анимация reduced-motion'],
  }),
  ...expandTopic({
    blockId: 'b10',
    slug: 'motion',
    title: 'Анимация и полировка',
    intro: ['2–3 осмысленные анимации. prefers-reduced-motion.'],
    practices: [
      writeCode('x', 'media prefers-reduced-motion', ['@media (prefers-reduced-motion: reduce)']),
    ],
    drillTitles: ['Микроанимации', 'Состояния кнопок', 'Пустые экраны'],
  }),
];

const block11Lessons = [
  ...expandTopic({
    blockId: 'b11',
    slug: 'req',
    title: 'Требования к ИС (ПМ.05)',
    intro: ['Функциональные vs нефункциональные требования. Пользовательские истории.'],
    practices: [
      choice('x', '«Ответ < 2с» — это…', ['Нефункциональное', 'Картинка', 'Тег'], 'Нефункциональное'),
      writeCode('x', 'story role ученик goal пройти урок', ['role:', 'ученик', 'goal:', 'пройти урок'], 'const story = '),
    ],
    drillTitles: ['User story', 'Критерии приёмки', 'Ограничения'],
  }),
  ...expandTopic({
    blockId: 'b11',
    slug: 'model',
    title: 'Модель данных и тест',
    intro: ['Сущности и связи. Тест сценариев и регресс.'],
    practices: [
      writeCode('x', 'lessons массив объектов id title', ['id:', 'title:'], 'const lessons = '),
      choice('x', 'Регресс проверяет…', ['Что старое работает', 'Только логотип', 'Wi‑Fi соседа'], 'Что старое работает'),
    ],
    drillTitles: ['Сущности', 'Связи', 'Тест-кейс'],
  }),
  ...expandTopic({
    blockId: 'b11',
    slug: 'support',
    title: 'Сопровождение ИС',
    intro: ['Багфиксы, логи, бэкапы, обучение пользователей.'],
    practices: [
      writeCode('x', 'console.error Ошибка загрузки', ['console.error', 'ошибка загрузки']),
    ],
    drillTitles: ['Логи', 'Бэкапы', 'Мониторинг идея'],
  }),
];

const block12Lessons = [
  ...expandTopic({
    blockId: 'b12',
    slug: 'arch',
    title: 'Архитектура веб-приложения (ПМ.09)',
    intro: ['Компоненты, роуты, state, API, стили. Оптимизация загрузки.'],
    practices: [
      choice('x', 'Роутинг…', ['Экраны по URL', 'Кофе', 'CPU'], 'Экраны по URL'),
      writeCode('x', 'img lazy photo.jpg', ['<img', 'src="photo.jpg"', 'loading="lazy"']),
      writeCode('x', 'Link to /reminders', ['<link', 'to="/reminders"', 'напоминания']),
    ],
    drillTitles: ['Слои приложения', 'Lazy images', 'Бандл JS'],
  }),
  ...expandTopic({
    blockId: 'b12',
    slug: 'pwa',
    title: 'PWA, формы, медиа',
    intro: ['Манифест + SW. Валидация форм. video/audio с controls, без навязчивого звука.'],
    practices: [
      choice('x', 'PWA часто нужен…', ['manifest + SW', 'Только marquee', 'Только Python'], 'manifest + SW'),
      writeCode('x', 'input email required', ['type="email"', 'required'], '<input  />'),
      writeCode('x', 'video controls intro.mp4', ['<video', 'controls', 'src="intro.mp4"']),
    ],
    drillTitles: ['Манифест', 'Валидация', 'Мультимедиа'],
  }),
  ...expandTopic({
    blockId: 'b12',
    slug: 'ship',
    title: 'Деплой и чеклист',
    intro: ['build → dist → хостинг. Чеклист: семантика, адаптив a11y, API, git.'],
    practices: [
      choice('x', 'Деплоят обычно…', ['dist после build', 'node_modules', 'Только .git'], 'dist после build'),
      writeCode('x', 'map checkmarks в li key', ['key={c}', '{c}'], 'checkmarks.map((c) => (\n  \n))'),
    ],
    drillTitles: ['Git commit', 'Проверка сценария', 'Итоговый чеклист'],
  }),
];

const block13Lessons = [
  ...expandTopic({
    blockId: 'b13',
    slug: 'law',
    title: 'Право и данные',
    intro: ['Персональные данные, согласия, аккуратное хранение. ОП правовое обеспечение.'],
    practices: [
      choice('x', 'Email пользователя…', ['Персональные данные', 'Публичный CSS', 'Не данные'], 'Персональные данные'),
    ],
    drillTitles: ['Политика конфиденциальности', 'Пароли на сервере', 'Согласия'],
  }),
  ...expandTopic({
    blockId: 'b13',
    slug: 'biz',
    title: 'Экономика и финансы',
    intro: ['SaaS-подписка, себестоимость времени, подушка безопасности.'],
    practices: [
      choice('x', 'SaaS…', ['Регулярная плата за сервис', 'Кабель', 'HTML-тег'], 'Регулярная плата за сервис'),
      choice('x', 'Подушка безопасности…', ['Запас денег', 'CSS padding', 'Роутер'], 'Запас денег'),
    ],
    drillTitles: ['Ставка часа', 'Налоги идея', 'Риск проекта'],
  }),
  ...expandTopic({
    blockId: 'b13',
    slug: 'team',
    title: 'Команда, стандарты, рынок',
    intro: ['Код-ревью, README, трекер задач. Портфолио + база важнее гонки за фреймворками.'],
    practices: [
      choice('x', 'Код-ревью…', ['Ловит ошибки и учит', 'Удаляет git', 'Гасит монитор'], 'Ловит ошибки и учит'),
      writeCode('x', '# Кодшаг в markdown', ['# кодшаг']),
      writeCode('x', 'resume field frontend level junior', ['field:', 'frontend', 'level:', 'junior'], 'const resume = '),
    ],
    drillTitles: ['README', 'Soft skills', 'Портфолио'],
  }),
];

export const programBlocks: Block[] = [
  {
    id: 'b1',
    title: 'Блок 1 · HTML',
    subtitle: 'Фундамент разметки',
    accent: '#C45C7A',
    goal: 'Собрать семантичную страницу с формой и списками',
    lessons: block1Lessons,
    exam: exam('b1', [
      choice('e', 'Где видимый контент?', ['В body', 'В head', 'В DOCTYPE'], 'В body'),
      writeCode('e', 'Сделай nav со ссылкой /path текст Путь', ['<nav>', 'href="/path"', 'путь']),
      writeCode('e', 'input type email + required', ['type="email"', 'required']),
      fill('e', 'Атрибут описания картинки', 'alt'),
      choice('e', 'ul — это…', ['Маркированный список', 'Таблица БД', 'HTTP-код'], 'Маркированный список'),
    ]),
  },
  {
    id: 'b2',
    title: 'Блок 2 · CSS',
    subtitle: 'Стиль, flex, grid, адаптив',
    accent: '#D98AA3',
    goal: 'Верстать карточки и адаптивы как в современных UI',
    lessons: block2Lessons,
    exam: exam('b2', [
      choice('e', 'Селектор класса?', ['.card', '#card', 'card'], '.card'),
      writeCode('e', 'flex контейнер gap 8px', ['display: flex', 'gap: 8px'], '.row {\n\n}'),
      writeCode('e', 'grid 1fr 1fr', ['display: grid', 'grid-template-columns: 1fr 1fr'], '.g {\n\n}'),
      fill('e', 'Функция CSS-переменной --brand', 'var(--brand)'),
      choice('e', 'padding…', ['Внутри блока', 'Снаружи всегда margin только', 'Это JS'], 'Внутри блока'),
    ]),
  },
  {
    id: 'b3',
    title: 'Блок 3 · JavaScript',
    subtitle: 'Язык логики frontend',
    accent: '#A34460',
    goal: 'Писать функции, работать с массивами и async',
    lessons: block3Lessons,
    exam: exam('b3', [
      choice('e', 'Иммутабельный биндинг по умолчанию?', ['const', 'var', 'mov'], 'const'),
      writeCode('e', 'функция triple(n) => n*3', ['triple', 'n * 3']),
      writeCode('e', 'filter четных: n % 2 === 0', ['.filter', '% 2'], 'const a=[1,2,3];\nconst even=a'),
      choice('e', '=== лучше чем == потому что…', ['Строгое сравнение типа и значения', 'Красивее шрифт', 'Быстрее Wi‑Fi'], 'Строгое сравнение типа и значения'),
      writeCode('e', 'await fetch("/api") в async', ['async', 'await fetch("/api")'], 'const load = async () => {\n  \n};'),
    ]),
  },
  {
    id: 'b4',
    title: 'Блок 4 · DOM',
    subtitle: 'Браузер и события',
    accent: '#E8B7C6',
    goal: 'Менять страницу и обрабатывать клики/формы',
    lessons: block4Lessons,
    exam: exam('b4', [
      writeCode('e', 'click listener на btn', ['addeventlistener("click"'], 'btn.'),
      writeCode('e', 'preventDefault', ['preventdefault()'], 'event.'),
      writeCode('e', 'classList.add open', ['classlist.add("open")'], 'el.'),
      choice('e', 'DOM — это…', ['Дерево элементов страницы', 'База Postgres', 'Только CSS файл'], 'Дерево элементов страницы'),
    ]),
  },
  {
    id: 'b5',
    title: 'Блок 5 · Алгоритмы',
    subtitle: 'ОП: алгоритмизация',
    accent: '#8A6674',
    goal: 'Думать шагами и писать циклы/поиск',
    lessons: block5Lessons,
    exam: exam('b5', [
      choice('e', 'Алгоритм…', ['Конечные шаги решения', 'Картинка', 'Порт'], 'Конечные шаги решения'),
      writeCode('e', 'сумма массива', ['for', 'total'], 'function sum(a){ let total=0;'),
      choice('e', 'Вложенные циклы…', ['Часто ~ n²', 'Всегда O(1)', 'Запрещены'], 'Часто ~ n²'),
      writeCode('e', 'find > 5', ['.find', '> 5'], 'arr'),
    ]),
  },
  {
    id: 'b6',
    title: 'Блок 6 · React',
    subtitle: 'Современный UI',
    accent: '#C45C7A',
    goal: 'Компоненты, state, эффекты, формы',
    lessons: block6Lessons,
    exam: exam('b6', [
      fill('e', 'Хук состояния', 'useState'),
      writeCode('e', 'Hello h1 Привет', ['function', '<h1>', 'привет']),
      writeCode('e', 'key={item.id}', ['key={item.id}']),
      writeCode('e', 'useEffect []', ['useeffect', '}, []']),
      choice('e', 'props…', ['Входы компонента', 'Таблица SQL', 'ОС'], 'Входы компонента'),
    ]),
  },
  {
    id: 'b7',
    title: 'Блок 7 · Базы данных',
    subtitle: 'ОП: проектирование БД',
    accent: '#A34460',
    goal: 'SQL чтение/запись и связи',
    lessons: block7Lessons,
    exam: exam('b7', [
      writeCode('e', 'SELECT * FROM users', ['select', 'from users']),
      writeCode('e', 'WHERE active = 1', ['where active = 1'], 'SELECT * FROM users '),
      choice('e', 'JOIN…', ['Склеивает таблицы', 'Красит кнопку', 'Это flex'], 'Склеивает таблицы'),
      choice('e', 'UPDATE без WHERE опасен', ['Да', 'Нет', 'Только в CSS'], 'Да'),
    ]),
  },
  {
    id: 'b8',
    title: 'Блок 8 · Сети и API',
    subtitle: 'ОП: компьютерные сети',
    accent: '#8A6674',
    goal: 'HTTP, JSON, безопасность азов',
    lessons: block8Lessons,
    exam: exam('b8', [
      choice('e', 'DNS…', ['Имя→IP', 'JSX', 'padding'], 'Имя→IP'),
      choice('e', 'POST обычно…', ['Создаёт ресурс', 'Только читает', 'Удаляет CPU'], 'Создаёт ресурс'),
      writeCode('e', 'JSON.parse(t)', ['json.parse(t)'], 'const data = '),
      choice('e', 'Секрет во фронте…', ['Плохо', 'Обязательно', 'Нужен для alt'], 'Плохо'),
    ]),
  },
  {
    id: 'b9',
    title: 'Блок 9 · ОС, ИТ, логика',
    subtitle: 'ОП: ОС, архитектура, ИТ, математика',
    accent: '#D98AA3',
    goal: 'Понимать среду, железо и логику условий',
    lessons: block9Lessons,
    exam: exam('b9', [
      choice('e', 'RAM…', ['Временная память', 'Вечный архив', 'Тег HTML'], 'Временная память'),
      writeCode('e', 'cd project', ['cd project']),
      writeCode('e', 'a && b', ['a && b'], 'const ok = '),
      choice('e', 'ИС — это…', ['Данные+программы+процессы', 'Только монитор', 'Только кабель'], 'Данные+программы+процессы'),
    ]),
  },
  {
    id: 'b10',
    title: 'Блок 10 · Дизайн веба',
    subtitle: 'ПМ.08 МВЭК',
    accent: '#C45C7A',
    goal: 'UX/UI основы для веб и мультимедиа',
    lessons: block10Lessons,
    exam: exam('b10', [
      choice('e', 'UX…', ['Про удобство', 'Про SQL only', 'Про кабель'], 'Про удобство'),
      writeCode('e', 'font-size 24px', ['font-size: 24px'], '.h {\n\n}'),
      writeCode('e', 'reduced-motion media', ['prefers-reduced-motion']),
      choice('e', 'Контраст важен для…', ['Чтения текста', 'Ускорения SSD', 'DNS'], 'Чтения текста'),
    ]),
  },
  {
    id: 'b11',
    title: 'Блок 11 · Проектирование ИС',
    subtitle: 'ПМ.05 МВЭК',
    accent: '#A34460',
    goal: 'Требования, модель, тесты, сопровождение',
    lessons: block11Lessons,
    exam: exam('b11', [
      choice('e', 'Нефункциональное…', ['Скорость/безопасность и т.п.', 'Цвет кнопки только ради красоты без цели', 'Имя переменной random'], 'Скорость/безопасность и т.п.'),
      writeCode('e', 'role ученик', ['role:', 'ученик'], 'const story='),
      choice('e', 'Регресс…', ['Старое не сломалось', 'Новый монитор', 'Удалить БД'], 'Старое не сломалось'),
      writeCode('e', 'console.error', ['console.error']),
    ]),
  },
  {
    id: 'b12',
    title: 'Блок 12 · Веб-приложения',
    subtitle: 'ПМ.09 МВЭК',
    accent: '#C45C7A',
    goal: 'Собрать, оптимизировать и выложить веб-приложение',
    lessons: block12Lessons,
    exam: exam('b12', [
      choice('e', 'PWA…', ['manifest + SW', 'Только Python', 'Только SQL'], 'manifest + SW'),
      writeCode('e', 'loading lazy', ['loading="lazy"'], '<img src="a.jpg" '),
      writeCode('e', 'video controls', ['<video', 'controls']),
      choice('e', 'На хостинг кладут…', ['dist', 'node_modules', 'только пароли'], 'dist'),
    ]),
  },
  {
    id: 'b13',
    title: 'Блок 13 · Профессия',
    subtitle: 'Право, экономика, команда, рынок',
    accent: '#8A6674',
    goal: 'Понимать контекст работы выпускника МВЭК',
    lessons: block13Lessons,
    exam: exam('b13', [
      choice('e', 'Email — персональные данные?', ['Да', 'Нет', 'Только по понедельникам'], 'Да'),
      choice('e', 'Код-ревью полезен?', ['Да', 'Нет', 'Только дизайнерам'], 'Да'),
      writeCode('e', '# Портфолио', ['# портфолио']),
      choice('e', 'Джуну важнее…', ['Проекты + база', '100 сертификатов без кода', 'Выучить всё за ночь'], 'Проекты + база'),
    ]),
  },
];

// Fix exam choice for b11 - the answer text might be awkward. Simplify:
programBlocks[10].exam[0] = {
  id: 'b11-exam-1',
  kind: 'choice',
  prompt: 'Требование «ответ сервера < 2 сек» — это…',
  options: ['Нефункциональное требование', 'Картинка PNG', 'HTML-тег'],
  answer: 'Нефункциональное требование',
};
