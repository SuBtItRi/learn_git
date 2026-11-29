import { choice, expandTopic, fill, resetLessonFactoryIds, writeCode } from './lessonFactory';
import type { Block, Practice } from './types';

resetLessonFactoryIds();

function exam(prefix: string, items: Omit<Practice, 'id'>[]): Practice[] {
  return items.map((item, i) => ({ ...item, id: `${prefix}-exam-${i + 1}` }));
}

/** Полная программа «Программно-аппаратные комплексы» — по 1 блоку на дисциплину */
export const pakBlocks: Block[] = [
  {
    id: 'pak01',
    title: 'Блок 1 · Python и C++',
    subtitle: 'Основы программирования',
    accent: '#C45C7A',
    goal: 'Писать простые программы: переменные, условия, циклы, функции',
    lessons: [
      ...expandTopic({
        blockId: 'pak01', slug: 'intro', title: 'Что такое программирование',
        intro: ['Программа — инструкция для компьютера. Python удобен для старта, C++ ближе к железу и скорости.', 'В программно-аппаратных комплексах оба языка встречаются: скрипты, утилиты, низкоуровневые модули.'],
        tip: 'Мира: сначала логика на Python, затем те же идеи в C++ — так легче.',
        sample: `# Python\nprint("Привет, ПАК")\n\n// C++\n#include <iostream>\nint main() {\n  std::cout << "Привет, ПАК";\n}`,
        practices: [
          choice('x', 'Python чаще выбирают для…', ['Быстрого старта и скриптов', 'Только пайки плат', 'Замены HTTP'], 'Быстрого старта и скриптов'),
          writeCode(
            'x',
            'Python: print Привет',
            ['print(', 'привет'],
            '',
            "Напиши: print('Привет')",
            ["print('Привет')", 'print("Привет")', "print('привет')", 'print("привет")'],
          ),
        ],
        drillTitles: ['Первый вывод', 'Смысл программы', 'Python vs C++ идея'],
      }),
      ...expandTopic({
        blockId: 'pak01', slug: 'vars', title: 'Переменные и типы',
        intro: ['Переменная хранит значение. В Python тип часто выводится сам, в C++ тип пишут явно: int, double, bool.'],
        sample: `age = 20          # Python\nint age = 20;     // C++`,
        practices: [
          writeCode('x', 'Python: name = "Мира"', ['name', 'мира']),
          choice('x', 'В C++ int — это…', ['Целое число', 'Строка', 'Картинка'], 'Целое число'),
          writeCode('x', 'Python: x = 5 и y = x + 2', ['x = 5', 'y = x + 2']),
        ],
        drillTitles: ['Числа', 'Строки', 'Присваивание'],
      }),
      ...expandTopic({
        blockId: 'pak01', slug: 'flow', title: 'Условия и циклы',
        intro: ['if/else — ветвление. for/while — повторение. Это скелет любого алгоритма.'],
        sample: `for i in range(3):\n  print(i)\n\nfor (int i = 0; i < 3; i++) {\n  std::cout << i;\n}`,
        practices: [
          writeCode('x', 'Python: for i in range(3) print i', ['for i in range(3)', 'print(i)']),
          writeCode('x', 'Python: if n >= 0: print ok', ['if n >= 0', 'print(', 'ok']),
          choice('x', 'while нужен когда…', ['Повторяем, пока условие истинно', 'Только один раз', 'Удаляем ОС'], 'Повторяем, пока условие истинно'),
        ],
        drillTitles: ['for практика', 'if практика', 'while идея'],
      }),
      ...expandTopic({
        blockId: 'pak01', slug: 'funcs', title: 'Функции',
        intro: ['Функция — именованный кусок логики. Входные параметры → результат return.'],
        sample: `def add(a, b):\n  return a + b\n\nint add(int a, int b) {\n  return a + b;\n}`,
        practices: [
          writeCode('x', 'Python def double(n) return n*2', ['def double', 'return n * 2']),
          fill('x', 'Ключевое слово возврата', 'return'),
        ],
        drillTitles: ['Функция сумма', 'Параметры', 'return закрепление'],
      }),
    ],
    exam: exam('pak01', [
      choice('e', 'print в Python…', ['Выводит текст', 'Компилирует C++', 'Паяет плату'], 'Выводит текст'),
      writeCode('e', 'for i in range(2): print(i)', ['for i in range(2)', 'print(i)']),
      writeCode('e', 'def add(a,b): return a+b', ['def add', 'return a + b']),
      choice('e', 'C++ ближе к…', ['Управлению ресурсами/скорости', 'Только вёрстке', 'Только SQL'], 'Управлению ресурсами/скорости'),
    ]),
  },
  {
    id: 'pak02',
    title: 'Блок 2 · Математика',
    subtitle: 'Мат. анализ и линейная алгебра',
    accent: '#A34460',
    goal: 'Понимать пределы идейно, векторы, матрицы и зачем они в ИТ',
    lessons: [
      ...expandTopic({
        blockId: 'pak02', slug: 'calc', title: 'Производная и предел — идея',
        intro: ['Предел — к чему стремится величина. Производная — скорость изменения. В ML и графике это встречается постоянно.'],
        practices: [
          choice('x', 'Производная roughly…', ['Скорость изменения', 'Имя файла', 'MAC-адрес'], 'Скорость изменения'),
          choice('x', 'Предел описывает…', ['К чему стремится функция', 'Цвет кнопки', 'DNS'], 'К чему стремится функция'),
        ],
        drillTitles: ['Интуиция предела', 'Интуиция производной', 'Где встречается в ИТ'],
      }),
      ...expandTopic({
        blockId: 'pak02', slug: 'vectors', title: 'Векторы',
        intro: ['Вектор — набор чисел. В Python удобно думать списком. Сложение поэлементно, скалярное произведение — сумма произведений.'],
        sample: `a = [1, 2]\nb = [3, 4]\ndot = a[0]*b[0] + a[1]*b[1]  # 11`,
        practices: [
          writeCode('x', 'dot = a0*b0 + a1*b1 для a=[1,2] b=[3,4]', ['a[0]*b[0]', 'a[1]*b[1]'], 'a=[1,2]; b=[3,4]\ndot = '),
          choice('x', 'Вектор в ИТ часто…', ['Список чисел/признаков', 'Только кабель', 'HTML-тег'], 'Список чисел/признаков'),
        ],
        drillTitles: ['Сложение векторов идея', 'Скалярное произведение', 'Признаки в ML'],
      }),
      ...expandTopic({
        blockId: 'pak02', slug: 'matrix', title: 'Матрицы',
        intro: ['Матрица — таблица чисел. Умножение матриц — основа нейросетей и 3D-графики.'],
        practices: [
          choice('x', 'Матрица — это…', ['Таблица чисел', 'Оперативная память', 'Браузер'], 'Таблица чисел'),
          writeCode('x', 'матрица 2x2 как [[1,2],[3,4]]', ['[[1, 2], [3, 4]]'], 'm = '),
        ],
        drillTitles: ['Строки и столбцы', 'Зачем умножение', 'Связь с изображениями'],
      }),
    ],
    exam: exam('pak02', [
      choice('e', 'Вектор…', ['Набор чисел', 'Только SQL JOIN', 'CSS padding'], 'Набор чисел'),
      choice('e', 'Матрица…', ['Таблица чисел', 'DNS-запись', 'Тег nav'], 'Таблица чисел'),
      writeCode('e', 'm = [[1,0],[0,1]]', ['[[1, 0], [0, 1]]'], 'm = '),
      choice('e', 'Производная про…', ['Изменение', 'Пайку', 'Роутер'], 'Изменение'),
    ]),
  },
  {
    id: 'pak03',
    title: 'Блок 3 · Информационные системы',
    subtitle: 'Введение в ИС',
    accent: '#D98AA3',
    goal: 'Понимать, из чего состоит ИС и зачем она бизнесу',
    lessons: [
      ...expandTopic({
        blockId: 'pak03', slug: 'is-intro', title: 'Что такое информационная система',
        intro: ['ИС = люди + процессы + данные + ПО + железо. Сайт банка, складской учёт, умный дом — всё ИС.'],
        practices: [
          choice('x', 'ИС включает…', ['Данные, ПО, процессы, людей', 'Только монитор', 'Только провод'], 'Данные, ПО, процессы, людей'),
          choice('x', 'Цель ИС…', ['Поддержать процессы информацией', 'Заменить электричество', 'Удалить математику'], 'Поддержать процессы информацией'),
        ],
        drillTitles: ['Примеры ИС', 'Роли пользователей', 'Данные vs информация'],
      }),
      ...expandTopic({
        blockId: 'pak03', slug: 'lifecycle', title: 'Жизненный цикл ИС',
        intro: ['Анализ → проектирование → реализация → внедрение → сопровождение. Ошибки на анализе дороже всего.'],
        practices: [
          choice('x', 'После реализации обычно…', ['Тест и внедрение', 'Сразу выкинуть сервер', 'Удалить требования'], 'Тест и внедрение'),
          writeCode('x', 'этапы = ["анализ","дизайн","код"]', ['анализ', 'дизайн', 'код'], 'stages = '),
        ],
        drillTitles: ['Анализ', 'Внедрение', 'Сопровождение'],
      }),
      ...expandTopic({
        blockId: 'pak03', slug: 'req', title: 'Требования',
        intro: ['Функциональные — что умеет. Нефункциональные — насколько быстро/безопасно/удобно.'],
        practices: [
          choice('x', '«Ответ < 1с» — это…', ['Нефункциональное', 'Картинка', 'Паяльник'], 'Нефункциональное'),
          writeCode('x', 'req = {"speed":"fast"}', ['speed', 'fast'], 'req = '),
        ],
        drillTitles: ['User story', 'Ограничения', 'Приоритеты'],
      }),
    ],
    exam: exam('pak03', [
      choice('e', 'ИС — это…', ['Люди+данные+ПО+процессы', 'Только C++', 'Только кабель'], 'Люди+данные+ПО+процессы'),
      choice('e', 'Нефункциональное требование пример…', ['Время отклика', 'Цвет строго #fff без причины', 'Имя переменной x'], 'Время отклика'),
      choice('e', 'Первый дорогой этап ошибиться…', ['Анализ требований', 'Выбор шрифта иконки', 'Цвет футера'], 'Анализ требований'),
    ]),
  },
  {
    id: 'pak04',
    title: 'Блок 4 · Архитектура ЭВМ',
    subtitle: 'Архитектура вычислительных систем',
    accent: '#8A6674',
    goal: 'Понимать CPU, память, шины и как программа выполняется',
    lessons: [
      ...expandTopic({
        blockId: 'pak04', slug: 'cpu', title: 'Процессор и память',
        intro: ['CPU выполняет инструкции. RAM — быстрая временная. Диск — долгая. Кэш ускоряет доступ.'],
        practices: [
          choice('x', 'RAM при выключении…', ['Теряет данные', 'Хранит вечно', 'Заменяет BIOS всегда'], 'Теряет данные'),
          choice('x', 'CPU…', ['Считает инструкции', 'Только рисует CSS', 'Это SQL JOIN'], 'Считает инструкции'),
        ],
        drillTitles: ['Кэш', 'Регистры идея', 'Уровни памяти'],
      }),
      ...expandTopic({
        blockId: 'pak04', slug: 'bus', title: 'Шины и устройства',
        intro: ['Шина связывает CPU, память и периферию. Ввод/вывод: диски, сеть, датчики в ПАК.'],
        practices: [
          choice('x', 'Периферия — это…', ['Внешние устройства', 'Только переменная Python', 'Только Git'], 'Внешние устройства'),
        ],
        drillTitles: ['I/O', 'Прерывания идея', 'ПАК и датчики'],
      }),
      ...expandTopic({
        blockId: 'pak04', slug: 'program', title: 'Как выполняется программа',
        intro: ['Исходный код → компиляция/интерпретация → машинные инструкции. C++ обычно компилируют, Python интерпретируют (упрощённо).'],
        practices: [
          choice('x', 'Компиляция…', ['Перевод в машинный код заранее', 'Только рисование UI', 'DNS'], 'Перевод в машинный код заранее'),
          fill('x', 'Расширение исходника C++ часто', 'cpp'),
        ],
        drillTitles: ['Интерпретатор', 'Машинный код', 'Отладка идея'],
      }),
    ],
    exam: exam('pak04', [
      choice('e', 'CPU…', ['Исполняет инструкции', 'Хранит фильмы навсегда', 'Это flexbox'], 'Исполняет инструкции'),
      choice('e', 'RAM…', ['Быстрая временная память', 'Только облако', 'HTML-тег'], 'Быстрая временная память'),
      choice('e', 'C++ обычно…', ['Компилируют', 'Пишут только в браузере без инструментов', 'Это CSS'], 'Компилируют'),
    ]),
  },
  {
    id: 'pak05',
    title: 'Блок 5 · Алгоритмы и структуры',
    subtitle: 'Основы алгоритмов и структур данных',
    accent: '#C45C7A',
    goal: 'Массивы, списки, стек, очередь, поиск, оценка сложности',
    lessons: [
      ...expandTopic({
        blockId: 'pak05', slug: 'algo', title: 'Алгоритм и сложность',
        intro: ['Алгоритм — шаги решения. O(n) растёт линейно, вложенные циклы часто ~ n².'],
        practices: [
          choice('x', 'Два вложенных цикла по n ≈', ['O(n²)', 'O(1)', 'HTML'], 'O(n²)'),
          writeCode('x', 'Python сумма списка', ['for', 'total'], 'def sum_list(a):\n  total=0\n  \n  return total'),
        ],
        drillTitles: ['Линейный проход', 'Интуиция Big-O', 'Зачем анализ'],
      }),
      ...expandTopic({
        blockId: 'pak05', slug: 'structures', title: 'Массив, стек, очередь',
        intro: ['Массив — доступ по индексу. Стек — LIFO. Очередь — FIFO. В Python list/deque.'],
        sample: `stack = []\nstack.append(1)\nstack.pop()\n\nfrom collections import deque\nq = deque()\nq.append(1)\nq.popleft()`,
        practices: [
          choice('x', 'Стек…', ['Последний пришёл — первый вышел', 'Только SQL', 'Только CSS'], 'Последний пришёл — первый вышел'),
          writeCode('x', 'stack append и pop', ['append(', 'pop('], 'stack=[]\n'),
        ],
        drillTitles: ['Очередь FIFO', 'Когда какой тип', 'Список vs массив идея'],
      }),
      ...expandTopic({
        blockId: 'pak05', slug: 'search', title: 'Поиск и сортировка',
        intro: ['Линейный поиск — по очереди. Бинарный — в отсортированном. sort() не магия — за ним алгоритм.'],
        practices: [
          writeCode('x', 'найти x in nums через цикл', ['for', '== x', 'return'], 'def find(nums, x):\n  '),
          choice('x', 'Бинарный поиск нужен…', ['Отсортированный набор', 'Любой хаос без подготовки', 'Только HTML'], 'Отсортированный набор'),
        ],
        drillTitles: ['Линейный поиск', 'Сортировка идея', 'Практика find'],
      }),
    ],
    exam: exam('pak05', [
      choice('e', 'Стек LIFO?', ['Да', 'Нет', 'Только в CSS'], 'Да'),
      writeCode('e', 'for x in a: print(x)', ['for x in a', 'print(x)']),
      choice('e', 'Очередь…', ['FIFO', 'Только GPU', 'DNS'], 'FIFO'),
      choice('e', 'Бинарный поиск…', ['На отсортированных данных', 'На любом мусоре', 'Это пайка'], 'На отсортированных данных'),
    ]),
  },
  {
    id: 'pak06',
    title: 'Блок 6 · English for IT',
    subtitle: 'Английский для ИТ-специалистов',
    accent: '#E8B7C6',
    goal: 'Читать документацию и базовые термины на английском',
    lessons: [
      ...expandTopic({
        blockId: 'pak06', slug: 'terms', title: 'Базовые IT-слова',
        intro: ['bug, feature, deploy, server, client, request, response, array, function — обязательно узнавать в текстах.'],
        practices: [
          choice('x', 'bug…', ['Ошибка в программе', 'Красивая кнопка', 'Тип матрицы'], 'Ошибка в программе'),
          choice('x', 'deploy…', ['Выкатить на сервер/в прод', 'Удалить Python', 'Паять'], 'Выкатить на сервер/в прод'),
          fill('x', 'client по-русски часто', 'клиент'),
        ],
        drillTitles: ['request/response', 'server', 'feature vs bug'],
      }),
      ...expandTopic({
        blockId: 'pak06', slug: 'docs', title: 'Чтение документации',
        intro: ['Docs: Parameters, Returns, Example. Не нужно знать всё — нужно уметь искать пример.'],
        sample: `"""Add two numbers.\nArgs:\n  a: first\n  b: second\nReturns:\n  sum\n"""`,
        practices: [
          choice('x', 'Returns в доке…', ['Что функция возвращает', 'Цвет UI', 'Напряжение'], 'Что функция возвращает'),
          writeCode('x', 'комментарий # TODO fix bug', ['#', 'todo', 'bug']),
        ],
        drillTitles: ['Args', 'Example', 'Error messages'],
      }),
      ...expandTopic({
        blockId: 'pak06', slug: 'phrases', title: 'Фразы для команды',
        intro: ['Pull request, code review, issue, backlog, sprint — язык Agile-команд.'],
        practices: [
          choice('x', 'pull request…', ['Предложение слить код', 'Удалить ОС', 'Тип конденсатора'], 'Предложение слить код'),
          choice('x', 'code review…', ['Проверка кода коллегами', 'Пайка платы', 'DNS'], 'Проверка кода коллегами'),
        ],
        drillTitles: ['issue', 'sprint', 'standup идея'],
      }),
    ],
    exam: exam('pak06', [
      choice('e', 'bug…', ['Ошибка', 'Успех', 'Кабель'], 'Ошибка'),
      choice('e', 'deploy…', ['Выкатка', 'Только учёба', 'Матрица 2x2'], 'Выкатка'),
      choice('e', 'PR…', ['Pull request', 'Python runtime', 'Power resistor'], 'Pull request'),
      fill('e', 'server по-русски', 'сервер'),
    ]),
  },
  {
    id: 'pak07',
    title: 'Блок 7 · OOP на Java',
    subtitle: 'Объектно-ориентированное программирование',
    accent: '#A34460',
    goal: 'Классы, объекты, инкапсуляция, наследование, полиморфизм',
    lessons: [
      ...expandTopic({
        blockId: 'pak07', slug: 'class', title: 'Класс и объект',
        intro: ['Класс — чертёж, объект — экземпляр. Поля хранят данные, методы — поведение.'],
        sample: `public class User {\n  String name;\n  void greet() { System.out.println(name); }\n}`,
        practices: [
          choice('x', 'Объект — это…', ['Экземпляр класса', 'Только файл .css', 'DNS'], 'Экземпляр класса'),
          writeCode('x', 'class Dog с полем name', ['class dog', 'name'], 'public class Dog {\n  \n}'),
        ],
        drillTitles: ['Поля', 'Методы', 'new идея'],
      }),
      ...expandTopic({
        blockId: 'pak07', slug: 'pillars', title: 'Столпы ООП',
        intro: ['Инкапсуляция — прячем детали. Наследование — переиспользуем. Полиморфизм — один интерфейс, разное поведение.'],
        practices: [
          choice('x', 'Инкапсуляция…', ['Скрытие внутренней кухни', 'Удаление Java', 'Пайка'], 'Скрытие внутренней кухни'),
          choice('x', 'Наследование…', ['Класс-потомок расширяет предка', 'Только SQL JOIN', 'HTTP 404'], 'Класс-потомок расширяет предка'),
        ],
        drillTitles: ['private/public идея', 'extends идея', 'Полиморфизм пример'],
      }),
      ...expandTopic({
        blockId: 'pak07', slug: 'java-syntax', title: 'Синтаксис Java минимум',
        intro: ['main — точка входа. Строгая типизация. System.out.println — вывод.'],
        sample: `public class Main {\n  public static void main(String[] args) {\n    System.out.println("ПАК");\n  }\n}`,
        practices: [
          writeCode('x', 'System.out.println("hi")', ['system.out.println("hi")']),
          fill('x', 'Метод входа в Java-программу обычно', 'main'),
        ],
        drillTitles: ['Типы int/String', 'main', 'Компиляция javac идея'],
      }),
    ],
    exam: exam('pak07', [
      choice('e', 'Класс…', ['Чертёж объектов', 'Оперативка', 'Роутер'], 'Чертёж объектов'),
      choice('e', 'Инкапсуляция…', ['Скрытие деталей', 'Только цикл for', 'CSS Grid'], 'Скрытие деталей'),
      writeCode('e', 'println hello', ['system.out.println', 'hello']),
      choice('e', 'Наследование…', ['Потомок расширяет предка', 'Удаляет JDK', 'Это padding'], 'Потомок расширяет предка'),
    ]),
  },
  {
    id: 'pak08',
    title: 'Блок 8 · Операционные системы',
    subtitle: 'ОС и среды',
    accent: '#8A6674',
    goal: 'Процессы, файлы, права, терминал',
    lessons: [
      ...expandTopic({
        blockId: 'pak08', slug: 'os', title: 'Зачем ОС',
        intro: ['ОС делит ресурсы между программами, даёт файлы, сеть, безопасность.'],
        practices: [
          choice('x', 'ОС…', ['Управляет ресурсами', 'Заменяет математику', 'Это только IDE'], 'Управляет ресурсами'),
          writeCode('x', 'cd project', ['cd project']),
        ],
        drillTitles: ['Процесс vs поток идея', 'Ядро', 'Драйверы'],
      }),
      ...expandTopic({
        blockId: 'pak08', slug: 'fs', title: 'Файловая система',
        intro: ['Пути, папки, права чтения/записи. В ПАК важно логировать и не затирать конфиги.'],
        practices: [
          choice('x', 'Путь /etc часто…', ['Конфиги в Linux', 'Только Windows игры', 'CSS'], 'Конфиги в Linux'),
          writeCode('x', 'Python открыть read: open("a.txt")', ['open("a.txt")']),
        ],
        drillTitles: ['Права rw', 'Логи', 'Конфиги'],
      }),
      ...expandTopic({
        blockId: 'pak08', slug: 'proc', title: 'Процессы и службы',
        intro: ['Процесс — запущенная программа. Службы работают в фоне: веб-сервер, агент мониторинга.'],
        practices: [
          choice('x', 'Служба…', ['Фоновый процесс с ролью', 'Только кнопка UI', 'Матрица'], 'Фоновый процесс с ролью'),
        ],
        drillTitles: ['Старт/стоп', 'Мониторинг', 'Крэш и перезапуск'],
      }),
    ],
    exam: exam('pak08', [
      choice('e', 'ОС нужна чтобы…', ['Делить ресурсы и давать API системе', 'Рисовать только градиенты', 'Заменить SQL'], 'Делить ресурсы и давать API системе'),
      writeCode('e', 'cd src', ['cd src']),
      choice('e', 'Процесс…', ['Запущенная программа', 'Файл CSS', 'Вектор'], 'Запущенная программа'),
    ]),
  },
  {
    id: 'pak09',
    title: 'Блок 9 · Теория вероятностей',
    subtitle: 'Вероятность и мат. статистика',
    accent: '#D98AA3',
    goal: 'Случайность, среднее, базовая статистика для данных и ML',
    lessons: [
      ...expandTopic({
        blockId: 'pak09', slug: 'prob', title: 'Вероятность 0..1',
        intro: ['0 — невозможно, 1 — точно. Math/random в коде моделирует случайность.'],
        sample: `import random\nrandom.random()  # 0..1`,
        practices: [
          writeCode('x', 'random.random()', ['random.random()'], 'import random\nr = '),
          choice('x', 'Вероятность 0 значит…', ['Невозможно', 'Обязательно', '50/50'], 'Невозможно'),
        ],
        drillTitles: ['События', 'Независимость идея', 'Симуляция'],
      }),
      ...expandTopic({
        blockId: 'pak09', slug: 'stats', title: 'Среднее и разброс',
        intro: ['Среднее, медиана, дисперсия — описывают выборку. В мониторинге ПАК смотрят среднее время ответа и выбросы.'],
        practices: [
          writeCode('x', 'mean = sum(xs)/len(xs)', ['sum(xs)/len(xs)'], 'xs=[1,2,3]\nmean = '),
          choice('x', 'Медиана устойчивее к…', ['Выбросам', 'Цвету UI', 'DNS'], 'Выбросам'),
        ],
        drillTitles: ['Среднее', 'Выбросы', 'Выборка'],
      }),
      ...expandTopic({
        blockId: 'pak09', slug: 'ml-link', title: 'Связь с ML',
        intro: ['Модели учатся на данных со статистическим шумом. Понимание вероятности помогает не верить «магии».'],
        practices: [
          choice('x', 'Данные для ML…', ['С шумом и распределением', 'Всегда идеальны', 'Только HTML'], 'С шумом и распределением'),
        ],
        drillTitles: ['Train/test идея', 'Переобучение идея', 'Метрики идея'],
      }),
    ],
    exam: exam('pak09', [
      choice('e', 'P=1…', ['Событие точно случится', 'Невозможно', 'Ошибка'], 'Событие точно случится'),
      writeCode('e', 'random.random()', ['random.random()']),
      writeCode('e', 'sum(a)/len(a)', ['sum(a)/len(a)'], 'mean='),
      choice('e', 'Медиана и выбросы…', ['Медиана устойчивее', 'Среднее всегда лучше', 'Не связаны'], 'Медиана устойчивее'),
    ]),
  },
  {
    id: 'pak10',
    title: 'Блок 10 · Сети и безопасность',
    subtitle: 'Компьютерные сети и безопасность',
    accent: '#8A6674',
    goal: 'Модель сети, TCP/IP идея, угрозы и базовая защита',
    lessons: [
      ...expandTopic({
        blockId: 'pak10', slug: 'net', title: 'Клиент, IP, DNS',
        intro: ['Пакеты идут по сети. IP — адрес. DNS — имя→IP. Порты отличают службы.'],
        practices: [
          choice('x', 'DNS…', ['Имя → IP', 'Компилятор Java', 'Матрица'], 'Имя → IP'),
          choice('x', 'Порт 443 обычно…', ['HTTPS', 'Только принтер', 'CSS'], 'HTTPS'),
        ],
        drillTitles: ['TCP идея', 'UDP идея', 'LAN/WAN'],
      }),
      ...expandTopic({
        blockId: 'pak10', slug: 'http', title: 'HTTP для ПАК и сервисов',
        intro: ['GET/POST, коды 200/404/500. Устройства и серверы часто общаются по HTTP/MQTT и др.'],
        practices: [
          choice('x', '404…', ['Не найдено', 'Ок', 'Перезагрузка CPU'], 'Не найдено'),
          writeCode('x', 'Python requests идея: url = "https://api"', ['https://api'], 'url = '),
        ],
        drillTitles: ['Методы', 'JSON', 'Таймауты'],
      }),
      ...expandTopic({
        blockId: 'pak10', slug: 'sec', title: 'Угрозы и защита',
        intro: ['Угрозы: утечки, вредоносы, слабые пароли. Защита: обновления, HTTPS, минимальные права, сегментация сети.'],
        practices: [
          choice('x', 'Слабый пароль admin/admin…', ['Плохо', 'Отлично', 'Требование Java'], 'Плохо'),
          choice('x', 'Принцип наименьших привилегий…', ['Давать минимум прав', 'Давать всем root', 'Отключить логи'], 'Давать минимум прав'),
        ],
        drillTitles: ['Фишинг', 'Обновления', 'Резервные копии'],
      }),
    ],
    exam: exam('pak10', [
      choice('e', 'DNS…', ['Имя→IP', 'GPU', 'padding'], 'Имя→IP'),
      choice('e', 'HTTPS…', ['Шифрует трафик', 'Удаляет Python', 'Паяет'], 'Шифрует трафик'),
      choice('e', 'Минимум прав…', ['Безопаснее', 'Хуже всегда', 'Запрещено'], 'Безопаснее'),
      choice('e', '404…', ['Не найдено', 'Успех', 'Матрица'], 'Не найдено'),
    ]),
  },
  {
    id: 'pak11',
    title: 'Блок 11 · Базы данных и SQL',
    subtitle: 'БД и SQL',
    accent: '#C45C7A',
    goal: 'Проектировать таблицы и писать SQL',
    lessons: [
      ...expandTopic({
        blockId: 'pak11', slug: 'tables', title: 'Таблицы и ключи',
        intro: ['Строки — записи, столбцы — поля. PRIMARY KEY уникален. FOREIGN KEY связывает таблицы.'],
        practices: [
          choice('x', 'PRIMARY KEY…', ['Уникальный идентификатор строки', 'Цвет темы', 'Порт'], 'Уникальный идентификатор строки'),
          writeCode('x', 'SELECT * FROM devices', ['select', 'from devices']),
        ],
        drillTitles: ['Поля', 'Типы данных', 'Нормализация идея'],
      }),
      ...expandTopic({
        blockId: 'pak11', slug: 'sql', title: 'SELECT WHERE JOIN',
        intro: ['Чтение и фильтры. JOIN склеивает связанные таблицы — датчики и измерения, пользователи и заказы.'],
        sample: `SELECT name FROM users WHERE active = 1;\nSELECT * FROM reading JOIN sensor ON ...`,
        practices: [
          writeCode('x', 'WHERE active = 1', ['where active = 1'], 'SELECT * FROM users '),
          writeCode('x', 'JOIN orders ON users.id = orders.user_id', ['join orders', 'users.id = orders.user_id'], 'SELECT * FROM users '),
        ],
        drillTitles: ['ORDER BY', 'INSERT', 'UPDATE осторожно'],
      }),
      ...expandTopic({
        blockId: 'pak11', slug: 'design', title: 'Проектирование схемы',
        intro: ['Сначала сущности ПАК: Device, Sensor, Reading, User. Потом связи 1:N, N:M.'],
        practices: [
          writeCode('x', 'device = {"id":1,"name":"pump"}', ['id', 'name', 'pump'], 'device = '),
          choice('x', '1:N значит…', ['Один ко многим', 'Только один к одному всегда', 'Нет связи'], 'Один ко многим'),
        ],
        drillTitles: ['ER-идея', 'Индексы идея', 'Бэкапы БД'],
      }),
    ],
    exam: exam('pak11', [
      writeCode('e', 'SELECT * FROM users', ['select * from users']),
      choice('e', 'FOREIGN KEY…', ['Связь таблиц', 'CSS', 'GPU'], 'Связь таблиц'),
      writeCode('e', 'WHERE id = 1', ['where id = 1'], 'SELECT * FROM t '),
      choice('e', 'UPDATE без WHERE…', ['Опасно', 'Безопасно', 'Обязательно'], 'Опасно'),
    ]),
  },
  {
    id: 'pak12',
    title: 'Блок 12 · Микроэлектроника',
    subtitle: 'Микроэлектроника и цифровые схемы',
    accent: '#A34460',
    goal: 'Логические вентили, биты, идея цифровых схем',
    lessons: [
      ...expandTopic({
        blockId: 'pak12', slug: 'bits', title: 'Биты и логика',
        intro: ['Бит 0/1. AND, OR, NOT — кирпичи цифровых схем. В коде те же && || !.'],
        practices: [
          choice('x', 'AND истинен когда…', ['Оба входа истинны', 'Хотя бы один', 'Никогда'], 'Оба входа истинны'),
          writeCode('x', 'ok = a and b (Python)', ['a and b'], 'ok = '),
        ],
        drillTitles: ['OR', 'NOT', 'Таблица истинности'],
      }),
      ...expandTopic({
        blockId: 'pak12', slug: 'digital', title: 'Цифровые схемы идея',
        intro: ['Комбинационные схемы — выход от текущих входов. Последовательные — есть память (триггеры).'],
        practices: [
          choice('x', 'Триггер нужен для…', ['Памяти бита состояния', 'Только Wi‑Fi пароля', 'CSS анимации'], 'Памяти бита состояния'),
        ],
        drillTitles: ['Комбинатика', 'Тактовый сигнал идея', 'Связь с CPU'],
      }),
      ...expandTopic({
        blockId: 'pak12', slug: 'adc', title: 'Аналог и цифра',
        intro: ['Датчики часто аналоговые. АЦП превращает напряжение в число для МК.'],
        practices: [
          choice('x', 'АЦП…', ['Аналог → цифра', 'Только Git', 'Только SQL'], 'Аналог → цифра'),
        ],
        drillTitles: ['Датчик', 'Шум', 'Дискретизация идея'],
      }),
    ],
    exam: exam('pak12', [
      choice('e', 'Бит…', ['0 или 1', 'Только строка', 'Файл PNG'], '0 или 1'),
      choice('e', 'AND…', ['Оба true', 'Любой true', 'Никогда'], 'Оба true'),
      choice('e', 'АЦП…', ['Аналог в цифру', 'CSS в HTML', 'DNS'], 'Аналог в цифру'),
      writeCode('e', 'a and b', ['a and b'], 'x='),
    ]),
  },
  {
    id: 'pak13',
    title: 'Блок 13 · Разработка ПО',
    subtitle: 'DevOps и Agile',
    accent: '#C45C7A',
    goal: 'Понимать цикл разработки, git, CI и гибкие практики',
    lessons: [
      ...expandTopic({
        blockId: 'pak13', slug: 'agile', title: 'Agile и команды',
        intro: ['Короткие итерации, прозрачность задач, обратная связь. Sprint, backlog, review.'],
        practices: [
          choice('x', 'Sprint…', ['Короткий цикл работы', 'Тип конденсатора', 'SQL JOIN'], 'Короткий цикл работы'),
          choice('x', 'Backlog…', ['Список задач', 'ОЗУ', 'Браузер'], 'Список задач'),
        ],
        drillTitles: ['Standup', 'Ретро', 'User story'],
      }),
      ...expandTopic({
        blockId: 'pak13', slug: 'git', title: 'Git основы',
        intro: ['add → commit → push. Ветки. Pull request / code review.'],
        sample: `git add .\ngit commit -m "Fix sensor read"\ngit push`,
        practices: [
          writeCode('x', 'git commit -m "Fix"', ['git commit', 'fix']),
          choice('x', 'Ветка нужна чтобы…', ['Изолировать изменения', 'Ускорить Wi‑Fi', 'Паять'], 'Изолировать изменения'),
        ],
        drillTitles: ['status', 'diff идея', 'merge идея'],
      }),
      ...expandTopic({
        blockId: 'pak13', slug: 'devops', title: 'DevOps идея',
        intro: ['Сближение разработки и эксплуатации: CI/CD, инфраструктура как код, мониторинг.'],
        practices: [
          choice('x', 'CI…', ['Автопроверки при изменениях', 'Только ручной копипаст', 'Удаление логов'], 'Автопроверки при изменениях'),
        ],
        drillTitles: ['CD', 'Мониторинг', 'Инциденты'],
      }),
    ],
    exam: exam('pak13', [
      choice('e', 'Agile…', ['Короткие итерации', 'Только водопад без фидбека', 'Пайка SMD'], 'Короткие итерации'),
      writeCode('e', 'git push', ['git push']),
      choice('e', 'CI…', ['Автотесты/сборки', 'Только Photoshop', 'DNS'], 'Автотесты/сборки'),
      choice('e', 'Code review…', ['Проверка кода', 'Удаление JDK', 'Матрица'], 'Проверка кода'),
    ]),
  },
  {
    id: 'pak14',
    title: 'Блок 14 · Встраиваемые системы',
    subtitle: 'МК и встраиваемые системы',
    accent: '#A34460',
    goal: 'Понять МК, GPIO, прошивку и ограничения ресурсов',
    lessons: [
      ...expandTopic({
        blockId: 'pak14', slug: 'mcu', title: 'Что такое микроконтроллер',
        intro: ['МК — маленький компьютер на кристалле: CPU, память, периферия. Мало ресурсов — пишем эффективно.'],
        practices: [
          choice('x', 'МК обычно…', ['Ограничен по памяти/CPU', 'Как суперкомпьютер', 'Только облако'], 'Ограничен по памяти/CPU'),
          choice('x', 'Прошивка…', ['ПО внутри устройства', 'Только сайт', 'CSS тема'], 'ПО внутри устройства'),
        ],
        drillTitles: ['Flash/RAM', 'Периферия', 'Watchdog идея'],
      }),
      ...expandTopic({
        blockId: 'pak14', slug: 'gpio', title: 'GPIO и датчики',
        intro: ['GPIO — ножки ввода/вывода. Можно мигать LED, читать кнопку, говорить с датчиком.'],
        sample: `# псевдокод\npinMode(LED, OUTPUT)\ndigitalWrite(LED, HIGH)`,
        practices: [
          choice('x', 'GPIO…', ['Пины ввода-вывода', 'Тип SQL', 'Git branch'], 'Пины ввода-вывода'),
          writeCode('x', 'led_on = True', ['led_on = true']),
        ],
        drillTitles: ['INPUT/OUTPUT', 'Шина I2C идея', 'Дребезг кнопки'],
      }),
      ...expandTopic({
        blockId: 'pak14', slug: 'loop', title: 'Цикл прошивки',
        intro: ['setup один раз, loop бесконечно — типичный паттерн Arduino-подобных платформ.'],
        practices: [
          choice('x', 'loop…', ['Повторяется постоянно', 'Вызывается раз в жизни устройства и всё', 'Это DNS'], 'Повторяется постоянно'),
          writeCode('x', 'while True: read_sensor()', ['while true', 'read_sensor()']),
        ],
        drillTitles: ['setup', 'Задержки', 'Энергосбережение идея'],
      }),
    ],
    exam: exam('pak14', [
      choice('e', 'МК…', ['Компьютер на чипе с лимитами', 'Только ноутбук', 'Только браузер'], 'Компьютер на чипе с лимитами'),
      choice('e', 'GPIO…', ['Пины I/O', 'Таблица БД', 'CSS'], 'Пины I/O'),
      choice('e', 'Прошивка…', ['ПО устройства', 'Только README', 'Только Figma'], 'ПО устройства'),
      writeCode('e', 'while True:', ['while true']),
    ]),
  },
  {
    id: 'pak15',
    title: 'Блок 15 · Проектирование ПАК',
    subtitle: 'Проектирование программно-аппаратных комплексов',
    accent: '#C45C7A',
    goal: 'Связать железо, ПО, интерфейсы и требования в один комплекс',
    lessons: [
      ...expandTopic({
        blockId: 'pak15', slug: 'pak', title: 'Что такое ПАК',
        intro: ['Программно-аппаратный комплекс = железо + прошивка/ПО + связи + эксплуатация. Пример: станция мониторинга.'],
        practices: [
          choice('x', 'ПАК включает…', ['Железо и программы вместе', 'Только Word', 'Только маркетинг'], 'Железо и программы вместе'),
        ],
        drillTitles: ['Примеры ПАК', 'Границы системы', 'Интерфейсы'],
      }),
      ...expandTopic({
        blockId: 'pak15', slug: 'arch-pak', title: 'Архитектура комплекса',
        intro: ['Слои: датчики → контроллер → шлюз → сервер → UI. Протоколы между слоями фиксируют в ТЗ.'],
        practices: [
          writeCode('x', 'layers = ["sensor","mcu","server","ui"]', ['sensor', 'mcu', 'server', 'ui'], 'layers = '),
          choice('x', 'Шлюз часто…', ['Мост между устройствами и сетью/облаком', 'Только кнопка', 'CSS Grid'], 'Мост между устройствами и сетью/облаком'),
        ],
        drillTitles: ['ТЗ', 'Интерфейсный контракт', 'Отказоустойчивость'],
      }),
      ...expandTopic({
        blockId: 'pak15', slug: 'tradeoffs', title: 'Компромиссы',
        intro: ['Цена, энергопотребление, надёжность, сроки. Идеального решения нет — есть подходящее под требования.'],
        practices: [
          choice('x', 'Выбор МК — это…', ['Компромисс под задачу', 'Всегда самый дорогой', 'Всегда без памяти'], 'Компромисс под задачу'),
        ],
        drillTitles: ['Энергия', 'Стоимость', 'Сроки'],
      }),
    ],
    exam: exam('pak15', [
      choice('e', 'ПАК…', ['Железо+ПО как система', 'Только сайт', 'Только лекция'], 'Железо+ПО как система'),
      writeCode('e', 'layers список', ['sensor', 'server'], 'layers='),
      choice('e', 'Архитектура слоёв нужна чтобы…', ['Разделить ответственность', 'Удалить требования', 'Запретить тесты'], 'Разделить ответственность'),
    ]),
  },
  {
    id: 'pak16',
    title: 'Блок 16 · ИИ и ML',
    subtitle: 'Методы ИИ и машинного обучения',
    accent: '#A34460',
    goal: 'Понимать обучение на данных, признаки, train/test, переобучение',
    lessons: [
      ...expandTopic({
        blockId: 'pak16', slug: 'ml', title: 'Что такое ML',
        intro: ['ML ищет закономерности в данных вместо жёстких правил. Нужны признаки, метки (часто), метрики качества.'],
        practices: [
          choice('x', 'ML учится на…', ['Данных', 'Только пайке', 'Только CSS'], 'Данных'),
          writeCode('x', 'X = [[1],[2]] y=[0,1]', ['x =', 'y ='], ''),
        ],
        drillTitles: ['Признаки', 'Метки', 'Модель идея'],
      }),
      ...expandTopic({
        blockId: 'pak16', slug: 'split', title: 'Train/test и переобучение',
        intro: ['Учим на train, проверяем на test. Переобучение — запомнил train, плохо на новых данных.'],
        practices: [
          choice('x', 'Переобучение…', ['Хорошо на train, плохо на новых', 'Идеально всегда', 'Только сеть'], 'Хорошо на train, плохо на новых'),
          choice('x', 'test нужен чтобы…', ['Проверить обобщение', 'Удалить датасет', 'Скомпилировать C++'], 'Проверить обобщение'),
        ],
        drillTitles: ['Валидация', 'Метрики accuracy идея', 'Данные с датчиков'],
      }),
      ...expandTopic({
        blockId: 'pak16', slug: 'pak-ml', title: 'ML в ПАК',
        intro: ['Примеры: аномалии датчиков, предсказание отказа, компьютерное зрение на краю (edge).'],
        practices: [
          choice('x', 'Аномалия…', ['Необычное поведение сигнала', 'Нормальный лог', 'Git commit'], 'Необычное поведение сигнала'),
        ],
        drillTitles: ['Edge vs cloud', 'Сбор датасета', 'Этика данных'],
      }),
    ],
    exam: exam('pak16', [
      choice('e', 'ML…', ['Обучение на данных', 'Только ручной if навсегда без данных', 'Пайка'], 'Обучение на данных'),
      choice('e', 'Переобучение плохо тем…', ['Плохо обобщает', 'Ускоряет SSD', 'Красит UI'], 'Плохо обобщает'),
      choice('e', 'test-выборка…', ['Проверка на новых данных', 'Удаление модели', 'DNS'], 'Проверка на новых данных'),
    ]),
  },
  {
    id: 'pak17',
    title: 'Блок 17 · Практика в IT',
    subtitle: 'Практика и стажировка',
    accent: '#E8B7C6',
    goal: 'Как вести себя на стажировке и что фиксировать в отчёте',
    lessons: [
      ...expandTopic({
        blockId: 'pak17', slug: 'intern', title: 'Цели стажировки',
        intro: ['На стажировке важны: задачи, ментор, результат, вопросы. Веди дневник: что сделала, чему научилась.'],
        practices: [
          choice('x', 'Дневник практики…', ['Фиксирует опыт', 'Бесполезен', 'Заменяет диплом всегда'], 'Фиксирует опыт'),
          writeCode('x', 'log = ["задача","результат"]', ['задача', 'результат'], 'log = '),
        ],
        drillTitles: ['Вопросы ментору', 'Дедлайны', 'Обратная связь'],
      }),
      ...expandTopic({
        blockId: 'pak17', slug: 'workplace', title: 'Рабочие ритуалы',
        intro: ['Тикеты, чаты, встречи, доступы, secrecy. Не коммить секреты.'],
        practices: [
          choice('x', 'Секреты в git…', ['Нельзя', 'Можно всем', 'Обязательно'], 'Нельзя'),
        ],
        drillTitles: ['Доступы', 'Коммуникация', 'Этика'],
      }),
      ...expandTopic({
        blockId: 'pak17', slug: 'report', title: 'Отчёт по практике',
        intro: ['Структура: цель, задачи, инструменты, что сделано, вывод. Скриншоты/код — с разрешения.'],
        practices: [
          writeCode('x', 'report = {"goal":"научиться"}', ['goal', 'научиться'], 'report = '),
        ],
        drillTitles: ['Структура отчёта', 'Доказательства работы', 'Рефлексия'],
      }),
    ],
    exam: exam('pak17', [
      choice('e', 'На стажировке важно…', ['Результат и обучение', 'Молчать всегда', 'Коммитить пароли'], 'Результат и обучение'),
      choice('e', 'Секреты в репозитории…', ['Нельзя', 'Нужно', 'Только по пятницам'], 'Нельзя'),
      writeCode('e', 'diary список строк', ['задача'], 'diary='),
    ]),
  },
  {
    id: 'pak18',
    title: 'Блок 18 · Командные проекты',
    subtitle: 'Работа над командными проектами',
    accent: '#D98AA3',
    goal: 'Роли, договорённости, общее репо и интеграция',
    lessons: [
      ...expandTopic({
        blockId: 'pak18', slug: 'roles', title: 'Роли в команде',
        intro: ['Кто за железо, кто за прошивку, кто за backend/UI, кто за тесты. Без ролей — хаос.'],
        practices: [
          choice('x', 'Роли нужны чтобы…', ['Делить ответственность', 'Спрятать баги', 'Удалить git'], 'Делить ответственность'),
          writeCode('x', 'roles = {"hw":"Аня","fw":"Мира"}', ['hw', 'fw'], 'roles = '),
        ],
        drillTitles: ['Ответственный', 'Эскалация', 'Definition of Done'],
      }),
      ...expandTopic({
        blockId: 'pak18', slug: 'collab', title: 'Совместный код',
        intro: ['Ветки, PR, кодстайл, не ломать main. Интегрируйтесь часто маленькими кусками.'],
        practices: [
          choice('x', 'Частые маленькие интеграции…', ['Снижают боль merge', 'Ухудшают всё всегда', 'Запрещены'], 'Снижают боль merge'),
        ],
        drillTitles: ['Конфликты merge', 'Code style', 'Релизы'],
      }),
      ...expandTopic({
        blockId: 'pak18', slug: 'demo', title: 'Демо и обратная связь',
        intro: ['Показывайте работающий кусок. Слушайте фидбек. Записывайте решения.'],
        practices: [
          writeCode('x', 'demo = {"works":True}', ['works', 'true'], 'demo = '),
        ],
        drillTitles: ['Сценарий демо', 'Риски', 'Следующий спринт'],
      }),
    ],
    exam: exam('pak18', [
      choice('e', 'Роли в команде…', ['Нужны', 'Вредны всегда', 'Только для дизайна'], 'Нужны'),
      choice('e', 'Частый merge маленьких кусков…', ['Обычно полезен', 'Всегда вреден', 'Невозможен'], 'Обычно полезен'),
      choice('e', 'DoD…', ['Критерий «готово»', 'Тип датчика', 'CSS'], 'Критерий «готово»'),
    ]),
  },
  {
    id: 'pak19',
    title: 'Блок 19 · Управление IT-проектами',
    subtitle: 'Управление IT-проектами',
    accent: '#8A6674',
    goal: 'Срок, бюджет, риски, план и статус',
    lessons: [
      ...expandTopic({
        blockId: 'pak19', slug: 'pm', title: 'Треугольник проекта',
        intro: ['Срок — бюджет — объём. Сдвинул одно — страдают другие. Фиксируй изменения.'],
        practices: [
          choice('x', 'Scope creep…', ['Расползание объёма', 'Ускорение SSD', 'Новый GPIO'], 'Расползание объёма'),
        ],
        drillTitles: ['Оценка задач', 'Буфер', 'Стейкхолдеры'],
      }),
      ...expandTopic({
        blockId: 'pak19', slug: 'risks', title: 'Риски',
        intro: ['Риск = вероятность × ущерб. План Б для поставки чипов, болезни ключ-человека, срыва API.'],
        practices: [
          writeCode('x', 'risk = {"chip_delay":"high"}', ['chip_delay', 'high'], 'risk = '),
          choice('x', 'Риск-менеджмент…', ['Заранее думать что сломается', 'Игнорировать проблемы', 'Удалять логи'], 'Заранее думать что сломается'),
        ],
        drillTitles: ['Реестр рисков', 'Митигация', 'Эскалация'],
      }),
      ...expandTopic({
        blockId: 'pak19', slug: 'status', title: 'Статус и метрики',
        intro: ['Прозрачный статус: что сделано / в работе / блокер. Метрики: burndown, lead time (идея).'],
        practices: [
          choice('x', 'Блокер…', ['То, что останавливает работу', 'Успешный деплой', 'CSS анимация'], 'То, что останавливает работу'),
        ],
        drillTitles: ['Отчётность', 'Доска задач', 'Приоритеты'],
      }),
    ],
    exam: exam('pak19', [
      choice('e', 'Треугольник проекта…', ['Срок-бюджет-объём', 'RGB', 'TCP/IP только'], 'Срок-бюджет-объём'),
      choice('e', 'Scope creep…', ['Рост объёма без контроля', 'Ускорение сети', 'Новый LED'], 'Рост объёма без контроля'),
      choice('e', 'Блокер…', ['Препятствие', 'Метрика счастья CSS', 'Имя ветки обязательное'], 'Препятствие'),
    ]),
  },
  {
    id: 'pak20',
    title: 'Блок 20 · Тестирование и QA',
    subtitle: 'Тестирование и обеспечение качества',
    accent: '#C45C7A',
    goal: 'Виды тестов, баг-репорты, качество релиза',
    lessons: [
      ...expandTopic({
        blockId: 'pak20', slug: 'qa', title: 'Зачем тесты',
        intro: ['Тест ловит дефекты до клиента. В ПАК баг может стоить железа и безопасности.'],
        practices: [
          choice('x', 'QA…', ['Контроль качества', 'Только маркетинг', 'Пайка волной'], 'Контроль качества'),
        ],
        drillTitles: ['Пирамида тестов', 'Ручной тест', 'Автотест идея'],
      }),
      ...expandTopic({
        blockId: 'pak20', slug: 'types', title: 'Виды тестов',
        intro: ['Unit, integration, system, acceptance. Регресс — старое не сломалось. На железе — hardware-in-the-loop идея.'],
        practices: [
          choice('x', 'Регресс…', ['Проверка что старое работает', 'Новый дизайн кнопки', 'DNS'], 'Проверка что старое работает'),
          writeCode('x', 'assert add(2,2)==4', ['assert', 'add(2, 2) == 4']),
        ],
        drillTitles: ['Unit', 'Интеграция', 'Нагрузочный идея'],
      }),
      ...expandTopic({
        blockId: 'pak20', slug: 'bug', title: 'Баг-репорт',
        intro: ['Шаги воспроизведения, ожидаемое/фактическое, окружение, критичность.'],
        practices: [
          writeCode('x', 'bug={"steps":"1. open","expected":"ok"}', ['steps', 'expected'], 'bug = '),
        ],
        drillTitles: ['Severity', 'Приоритет', 'Повторное открытие'],
      }),
    ],
    exam: exam('pak20', [
      choice('e', 'Регресс…', ['Старое не сломалось', 'Новый шрифт', 'Удаление тестов'], 'Старое не сломалось'),
      writeCode('e', 'assert True', ['assert', 'true']),
      choice('e', 'В баг-репорте нужны…', ['Шаги и ожидание', 'Только «не работает»', 'Пароль от Wi‑Fi'], 'Шаги и ожидание'),
    ]),
  },
  {
    id: 'pak21',
    title: 'Блок 21 · Архитектура систем',
    subtitle: 'Архитектура и дизайн систем',
    accent: '#A34460',
    goal: 'Модульность, интерфейсы, масштабирование идея',
    lessons: [
      ...expandTopic({
        blockId: 'pak21', slug: 'modularity', title: 'Модули и границы',
        intro: ['Режь систему на модули с ясными интерфейсами. Меньше скрытых связей — проще менять.'],
        practices: [
          choice('x', 'Модульность…', ['Слабая связанность частей', 'Всё в одном файле навсегда', 'Без интерфейсов'], 'Слабая связанность частей'),
          writeCode('x', 'api = {"read":"get_sensor"}', ['read', 'get_sensor'], 'api = '),
        ],
        drillTitles: ['Интерфейс', 'Связанность', 'Связность'],
      }),
      ...expandTopic({
        blockId: 'pak21', slug: 'styles', title: 'Стили архитектуры',
        intro: ['Монолит, клиент-сервер, слои, микросервисы (когда надо). Для ПАК часто: устройство — шлюз — облако.'],
        practices: [
          choice('x', 'Клиент-сервер…', ['Клиент просит, сервер отвечает', 'Без сети всегда', 'Только МК без ПО'], 'Клиент просит, сервер отвечает'),
        ],
        drillTitles: ['Слои', 'Шина событий идея', 'Когда не микросервисы'],
      }),
      ...expandTopic({
        blockId: 'pak21', slug: 'nfr', title: 'Качества архитектуры',
        intro: ['Надёжность, наблюдаемость, безопасность, сопровождаемость. Документируй решения (ADR идея).'],
        practices: [
          choice('x', 'Наблюдаемость…', ['Логи/метрики/трассировка', 'Скрыть все ошибки', 'Удалить мониторинг'], 'Логи/метрики/трассировка'),
        ],
        drillTitles: ['Отказоустойчивость', 'Масштаб', 'ADR'],
      }),
    ],
    exam: exam('pak21', [
      choice('e', 'Модульность…', ['Чёткие границы частей', 'Спагетти без правил', 'Только UI'], 'Чёткие границы частей'),
      choice('e', 'Клиент-сервер…', ['Запрос-ответ', 'Только офлайн калькулятор всегда', 'Пайка'], 'Запрос-ответ'),
      choice('e', 'Логи нужны для…', ['Понимать что происходит', 'Украшения', 'DNS'], 'Понимать что происходит'),
    ]),
  },
  {
    id: 'pak22',
    title: 'Блок 22 · Кибербезопасность',
    subtitle: 'Кибербезопасность и защита данных',
    accent: '#8A6674',
    goal: 'Угрозы, защита каналов, доступ, данные',
    lessons: [
      ...expandTopic({
        blockId: 'pak22', slug: 'threats', title: 'Модель угроз',
        intro: ['Кто злоумышленник, что хочет, какие активы. Для ПАК: прошивка, канал, облако, физический доступ.'],
        practices: [
          choice('x', 'Актив…', ['Ценность которую защищаем', 'Любой баг', 'Цвет LED'], 'Ценность которую защищаем'),
        ],
        drillTitles: ['CIA триада', 'Физический доступ', 'Supply chain идея'],
      }),
      ...expandTopic({
        blockId: 'pak22', slug: 'controls', title: 'Меры защиты',
        intro: ['Аутентификация, авторизация, шифрование, обновления, сегментация, аудит.'],
        practices: [
          choice('x', 'Аутентификация…', ['Кто ты', 'Что тебе можно', 'Какой CSS'], 'Кто ты'),
          choice('x', 'Авторизация…', ['Что тебе можно', 'Кто ты', 'Скорость CPU'], 'Что тебе можно'),
        ],
        drillTitles: ['Хеш пароля', 'TLS', 'Обновления прошивки'],
      }),
      ...expandTopic({
        blockId: 'pak22', slug: 'data', title: 'Защита данных',
        intro: ['Персональные и телеметрия. Минимизация сбора. Шифрование at rest/in transit. Политики доступа.'],
        practices: [
          choice('x', 'Минимизация данных…', ['Собирать только нужное', 'Собирать всё подряд', 'Публиковать пароли'], 'Собирать только нужное'),
          writeCode('x', '# never commit secrets', ['#', 'secret']),
        ],
        drillTitles: ['GDPR/PDN идея', 'Ключи', 'Инцидент-response идея'],
      }),
    ],
    exam: exam('pak22', [
      choice('e', 'Аутентификация…', ['Проверка личности', 'Проверка прав только', 'CSS'], 'Проверка личности'),
      choice('e', 'Авторизация…', ['Проверка прав', 'Проверка имени DNS', 'Пайка'], 'Проверка прав'),
      choice('e', 'Шифрование канала…', ['Защищает в пути', 'Удаляет БД', 'Рисует UI'], 'Защищает в пути'),
      choice('e', 'Секреты в git…', ['Нельзя', 'Нужно', 'Безразлично'], 'Нельзя'),
    ]),
  },
  {
    id: 'pak23',
    title: 'Блок 23 · Диплом',
    subtitle: 'Дипломная работа и защита',
    accent: '#C45C7A',
    goal: 'Собрать тему, артефакты, речь и защиту',
    lessons: [
      ...expandTopic({
        blockId: 'pak23', slug: 'topic', title: 'Выбор темы',
        intro: ['Тема = проблема + решение + измеримый результат. Для ПАК: устройство/система + ПО + проверка.'],
        practices: [
          writeCode('x', 'thesis={"problem":"...","solution":"..."}', ['problem', 'solution'], 'thesis = '),
          choice('x', 'Хорошая тема…', ['Конкретная и проверяемая', '«Всё про IT»', 'Без цели'], 'Конкретная и проверяемая'),
        ],
        drillTitles: ['Актуальность', 'Объект/предмет', 'Новизна идея'],
      }),
      ...expandTopic({
        blockId: 'pak23', slug: 'artifacts', title: 'Артефакты диплома',
        intro: ['Пояснительная записка, схемы, код, тесты, презентация, иногда макет/стенд.'],
        practices: [
          choice('x', 'В дипломе по ПАК часто нужны…', ['Схемы+код+проверка', 'Только мем', 'Только пароль'], 'Схемы+код+проверка'),
        ],
        drillTitles: ['Оглавление', 'Список источников', 'Приложения'],
      }),
      ...expandTopic({
        blockId: 'pak23', slug: 'defense', title: 'Защита',
        intro: ['Речь 5–10 минут: проблема → решение → демо → выводы. Ответы на вопросы честно.'],
        practices: [
          writeCode('x', 'speech=["проблема","демо","вывод"]', ['проблема', 'демо', 'вывод'], 'speech = '),
        ],
        drillTitles: ['Тайминг', 'Слайды', 'Типичные вопросы'],
      }),
    ],
    exam: exam('pak23', [
      choice('e', 'Тема диплома должна быть…', ['Конкретной', 'Бесконечно широкой', 'Без результата'], 'Конкретной'),
      choice('e', 'На защите важно…', ['Показать решение и ответы', 'Спрятать демо', 'Читать 40 минут без пауз'], 'Показать решение и ответы'),
      writeCode('e', 'outline список', ['проблема', 'вывод'], 'outline='),
    ]),
  },
  {
    id: 'pak24',
    title: 'Блок 24 · Карьера',
    subtitle: 'Карьерное консультирование и трудоустройство',
    accent: '#8A6674',
    goal: 'Резюме, портфолио, собеседование, первый оффер',
    lessons: [
      ...expandTopic({
        blockId: 'pak24', slug: 'cv', title: 'Резюме и портфолио',
        intro: ['Резюме: навыки, проекты, стек. Портфолио: 2–3 законченных ПАК/учебных проекта с описанием роли.'],
        practices: [
          writeCode('x', 'cv={"stack":["Python","C++"],"level":"junior"}', ['python', 'c++', 'junior'], 'cv = '),
          choice('x', 'Лучше в портфолио…', ['Законченные проекты', '100 незаконченных', 'Только теории без кода'], 'Законченные проекты'),
        ],
        drillTitles: ['GitHub', 'Описание проекта', 'Достижения'],
      }),
      ...expandTopic({
        blockId: 'pak24', slug: 'interview', title: 'Собеседование',
        intro: ['Расскажи проект по схеме STAR. Честно про пробелы. Задавай вопросы о команде и задачах.'],
        practices: [
          choice('x', 'STAR…', ['Situation Task Action Result', 'Только SQL', 'Только GPIO'], 'Situation Task Action Result'),
        ],
        drillTitles: ['Технический скрининг', 'Живой кодинг идея', 'Вопросы работодателю'],
      }),
      ...expandTopic({
        blockId: 'pak24', slug: 'offer', title: 'Оффер и рост',
        intro: ['Смотри задачи, менторство, стек, оформление. Первый год — скорость обучения важнее статуса.'],
        practices: [
          choice('x', 'На старте карьеры важнее…', ['Рост навыков', 'Только title любой ценой', 'Прятать ошибки'], 'Рост навыков'),
          writeCode('x', 'goals=["научиться","пет-проект"]', ['научиться', 'пет-проект'], 'goals = '),
        ],
        drillTitles: ['Самообучение', 'Нетворкинг', 'Здоровье и границы'],
      }),
    ],
    exam: exam('pak24', [
      choice('e', 'Портфолио…', ['Показывает проекты', 'Заменяет сон', 'Удаляет баги само'], 'Показывает проекты'),
      choice('e', 'STAR…', ['Структура рассказа', 'Протокол сети', 'Тип матрицы'], 'Структура рассказа'),
      writeCode('e', 'cv stack python', ['python'], 'cv={"stack":['),
      choice('e', 'На старте важнее…', ['Учиться на задачах', 'Имитировать экспертность без базы', 'Коммитить секреты'], 'Учиться на задачах'),
    ]),
  },
];
