export type PracticeKind = 'choice' | 'order' | 'fill';

export type Practice = {
  id: string;
  kind: PracticeKind;
  prompt: string;
  hint?: string;
  /** For choice */
  options?: string[];
  answer?: string | string[];
  /** For fill — exact match, normalized */
  placeholder?: string;
};

export type Lesson = {
  id: string;
  title: string;
  minutes: number;
  theory: TheoryBlock[];
  practice: Practice[];
};

export type TheoryBlock =
  | { type: 'p'; text: string }
  | { type: 'callout'; text: string }
  | { type: 'code'; label?: string; code: string }
  | { type: 'list'; items: string[] };

export type Module = {
  id: string;
  title: string;
  subtitle: string;
  accent: string;
  lessons: Lesson[];
};

export const curriculum: Module[] = [
  {
    id: 'html',
    title: 'HTML',
    subtitle: 'Каркас любой страницы',
    accent: '#B01056',
    lessons: [
      {
        id: 'html-1',
        title: 'Что такое HTML простыми словами',
        minutes: 5,
        theory: [
          {
            type: 'p',
            text: 'HTML — это не язык программирования. Это язык разметки: ты говоришь браузеру «вот заголовок», «вот абзац», «вот кнопка».',
          },
          {
            type: 'callout',
            text: 'Аналогия: HTML — скелет, CSS — одежда и макияж, JavaScript — мышцы и мозг (поведение).',
          },
          {
            type: 'p',
            text: 'Любая страница — набор тегов. Тег выглядит так: открыли <имя>, написали содержимое, закрыли </имя>.',
          },
          {
            type: 'code',
            label: 'Минимальная страница',
            code: `<!DOCTYPE html>
<html lang="ru">
  <head>
    <meta charset="UTF-8" />
    <title>Привет</title>
  </head>
  <body>
    <h1>Привет, мир</h1>
  </body>
</html>`,
          },
          {
            type: 'list',
            items: [
              '<!DOCTYPE html> — «это современный HTML»',
              'lang="ru" — страница на русском (важно для доступности)',
              '<head> — служебное: кодировка, заголовок вкладки',
              '<body> — то, что видит человек',
            ],
          },
        ],
        practice: [
          {
            id: 'html-1-q1',
            kind: 'choice',
            prompt: 'HTML — это…',
            options: [
              'Язык разметки структуры страницы',
              'Язык стилей и анимаций',
              'База данных для сайта',
            ],
            answer: 'Язык разметки структуры страницы',
          },
          {
            id: 'html-1-q2',
            kind: 'choice',
            prompt: 'Где лежит видимый контент страницы?',
            options: ['В <head>', 'В <body>', 'В <!DOCTYPE>'],
            answer: 'В <body>',
          },
        ],
      },
      {
        id: 'html-2',
        title: 'Теги, которые нужны каждый день',
        minutes: 7,
        theory: [
          {
            type: 'p',
            text: 'Не надо учить 100 тегов. На старте хватит десятка — ими делают 80% интерфейсов.',
          },
          {
            type: 'list',
            items: [
              'h1–h6 — заголовки (h1 один на страницу)',
              'p — абзац текста',
              'a — ссылка (атрибут href)',
              'img — картинка (src + обязательно alt)',
              'button — кнопка',
              'ul/ol + li — списки',
              'div — безликий контейнер (когда нет более точного тега)',
              'section, header, nav, main, footer — смысловые блоки',
            ],
          },
          {
            type: 'code',
            label: 'Пример',
            code: `<main>
  <h1>Кодшаг</h1>
  <p>Учимся frontend с телефона.</p>
  <a href="/path">Открыть путь</a>
  <img src="/hero.jpg" alt="Ноутбук на столе" />
</main>`,
          },
          {
            type: 'callout',
            text: 'Правило: выбирай самый точный тег. Если это навигация — <nav>, а не просто <div>.',
          },
        ],
        practice: [
          {
            id: 'html-2-q1',
            kind: 'choice',
            prompt: 'Какой тег правильнее для главной навигации сайта?',
            options: ['<div class="menu">', '<nav>', '<span>'],
            answer: '<nav>',
          },
          {
            id: 'html-2-q2',
            kind: 'fill',
            prompt: 'Допиши атрибут картинки для текста, если изображение не загрузилось (одно слово):',
            placeholder: 'атрибут…',
            answer: 'alt',
            hint: 'Это обязательный атрибут у <img>',
          },
        ],
      },
      {
        id: 'html-3',
        title: 'Формы: как страница принимает ввод',
        minutes: 6,
        theory: [
          {
            type: 'p',
            text: 'Форма — способ спросить у пользователя данные: email, пароль, сообщение. Без форм нет логина, поиска, комментариев.',
          },
          {
            type: 'code',
            label: 'Простая форма',
            code: `<form>
  <label for="email">Email</label>
  <input id="email" type="email" name="email" required />
  <button type="submit">Войти</button>
</form>`,
          },
          {
            type: 'list',
            items: [
              'label + for / id — клик по тексту фокусирует поле (удобно на телефоне)',
              'type="email" — клавиатура с @ на мобилках',
              'required — браузер не даст отправить пустое',
              'button type="submit" — отправка формы',
            ],
          },
        ],
        practice: [
          {
            id: 'html-3-q1',
            kind: 'choice',
            prompt: 'Зачем связывать <label for="x"> и <input id="x">?',
            options: [
              'Чтобы клик по подписи фокусировал поле',
              'Чтобы CSS работал быстрее',
              'Это обязательно только для SEO',
            ],
            answer: 'Чтобы клик по подписи фокусировал поле',
          },
        ],
      },
    ],
  },
  {
    id: 'css',
    title: 'CSS',
    subtitle: 'Внешний вид и раскладка',
    accent: '#DB2777',
    lessons: [
      {
        id: 'css-1',
        title: 'CSS: как приклеить стиль к HTML',
        minutes: 6,
        theory: [
          {
            type: 'p',
            text: 'CSS говорит: «этот заголовок — крупный и тёмный», «эта кнопка — на всю ширину». Без CSS страница выглядит как черновик Word 2003.',
          },
          {
            type: 'code',
            label: 'Селектор → свойства',
            code: `h1 {
  color: #B01056;
  font-size: 2rem;
}

.button {
  background: #B01056;
  color: white;
  padding: 12px 20px;
}`,
          },
          {
            type: 'list',
            items: [
              'Селектор выбирает элемент (h1, .класс, #id)',
              'Свойство: значение — что меняем',
              'Класс (.button) — главный способ стилизовать в реальных проектах',
            ],
          },
          {
            type: 'callout',
            text: 'В 2025+ пиши стили через классы и CSS-переменные. Инлайн style={...} — только для динамики.',
          },
        ],
        practice: [
          {
            id: 'css-1-q1',
            kind: 'choice',
            prompt: 'Как правильно выбрать элемент с class="card"?',
            options: ['#card', '.card', 'card'],
            answer: '.card',
          },
          {
            id: 'css-1-q2',
            kind: 'fill',
            prompt: 'Какое CSS-свойство меняет цвет текста? (одно слово)',
            placeholder: 'свойство',
            answer: 'color',
          },
        ],
      },
      {
        id: 'css-2',
        title: 'Flexbox: выравнивание без боли',
        minutes: 8,
        theory: [
          {
            type: 'p',
            text: 'Flexbox — способ разложить элементы в ряд или столбец и выровнять их. На телефоне это база для шапок, кнопок и карточек.',
          },
          {
            type: 'code',
            label: 'Классика',
            code: `.row {
  display: flex;
  align-items: center;     /* поперёк оси */
  justify-content: space-between; /* вдоль оси */
  gap: 12px;
}`,
          },
          {
            type: 'list',
            items: [
              'display: flex — включаем flex-контейнер',
              'flex-direction: column — столбик (удобно на мобилке)',
              'gap — расстояние между детьми без margin-хаков',
              'align-items / justify-content — выравнивание',
            ],
          },
          {
            type: 'callout',
            text: 'Если что-то «не по центру» — почти всегда смотри на родителя с display: flex, а не на самого ребёнка.',
          },
        ],
        practice: [
          {
            id: 'css-2-q1',
            kind: 'choice',
            prompt: 'Что делает gap: 12px у flex-контейнера?',
            options: [
              'Добавляет отступ между дочерними элементами',
              'Меняет шрифт',
              'Прячет overflow',
            ],
            answer: 'Добавляет отступ между дочерними элементами',
          },
          {
            id: 'css-2-q2',
            kind: 'choice',
            prompt: 'Как сделать flex-элементы столбиком?',
            options: [
              'flex-direction: column',
              'align-items: column',
              'display: column',
            ],
            answer: 'flex-direction: column',
          },
        ],
      },
      {
        id: 'css-3',
        title: 'Grid, переменные и современный CSS',
        minutes: 8,
        theory: [
          {
            type: 'p',
            text: 'Grid — для двумерных раскладок (ряды + колонки). CSS-переменные — чтобы цвета и отступы жили в одном месте.',
          },
          {
            type: 'code',
            label: 'Переменные + grid',
            code: `:root {
  --bg: #FFF0F5;
  --accent: #B01056;
}

.gallery {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  background: var(--bg);
}`,
          },
          {
            type: 'list',
            items: [
              '1fr — «забери равную долю свободного места»',
              'var(--accent) — подставить значение переменной',
              'На телефоне часто начинай с 1 колонки, на широком экране — 2+',
            ],
          },
          {
            type: 'p',
            text: 'Актуально сейчас: container queries, :has(), nested CSS, color-mix(). Учи базу (flex/grid/vars) — остальное нарастёт.',
          },
        ],
        practice: [
          {
            id: 'css-3-q1',
            kind: 'choice',
            prompt: 'Чем Grid отличается от Flexbox в первую очередь?',
            options: [
              'Grid удобен для рядов и колонок сразу',
              'Grid работает только в Internet Explorer',
              'Grid нельзя использовать с gap',
            ],
            answer: 'Grid удобен для рядов и колонок сразу',
          },
          {
            id: 'css-3-q2',
            kind: 'fill',
            prompt: 'Как обратиться к переменной --accent в CSS?',
            placeholder: 'вар…',
            answer: 'var(--accent)',
            hint: 'Функция var(...)',
          },
        ],
      },
    ],
  },
  {
    id: 'js',
    title: 'JavaScript',
    subtitle: 'Логика и поведение',
    accent: '#E11D48',
    lessons: [
      {
        id: 'js-1',
        title: 'JS без страха: переменные и типы',
        minutes: 7,
        theory: [
          {
            type: 'p',
            text: 'JavaScript оживляет страницу: клики, данные, запросы к серверу. Пишется почти везде во frontend.',
          },
          {
            type: 'code',
            label: 'Современный минимум',
            code: `const name = 'Аня'; // не меняем
let score = 0;       // можно менять
score += 10;

const ok = true;
const empty = null;
const list = [1, 2, 3];
const user = { name, score };`,
          },
          {
            type: 'list',
            items: [
              'const — по умолчанию (пока не нужна перезапись)',
              'let — когда значение меняется',
              'var — устарел для нового кода, не используй',
              'Строки в кавычках, числа без кавычек',
            ],
          },
          {
            type: 'callout',
            text: '=== сравнивает строго (и значение, и тип). == почти всегда плохая идея.',
          },
        ],
        practice: [
          {
            id: 'js-1-q1',
            kind: 'choice',
            prompt: 'Что выбрать для значения, которое не будет переназначаться?',
            options: ['const', 'var', 'let всегда'],
            answer: 'const',
          },
          {
            id: 'js-1-q2',
            kind: 'choice',
            prompt: 'Какое сравнение предпочтительнее?',
            options: ['a === b', 'a == b', 'a = b'],
            answer: 'a === b',
          },
        ],
      },
      {
        id: 'js-2',
        title: 'Функции и условия',
        minutes: 7,
        theory: [
          {
            type: 'p',
            text: 'Функция — кусок логики с именем. Условие — «если так — сделай одно, иначе другое».',
          },
          {
            type: 'code',
            label: 'Стрелочные функции',
            code: `const greet = (name) => {
  return \`Привет, \${name}\`;
};

const canPass = (score) => {
  if (score >= 70) return 'сдал';
  return 'ещё попытка';
};`,
          },
          {
            type: 'list',
            items: [
              'Параметры — входные данные функции',
              'return — что функция отдаёт наружу',
              'Шаблонные строки \`...\${x}\` удобнее склейки через +',
            ],
          },
        ],
        practice: [
          {
            id: 'js-2-q1',
            kind: 'choice',
            prompt: 'Что вернёт canPass(80), если порог 70?',
            options: ['сдал', 'ещё попытка', 'undefined'],
            answer: 'сдал',
          },
          {
            id: 'js-2-q2',
            kind: 'fill',
            prompt: 'Ключевое слово, которым функция отдаёт результат:',
            placeholder: 'слово',
            answer: 'return',
          },
        ],
      },
      {
        id: 'js-3',
        title: 'Массивы и объекты — данные интерфейса',
        minutes: 8,
        theory: [
          {
            type: 'p',
            text: 'Почти весь UI — это список объектов: уроки, товары, сообщения. Учись map/filter — и React потом покажется родным.',
          },
          {
            type: 'code',
            label: 'map и filter',
            code: `const lessons = [
  { id: 1, done: true },
  { id: 2, done: false },
];

const ids = lessons.map((l) => l.id);
const left = lessons.filter((l) => !l.done);`,
          },
          {
            type: 'list',
            items: [
              'map — преобразовать каждый элемент',
              'filter — оставить подходящие',
              'find — найти первый подходящий',
              'Не мутируй исходный массив без нужды — создавай новый',
            ],
          },
        ],
        practice: [
          {
            id: 'js-3-q1',
            kind: 'choice',
            prompt: 'Какой метод оставляет только элементы по условию?',
            options: ['filter', 'map', 'join'],
            answer: 'filter',
          },
          {
            id: 'js-3-q2',
            kind: 'choice',
            prompt: '[1,2,3].map(n => n * 2) даст…',
            options: ['[2, 4, 6]', '[1, 2, 3]', '6'],
            answer: '[2, 4, 6]',
          },
        ],
      },
    ],
  },
  {
    id: 'dom',
    title: 'DOM',
    subtitle: 'Страница как живой объект',
    accent: '#BE185D',
    lessons: [
      {
        id: 'dom-1',
        title: 'Как JS трогает HTML',
        minutes: 7,
        theory: [
          {
            type: 'p',
            text: 'DOM (Document Object Model) — дерево элементов страницы в памяти браузера. JS может найти узел и изменить его.',
          },
          {
            type: 'code',
            label: 'Клик → меняем текст',
            code: `const btn = document.querySelector('#go');
const out = document.querySelector('#out');

btn.addEventListener('click', () => {
  out.textContent = 'Урок начат';
});`,
          },
          {
            type: 'callout',
            text: 'В React ты почти не пишешь querySelector вручную — но понимать DOM обязательно, иначе отладка будет магией.',
          },
        ],
        practice: [
          {
            id: 'dom-1-q1',
            kind: 'choice',
            prompt: 'Как повесить обработчик клика?',
            options: [
              'element.addEventListener("click", fn)',
              'element.on("tap", fn)',
              'click(element, fn)',
            ],
            answer: 'element.addEventListener("click", fn)',
          },
        ],
      },
      {
        id: 'dom-2',
        title: 'События и формы',
        minutes: 6,
        theory: [
          {
            type: 'p',
            text: 'События: click, input, submit, keydown. На мобилках важны крупные зоны нажатия и submit формы.',
          },
          {
            type: 'code',
            label: 'Не перезагружать страницу',
            code: `form.addEventListener('submit', (event) => {
  event.preventDefault();
  const data = new FormData(form);
  console.log(data.get('email'));
});`,
          },
        ],
        practice: [
          {
            id: 'dom-2-q1',
            kind: 'choice',
            prompt: 'Зачем event.preventDefault() на submit?',
            options: [
              'Чтобы страница не перезагружалась',
              'Чтобы очистить localStorage',
              'Чтобы ускорить CSS',
            ],
            answer: 'Чтобы страница не перезагружалась',
          },
        ],
      },
    ],
  },
  {
    id: 'react',
    title: 'React',
    subtitle: 'Современный UI',
    accent: '#F472B6',
    lessons: [
      {
        id: 'react-1',
        title: 'Компоненты: UI из кубиков',
        minutes: 8,
        theory: [
          {
            type: 'p',
            text: 'React — библиотека для интерфейсов. Ты описываешь, как UI выглядит от данных, а React обновляет DOM за тебя.',
          },
          {
            type: 'code',
            label: 'Компонент',
            code: `function LessonCard({ title, done }) {
  return (
    <article>
      <h2>{title}</h2>
      <p>{done ? 'Готово' : 'В процессе'}</p>
    </article>
  );
}`,
          },
          {
            type: 'list',
            items: [
              'Компонент — функция, которая возвращает разметку (JSX)',
              'props — входные данные компонента',
              '{title} — вставить значение в JSX',
              'Один файл ≈ один компонент — удобная привычка',
            ],
          },
          {
            type: 'callout',
            text: 'Актуально: React 19, Vite как сборщик, TypeScript почти стандарт в командах.',
          },
        ],
        practice: [
          {
            id: 'react-1-q1',
            kind: 'choice',
            prompt: 'Что такое props в React?',
            options: [
              'Входные данные компонента',
              'CSS-переменные',
              'Серверная база данных',
            ],
            answer: 'Входные данные компонента',
          },
        ],
      },
      {
        id: 'react-2',
        title: 'useState: память компонента',
        minutes: 8,
        theory: [
          {
            type: 'p',
            text: 'state — данные, при изменении которых UI должен перерисоваться. Кнопка «лайк», открытое меню, ответ в тесте — это state.',
          },
          {
            type: 'code',
            label: 'Счётчик',
            code: `import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  return (
    <button onClick={() => setCount(count + 1)}>
      Нажато: {count}
    </button>
  );
}`,
          },
          {
            type: 'list',
            items: [
              'useState(0) — стартовое значение 0',
              'count — текущее значение',
              'setCount — единственный нормальный способ изменить state',
              'Не мутируй state напрямую (count++ — плохо)',
            ],
          },
        ],
        practice: [
          {
            id: 'react-2-q1',
            kind: 'choice',
            prompt: 'Как правильно увеличить счётчик?',
            options: [
              'setCount(count + 1)',
              'count = count + 1',
              'useState(count + 1) внутри onClick',
            ],
            answer: 'setCount(count + 1)',
          },
          {
            id: 'react-2-q2',
            kind: 'fill',
            prompt: 'Хук для локального состояния называется…',
            placeholder: 'use…',
            answer: 'useState',
          },
        ],
      },
      {
        id: 'react-3',
        title: 'Списки, ключи и эффекты',
        minutes: 8,
        theory: [
          {
            type: 'p',
            text: 'Списки рендерят через map. key помогает React понять, какой элемент изменился. useEffect — для «побочек»: запросы, подписки, таймеры.',
          },
          {
            type: 'code',
            label: 'Список + эффект',
            code: `const items = lessons.map((l) => (
  <li key={l.id}>{l.title}</li>
));

useEffect(() => {
  document.title = 'Кодшаг';
}, []);`,
          },
          {
            type: 'callout',
            text: 'key={index} — плохая привычка, если список может менять порядок. Бери стабильный id.',
          },
        ],
        practice: [
          {
            id: 'react-3-q1',
            kind: 'choice',
            prompt: 'Зачем prop key в списках?',
            options: [
              'Чтобы React эффективно обновлял элементы',
              'Чтобы включить CSS Grid',
              'Это синоним id в HTML и больше ничего',
            ],
            answer: 'Чтобы React эффективно обновлял элементы',
          },
        ],
      },
    ],
  },
  {
    id: 'modern',
    title: 'Современно',
    subtitle: 'Инструменты 2025–2026',
    accent: '#9F1239',
    lessons: [
      {
        id: 'modern-1',
        title: 'Vite, Git и как реально работают проекты',
        minutes: 7,
        theory: [
          {
            type: 'p',
            text: 'В проде ты почти никогда не открываешь index.html двойным кликом. Есть сборщик (часто Vite), репозиторий Git и деплой.',
          },
          {
            type: 'list',
            items: [
              'npm create vite@latest — быстрый старт React/TS',
              'npm run dev — локальный сервер с hot reload',
              'npm run build — собранный сайт в dist/',
              'Git — история изменений, ветки, pull request',
            ],
          },
          {
            type: 'callout',
            text: 'Учи TypeScript постепенно: сначала типы props и state. Это снижает тупые баги ещё до запуска.',
          },
        ],
        practice: [
          {
            id: 'modern-1-q1',
            kind: 'choice',
            prompt: 'Какая команда обычно запускает dev-сервер Vite?',
            options: ['npm run dev', 'npm run explode', 'python app.py'],
            answer: 'npm run dev',
          },
        ],
      },
      {
        id: 'modern-2',
        title: 'Доступность и мобильный UX',
        minutes: 7,
        theory: [
          {
            type: 'p',
            text: 'Frontend на телефоне — это крупные кнопки, читаемый текст, понятный фокус и семантика. «Красиво» без доступности — недоделка.',
          },
          {
            type: 'list',
            items: [
              'Минимум ~44×44 px для зон нажатия',
              'Контраст текста к фону',
              'Не прячь смысл только в цвете',
              'semantic HTML + aria-label где нужно',
              'prefers-reduced-motion — уважай тех, кому анимация мешает',
            ],
          },
        ],
        practice: [
          {
            id: 'modern-2-q1',
            kind: 'choice',
            prompt: 'Почему важны крупные зоны нажатия на телефоне?',
            options: [
              'Пальцем сложнее попасть, чем мышкой',
              'Так требует только Safari 9',
              'Это ускоряет Wi‑Fi',
            ],
            answer: 'Пальцем сложнее попасть, чем мышкой',
          },
        ],
      },
      {
        id: 'modern-3',
        title: 'Куда расти дальше',
        minutes: 5,
        theory: [
          {
            type: 'p',
            text: 'После базы путь такой: глубже React → TypeScript → роутинг → работа с API → состояние (хотя бы context) → тесты → доступность → производительность.',
          },
          {
            type: 'list',
            items: [
              'Сделай 3 мини-проекта: to-do, квиз, лента с API',
              'Читай MDN и docs React — первоисточники',
              'Смотри чужой код на GitHub, но пиши свой руками',
              'Кодшаг рядом: возвращайся к урокам и добивай практику',
            ],
          },
          {
            type: 'callout',
            text: 'Главный секрет: 20–30 минут каждый день бьют 5 часов раз в неделю. Включи напоминания в приложении.',
          },
        ],
        practice: [
          {
            id: 'modern-3-q1',
            kind: 'choice',
            prompt: 'Самая рабочая стратегия обучения frontend?',
            options: [
              'Короткие ежедневные сессии + практика',
              'Только смотреть туториалы без кода',
              'Выучить всё наизусть за одну ночь',
            ],
            answer: 'Короткие ежедневные сессии + практика',
          },
        ],
      },
    ],
  },
];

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
