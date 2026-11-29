import { mvekModules } from './mvekModules';
import type { Lesson, Module } from './types';

export type { Lesson, Module, Practice, PracticeKind, TheoryBlock } from './types';

const htmlLessons: Lesson[] = [
  {
    id: 'html-1',
    title: 'Что такое HTML простыми словами',
    minutes: 6,
    theory: [
      { type: 'p', text: 'HTML — язык разметки. Ты говоришь браузеру: вот заголовок, вот абзац, вот кнопка. Это не «программирование», а скелет страницы.' },
      { type: 'callout', text: 'HTML — скелет, CSS — одежда, JavaScript — поведение.' },
      { type: 'code', label: 'Минимум', code: `<!DOCTYPE html>\n<html lang="ru">\n<head>\n  <meta charset="UTF-8" />\n  <title>Привет</title>\n</head>\n<body>\n  <h1>Привет</h1>\n</body>\n</html>` },
    ],
    practice: [
      { id: 'html-1-q1', kind: 'choice', prompt: 'HTML — это…', options: ['Язык разметки', 'База данных', 'Операционная система'], answer: 'Язык разметки' },
      { id: 'html-1-c1', kind: 'code', prompt: 'Напиши заголовок первого уровня с текстом Привет', starterCode: '', placeholder: '<h1>...</h1>', mustInclude: ['<h1>', 'привет', '</h1>'], hint: 'Открой тег h1, текст, закрой тег' },
    ],
  },
  {
    id: 'html-2',
    title: 'Теги каждый день',
    minutes: 8,
    theory: [
      { type: 'p', text: 'Хватит десятка тегов: h1–h6, p, a, img, button, ul/ol/li, div, section, header, nav, main, footer.' },
      { type: 'list', items: ['a — ссылка (href)', 'img — картинка (src + alt)', 'button — кнопка', 'nav — навигация'] },
      { type: 'callout', text: 'Выбирай самый точный тег. Навигация — <nav>, не просто <div>.' },
    ],
    practice: [
      { id: 'html-2-q1', kind: 'choice', prompt: 'Тег для навигации?', options: ['<nav>', '<div>', '<span>'], answer: '<nav>' },
      { id: 'html-2-c1', kind: 'code', prompt: 'Сделай ссылку «Путь» на адрес /path', starterCode: '', mustInclude: ['<a', 'href="/path"', 'путь', '</a>'], hint: '<a href="...">текст</a>' },
      { id: 'html-2-c2', kind: 'code', prompt: 'Картинка hero.jpg с alt «Кот»', starterCode: '<img  />', mustInclude: ['src="hero.jpg"', 'alt="кот"'], hint: 'Нужны src и alt' },
    ],
  },
  {
    id: 'html-3',
    title: 'Формы: поля и кнопки',
    minutes: 8,
    theory: [
      { type: 'p', text: 'Форма собирает данные: email, пароль, сообщение. Связывай label и input через for/id.' },
      { type: 'code', label: 'Форма', code: `<form>\n  <label for="email">Email</label>\n  <input id="email" type="email" required />\n  <button type="submit">Войти</button>\n</form>` },
    ],
    practice: [
      { id: 'html-3-q1', kind: 'choice', prompt: 'Зачем label + for/id?', options: ['Клик по тексту фокусирует поле', 'Ускоряет Wi‑Fi', 'Нужно только SEO'], answer: 'Клик по тексту фокусирует поле' },
      { id: 'html-3-c1', kind: 'code', prompt: 'Поле ввода имени: id="name", type="text"', starterCode: '', mustInclude: ['<input', 'id="name"', 'type="text"'], hint: 'Один самозакрывающийся input' },
    ],
  },
  {
    id: 'html-4',
    title: 'Списки и структура',
    minutes: 7,
    theory: [
      { type: 'p', text: 'ul — маркеры, ol — нумерация. Внутри всегда li. main — главный контент страницы.' },
      { type: 'code', code: `<main>\n  <h1>Уроки</h1>\n  <ul>\n    <li>HTML</li>\n    <li>CSS</li>\n  </ul>\n</main>` },
    ],
    practice: [
      { id: 'html-4-c1', kind: 'code', prompt: 'Маркированный список из двух пунктов: Чай и Кофе', starterCode: '<ul>\n  \n</ul>', mustInclude: ['<ul>', '<li>чай</li>', '<li>кофе</li>', '</ul>'] },
      { id: 'html-4-q1', kind: 'fill', prompt: 'Тег нумерованного списка (без скобок)', answer: 'ol', placeholder: 'ol' },
    ],
  },
  {
    id: 'html-5',
    title: 'Атрибуты и доступность',
    minutes: 8,
    theory: [
      { type: 'p', text: 'Атрибуты — настройки тега: href, src, alt, class, id. alt у картинки обязателен: если картинка не загрузилась или для скринридера.' },
      { type: 'callout', text: 'Пиши смысл в alt, не «картинка1».' },
    ],
    practice: [
      { id: 'html-5-q1', kind: 'choice', prompt: 'Что делает атрибут class?', options: ['Даёт имя для CSS/JS', 'Шифрует пароль', 'Включает камеру'], answer: 'Даёт имя для CSS/JS' },
      { id: 'html-5-c1', kind: 'code', prompt: 'Кнопка с class="primary" и текстом Далее', starterCode: '', mustInclude: ['<button', 'class="primary"', 'далее', '</button>'] },
    ],
  },
  {
    id: 'html-6',
    title: 'Семантика: header, main, footer',
    minutes: 7,
    theory: [
      { type: 'p', text: 'Семантические теги помогают людям и поисковикам понять структуру. header сверху, main — суть, footer снизу.' },
      { type: 'code', code: `<header>Кодшаг</header>\n<main>Урок</main>\n<footer>©</footer>` },
    ],
    practice: [
      { id: 'html-6-c1', kind: 'code', prompt: 'Собери страницу: header с Кодшаг, main с текстом Урок', starterCode: '', mustInclude: ['<header>', 'кодшаг', '</header>', '<main>', 'урок', '</main>'] },
    ],
  },
];

