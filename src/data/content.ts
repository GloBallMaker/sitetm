export type Lang = 'uk' | 'en';

export type Bilingual = Record<Lang, string>;

export interface PracticeArea {
  id: string;
  number: string;
  slug: string;
  title: Bilingual;
  tagline: Bilingual;
  description: Bilingual;
  services: Bilingual[];
}

export const practices: PracticeArea[] = [
  {
    id: 'business',
    number: '01',
    slug: 'business-corporate',
    title: {
      uk: 'Бізнес та корпоративне право',
      en: 'Business & Corporate',
    },
    tagline: {
      uk: 'Структурування, контракти, супровід',
      en: 'Structuring, contracts, ongoing support',
    },
    description: {
      uk: 'Корпоративне право, структурування бізнесу, договори, реєстрація юридичних осіб та постійний юридичний супровід комерційної діяльності.',
      en: 'Corporate law, business structuring, contracts, company formation, and ongoing legal support for commercial operations.',
    },
    services: [
      { uk: 'Реєстрація ТОВ в Україні', en: 'LLC registration in Ukraine' },
      { uk: 'Реєстрація ФОП', en: 'Sole proprietorship registration' },
      { uk: 'Громадські організації та благодійні фонди', en: 'NGOs and charitable foundations' },
      { uk: 'Корпоративні договори', en: 'Corporate agreements' },
      { uk: 'Постійний юридичний супровід', en: 'Ongoing legal support' },
      { uk: 'Комерційний консалтинг', en: 'Commercial advisory' },
    ],
  },
  {
    id: 'tech-ip',
    number: '02',
    slug: 'technology-ip',
    title: {
      uk: 'Технології та інтелектуальна власність',
      en: 'Technology & Intellectual Property',
    },
    tagline: {
      uk: 'IT-бізнес, стартапи, торговельні марки',
      en: 'IT businesses, startups, trademarks',
    },
    description: {
      uk: 'Юридичний супровід IT-компаній та стартапів, реєстрація торговельних марок, захист програмного коду, технологічні договори та ліцензування.',
      en: 'Legal support for IT companies and startups, trademark registration, software code protection, technology contracts, and licensing.',
    },
    services: [
      { uk: 'Реєстрація торговельних марок', en: 'Trademark registration' },
      { uk: 'Захист програмного коду', en: 'Software code protection' },
      { uk: 'Договори в сфері інтелектуальної власності', en: 'IP contracts and agreements' },
      { uk: 'Захист прав інтелектуальної власності', en: 'IP rights enforcement' },
      { uk: 'Юридичний супровід стартапів', en: 'Startup legal support' },
      { uk: 'Ліцензування технологій', en: 'Technology licensing' },
    ],
  },
  {
    id: 'tax-customs',
    number: '03',
    slug: 'tax-customs',
    title: {
      uk: 'Податки та митниця',
      en: 'Tax & Customs',
    },
    tagline: {
      uk: 'Податкове структурування, митні спори',
      en: 'Tax structuring, customs disputes',
    },
    description: {
      uk: 'Податкове структурування, податкові спори, митні спори та регуляторні питання. Відстоюємо інтереси клієнтів у складних податкових та митних провадженнях.',
      en: 'Tax structuring, tax disputes, customs matters, and regulatory issues. We represent clients in complex tax and customs proceedings.',
    },
    services: [
      { uk: 'Податкове структурування', en: 'Tax structuring' },
      { uk: 'Податкові спори', en: 'Tax disputes' },
      { uk: 'Митні спори', en: 'Customs disputes' },
      { uk: 'Регуляторні питання', en: 'Regulatory matters' },
      { uk: 'Міжнародна торгівля та митниця', en: 'International trade & customs' },
    ],
  },
  {
    id: 'disputes',
    number: '04',
    slug: 'disputes-crisis',
    title: {
      uk: 'Спори та кризовий супровід',
      en: 'Disputes & Crisis Response',
    },
    tagline: {
      uk: 'Комерційні спори, судові провадження',
      en: 'Commercial disputes, litigation',
    },
    description: {
      uk: 'Комерційні спори, літигація, кримінальні провадження та захист бізнес-інтересів. Досвід представництва у судових справах понад 10 років.',
      en: 'Commercial disputes, litigation, criminal proceedings, and protection of business interests. Over 10 years of courtroom experience.',
    },
    services: [
      { uk: 'Комерційні спори', en: 'Commercial disputes' },
      { uk: 'Літигація та арбітраж', en: 'Litigation & arbitration' },
      { uk: 'Кримінальні провадження', en: 'Criminal proceedings' },
      { uk: 'Захист бізнес-інтересів', en: 'Business interests protection' },
      { uk: 'Виконавче провадження', en: 'Enforcement proceedings' },
      { uk: 'ПДР та ДТП', en: 'Traffic violations & accidents' },
    ],
  },
  {
    id: 'private',
    number: '05',
    slug: 'private-clients',
    title: {
      uk: 'Приватні клієнти',
      en: 'Private Clients',
    },
    tagline: {
      uk: 'Цивільні справи, сімейне право',
      en: 'Civil matters, family law',
    },
    description: {
      uk: 'Цивільні справи, сімейне право та індивідуальне юридичне представництво. Захищаємо права та інтереси приватних осіб з увагою до деталей.',
      en: 'Civil matters, family law, and individual legal representation. We protect private clients\' rights and interests with attention to detail.',
    },
    services: [
      { uk: 'Цивільні справи', en: 'Civil matters' },
      { uk: 'Сімейне право', en: 'Family law' },
      { uk: 'Индивідуальне представництво', en: 'Individual representation' },
      { uk: 'Управління активами', en: 'Wealth management' },
    ],
  },
  {
    id: 'defence',
    number: '06',
    slug: 'defence-regulatory',
    title: {
      uk: 'Оборона та регуляторні питання',
      en: 'Defence & Regulatory Matters',
    },
    tagline: {
      uk: 'Військове право, мобілізація',
      en: 'Military law, mobilization',
    },
    description: {
      uk: 'Консультації та правова підтримка з питань мобілізації, служби в армії, військових злочинів та інших питань військового права.',
      en: 'Consultation and legal support on mobilization, military service, military crimes, and other military law matters.',
    },
    services: [
      { uk: 'Мобілізація та військова служба', en: 'Mobilization & military service' },
      { uk: 'Військові злочини', en: 'Military crimes' },
      { uk: 'Військове право', en: 'Military law' },
      { uk: 'Регуляторні питання', en: 'Regulatory matters' },
    ],
  },
];

