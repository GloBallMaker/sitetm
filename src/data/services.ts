import type { Bilingual } from '@/data/content';

// Service landing pages carried over from the previous tmlaw.com.ua site.
// `legacySlug` is the old Weblium path segment (/home/<legacySlug>, /en/home/<legacySlug>);
// those URLs are 301-redirected to /services/<slug> (see src/seo/redirects.ts).

export type ServiceGroupId = 'registration' | 'ip' | 'business' | 'abroad';

export const serviceGroups: { id: ServiceGroupId; title: Bilingual }[] = [
  { id: 'registration', title: { uk: 'Реєстрація юридичних осіб в Україні', en: 'Company registration in Ukraine' } },
  { id: 'ip', title: { uk: 'Інтелектуальна власність', en: 'Intellectual property' } },
  { id: 'business', title: { uk: 'Інші послуги для бізнесу', en: 'Other business services' } },
  { id: 'abroad', title: { uk: 'Реєстрація компаній за кордоном', en: 'Company registration abroad' } },
];

export interface ServicePlan {
  name: Bilingual;
  price: Bilingual;
  hours?: Bilingual;
  features: Bilingual[];
}

export interface Service {
  slug: string;
  legacySlug: string;
  group: ServiceGroupId;
  practiceId: string;
  title: Bilingual;
  short: Bilingual;
  intro: Bilingual;
  includes: Bilingual[];
  price?: Bilingual;
  priceNote?: Bilingual;
  // Lowest price, used for schema.org Offer markup.
  offer?: { price: number; currency: 'UAH' | 'USD' };
  extra?: { title: Bilingual; text: Bilingual; includes: Bilingual[]; price: Bilingual };
  plans?: ServicePlan[];
  seoTitle: Bilingual;
  seoDescription: Bilingual;
}

