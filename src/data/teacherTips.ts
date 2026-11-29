export type TeacherTip = {
  id: string;
  mood: 'cheer' | 'hint' | 'proud' | 'nudge';
  text: string;
};

export const teacherName = 'Мира';

export const teacherTips: TeacherTip[] = [
  {
    id: 't1',
    mood: 'cheer',
    text: 'Привет! Я Мира. Это программа «Программно-аппаратные комплексы»: 24 блока от Python до карьеры. Экзамен открывает следующий!'
  },
  {
    id: 't2',
    mood: 'hint',
    text: 'Секрет: сначала прочитай теорию глазами, потом сразу напиши код пальцами. Так закрепляется в разы лучше.',
  },
  {
    id: 't3',
    mood: 'nudge',
    text: 'Ошибаться в практике — нормально. Каждая красная подсветка = минус один будущий баг на работе.',
  },
  {
    id: 't4',
    mood: 'proud',
    text: 'Если устала — сделай один крошечный урок. Маленький шаг тоже считается победой.',
  },
  {
    id: 't5',
    mood: 'hint',
    text: 'В редакторе кода пиши сама, даже медленно. Подглядывать в теорию можно — это не шпаргалка, это учебник.',
  },
  {
    id: 't6',
    mood: 'cheer',
    text: 'В пути есть модули как в МВЭК: алгоритмы, БД, сети, дизайн веба, проектирование ИС. Иди по порядку — так легче.',
  },
  {
    id: 't9',
    mood: 'hint',
    text: 'HTML → CSS → JS → React, потом базы и сети. Не прыгай через ступеньки: фундамент сэкономит недели.',
  },
  {
    id: 't7',
    mood: 'nudge',
    text: 'Включи напоминание и возвращайся завтра. Я буду ждать с новым кусочком теории.',
  },
  {
    id: 't8',
    mood: 'proud',
    text: 'Ты уже на пути. Frontend — это навык, а не талант. Пальцы научатся раньше, чем кажется.',
  },
];

export function tipForProgress(done: number, total: number): TeacherTip {
  if (done === 0) return teacherTips[0];
  if (done >= total) return teacherTips[7];
  if (done % 5 === 0) return teacherTips[3];
  return teacherTips[done % teacherTips.length];
}