export interface TeamMember {
  id: string;
  name: string;
  role: Bilingual;
  bio: Bilingual;
  expertise: Bilingual[];
  photo?: string;
  linkedin?: string;
}

export const team: TeamMember[] = [
  {
    id: 'mykhalevskyi',
    photo: '/team/mykhalevskyi.webp',
    name: 'Юрій Михалевський',
    role: { uk: 'Керуючий партнер', en: 'Managing Partner' },
    bio: {
      uk: 'Більше 10-ти років досвіду представництва у судових справах. Спеціалізується на корпоративному праві, кримінальних провадженнях та захисті бізнес-інтересів.',
      en: 'Over 10 years of courtroom experience. Specializes in corporate law, criminal proceedings, and protection of business interests.',
    },
    expertise: [
      { uk: 'Корпоративне право', en: 'Corporate law' },
      { uk: 'Кримінальні провадження', en: 'Criminal proceedings' },
      { uk: 'Судові спори', en: 'Litigation' },
    ],
  },
  {
    id: 'shvadchenko',
    photo: '/team/shvadchenko.webp',
    name: 'Євген Швадченко',
    role: { uk: 'Партнер', en: 'Partner' },
    bio: {
      uk: 'Захищає інтереси клієнтів всіма доступними юридичними способами. Фокус на комерційних спорах та правовому супроводі бізнесу.',
      en: 'Protects clients\' interests through all available legal means. Focus on commercial disputes and business legal support.',
    },
    expertise: [
      { uk: 'Комерційні спори', en: 'Commercial disputes' },
      { uk: 'Правовий супровід бізнесу', en: 'Business legal support' },
      { uk: 'Договори', en: 'Contracts' },
    ],
  },
  {
    id: 'shturmak',
    photo: '/team/shturmak.webp',
    name: 'Владислав Штурмак',
    role: { uk: 'Юрист', en: 'Lawyer' },
    bio: {
      uk: 'Прекрасний комунікатор з державними органами та установами. Забезпечує ефективну взаємодію з регуляторними органами.',
      en: 'Excellent communicator with government bodies and institutions. Ensures effective interaction with regulatory authorities.',
    },
    expertise: [
      { uk: 'Взаємодія з державними органами', en: 'Government relations' },
      { uk: 'Регуляторні питання', en: 'Regulatory matters' },
      { uk: 'Адміністративне право', en: 'Administrative law' },
    ],
  },
  {
    id: 'koshil',
    photo: '/team/koshil.webp',
    name: 'Руслан Кошіль',
    role: { uk: 'Юрист', en: 'Lawyer' },
    bio: {
      uk: 'Девіз Руслана — професіоналізм та увага до деталей. Відповідає за підготовку та перевірку юридичних документів.',
      en: 'Ruslan\'s motto is professionalism and attention to detail. Responsible for drafting and reviewing legal documents.',
    },
    expertise: [
      { uk: 'Підготовка документів', en: 'Document drafting' },
      { uk: 'Корпоративне право', en: 'Corporate law' },
      { uk: 'Договори', en: 'Contracts' },
    ],
  },
  {
    id: 'manko',
    photo: '/team/manko.webp',
    name: 'Юлія Манько',
    role: { uk: 'Юристка', en: 'Lawyer' },
    bio: {
      uk: 'Юристка з досвідом у цивільних та сімейних справах. Забезпечує правовий захист приватних клієнтів.',
      en: 'Lawyer with experience in civil and family matters. Provides legal protection for private clients.',
    },
    expertise: [
      { uk: 'Цивільні справи', en: 'Civil matters' },
      { uk: 'Сімейне право', en: 'Family law' },
      { uk: 'Приватні клієнти', en: 'Private clients' },
    ],
  },
  {
    id: 'onysko',
    photo: '/team/onysko.webp',
    name: 'Данило Онисько',
    role: { uk: 'Юрист', en: 'Lawyer' },
    bio: {
      uk: 'Право починається там, де слово має наслідки. Спеціалізується на правовому супроводі та консультуванні.',
      en: 'Law begins where words have consequences. Specializes in legal support and consulting.',
    },
    expertise: [
      { uk: 'Юридичний консалтинг', en: 'Legal consulting' },
      { uk: 'Правовий аналіз', en: 'Legal analysis' },
      { uk: 'Договори', en: 'Contracts' },
    ],
  },
  {
    id: 'gutnyk',
    photo: '/team/gutnyk.webp',
    name: 'Ростислав Гутник',
    role: { uk: 'Радник', en: 'Counsel' },
    bio: {
      uk: 'Митні спори — улюблена категорія справ Ростислава. Надає експертні консультації з митного та податкового права.',
      en: 'Customs disputes are Rostyslav\'s favorite category of cases. Provides expert consulting on customs and tax law.',
    },
    expertise: [
      { uk: 'Митні спори', en: 'Customs disputes' },
      { uk: 'Податкове право', en: 'Tax law' },
      { uk: 'Міжнародна торгівля', en: 'International trade' },
    ],
  },
];