const cssLessons: Lesson[] = [
  {
    id: 'css-1',
    title: 'CSS: стиль к HTML',
    minutes: 7,
    theory: [
      { type: 'p', text: 'CSS говорит, как выглядит элемент: цвет, размер, отступы. В реальных проектах почти всегда классы.' },
      { type: 'code', code: `h1 { color: #c45c7a; }\n.button { padding: 12px 20px; }` },
    ],
    practice: [
      { id: 'css-1-q1', kind: 'choice', prompt: 'Селектор класса card?', options: ['.card', '#card', 'card'], answer: '.card' },
      { id: 'css-1-c1', kind: 'code', prompt: 'Сделай все p цвета #4a2d38', starterCode: 'p {\n  \n}', mustInclude: ['p {', 'color: #4a2d38', '}'] },
    ],
  },
  {
    id: 'css-2',
    title: 'Box model: margin, padding, border',
    minutes: 8,
    theory: [
      { type: 'p', text: 'У каждого блока есть контент → padding → border → margin. padding — внутри, margin — снаружи.' },
      { type: 'code', code: `.card {\n  padding: 16px;\n  margin: 12px 0;\n  border: 1px solid #e3c4cf;\n}` },
    ],
    practice: [
      { id: 'css-2-q1', kind: 'choice', prompt: 'padding — это…', options: ['Внутренний отступ', 'Внешний отступ', 'Шрифт'], answer: 'Внутренний отступ' },
      { id: 'css-2-c1', kind: 'code', prompt: 'Класс .box с padding 20px и margin 10px', starterCode: '.box {\n\n}', mustInclude: ['.box', 'padding: 20px', 'margin: 10px'] },
    ],
  },
  {
    id: 'css-3',
    title: 'Flexbox без боли',
    minutes: 9,
    theory: [
      { type: 'p', text: 'display: flex раскладывает детей в ряд или столбец. gap — расстояние. justify-content и align-items — выравнивание.' },
      { type: 'code', code: `.row {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n  justify-content: space-between;\n}` },
    ],
    practice: [
      { id: 'css-3-q1', kind: 'choice', prompt: 'Как сделать столбик?', options: ['flex-direction: column', 'display: column', 'align: stack'], answer: 'flex-direction: column' },
      { id: 'css-3-c1', kind: 'code', prompt: 'Flex-контейнер .row с gap 12px', starterCode: '.row {\n\n}', mustInclude: ['display: flex', 'gap: 12px'] },
    ],
  },
  {
    id: 'css-4',
    title: 'Grid: ряды и колонки',
    minutes: 9,
    theory: [
      { type: 'p', text: 'Grid удобен, когда нужна сетка 2D. 1fr — доля свободного места.' },
      { type: 'code', code: `.gallery {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}` },
    ],
    practice: [
      { id: 'css-4-c1', kind: 'code', prompt: 'Сетка .grid из 2 колонок 1fr 1fr и gap 16px', starterCode: '.grid {\n\n}', mustInclude: ['display: grid', 'grid-template-columns: 1fr 1fr', 'gap: 16px'] },
    ],
  },
  {
    id: 'css-5',
    title: 'CSS-переменные',
    minutes: 7,
    theory: [
      { type: 'p', text: 'Переменные хранят цвета и отступы в одном месте. Меняешь :root — обновляется весь сайт.' },
      { type: 'code', code: `:root { --brand: #c45c7a; }\n.btn { background: var(--brand); }` },
    ],
    practice: [
      { id: 'css-5-c1', kind: 'code', prompt: 'Объяви --accent: #c45c7a в :root и используй в .title через color', starterCode: ':root {\n\n}\n.title {\n\n}', mustInclude: [':root', '--accent: #c45c7a', 'color: var(--accent)'] },
      { id: 'css-5-q1', kind: 'fill', prompt: 'Как взять переменную --x?', answer: 'var(--x)', placeholder: 'var(...)' },
    ],
  },
  {
    id: 'css-6',
    title: 'Адаптив: мобилка первая',
    minutes: 8,
    theory: [
      { type: 'p', text: 'На телефоне начинай с одной колонки. Media query меняет стили на широких экранах.' },
      { type: 'code', code: `.wrap { padding: 16px; }\n@media (min-width: 768px) {\n  .wrap { padding: 32px; }\n}` },
    ],
    practice: [
      { id: 'css-6-q1', kind: 'choice', prompt: 'Зачем @media?', options: ['Разные стили на разной ширине', 'Ускорить интернет', 'Хранить пароли'], answer: 'Разные стили на разной ширине' },
      { id: 'css-6-c1', kind: 'code', prompt: 'С 700px сделай .box шириной 600px', starterCode: '@media (min-width: 700px) {\n  .box {\n\n  }\n}', mustInclude: ['@media (min-width: 700px)', 'width: 600px'] },
    ],
  },
  {
    id: 'css-7',
    title: 'Типографика и кнопки',
    minutes: 7,
    theory: [
      { type: 'p', text: 'На телефоне крупные зоны нажатия (~44px). line-height ~1.5 для чтения. Не делай текст слишком мелким.' },
      { type: 'code', code: `.btn {\n  min-height: 48px;\n  border-radius: 999px;\n  font-weight: 600;\n}` },
    ],
    practice: [
      { id: 'css-7-c1', kind: 'code', prompt: 'Кнопка .btn с min-height 48px и border-radius 999px', starterCode: '.btn {\n\n}', mustInclude: ['min-height: 48px', 'border-radius: 999px'] },
    ],
  },
];

