import type { SiteContent } from './schema';

export const site: SiteContent = {
  canonicalBase: 'https://www.dvzverev.ru',
  telegramUrl: 'https://t.me/zverev_dmitry',
  githubUrl: 'https://github.com/dmitriy-zverev',
  email: 'dmitriy.v.zverev@yandex.ru',
  headerBrand: 'dmitriy-zverev',
  headerRole: 'FULL-STACK / PRODUCT ENGINEER',
  fullName: 'Дмитрий Зверев',
  title: 'Дмитрий Зверев — сайты под ключ: frontend, backend и запуск в прод',
  description:
    'Сайты, Telegram/MAX-боты и backend-системы — от идеи до продакшена. Опыт с заказчиками от строительных компаний до B2B SaaS: frontend, backend, сервер и запуск.',
  heroHeadline: 'Собираю сайты, ботов и backend, которые работают.',
  heroSubline: 'Сайты, боты и backend — от первой версии до работающего адреса.',
  heroCtaLabel: 'Написать',
  heroCtaMicro: 'Отвечу лично и помогу вам определить первый релиз.',
  heroSecondaryLabel: 'Проекты',
  xrayToggleLabel: 'Показать изнутри',
  nav: [
    { label: 'Проекты', href: '#cases' },
    { label: 'Контакт', href: '#contact' },
  ],
  faq: [
    {
      question: 'Можно начать с небольшой версии?',
      answer: 'Да. Сначала фиксируем первый релиз с понятным результатом, а не весь продукт сразу.',
    },
    {
      question: 'Как формируется стоимость?',
      answer: 'После разбора задачи: объём первого релиза, риски, сроки. Без скрытых этапов.',
    },
    {
      question: 'Вы только backend или делаете сайт целиком?',
      answer:
        'Делаю целиком: интерфейс, backend, боты и интеграции, а затем запуск на сервере — домен, HTTPS, деплой и мониторинг.',
    },
    {
      question: 'Работаете ли с готовым дизайном или командой?',
      answer: 'Да. Могу подключиться к существующей команде или собрать интерфейс вокруг backend.',
    },
    {
      question: 'Что будет после запуска?',
      answer: 'Наблюдение, исправления, аналитика и следующий шаг — без «бросил после релиза».',
    },
    {
      question: 'Можно подключиться к существующему проекту?',
      answer: 'Да. Разберём код, процессы и точку входа без лишнего переписывания.',
    },
    {
      question: 'Как проходят платежи и договор?',
      answer: 'Обсуждаем формат до старта: договор, этапы, прозрачные критерии приёмки.',
    },
  ],
  principles: [
    'Говорю о рисках до начала разработки.',
    'Показываю результат по ходу работы, а не в последний день.',
    'Выбираю технологии под задачу.',
    'Оставляю понятный код, документацию и точки контроля.',
    'Могу подключиться один или усилить существующую команду.',
    'Довожу до прода: домен, HTTPS, деплой и мониторинг.',
  ],
  stackGroups: [
    { role: 'interface', items: 'React, TypeScript, Astro, JavaScript' },
    { role: 'application', items: 'Python, FastAPI, Django/DRF' },
    { role: 'data', items: 'PostgreSQL, MySQL, Redis, SQLAlchemy, Alembic' },
    { role: 'async', items: 'TaskIQ, Celery, RabbitMQ, Kafka' },
    { role: 'delivery', items: 'Docker, CI/CD, Nginx, Jenkins, Linux' },
    { role: 'observe', items: 'Prometheus, Grafana, OpenTelemetry' },
    { role: 'tools', items: 'Go для CLI (базовый уровень)' },
  ],
  aboutBio:
    'Я Дмитрий, full-stack-разработчик. Работал с заказчиками от строительных компаний до B2B SaaS: пишу backend на Python, собираю интерфейсы на React и Astro и вывожу продукт в прод — сервер, домен, HTTPS, деплой и наблюдение. От структуры данных и API до вёрстки и работающего адреса.',
  contactHeadline: 'Есть задача?',
  contactAccent: 'Соберём вместе.',
  contactSubline: 'Опишите задачу — отвечу лично и предложу формат первого релиза.',
  footerTagline: 'Сайты · боты · backend · деплой в прод',
};
