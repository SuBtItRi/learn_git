export type FeedMood = 'cheer' | 'care' | 'proud' | 'nudge';

export type FeedPost = {
  id: string;
  kind?: 'note' | 'dorama';
  author: 'mira' | 'kodshag';
  mood: FeedMood;
  title?: string;
  text: string;
  tag?: string;
  /** YouTube video id for official trailer embed */
  trailerId?: string;
  year?: number;
};

/** Motivational лента + coding doramas. Feminine forms → addressAs() for male. */
export const feedPosts: FeedPost[] = [
  {
    id: 'f1',
    author: 'mira',
    mood: 'cheer',
    title: 'Маленький шаг тоже шаг',
    text: 'Не нужно геройствовать. Один короткий урок сегодня — и ты уже ближе, чем вчера. Я рядом.',
    tag: 'Мира',
  },
  {
    id: 'd1',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'cheer',
    title: 'Start-Up / Стартап',
    year: 2020,
    text: 'Гениальный программист, Sandbox и мечта собрать продукт с нуля. Смотри, когда хочется почувствовать «я тоже могу кодить и расти».',
    tag: 'Дорама · IT',
    trailerId: 'BemKyzbLDDc',
  },
  {
    id: 'f2',
    author: 'kodshag',
    mood: 'nudge',
    title: 'Ошибки — это практика',
    text: 'Красная подсветка в редакторе не провал. Это сигнал: вот здесь ты стала чуть внимательнее.',
    tag: 'Кодшаг',
  },
  {
    id: 'd2',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'nudge',
    title: 'Search: WWW',
    year: 2019,
    text: 'Женщины в IT, поисковики и гонка продуктов. Про амбиции в вебе — и почему команда важнее одиночного героизма.',
    tag: 'Дорама · Web',
    trailerId: '2lrNofGJdjk',
  },
  {
    id: 'f3',
    author: 'mira',
    mood: 'care',
    title: 'Если устала',
    text: 'Можно отдохнуть. А можно сделать крошечное задание и закончить день с лёгким «я смогла». Оба варианта хороши.',
    tag: 'Мира',
  },
  {
    id: 'd3',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'proud',
    title: 'My Holo Love',
    year: 2020,
    text: 'Разработчик создаёт голографический ИИ. Про код, этику и то, как технологии становятся частью чувств.',
    tag: 'Дорама · AI',
    trailerId: 'iBnc0x3t-hs',
  },
  {
    id: 'f4',
    author: 'kodshag',
    mood: 'proud',
    title: 'Пиши сама',
    text: 'Подглядывать в теорию можно. Но пальцы учатся только когда ты сама набираешь код — медленно, зато по-настоящему.',
    tag: 'Практика',
  },
  {
    id: 'd4',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'nudge',
    title: 'Memories of the Alhambra',
    year: 2018,
    text: 'AR-игра, геймдев и грань между кодом и реальностью. Для тех, кто любит атмосферу «технологии меняют мир».',
    tag: 'Дорама · AR',
    trailerId: '2Lcy3XUDd_A',
  },
  {
    id: 'f5',
    author: 'mira',
    mood: 'cheer',
    title: 'Ты не «отстаёшь»',
    text: 'У каждого свой темп. Сравнивать себя с чужим прогрессом — плохая привычка. Сравнивай с собой вчерашней.',
    tag: 'Мира',
  },
  {
    id: 'd5',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'cheer',
    title: 'Semantic Error',
    year: 2022,
    text: 'Студент computer science, групповой проект и «семантическая ошибка» в идеальном мире. Коротко, про IT-кампус и характер кодера.',
    tag: 'Дорама · CS',
    trailerId: '3rsdQUnQUKE',
  },
  {
    id: 'f6',
    author: 'kodshag',
    mood: 'nudge',
    title: 'Вернись завтра',
    text: 'Знание держится, когда встречается часто. Даже 10 минут завтра лучше, чем идеальный план «когда-нибудь».',
    tag: 'Привычка',
  },
  {
    id: 'd6',
    kind: 'dorama',
    author: 'mira',
    mood: 'care',
    title: 'Yumi’s Cells',
    year: 2021,
    text: 'Геймдев, студия и жизнь «внутри головы». Мягкая дорама, если хочется отдохнуть после практики — и всё равно остаться рядом с IT.',
    tag: 'Дорама · Game',
    trailerId: 'y5mhNxn5Ls4',
  },
  {
    id: 'f7',
    author: 'mira',
    mood: 'proud',
    title: 'Я горжусь процессом',
    text: 'Не жду идеального кода. Жду, что ты откроешь урок и попробуешь. Этого уже достаточно, чтобы я улыбнулась.',
    tag: 'Мира',
  },
  {
    id: 'd7',
    kind: 'dorama',
    author: 'kodshag',
    mood: 'nudge',
    title: 'I’m Not a Robot',
    year: 2017,
    text: 'Андроид, маскировка и вопрос «кто здесь настоящий». Лёгкая романтика с ИИ — после блока про логику смотрится особенно забавно.',
    tag: 'Дорама · Robot',
    trailerId: '6gVPM3dGVoU',
  },
  {
    id: 'f8',
    author: 'kodshag',
    mood: 'care',
    title: 'Сначала понять, потом ускоряться',
    text: 'Фундамент скучноват — и именно он потом экономит недели. Не прыгай через ступеньки, если ещё не разобралась.',
    tag: 'Путь',
  },
  {
    id: 'f9',
    author: 'mira',
    mood: 'cheer',
    title: 'Сегодня можно начать заново',
    text: 'Даже если вчера не получилось сесть за урок. Новый день — чистая страница. Давай сделаем один мягкий шаг вместе.',
    tag: 'Мира',
  },
  {
    id: 'f10',
    author: 'kodshag',
    mood: 'nudge',
    title: 'Код — навык, не талант',
    text: 'Руки привыкают раньше, чем кажется. Повтори практику ещё раз: не потому что «плохо», а потому что так растёт уверенность.',
    tag: 'Кодшаг',
  },
];