const jsLessons: Lesson[] = [
  {
    id: 'js-1',
    title: 'Переменные без страха',
    minutes: 8,
    theory: [
      { type: 'p', text: 'const — по умолчанию. let — когда значение меняется. var в новом коде не используй.' },
      { type: 'code', code: `const name = 'Аня';\nlet score = 0;\nscore += 10;` },
      { type: 'callout', text: 'Сравнивай через ===, не через ==.' },
    ],
    practice: [
      { id: 'js-1-q1', kind: 'choice', prompt: 'Что выбрать, если значение не переназначаем?', options: ['const', 'var', 'define'], answer: 'const' },
      { id: 'js-1-c1', kind: 'code', prompt: 'Создай const city со строкой Москва', starterCode: '', mustInclude: ['const city=', 'москва'], hint: 'Можно любые кавычки — главное const city и Москва' }
    ],
  },
  {
    id: 'js-2',
    title: 'Функции и условия',
    minutes: 9,
    theory: [
      { type: 'p', text: 'Функция — кусок логики с именем. if решает «если так — сделай одно».' },
      { type: 'code', code: `const greet = (name) => {\n  return \`Привет, \${name}\`;\n};\n\nconst pass = (score) => score >= 70;` },
    ],
    practice: [
      { id: 'js-2-c1', kind: 'code', prompt: 'Стрелочная функция double(n), которая возвращает n * 2', starterCode: 'const double = (n) => {\n  \n};', mustInclude: ['const double', 'return n * 2'] },
      { id: 'js-2-q1', kind: 'fill', prompt: 'Ключевое слово возврата значения', answer: 'return' },
    ],
  },
  {
    id: 'js-3',
    title: 'Массивы: map и filter',
    minutes: 9,
    theory: [
      { type: 'p', text: 'Список данных — массив. map преобразует, filter оставляет подходящие. В React это основа списков.' },
      { type: 'code', code: `const nums = [1, 2, 3];\nconst doubled = nums.map((n) => n * 2);\nconst big = nums.filter((n) => n > 1);` },
    ],
    practice: [
      { id: 'js-3-q1', kind: 'choice', prompt: 'filter делает…', options: ['Оставляет по условию', 'Сортирует HTML', 'Удаляет CSS'], answer: 'Оставляет по условию' },
      { id: 'js-3-c1', kind: 'code', prompt: 'Из массива lessons получи titles через map', starterCode: 'const lessons = [{ title: "HTML" }, { title: "CSS" }];\nconst titles = ', mustInclude: ['lessons.map', 'l.title', '),'] },
    ],
  },
  {
    id: 'js-4',
    title: 'Объекты: данные урока',
    minutes: 8,
    theory: [
      { type: 'p', text: 'Объект хранит поля: { title, done }. Достаём через точка: user.name.' },
      { type: 'code', code: `const lesson = { id: 1, title: 'CSS', done: false };\nlesson.done = true;` },
    ],
    practice: [
      { id: 'js-4-c1', kind: 'code', prompt: 'Объект user с name "Мира" и age 20', starterCode: 'const user = ', mustInclude: ['const user', 'name:', 'мира', 'age:', '20'] },
    ],
  },
  {
    id: 'js-5',
    title: 'Циклы и for...of',
    minutes: 8,
    theory: [
      { type: 'p', text: 'for...of удобно перебирает массив. forEach тоже ок. while — когда не знаешь число шагов заранее.' },
      { type: 'code', code: `for (const item of ['a', 'b']) {\n  console.log(item);\n}` },
    ],
    practice: [
      { id: 'js-5-c1', kind: 'code', prompt: 'Перебери массив colors через for...of и console.log каждый цвет', starterCode: "const colors = ['pink', 'rose'];\n", mustInclude: ['for (const', 'of colors', 'console.log'] },
    ],
  },
  {
    id: 'js-6',
    title: 'Асинхронность: fetch и async/await',
    minutes: 10,
    theory: [
      { type: 'p', text: 'Сеть медленная. async/await ждёт ответ, не блокируя весь мир вокруг. fetch получает данные с сервера.' },
      { type: 'code', code: `const load = async () => {\n  const res = await fetch('/api/lessons');\n  const data = await res.json();\n  return data;\n};` },
    ],
    practice: [
      { id: 'js-6-q1', kind: 'choice', prompt: 'Зачем await?', options: ['Подождать промис', 'Удалить HTML', 'Сжать картинки'], answer: 'Подождать промис' },
      { id: 'js-6-c1', kind: 'code', prompt: 'async-функция load, внутри await fetch("/api")', starterCode: 'const load = async () => {\n  \n};', mustInclude: ['async', 'await fetch("/api")'] },
    ],
  },
  {
    id: 'js-7',
    title: 'Ошибки: try/catch',
    minutes: 7,
    theory: [
      { type: 'p', text: 'Сеть и JSON могут падать. try/catch ловит ошибку, чтобы приложение не «умерло» молча.' },
      { type: 'code', code: `try {\n  const data = JSON.parse(text);\n} catch (e) {\n  console.error('Плохой JSON', e);\n}` },
    ],
    practice: [
      { id: 'js-7-c1', kind: 'code', prompt: 'Оберни risky() в try/catch с console.error в catch', starterCode: '', mustInclude: ['try {', 'risky()', 'catch', 'console.error'] },
    ],
  },
];

