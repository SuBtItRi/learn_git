export type FeedSection = 'quotes' | 'mira' | 'films' | 'news';

export type FeedMood = 'cheer' | 'care' | 'proud' | 'nudge';

export type FeedPost = {
  id: string;
  section: FeedSection;
  kind?: 'note' | 'dorama' | 'quote';
  author: 'mira' | 'kodshag' | 'quote';
  mood: FeedMood;
  title?: string;
  text: string;
  tag?: string;
  /** YouTube video id */
  trailerId?: string;
  year?: number;
  /** Quote attribution */
  who?: string;
};

export const FEED_TABS: { id: FeedSection | 'all'; label: string }[] = [
  { id: 'all', label: 'Всё' },
  { id: 'quotes', label: 'Цитаты' },
  { id: 'mira', label: 'Мира' },
  { id: 'films', label: 'Кино' },
  { id: 'news', label: 'Новости' },
];

/** Programmer quotes */
export const quotePosts: FeedPost[] = [
  {
    id: 'q1',
    section: 'quotes',
    kind: 'quote',
    author: 'quote',
    mood: 'nudge',
    text: 'Сначала сделай так, чтобы работало. Потом — чтобы было правильно. Потом — чтобы было быстро.',
    who: 'Кент Бек',
    tag: 'Цитата',
  },
  {
    id: 'q2',
    section: 'quotes',
    kind: 'quote',
    author: 'quote',
    mood: 'cheer',
    text: 'Программы пишут для людей, которые будут их читать, и только между делом — для машин, которые будут их выполнять.',
    who: 'Харальд Абельсон',
    tag: 'Цитата',
  },
  {
    id: 'q3',
    section: 'quotes',
    kind: 'quote',
    author: 'quote',
    mood: 'proud',
    text: 'Любой дурак может написать код, который понятен компьютеру. Хорошие программисты пишут код, понятный людям.',
    who: 'Мартин Фаулер',
    tag: 'Цитата',
  },
  {
    id: 'q4',
    section: 'quotes',
    kind: 'quote',
    author: 'quote',
    mood: 'care',
    text: 'Отладка вдвое сложнее написания кода. Если ты пишешь код максимально умно — ты по определению недостаточно умён, чтобы его отладить.',
    who: 'Брайан Керниган',
    tag: 'Цитата',
  },
  {
    id: 'q5',
    section: 'quotes',
    kind: 'quote',
    author: 'quote',
    mood: 'nudge',
    text: 'Измеряй дважды, коммить один раз.',
    who: 'Народная мудрость разработчиков',
    tag: 'Цитата',
  },
  {
    id: 'q6',
    section: 'quotes',
    kind: 'quote',
    author: 'quote',
    mood: 'cheer',
    text: 'Лучший способ предсказать будущее — изобрести его.',
    who: 'Алан Кэй',
    tag: 'Цитата',
  },
  {
    id: 'q7',
    section: 'quotes',
    kind: 'quote',
    author: 'quote',
    mood: 'proud',
    text: 'Простота — это высшая степень изощрённости.',
    who: 'Леонардо да Винчи (любимая цитата многих инженеров)',
    tag: 'Цитата',
  },
  {
    id: 'q8',
    section: 'quotes',
    kind: 'quote',
    author: 'quote',
    mood: 'nudge',
    text: 'Ходи пешком, прежде чем бежать. Напиши тест, прежде чем оптимизировать.',
    who: 'Роберт Мартин (Uncle Bob)',
    tag: 'Цитата',
  },
];