export const services: Service[] = [
  {
    slug: 'reiestraciya-tov',
    legacySlug: 'reiestraciya-yuridichnih-osib-2',
    group: 'registration',
    practiceId: 'business',
    title: { uk: 'Створення ТОВ', en: 'LLC registration in Ukraine' },
    short: {
      uk: 'Швидка та професійна реєстрація ТОВ в Україні з повною юридичною підтримкою.',
      en: 'Fast and professional LLC registration in Ukraine with full legal support.',
    },
    intro: {
      uk: 'Розпочніть свій шлях до успіху з легкістю та впевненістю! Надаємо послуги швидкої та безпечної реєстрації Товариства з обмеженою відповідальністю в Україні.',
      en: 'Start your journey to success with ease and confidence! We provide fast and secure registration of a Limited Liability Company in Ukraine.',
    },
    includes: [
      { uk: 'Підбір КВЕДів та оптимізація оподаткування', en: 'Selection of CTEAs (activity codes) and tax optimisation' },
      { uk: 'Підготовка протоколу установчих зборів', en: 'Preparation of the minutes of the founders’ meeting' },
      { uk: 'Підготовка статуту відповідно до вашого бачення корпоративного управління', en: 'Preparation of the charter in line with your vision of corporate governance' },
      { uk: 'Підготовка структури власності', en: 'Preparation of the ownership structure' },
      { uk: 'Підготовка реєстраційної форми', en: 'Preparation of the registration form' },
    ],
    price: { uk: '5 000 грн', en: 'from $400' },
    offer: { price: 3000, currency: 'UAH' },
    extra: {
      title: { uk: 'Реєстрація ТОВ через «Дію»', en: 'LLC registration via Diia' },
      text: {
        uk: 'Або ж зареєструйте ТОВ з нашою допомогою через державний сервіс «Дія».',
        en: 'Alternatively, register your LLC with our help through the state service Diia.',
      },
      includes: [
        { uk: 'Повністю онлайн-процедура', en: 'Fully online procedure' },
        { uk: 'Немає потреби готувати значний перелік документів', en: 'No need to prepare an extensive set of documents' },
      ],
      price: { uk: '3 000 грн', en: 'on request' },
    },
    seoTitle: {
      uk: 'Реєстрація ТОВ у Львові та Україні — від 3 000 грн',
      en: 'LLC Registration in Ukraine — Lawyers in Lviv',
    },
    seoDescription: {
      uk: 'Реєстрація ТОВ під ключ: підбір КВЕДів, статут, протокол, структура власності, реєстраційна форма. Вартість 5 000 грн, через «Дію» — 3 000 грн. T&M Partners, Львів.',
      en: 'Turnkey LLC registration in Ukraine: activity codes, charter, founders’ minutes, ownership structure and filing. T&M Boutique Law Firm, Lviv.',
    },
  },
  {
    slug: 'reiestraciya-fop',
    legacySlug: 'reiestraciya-yuridichnih-osib-1',
    group: 'registration',
    practiceId: 'business',
    title: { uk: 'Реєстрація ФОП', en: 'Sole proprietor (FOP) registration' },
    short: {
      uk: 'Оперативна та надійна реєстрація фізичної особи-підприємця в Україні з повною юридичною підтримкою.',
      en: 'Quick and reliable registration of a private entrepreneur (FOP) in Ukraine with full legal support.',
    },
    intro: {
      uk: 'Зосереджуйтеся на своєму бізнесі, а ми допоможемо вибудувати його правильно з першого дня. Зареєструємо ФОП за допомогою державного порталу «Дія».',
      en: 'Focus on your business and we’ll help you build it right from day one. We register your FOP through the state portal Diia.',
    },
    includes: [
      { uk: 'Підбір КВЕД (видів економічної діяльності) для вашого бізнесу', en: 'Selection of CTEAs (types of economic activity) for your business' },
      { uk: 'Консультація щодо особливостей оподаткування', en: 'Consultation on the specifics of taxation' },
      { uk: 'Вчинення реєстраційних дій у державному сервісі «Дія»', en: 'Performing the registration in the state service Diia' },
    ],
    price: { uk: '1 000 грн', en: 'from $200' },
    offer: { price: 1000, currency: 'UAH' },
    seoTitle: {
      uk: 'Реєстрація ФОП онлайн через «Дію» — 1 000 грн',
      en: 'Private Entrepreneur (FOP) Registration in Ukraine',
    },
    seoDescription: {
      uk: 'Зареєструємо ФОП через «Дію»: підбір КВЕД, консультація з оподаткування, реєстраційні дії. Вартість — 1 000 грн. Юристи T&M Partners, Львів.',
      en: 'We register your FOP (private entrepreneur) via Diia: activity codes, tax consultation and filing. T&M Boutique Law Firm, Lviv.',
    },
  },
  {
    slug: 'stvorennya-go-bf',
    legacySlug: 'reiestraciya-yuridichnih-osib-1-1',
    group: 'registration',
    practiceId: 'business',
    title: { uk: 'Створення ГО та БФ', en: 'NGO and charity registration' },
    short: {
      uk: 'Ефективний супровід реєстрації громадських організацій та благодійних фондів в Україні.',
      en: 'Effective support in registering NGOs and charitable foundations in Ukraine.',
    },
    intro: {
      uk: 'З нами ваша громадська організація або благодійний фонд отримає надійну правову основу для здійснення суспільно корисної місії.',
      en: 'With us, your NGO or charitable foundation will receive a reliable legal basis for carrying out its socially beneficial mission.',
    },
    includes: [
      { uk: 'Консультування щодо правових аспектів громадської діяльності', en: 'Consulting on the legal aspects of public activities' },
      { uk: 'Статут ГО (БФ)', en: 'Statute of the NGO (charity)' },
      { uk: 'Рішення (протокол) установчих зборів', en: 'Decision (minutes) of the founding meeting' },
      { uk: 'Реєстр присутніх на установчих зборах', en: 'Register of persons present at the founding meeting' },
      { uk: 'Структура власності ГО (БФ)', en: 'Ownership structure of the NGO (charity)' },
      { uk: 'Реєстраційна заява', en: 'Registration application' },
      { uk: 'Супровід подачі документів у реєстраційних органах', en: 'Support with filing the documents with the registration authorities' },
    ],
    price: { uk: '10 000 грн', en: 'from $300' },
    offer: { price: 10000, currency: 'UAH' },
    seoTitle: {
      uk: 'Створення громадської організації або благодійного фонду — під ключ',
      en: 'NGO and Charitable Foundation Registration in Ukraine',
    },
    seoDescription: {
      uk: 'Реєстрація ГО та БФ: статут, протокол установчих зборів, структура власності, супровід у реєстраційних органах. Вартість 10 000 грн. T&M Partners, Львів.',
      en: 'Registration of NGOs and charitable foundations in Ukraine: statute, founding minutes, ownership structure, filing support. T&M Boutique Law Firm.',
    },
  },
  {
    slug: 'reiestraciya-torgovelnoyi-marky',
    legacySlug: 'reiestraciya-yuridichnih-osib-1-1-1',
    group: 'ip',
    practiceId: 'tech-ip',
    title: { uk: 'Реєстрація торговельної марки', en: 'Trademark registration' },
    short: {
      uk: 'Торговельна марка — найкращий захист вашого бренду!',
      en: 'A trademark is the best protection for your brand!',
    },
    intro: {
      uk: 'Ми надаємо високоякісні послуги з реєстрації торговельної марки, які гарантують захист вашого бренду та інтелектуальної власності: від вибору оптимальних класів товарів і послуг до підготовки та подання документів до органів інтелектуальної власності.',
      en: 'We provide high-quality trademark registration services that protect your brand and intellectual property: from choosing the optimal classes of goods and services to preparing and filing the documents with the IP authorities.',
    },
    includes: [
      { uk: 'Підбір класів МКТП для торговельної марки', en: 'Selection of Nice Classification classes for the trademark' },
      { uk: 'Перевірка схожості вашої торговельної марки з іншими', en: 'Checking your trademark for similarity with others' },
      { uk: 'Попередня оцінка шансів реєстрації', en: 'Preliminary assessment of registration chances' },
      { uk: 'Підготовка та подання пакета документів до реєстраційного органу', en: 'Preparation and filing of the application package' },
      { uk: 'Супровід усього процесу реєстрації', en: 'Support throughout the entire registration process' },
    ],
    price: { uk: 'від 15 000 грн*', en: 'from $500*' },
    priceNote: { uk: '* Вартість залежить від кількості класів МКТП.', en: '* The price depends on the number of classes.' },
    offer: { price: 15000, currency: 'UAH' },
    seoTitle: {
      uk: 'Реєстрація торговельної марки (ТМ) в Україні — від 15 000 грн',
      en: 'Trademark Registration in Ukraine — IP Lawyers',
    },
    seoDescription: {
      uk: 'Реєстрація торговельної марки під ключ: підбір класів МКТП, перевірка схожості, подання до Укрпатенту та супровід. Від 15 000 грн. T&M Partners, Львів.',
      en: 'Turnkey trademark registration in Ukraine: Nice classes, similarity search, filing and full support. T&M Boutique Law Firm, Lviv.',
    },
  },
  {
    slug: 'dogovory-intelektualna-vlasnist',
    legacySlug: 'reiestraciya-yuridichnih-osib-1-1-1-1',
    group: 'ip',
    practiceId: 'tech-ip',
    title: { uk: 'Договори у сфері інтелектуальної власності', en: 'Intellectual property agreements' },
    short: {
      uk: 'Кваліфікована підготовка та перевірка договорів у галузі інтелектуальної власності.',
      en: 'Qualified drafting and review of intellectual property agreements.',
    },
    intro: {
      uk: 'Ми розробляємо ліцензійні договори, угоди про передачу прав та конфіденційність. Наша мета — надійні та вигідні угоди, які враховують ваші інтереси й сприяють ефективному управлінню інтелектуальним майном.',
      en: 'We draft licence agreements, assignment agreements and NDAs. Our goal is reliable, favourable agreements that protect your interests and support effective management of your intellectual property.',
    },
    includes: [
      { uk: 'Консультування щодо виду договору, який необхідно укласти', en: 'Advice on the type of agreement to conclude' },
      { uk: 'Підготовка проєкту договору у сфері інтелектуальної власності', en: 'Drafting the intellectual property agreement' },
      { uk: 'Узгодження правок від вашого контрагента', en: 'Negotiating amendments with your counterparty' },
    ],
    price: { uk: 'від 3 000 грн', en: 'from $300' },
    offer: { price: 3000, currency: 'UAH' },
    seoTitle: {
      uk: 'Розробка договорів у сфері інтелектуальної власності — від 3 000 грн',
      en: 'IP Agreements: Licence, Assignment, NDA — Ukraine',
    },
    seoDescription: {
      uk: 'Ліцензійні договори, договори про передачу майнових прав ІВ, NDA. Підготовка та узгодження з контрагентом. Від 3 000 грн. T&M Partners.',
      en: 'Licence agreements, IP assignment agreements and NDAs drafted and negotiated by T&M Boutique Law Firm, Ukraine.',
    },
  },
  {
    slug: 'zakhyst-prav-intelektualnoyi-vlasnosti',
    legacySlug: 'reiestraciya-yuridichnih-osib-1-1-1-1-1',
    group: 'ip',
    practiceId: 'tech-ip',
    title: { uk: 'Захист порушених прав інтелектуальної власності', en: 'Protection of infringed IP rights' },
    short: {
      uk: 'Ефективний захист у сфері інтелектуальної власності та відстоювання ваших інтересів.',
      en: 'Effective protection of your intellectual property rights and interests.',
    },
    intro: {
      uk: 'Ми розуміємо важливість правового захисту вашої інтелектуальної власності й пропонуємо широкий спектр послуг із відстоювання прав інтелектуальної власності в Україні та за кордоном.',
      en: 'We understand how important legal protection of your intellectual property is, and offer a wide range of services to defend IP rights in Ukraine and abroad.',
    },
    includes: [
      { uk: 'Консультація щодо захисту ваших порушених прав та інтересів', en: 'Consultation on protecting your infringed rights and interests' },
      { uk: 'Претензійна робота та переговори', en: 'Cease-and-desist letters and negotiations' },
      { uk: 'Судовий супровід захисту порушених прав', en: 'Court representation' },
      { uk: 'Контроль за виконанням рішення суду', en: 'Monitoring enforcement of the court decision' },
    ],
    price: { uk: 'від 10 000 грн', en: 'from $300' },
    offer: { price: 10000, currency: 'UAH' },
    seoTitle: {
      uk: 'Захист прав інтелектуальної власності та торговельних марок',
      en: 'IP Rights Enforcement in Ukraine — Litigation & Claims',
    },
    seoDescription: {
      uk: 'Захист порушених прав на ТМ, авторських прав та програмний код: претензії, переговори, суд, виконання рішень. Від 10 000 грн. T&M Partners, Львів.',
      en: 'Enforcement of trademark, copyright and software rights: claims, negotiations, litigation and enforcement. T&M Boutique Law Firm.',
    },
  },
  {
    slug: 'gotovi-dokumenty-dlya-biznesu',
    legacySlug: 'gotovi-dokumenti-dlya-biznesu-1',
    group: 'business',
    practiceId: 'business',
    title: { uk: 'Готові документи для бізнесу', en: 'Ready-made business documents' },
    short: {
      uk: 'Готовий пакет документів для бізнесу з можливістю самостійних змін — простіший старт підприємницької діяльності.',
      en: 'A ready-made document package you can adapt yourself — an easier start for your business.',
    },
    intro: {
      uk: 'Оберіть готовий пакет юридичних документів під ваш тип бізнесу. Шаблони підготовлені нашими юристами та легко адаптуються під ваші потреби.',
      en: 'Choose a ready-made package of legal documents for your type of business. The templates are prepared by our lawyers and easy to adapt.',
    },
    includes: [],
    offer: { price: 7600, currency: 'UAH' },
    plans: [
      {
        name: { uk: 'Онлайн-магазин', en: 'Online shop' },
        price: { uk: '$200 / 7 600 грн', en: '$1,000' },
        features: [
          { uk: 'Повідомлення про обробку персональних даних', en: 'Privacy policy (notice)' },
          { uk: 'Договір поставки з постачальниками', en: 'Supply agreement with suppliers' },
          { uk: 'Публічна оферта для користувачів вебсайту', en: 'Website terms of use' },
          { uk: '15-хвилинна ввідна консультація', en: '15-minute introductory consultation' },
        ],
      },
      {
        name: { uk: 'Документи на працівника', en: 'Employment documents' },
        price: { uk: '$300 / 11 400 грн', en: '$1,100' },
        features: [
          { uk: 'Трудовий договір', en: 'Employment contract' },
          { uk: 'Договір про нерозголошення (NDA)', en: 'Non-disclosure agreement (NDA)' },
          { uk: 'Посадова інструкція', en: 'Job description' },
          { uk: 'Заява на прийняття на роботу', en: 'Application for employment' },
          { uk: 'Наказ про прийняття на роботу', en: 'Employment order' },
        ],
      },
      {
        name: { uk: 'Надавачу ІТ-послуг', en: 'IT service provider' },
        price: { uk: '$350 / 13 300 грн', en: '$1,500' },
        features: [
          { uk: 'Договір надання послуг', en: 'Service agreement' },
          { uk: 'Шаблон технічного завдання', en: 'Statement of work template' },
          { uk: 'Договір про нерозголошення (NDA)', en: 'Non-disclosure agreement (NDA)' },
          { uk: 'Шаблон акта приймання-передачі послуг та рахунку', en: 'Acceptance certificate and invoice templates' },
          { uk: '30-хвилинна ввідна онлайн-консультація', en: '30-minute introductory online consultation' },
        ],
      },
    ],
    seoTitle: {
      uk: 'Готові юридичні документи для бізнесу: онлайн-магазин, працівники, ІТ',
      en: 'Ready-Made Legal Document Packages for Business',
    },
    seoDescription: {
      uk: 'Пакети документів від юристів: публічна оферта, політика конфіденційності, трудовий договір, NDA, договір ІТ-послуг. Від 7 600 грн.',
      en: 'Lawyer-made document packages: website terms, privacy policy, employment contract, NDA, IT service agreement. T&M Boutique Law Firm.',
    },
  },
  {
    slug: 'abonentske-obslugovuvannya',
    legacySlug: 'abonentske-obslugovuvannya',
    group: 'business',
    practiceId: 'business',
    title: { uk: 'Абонентське юридичне обслуговування', en: 'Legal subscription services' },
    short: {
      uk: 'Повноцінний юридичний захист бізнесу: постійні експертні консультації та оперативна підтримка.',
      en: 'Complete legal protection for your business: ongoing expert advice and prompt support.',
    },
    intro: {
      uk: 'Забезпечте свій бізнес постійним юридичним супроводом. Оберіть пакет годин, який відповідає масштабу вашої компанії.',
      en: 'Give your business ongoing legal support. Choose the package of hours that fits the scale of your company.',
    },
    includes: [],
    offer: { price: 9500, currency: 'UAH' },
    plans: [
      {
        name: { uk: 'Стартап', en: 'Startup' },
        price: { uk: '$250 / 9 500 грн на місяць', en: '$350 per month' },
        hours: { uk: '8 год. на місяць', en: '8 hours per month' },
        features: [
          { uk: 'Розробка договорів', en: 'Drafting contracts' },
          { uk: 'Перевірка контрагентів', en: 'Due diligence of counterparties' },
          { uk: 'Усні та письмові консультації з правових питань', en: 'Oral and written legal consultations' },
          { uk: 'Розробка трудової документації', en: 'Employment documentation' },
          { uk: 'Правовий супровід укладення договорів', en: 'Legal support in concluding contracts' },
        ],
      },
      {
        name: { uk: 'Бізнес', en: 'Business' },
        price: { uk: '$315 / 12 000 грн на місяць', en: '$400 per month' },
        hours: { uk: '11 год. на місяць', en: '11 hours per month' },
        features: [
          { uk: 'Пакет «Стартап»', en: '“Startup” package' },
          { uk: 'Моніторинг змін у законодавстві', en: 'Monitoring legislative changes' },
          { uk: 'Лекції для працівників за запитом', en: 'Lectures for employees on request' },
          { uk: 'Пріоритетність виконання запитів', en: 'Priority handling of requests' },
          { uk: 'Юридичний аудит кожні 6 місяців', en: 'Legal audit every 6 months' },
          { uk: 'Чат-підтримка з 10:00 до 18:00', en: 'Chat support 10:00–18:00' },
        ],
      },
      {
        name: { uk: 'Конгломерат', en: 'Conglomerate' },
        price: { uk: '$430 / 16 500 грн на місяць', en: '$450 per month' },
        hours: { uk: '15 год. на місяць', en: '15 hours per month' },
        features: [
          { uk: 'Пакет «Бізнес»', en: '“Business” package' },
          { uk: 'Правовий супровід реєстрації торговельної марки', en: 'Legal support for trademark registration' },
          { uk: 'Виїзди під час податкових та інших перевірок', en: 'On-site presence during tax and other inspections' },
          { uk: 'Чат-підтримка з 7:00 до 22:00', en: 'Chat support 7:00–22:00' },
        ],
      },
    ],
    seoTitle: {
      uk: 'Абонентське юридичне обслуговування бізнесу — від 9 500 грн/міс',
      en: 'Outsourced Legal Support Subscription for Business',
    },
    seoDescription: {
      uk: 'Юрист для бізнесу на аутсорсі: договори, перевірка контрагентів, консультації, супровід перевірок. Пакети від 8 годин на місяць. T&M Partners, Львів.',
      en: 'Outsourced in-house lawyer for your business: contracts, due diligence, consultations, inspections support. Packages from 8 hours a month.',
    },
  },
  {
    slug: 'podatkove-konsultuvannya',
    legacySlug: 'podatkove-konsultuvannya',
    group: 'business',
    practiceId: 'tax-customs',
    title: { uk: 'Податкове консультування', en: 'Tax consulting' },
    short: {
      uk: 'Оптимізуйте податкові стратегії з нашим податковим консультуванням.',
      en: 'Optimise your tax strategy with our tax consulting.',
    },
    intro: {
      uk: 'Ми пропонуємо комплексні послуги з податкового консультування як в Україні, так і за кордоном.',
      en: 'We offer comprehensive tax consulting services both in Ukraine and abroad.',
    },
    includes: [
      { uk: 'Податкове планування', en: 'Tax planning' },
      { uk: 'Міжнародне оподаткування', en: 'International taxation' },
      { uk: 'Податкова підтримка бізнесу', en: 'Tax support for business' },
      { uk: 'Міжнародні податкові угоди', en: 'International tax treaties' },
      { uk: 'Податковий аудит', en: 'Tax audit' },
    ],
    price: { uk: 'від 3 000 грн', en: 'from $100' },
    offer: { price: 3000, currency: 'UAH' },
    seoTitle: {
      uk: 'Податкове консультування для бізнесу та ФОП — від 3 000 грн',
      en: 'Tax Consulting in Ukraine and Abroad',
    },
    seoDescription: {
      uk: 'Податковий юрист: планування, міжнародне оподаткування, CRS, податкові перевірки та спори. Консультація від 3 000 грн. T&M Partners, Львів.',
      en: 'Tax lawyers in Ukraine: tax planning, international taxation, CRS, tax audits and disputes. T&M Boutique Law Firm, Lviv.',
    },
  },
  {
    slug: 'llc-v-shtati-delaver',
    legacySlug: 'llc-v-shtati-delaver',
    group: 'abroad',
    practiceId: 'business',
    title: { uk: 'Реєстрація LLC у штаті Делавер', en: 'LLC registration in Delaware, USA' },
    short: {
      uk: 'Швидка та надійна реєстрація LLC у штаті Делавер для вашого бізнесу.',
      en: 'Fast and reliable Delaware LLC registration for your business.',
    },
    intro: {
      uk: 'Штат Делавер відомий своєю популярністю серед стартапів, оптимальним податковим законодавством і хорошою репутацією серед інвесторів.',
      en: 'Delaware is known for its popularity among startups, favourable tax laws and good reputation among investors.',
    },
    includes: [
      { uk: 'Консультації та підготовка документів для реєстрації LLC', en: 'Consultations and preparation of documents for LLC registration' },
      { uk: 'Оформлення необхідних юридичних документів та заяв', en: 'Drawing up the required legal documents and applications' },
      { uk: 'Вибір організаційної структури та уникнення подвійного оподаткування', en: 'Choosing the right structure and avoiding double taxation' },
      { uk: 'Отримання податкового номера (EIN) для компанії', en: 'Obtaining a tax number (EIN) for the company' },
      { uk: 'Оплата всіх державних зборів', en: 'Payment of all state fees' },
    ],
    price: { uk: '$700', en: '$700' },
    offer: { price: 700, currency: 'USD' },
    seoTitle: {
      uk: 'Реєстрація LLC у Делавері (США) під ключ — $700',
      en: 'Delaware LLC Registration for Ukrainian Founders — $700',
    },
    seoDescription: {
      uk: 'Відкриємо LLC у штаті Делавер: документи, EIN, державні збори включено. Підходить для стартапів та ІТ. Вартість $700. T&M Partners.',
      en: 'Delaware LLC formation with EIN and all state fees included. Ideal for startups and IT companies. $700, T&M Boutique Law Firm.',
    },
  },
  {
    slug: 'ltd-u-velykij-brytaniyi',
    legacySlug: 'llc-v-shtati-delaver-1',
    group: 'abroad',
    practiceId: 'business',
    title: { uk: 'Реєстрація LTD у Великій Британії', en: 'LTD registration in the United Kingdom' },
    short: {
      uk: 'Ефективна реєстрація LTD у Великій Британії без зайвих турбот.',
      en: 'Efficient UK LTD incorporation without the hassle.',
    },
    intro: {
      uk: 'З нашою підтримкою ви отримаєте гарантований результат і зможете швидко розпочати діяльність на ринку Великої Британії. Допоможемо на кожному етапі: від вибору назви компанії до подання всіх документів до органів реєстрації.',
      en: 'With our support you get a guaranteed result and can quickly start doing business in the UK market. We help at every stage: from choosing the company name to filing all documents with the registrar.',
    },
    includes: [
      { uk: 'Вибір та перевірка назви компанії', en: 'Choosing and checking the company name' },
      { uk: 'Підготовка установчих документів', en: 'Preparation of incorporation documents' },
      { uk: 'Подання документів до Companies House', en: 'Filing with Companies House' },
    ],
    price: { uk: '$600', en: '$600' },
    offer: { price: 600, currency: 'USD' },
    seoTitle: {
      uk: 'Реєстрація компанії LTD у Великій Британії — $600',
      en: 'UK LTD Company Formation — $600',
    },
    seoDescription: {
      uk: 'Відкриття LTD в Англії під ключ: назва, документи, подання до Companies House. Вартість $600. Юристи T&M Partners.',
      en: 'Turnkey UK LTD incorporation: name check, documents and Companies House filing. $600, T&M Boutique Law Firm.',
    },
  },
  {
    slug: 'korporaciya-v-shtati-delaver',
    legacySlug: 'llc-v-shtati-delaver-1-1',
    group: 'abroad',
    practiceId: 'business',
    title: { uk: 'Реєстрація корпорації у штаті Делавер', en: 'Corporation registration in Delaware, USA' },
    short: {
      uk: 'Втільте свої бізнес-амбіції разом із нами! Швидка реєстрація — ключ до успішного майбутнього підприємства.',
      en: 'Make your business ambitions real with us! Fast incorporation is the key to your company’s success.',
    },
    intro: {
      uk: 'Допоможемо швидко та без зайвих складнощів зареєструвати корпорацію (C-Corp) у штаті Делавер — оптимальний варіант для стартапів, що залучають інвестиції.',
      en: 'We help you incorporate a Delaware corporation (C-Corp) quickly and smoothly — the go-to option for startups raising investment.',
    },
    includes: [
      { uk: 'Підготовка та подання реєстраційних документів', en: 'Preparation and filing of registration documents' },
      { uk: 'Підготовка корпоративних документів', en: 'Preparation of corporate documents' },
      { uk: 'Отримання податкового (EIN) та інших ідентифікаційних номерів', en: 'Obtaining a tax ID (EIN) and other identification numbers' },
    ],
    price: { uk: '$1 700', en: '$1,700' },
    offer: { price: 1700, currency: 'USD' },
    seoTitle: {
      uk: 'Реєстрація корпорації (C-Corp) у Делавері — $1 700',
      en: 'Delaware C-Corp Incorporation — $1,700',
    },
    seoDescription: {
      uk: 'Реєстрація C-Corp у Делавері для стартапів: реєстраційні та корпоративні документи, EIN. Вартість $1 700. T&M Partners.',
      en: 'Delaware C-Corp incorporation for startups: filing, corporate documents and EIN. $1,700, T&M Boutique Law Firm.',
    },
  },
];

export const servicesByPractice = (practiceId: string) =>
  services.filter((s) => s.practiceId === practiceId);