const domLessons: Lesson[] = [
  {
    id: 'dom-1',
    title: 'DOM: страница как дерево',
    minutes: 8,
    theory: [
      { type: 'p', text: 'DOM — дерево элементов в памяти браузера. JS находит узел и меняет его.' },
      { type: 'code', code: `const btn = document.querySelector('#go');\nbtn.addEventListener('click', () => {\n  alert('Старт');\n});` },
    ],
    practice: [
      { id: 'dom-1-q1', kind: 'choice', prompt: 'Как повесить клик?', options: ['addEventListener("click", fn)', 'on("tap")', 'clickify()'], answer: 'addEventListener("click", fn)' },
      { id: 'dom-1-c1', kind: 'code', prompt: 'Найди #out и поставь textContent = "Готово"', starterCode: 'const out = document.querySelector("#out");\n', mustInclude: ['textcontent = "готово"'] },
    ],
  },
  {
    id: 'dom-2',
    title: 'Формы и preventDefault',
    minutes: 8,
    theory: [
      { type: 'p', text: 'submit по умолчанию перезагружает страницу. preventDefault останавливает это — чтобы обработать данные в JS.' },
      { type: 'code', code: `form.addEventListener('submit', (e) => {\n  e.preventDefault();\n  const data = new FormData(form);\n});` },
    ],
    practice: [
      { id: 'dom-2-c1', kind: 'code', prompt: 'В обработчике submit вызови event.preventDefault()', starterCode: 'form.addEventListener("submit", (event) => {\n  \n});', mustInclude: ['event.preventdefault()'] },
    ],
  },
  {
    id: 'dom-3',
    title: 'classList и стили',
    minutes: 7,
    theory: [
      { type: 'p', text: 'Вместо style.color руками лучше включать CSS-класс: classList.add/remove/toggle.' },
      { type: 'code', code: `box.classList.toggle('open');` },
    ],
    practice: [
      { id: 'dom-3-c1', kind: 'code', prompt: 'Добавь класс active элементу el', starterCode: 'const el = document.querySelector(".card");\n', mustInclude: ['classlist.add("active")'] },
    ],
  },
  {
    id: 'dom-4',
    title: 'Создание элементов',
    minutes: 8,
    theory: [
      { type: 'p', text: 'createElement + append создают узлы из JS. В React это почти не пишут руками — но понимать полезно.' },
      { type: 'code', code: `const li = document.createElement('li');\nli.textContent = 'Новый';\nlist.append(li);` },
    ],
    practice: [
      { id: 'dom-4-c1', kind: 'code', prompt: 'Создай p, текст Урок, добавь в box', starterCode: 'const box = document.querySelector("#box");\n', mustInclude: ["createelement('p')", 'textcontent', 'урок', 'box.append'] },
    ],
  },
];