export interface Testimonial {
  id: string;
  name: string;
  service: Bilingual;
  text: Bilingual;
}

export const testimonials: Testimonial[] = [
  {
    id: 'oleg',
    name: 'Олег',
    service: { uk: 'Реєстрація торговельної марки', en: 'Trademark registration' },
    text: {
      uk: 'Вся робота була проведена на високому рівні професіоналізму та ефективності. Юристи ефективно керували всіма етапами процесу, включаючи підготовку документації та взаємодію з відповідними органами.',
      en: 'All work was carried out at a high level of professionalism and efficiency. The lawyers effectively managed all stages of the process, including document preparation and interaction with relevant authorities.',
    },
  },
  {
    id: 'yana',
    name: 'Яна',
    service: { uk: 'Митні спори', en: 'Customs disputes' },
    text: {
      uk: 'Юристи професійно та ефективно вирішували митні спори компанії, в якій я працюю, надаючи чіткі пояснення та представляючи мої інтереси з високим рівнем експертизи.',
      en: 'The lawyers professionally and efficiently resolved customs disputes for the company I work for, providing clear explanations and representing my interests with a high level of expertise.',
    },
  },
  {
    id: 'james',
    name: 'Джеймс',
    service: { uk: 'Супровід бізнесу', en: 'Business support' },
    text: {
      uk: 'Поради юристів допомогли мені прийняти усвідомлені рішення і забезпечити успішний старт для моєї компанії. Команда завжди була доступною для консультацій та швидко реагувала на мої запити.',
      en: 'The lawyers\' advice helped me make informed decisions and ensure a successful start for my company. The team was always available for consultations and responded quickly to my requests.',
    },
  },
];

export const firmInfo = {
  name: 'T&M Partners',
  fullName: {
    uk: 'Танасишин, Михалевський і Партнери',
    en: 'Tanasyshyn, Mykhalevskyi & Partners',
  },
  established: 2014,
  city: { uk: 'Львів', en: 'Lviv' },
  country: { uk: 'Україна', en: 'Ukraine' },
  address: {
    uk: '79031, м. Львів, вул. Стрийська, 148, офіс 73',
    en: '79031, Lviv, 148 Stryiska St., Office 73',
  },
  phones: ['+38 (097) 967 12 33', '+38 (068) 100 99 10'],
  email: 'contact@tmlaw.com.ua',
  social: {
    facebook: 'https://www.facebook.com/tmboutiquelawfirm',
    instagram: 'https://www.instagram.com/tmboutiquelawfirm/',
    linkedin: 'https://www.linkedin.com/company/t-m-boutique-law-firm/',
  },
  hours: {
    uk: 'Понеділок — П\'ятниця: 9:00 — 19:00\nВихідні: за домовленістю',
    en: 'Monday — Friday: 9:00 — 19:00\nWeekends: by appointment',
  },
};