/** Mira support — feminine forms; addressAs() flips for male */
export const miraPosts: FeedPost[] = [
  {
    id: 'm1',
    section: 'mira',
    kind: 'note',
    author: 'mira',
    mood: 'cheer',
    title: 'Маленький шаг тоже шаг',
    text: 'Не нужно геройствовать. Один короткий урок сегодня — и ты уже ближе, чем вчера. Я рядом.',
    tag: 'Мира',
  },
  {
    id: 'm2',
    section: 'mira',
    kind: 'note',
    author: 'mira',
    mood: 'care',
    title: 'Если устала',
    text: 'Можно отдохнуть. А можно сделать крошечное задание и закончить день с лёгким «я смогла». Оба варианта хороши.',
    tag: 'Мира',
  },
  {
    id: 'm3',
    section: 'mira',
    kind: 'note',
    author: 'mira',
    mood: 'cheer',
    title: 'Ты не «отстаёшь»',
    text: 'У каждого свой темп. Сравнивать себя с чужим прогрессом — плохая привычка. Сравнивай с собой вчерашней.',
    tag: 'Мира',
  },
  {
    id: 'm4',
    section: 'mira',
    kind: 'note',
    author: 'mira',
    mood: 'proud',
    title: 'Я горжусь процессом',
    text: 'Не жду идеального кода. Жду, что ты откроешь урок и попробуешь. Этого уже достаточно, чтобы я улыбнулась.',
    tag: 'Мира',
  },
  {
    id: 'm5',
    section: 'mira',
    kind: 'note',
    author: 'mira',
    mood: 'cheer',
    title: 'Сегодня можно начать заново',
    text: 'Даже если вчера не получилось сесть за урок. Новый день — чистая страница. Давай сделаем один мягкий шаг вместе.',
    tag: 'Мира',
  },
  {
    id: 'm6',
    section: 'mira',
    kind: 'note',
    author: 'mira',
    mood: 'nudge',
    title: 'Ошибки — это практика',
    text: 'Красная подсветка в редакторе не провал. Это сигнал: вот здесь ты стала чуть внимательнее.',
    tag: 'Мира',
  },
];

/** Films / doramas about coding */
export const filmPosts: FeedPost[] = [
  {
    id: 'd0',
    section: 'films',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'cheer',
    title: 'Зажигалка и платье принцессы',
    year: 2022,
    text: 'Китайская дорама про гения программирования и отличницу с CS-факультета. Чемпионат по коду, стартап и большая любовь.',
    tag: 'Дорама · Code',
    trailerId: 'mHHdPGO-9io',
  },
  {
    id: 'd1',
    section: 'films',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'cheer',
    title: 'Стартап',
    year: 2020,
    text: 'Гениальный программист, Sandbox и мечта собрать продукт с нуля.',
    tag: 'Дорама · IT · RU',
    trailerId: '7dbf3nhtwBQ',
  },
  {
    id: 'd2',
    section: 'films',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'nudge',
    title: 'Поиск: WWW',
    year: 2019,
    text: 'Женщины в IT, поисковики и гонка продуктов.',
    tag: 'Дорама · Web · RU',
    trailerId: '2lrNofGJdjk',
  },
  {
    id: 'd3',
    section: 'films',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'proud',
    title: 'Я влюбилась в голограмму',
    year: 2020,
    text: 'Разработчик создаёт голографический ИИ. Про код, этику и чувства.',
    tag: 'Дорама · AI · RU',
    trailerId: '2YzMQWLX9i0',
  },
  {
    id: 'd4',
    section: 'films',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'nudge',
    title: 'Воспоминания об Альгамбре',
    year: 2018,
    text: 'AR-игра, геймдев и грань между кодом и реальностью.',
    tag: 'Дорама · AR · RU',
    trailerId: 'pOZz0qywopc',
  },
  {
    id: 'd5',
    section: 'films',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'cheer',
    title: 'Логическая ошибка',
    year: 2022,
    text: 'Студент computer science и «семантическая ошибка» в идеальном мире.',
    tag: 'Дорама · CS · RU',
    trailerId: 'huMv6prK64c',
  },
  {
    id: 'd6',
    section: 'films',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'care',
    title: 'Клетки Юми',
    year: 2021,
    text: 'Геймдев, студия и жизнь «внутри головы».',
    tag: 'Дорама · Game · RU',
    trailerId: 'y5mhNxn5Ls4',
  },
  {
    id: 'd7',
    section: 'films',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'nudge',
    title: 'Я не робот',
    year: 2017,
    text: 'Андроид, маскировка и вопрос «кто здесь настоящий».',
    tag: 'Дорама · Robot · RU',
    trailerId: '5jcDFFlknzQ',
  },
];

export const feedPosts: FeedPost[] = [...quotePosts, ...miraPosts, ...filmPosts];