const reactLessons: Lesson[] = [
  {
    id: 'react-1',
    title: 'Компоненты и JSX',
    minutes: 9,
    theory: [
      { type: 'p', text: 'Компонент — функция, которая возвращает разметку. props — входные данные.' },
      { type: 'code', code: `function Card({ title }) {\n  return <article><h2>{title}</h2></article>;\n}` },
    ],
    practice: [
      { id: 'react-1-q1', kind: 'choice', prompt: 'props — это…', options: ['Входные данные компонента', 'CSS Grid', 'База данных'], answer: 'Входные данные компонента' },
      { id: 'react-1-c1', kind: 'code', prompt: 'Компонент Hello, который рендерит <h1>Привет</h1>', starterCode: 'function Hello() {\n  return (\n    \n  );\n}', mustInclude: ['function hello', '<h1>', 'привет', '</h1>'] },
    ],
  },
  {
    id: 'react-2',
    title: 'useState: память UI',
    minutes: 9,
    theory: [
      { type: 'p', text: 'state хранит данные, от которых зависит экран. Меняй только через setX.' },
      { type: 'code', code: `const [open, setOpen] = useState(false);\n<button onClick={() => setOpen(true)}>Открыть</button>` },
    ],
    practice: [
      { id: 'react-2-c1', kind: 'code', prompt: 'Счётчик: useState(0) и кнопка +1 через setCount', starterCode: 'const [count, setCount] = useState(0);\nreturn (\n  <button onClick={() => }>{count}</button>\n);', mustInclude: ['usestate(0)', 'setcount(count + 1)'] },
      { id: 'react-2-q1', kind: 'fill', prompt: 'Хук локального состояния', answer: 'useState' },
    ],
  },
  {
    id: 'react-3',
    title: 'Списки и key',
    minutes: 8,
    theory: [
      { type: 'p', text: 'Список = map в JSX. key — стабильный id, не индекс, если порядок меняется.' },
      { type: 'code', code: `{lessons.map((l) => (\n  <li key={l.id}>{l.title}</li>\n))}` },
    ],
    practice: [
      { id: 'react-3-c1', kind: 'code', prompt: 'Отрендерь items в <li key={item.id}>', starterCode: 'const items = [{ id: 1, title: "A" }];\nreturn (\n  <ul>\n    {items.map((item) => (\n      \n    ))}\n  </ul>\n);', mustInclude: ['key={item.id}', '{item.title}'] },
    ],
  },
  {
    id: 'react-4',
    title: 'useEffect: побочные эффекты',
    minutes: 9,
    theory: [
      { type: 'p', text: 'useEffect — для запросов, таймеров, подписок. Массив зависимостей [] = «один раз при монтировании».' },
      { type: 'code', code: `useEffect(() => {\n  document.title = 'Кодшаг';\n}, []);` },
    ],
    practice: [
      { id: 'react-4-c1', kind: 'code', prompt: 'useEffect с пустым массивом зависимостей, внутри console.log("hi")', starterCode: '', mustInclude: ['useeffect(() =>', 'console.log("hi")', '}, [])'] },
    ],
  },
  {
    id: 'react-5',
    title: 'Формы в React',
    minutes: 9,
    theory: [
      { type: 'p', text: 'Контролируемый инпут: value из state, onChange пишет в setState.' },
      { type: 'code', code: `const [email, setEmail] = useState('');\n<input value={email} onChange={(e) => setEmail(e.target.value)} />` },
    ],
    practice: [
      { id: 'react-5-c1', kind: 'code', prompt: 'Инпут, связанный со state text / setText', starterCode: 'const [text, setText] = useState("");\nreturn (\n  <input  />\n);', mustInclude: ['value={text}', 'onchange={(e) => settext(e.target.value)}'] },
    ],
  },
  {
    id: 'react-6',
    title: 'Подъём состояния и составные компоненты',
    minutes: 8,
    theory: [
      { type: 'p', text: 'Если двум детям нужны одни данные — state поднимают родителю и передают props вниз.' },
      { type: 'callout', text: 'Один источник правды = меньше багов.' },
    ],
    practice: [
      { id: 'react-6-q1', kind: 'choice', prompt: 'Где держать общий state двух детей?', options: ['В родителе', 'В CSS', 'В домене сайта'], answer: 'В родителе' },
      { id: 'react-6-c1', kind: 'code', prompt: 'Передай prop title="Урок" в <Card />', starterCode: 'return (\n  <Card  />\n);', mustInclude: ['<card', 'title="урок"'] },
    ],
  },
];

const modernLessons: Lesson[] = [
  {
    id: 'modern-1',
    title: 'Vite и npm скрипты',
    minutes: 7,
    theory: [
      { type: 'list', items: ['npm create vite@latest — старт', 'npm run dev — локально', 'npm run build — сборка в dist/'] },
      { type: 'callout', text: 'TypeScript в командах — почти стандарт. Учись постепенно.' },
    ],
    practice: [
      { id: 'modern-1-q1', kind: 'choice', prompt: 'Команда dev-сервера Vite?', options: ['npm run dev', 'npm run explode', 'vite forever'], answer: 'npm run dev' },
      { id: 'modern-1-c1', kind: 'code', prompt: 'Запиши package.json script: "dev": "vite"', starterCode: '{\n  "scripts": {\n    \n  }\n}', mustInclude: ['"dev": "vite"'] },
    ],
  },
  {
    id: 'modern-2',
    title: 'Git: коммиты для людей',
    minutes: 8,
    theory: [
      { type: 'p', text: 'git add → git commit → git push. Коммит — снимок понятных изменений. Пиши сообщение ясно: что сделала.' },
      { type: 'code', code: `git add .\ngit commit -m "Add lesson practice editor"\ngit push` },
    ],
    practice: [
      { id: 'modern-2-c1', kind: 'code', prompt: 'Команда коммита с сообщением Fix button', starterCode: '', mustInclude: ['git commit', 'fix button'] },
    ],
  },
  {
    id: 'modern-3',
    title: 'Доступность на телефоне',
    minutes: 7,
    theory: [
      { type: 'list', items: ['Крупные зоны нажатия', 'Контраст текста', 'Семантика и alt', 'Не передавай смысл только цветом'] },
    ],
    practice: [
      { id: 'modern-3-q1', kind: 'choice', prompt: 'Почему кнопки ~44px?', options: ['Пальцем сложнее попасть', 'Так требует Wi‑Fi', 'Только для печати'], answer: 'Пальцем сложнее попасть' },
    ],
  },
  {
    id: 'modern-4',
    title: 'Роутинг: несколько экранов',
    minutes: 8,
    theory: [
      { type: 'p', text: 'React Router меняет экран по URL: /path, /reminders. Link вместо <a>, чтобы не перезагружать всё приложение.' },
      { type: 'code', code: `<Route path="/path" element={<Path />} />\n<Link to="/path">Путь</Link>` },
    ],
    practice: [
      { id: 'modern-4-c1', kind: 'code', prompt: 'Link на /reminders с текстом Напоминания', starterCode: '', mustInclude: ['<link', 'to="/reminders"', 'напоминания', '</link>'] },
    ],
  },
  {
    id: 'modern-5',
    title: 'Деплой: сайт в интернете',
    minutes: 7,
    theory: [
      { type: 'p', text: 'После build получается папка dist. Её кладут на GitHub Pages, Netlify, Vercel, Cursor Apps… Пользователь открывает https://…' },
      { type: 'callout', text: 'localhost на телефоне ≠ интернет. Нужен хостинг.' },
    ],
    practice: [
      { id: 'modern-5-q1', kind: 'choice', prompt: 'Что обычно деплоят?', options: ['Папку dist после build', 'node_modules целиком', 'Только .git'], answer: 'Папку dist после build' },
    ],
  },
  {
    id: 'modern-6',
    title: 'Мини-проект: чеклист навыков',
    minutes: 6,
    theory: [
      { type: 'p', text: 'Собери сама: страница-карточка урока (HTML) → стили flex (CSS) → кнопка «прочитано» (JS/React). Три круга — уже портфолио.' },
      { type: 'list', items: ['Карточка с заголовком и текстом', 'Кнопка меняет state', 'Адаптив на узком экране', 'Залить на GitHub'] },
    ],
    practice: [
      { id: 'modern-6-c1', kind: 'code', prompt: 'Напиши JSX-кнопку: onClick вызывает onDone', starterCode: 'function DoneButton({ onDone }) {\n  return (\n    \n  );\n}', mustInclude: ['<button', 'onclick={ondone}', '</button>'] },
      { id: 'modern-6-q1', kind: 'choice', prompt: 'Лучшая стратегия учёбы?', options: ['Короткие сессии + практика кодом', 'Только смотреть видео', 'Вызубрить за ночь'], answer: 'Короткие сессии + практика кодом' },
    ],
  },
];

/** Фронтенд-база + дисциплины/ПМ по ОП МВЭК 09.02.07 */
export const curriculum: Module[] = [
  { id: 'html', title: 'HTML', subtitle: 'Каркас страницы', accent: '#C45C7A', lessons: htmlLessons },
  { id: 'css', title: 'CSS', subtitle: 'Внешний вид и сетки', accent: '#D98AA3', lessons: cssLessons },
  { id: 'js', title: 'JavaScript', subtitle: 'Логика и данные', accent: '#A34460', lessons: jsLessons },
  { id: 'dom', title: 'DOM', subtitle: 'Страница оживает', accent: '#E8B7C6', lessons: domLessons },
  { id: 'react', title: 'React', subtitle: 'Современный UI', accent: '#C45C7A', lessons: reactLessons },
  { id: 'modern', title: 'Современно', subtitle: 'Инструменты и деплой', accent: '#8A6674', lessons: modernLessons },
  ...mvekModules,
];

export const programMeta = {
  college: 'МВЭК',
  code: '09.02.07',
  title: 'Информационные системы и программирование',
  qualification: 'Разработчик веб и мультимедийных приложений',
};

export function allLessons(): { module: Module; lesson: Lesson }[] {
  return curriculum.flatMap((module) =>
    module.lessons.map((lesson) => ({ module, lesson })),
  );
}

export function findLesson(moduleId: string, lessonId: string) {
  const module = curriculum.find((m) => m.id === moduleId);
  const lesson = module?.lessons.find((l) => l.id === lessonId);
  if (!module || !lesson) return null;
  return { module, lesson };
}

export function nextLesson(moduleId: string, lessonId: string) {
  const flat = allLessons();
  const idx = flat.findIndex(
    (x) => x.module.id === moduleId && x.lesson.id === lessonId,
  );
  if (idx < 0 || idx >= flat.length - 1) return null;
  return flat[idx + 1];
}

export function totalLessonCount() {
  return allLessons().length;
}
