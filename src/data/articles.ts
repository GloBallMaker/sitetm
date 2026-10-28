import type { Bilingual } from '@/data/content';

// A field that may exist only in Ukrainian (articles carried over from the old site were UA-only).
export type Localized = { uk: string; en?: string };

export interface InsightArticle {
  id: string;
  slug: string;
  title: Localized;
  excerpt: Localized;
  category: Bilingual;
  date: string;
  readingTime: number;
  author?: Bilingual;
  // Paragraphs separated by a blank line; "## " starts a heading, "- " a list item.
  content: Localized;
}

export const hasEnglish = (a: InsightArticle) => Boolean(a.title.en && a.content.en);

export const insights: InsightArticle[] = [
  // --- Articles from the previous tmlaw.com.ua blog (URLs /blog/<slug> preserved) ---
  {
    id: 'wise-refund',
    slug: 'povernennya-koshtiv-iz-wise',
    title: { uk: 'Повернення коштів із WISE' },
    excerpt: {
      uk: 'Повернення коштів із платіжної системи WISE, якщо сталася помилка у транзакції: реальна справа нашого клієнта.',
    },
    category: { uk: 'Судова практика', en: 'Case study' },
    date: '2024-01-23',
    readingTime: 2,
    author: { uk: 'Олег Скібяк', en: 'Oleh Skibiak' },
    content: {
      uk: `Уявіть ситуацію, коли ваші кошти втрачаються в електронному лабіринті та спілкуванні з платіжною системою. У 2022 році наш клієнт надіслав суму коштів через Wise, але невірно вказав реквізити. Це призвело до зняття грошей з його рахунку, але отримувач не отримав платіж.

Більше року спроби зв'язатися з підтримкою Wise не мали успіху. Все змінилося, коли клієнт звернувся до нашої команди в АО «Танасишин, Михалевський і Партнери». Наші юристи надіслали адвокатські запити та скарги до фінансових установ, які брали участь у цій транзакції, включаючи Wise Payments Ltd., J.P. Morgan, Citibank N.A. та Banking Circle Denmark.

Результат? Banking Circle Denmark ініціював повернення коштів, і менше ніж за місяць наш клієнт отримав свої кошти назад. Ця ситуація показує, що навіть у складних ситуаціях професійні юристи можуть допомогти вирішити проблему і повернути ваші кошти. Звертайтеся до нас, і ми будемо раді допомогти!`,
    },
  },
  {
    id: 'crs-exchange',
    slug: 'obmin-podatkovoyu-informaciyeyu-mizh-ukrayinoyu-ta-svitom',
    title: { uk: 'Обмін податковою інформацією між Україною та світом' },
    excerpt: {
      uk: 'Що означає запровадження CRS для українців із закордонними рахунками, які дані передаються податковій і чи стосується це Wise, Revolut та PayPal.',
    },
    category: { uk: 'Податки', en: 'Tax' },
    date: '2023-12-14',
    readingTime: 5,
    author: { uk: 'Софія Калитовська', en: 'Sofiia Kalytovska' },
    content: {
      uk: `28 квітня 2023 року набрав чинності Закон України «Про внесення змін до Податкового кодексу України та інших законодавчих актів України щодо імплементації міжнародного стандарту автоматичного обміну інформацією про фінансові рахунки», а 1 липня 2023 року розпочався перший звітний період для українських банків та фінансових установ.

Міжнародний стандарт звітності (CRS) розроблений для боротьби з несплатою податків власниками закордонних (зокрема, офшорних) рахунків шляхом обміну інформацією про рахунки, відкриті громадянами однієї країни в інших країнах.

Наразі CRS імплементований у 121 країні світу. Поза цим списком залишаються, зокрема: Алжир, Вірменія, Білорусь, Боснія і Герцеговина, Єгипет, Монголія, Північна Македонія, Парагвай, Філіппіни, Сербія, Узбекистан, В'єтнам, США та низка інших держав. У США діє власний механізм обміну податковою інформацією.

За загальним правилом усі отримані доходи податкового резидента України мають оподатковуватися в Україні. Якщо ви отримуєте X виплату на український банківський рахунок, Y — на Wise і K — на естонський банківський рахунок, ваше податкове зобовʼязання розраховується так: (X + Y + K) × ставка податку в Україні.

Раніше українська податкова не мала доступу до інформації про закордонні рахунки українців, а тому чимало людей декларували лише ті доходи, які отримували на українські рахунки.

## Які рахунки є підзвітними та потрапляють під обмін інформацією?

За загальним правилом — будь-який рахунок нерезидента, відкритий у банку країни іншої, ніж країна його резидентства. Наприклад, рахунок громадянина України в банку Німеччини, рахунок громадянина Франції в Україні тощо.

У звʼязку з воєнним станом податкова до моменту його закінчення не використовуватиме отриману інформацію для донарахування податкових зобовʼязань, якщо залишок на рахунку станом на 31 грудня року, в якому закінчується воєнний стан, не перевищує еквівалент 250 000 доларів США.

Для компаній порогова сума для проведення перевірки банком — 250 000 доларів США станом на 31 грудня звітного року. Це правило не стосується пасивних компаній (понад 50% обороту — пасивні доходи).

## Як відбувається обмін інформацією з країнами, що імплементували CRS?

Іноземний банк, у якому громадянин України має відкритий рахунок, передає інформацію про цей рахунок податковому органу своєї країни. Податковий орган зарубіжної країни передає отриману інформацію українській податковій.

## Яка саме інформація передається?

Для фізичної особи:

- імʼя;
- номер рахунку;
- адреса;
- країна резидентства (Україна);
- ідентифікаційний податковий номер;
- дата і місце народження;
- залишок на рахунку станом на кінець звітного року (31 грудня).

Для юридичної особи:

- назва;
- номер рахунку;
- адреса реєстрації;
- ідентифікаційний номер;
- країна резидентства (реєстрації);
- залишок на рахунку станом на кінець звітного року (31 грудня);
- дані контролюючої особи (директора/засновника) — ті самі, що й для рахунку фізичної особи.

## Що українська податкова може зробити з отриманою інформацією?

Визначити суму податкових зобовʼязань, тобто донарахувати податки на залишок, який міститься на відкритому закордонному рахунку.

## Чи стосується обмін інформацією рахунків, відкритих не в банках?

Так. Такі платіжні системи, як Revolut, Paysera, Wise, PayPal, Xoom, Payeer (не Payoneer), Skrill, Opayo, Braintree, Stripe та інші, також зобовʼязані повідомляти інформацію про рахунки іноземців, які в них відкриті.`,
    },
  },
  {
    id: 'tax-invoice-refusal',
    slug: 'vidmova-u-reyestraciyi-podatkovih-nakladnih',
    title: { uk: 'Відмова у реєстрації податкових накладних' },
    excerpt: {
      uk: 'Чому відмовляють у реєстрації податкової накладної і як діяти: адміністративне та судове оскарження, строки, позовні вимоги.',
    },
    category: { uk: 'Податки', en: 'Tax' },
    date: '2023-12-14',
    readingTime: 4,
    author: { uk: 'Анастасія Коломійчук', en: 'Anastasiia Kolomiichuk' },
    content: {
      uk: `Особа за фактом здійснення господарської операції зобов'язана направити до контролюючого органу ДПС податкову накладну. Проте органи ДПС досить часто відмовляють у реєстрації податкових накладних. Чому так відбувається і як діяти в такій ситуації?

## Як відбувається реєстрація та зупинення ПН

- ПН направляється на реєстрацію до Єдиного реєстру податкових накладних (ЄРПН).
- Комісія регіонального рівня приймає рішення про реєстрацію або відмову в реєстрації податкової накладної / розрахунку коригування.
- Реєстрація ПН зупиняється з різних причин, найчастіше: «відповідно до пункту 201.16 статті 201 ПК України, коди УКТЗЕД/ДКПП товару/послуг відсутні в таблиці даних платника податку на додану вартість…»
- Платник податку подає повідомлення про надання пояснень щодо підтвердження інформації, зазначеної в податковій накладній.
- Комісія регіонального рівня протягом 5 робочих днів або приймає рішення про реєстрацію ПН, або направляє повідомлення про необхідність надання додаткових пояснень чи документів, або приймає рішення про відмову в реєстрації.
- Платник податку має право подати додаткові пояснення та копії документів на підтвердження інформації, зазначеної в податковій накладній.
- За результатами їх розгляду комісія протягом 5 робочих днів приймає рішення про реєстрацію або відмову в реєстрації.

## Подальші дії

Рішення можна оскаржити в адміністративному порядку, надіславши скаргу до ДПС через ЄРПН. ДПС або задовольняє скаргу, або приймає рішення про відмову в її задоволенні. У разі відмови платник податку має право на оскарження в судовому порядку шляхом подання позову.

Важливо! Звертатися до суду можна одразу після рішення про відмову в реєстрації ПН — без попереднього адміністративного оскарження. Строк звернення до суду становить 6 місяців, і 3 місяці — якщо перед зверненням до суду було подано скаргу.

## Позовні вимоги

- Визнати рішення про відмову в реєстрації ПН протиправним та скасувати його.
- Зобов'язати ДПС зареєструвати ПН.
- Стягнути з ДПС сплачений судовий збір.

У разі ухвалення судом задовільного рішення податкові накладні реєструються датою їх подання. Зазвичай ДПС подає апеляційні скарги, проте за загальним правилом такі скарги повертаються у зв'язку з несплатою судового збору.

Пам'ятайте: нехтувати блокуванням ПН не варто, адже в майбутньому це може призвести до віднесення вас до ризикових платників ПДВ, що унеможливить використання податкового кредиту вашими контрагентами.`,
    },
  },
  {
    id: 'tax-audit-reasons',
    slug: 'tax-audit-reasons',
    title: { uk: 'Причини збільшення кількості податкових перевірок' },
    excerpt: {
      uk: 'Чому кількість податкових перевірок збільшилась? Наш юрист Назар Шестопалов знайшов відповідь: топ-3 причини, чому податкова може завітати саме до вас.',
    },
    category: { uk: 'Податки', en: 'Tax' },
    date: '2023-12-04',
    readingTime: 3,
    author: { uk: 'Назар Шестопалов', en: 'Nazar Shestopalov' },
    content: {
      uk: `На зв'язку команда АО «Танасишин, Михалевський і Партнери». Якщо ви читаєте цю статтю, значить податкова вже під дверима вашого офісу. Жартуємо… Чи все ж ні?

Останнім часом соцмережі тільки про те й говорять, що Верховна Рада відновлює обов'язок сплати податків та — увага — проведення податкових перевірок. Однак не всі перевірки і не для всіх підприємців повертаються. Нижче — топ-3 причини, чому податкова може завітати саме до вас.

## 1. Продаєте товари і не видаєте чеків (не використовуєте РРО/ПРРО)

З 1 жовтня 2023 року наявність РРО (ПРРО) стала обов'язковою для більшості підприємців. Це нововведення дало підставу податківцям приходити до вас і перевіряти наявність РРО (ПРРО) та правильність його застосування. Тому забудьте фразу «Вам чек давати чи ні?», бо наступним покупцем може стати податковий інспектор під прикриттям.

P.S. Зберігайте номер екстреної юридичної допомоги при податкових перевірках: +38 (068) 100 99 10.

## 2. Не подаєте податкову звітність або подаєте її із «низькими показниками»

До 1 серпня 2023 року ФОП 1–2 груп могли не сплачувати єдиний податок, ФОП 3-ї групи мали пільгову ставку 2%, штрафи та пеня за податкові порушення не застосовувались. Усе це наштовхувало підприємців на певні «хитрощі» з поданням звітності: нульова звітність, заниження доходу, приймання коштів на особисту картку тощо.

Наголошуємо: пільги ≠ відсутність моніторингу. Кожна неправильна цифра — потенційне запрошення податкової у ваш офіс.

## 3. Виробляєте або продаєте підакцизні товари чи працюєте у сфері азартних ігор

Підприємці, які мають хоча б якесь відношення до тютюну, алкоголю чи пального, автоматично потрапляють під нагляд податкової. Причина — великі обороти, обов'язок сплачувати акцизний податок та отримувати ліцензії на здійснення діяльності.`,
    },
  },

  // --- Articles written for the new site ---
  {
    id: 'tm-registration',
    slug: 'trademark-registration-guide',
    title: {
      uk: 'Захистіть свій бізнес: реєстрація торговельної марки та програмного коду',
      en: 'Protect your business: trademark and software code registration',
    },
    excerpt: {
      uk: 'Гарантуйте безпеку своїх ідей. Реєстрація торговельної марки та програмного коду — ключовий крок до захисту бренду та технологій від копіювання.',
      en: 'Secure your ideas. Registering a trademark and software code is a key step in protecting your brand and technology from copying.',
    },
    category: { uk: 'Інтелектуальна власність', en: 'Intellectual Property' },
    date: '2024-11-15',
    readingTime: 5,
    content: {
      uk: 'У сучасному бізнес-середовищі інтелектуальна власність стає одним із найцінніших активів компанії. Реєстрація торговельної марки забезпечує правовий захист вашого бренду, а реєстрація програмного коду захищає ваші технологічні рішення від несанкціонованого використання.\n\nПроцес реєстрації торговельної марки в Україні включає подання заявки до Укрпатенту, перевірку на унікальність, публікацію та видачу свідоцтва. Важливо правильно визначити класи товарів та послуг за МКТУ, щоб забезпечити максимальний захист.\n\nЩодо програмного коду, в Україні можна захистити його як об\'єкт авторського права. Це дає можливість підтвердити авторство та дату створення, що особливо важливо для IT-компаній та стартапів.\n\nРекомендуємо розпочати процес захисту інтелектуальної власності якнайшвидше, оскільки пріоритет визначається за датою подання заявки. Професійний юридичний супровід на цьому етапі дозволяє уникнути помилок, які можуть коштувати часу та коштів у майбутньому.',
      en: 'In today\'s business environment, intellectual property is becoming one of a company\'s most valuable assets. Trademark registration provides legal protection for your brand, while software code registration protects your technological solutions from unauthorized use.\n\nThe trademark registration process in Ukraine involves filing an application with Ukrpatent, checking for uniqueness, publication, and issuing a certificate. It\'s important to correctly identify the classes of goods and services under the Nice Classification to ensure maximum protection.\n\nFor software code, Ukraine allows protection as an object of copyright. This enables you to confirm authorship and creation date, which is especially important for IT companies and startups.\n\nWe recommend starting the intellectual property protection process as soon as possible, since priority is determined by the filing date. Professional legal support at this stage helps avoid mistakes that could cost time and money in the future.',
    },
  },
  {
    id: 'company-formation',
    slug: 'company-formation-ukraine',
    title: {
      uk: 'Реєстрація юридичних осіб в Україні: що потрібно знати',
      en: 'Company formation in Ukraine: what you need to know',
    },
    excerpt: {
      uk: 'Швидка та професійна реєстрація ТОВ, ФОП та громадських організацій в Україні з повною юридичною підтримкою. Огляд процесу та ключових моментів.',
      en: 'Fast and professional registration of LLCs, sole proprietorships, and NGOs in Ukraine with full legal support. An overview of the process and key points.',
    },
    category: { uk: 'Корпоративне право', en: 'Corporate Law' },
    date: '2024-10-20',
    readingTime: 7,
    content: {
      uk: 'Реєстрація юридичної особи в Україні — це перший крок до ведення легального бізнесу. Найпоширеніші організаційно-правові форми — Товариство з обмеженою відповідальністю (ТОВ) та Фізична особа-підприємець (ФОП).\n\nДля реєстрації ТОВ необхідно: визначити склад засновників, розмір статутного капіталу, обрати КВЕДи, підготувати статут та подати документи державному реєстратору. Процес зазвичай займає від 3 до 5 робочих днів.\n\nФОП реєструється швидше і простіше, що робить її популярною для малого бізнесу та індивідуальних підприємців. Однак варто враховувати, що ФОП несе відповідальність усім своїм майном.\n\nТакож ми надаємо супровід у реєстрації громадських організацій та благодійних фондів, які мають свої особливості та вимоги до установчих документів.\n\nПрофесійний юридичний супровід на етапі реєстрації дозволяє уникнути типових помилок: неправильного вибору КВЕДів, неадекватного статуту, проблем з податковою обліковою політикою.',
      en: 'Registering a legal entity in Ukraine is the first step toward running a legitimate business. The most common legal forms are the Limited Liability Company (LLC) and the Sole Proprietorship (FOP).\n\nTo register an LLC, you need to: determine the founders, share capital amount, select economic activity codes (KVED), prepare the charter, and submit documents to the state registrar. The process typically takes 3 to 5 business days.\n\nA sole proprietorship registers faster and simpler, making it popular for small businesses and individual entrepreneurs. However, it\'s important to note that a sole proprietor is liable with all their personal assets.\n\nWe also provide support for registering NGOs and charitable foundations, which have their own specific requirements for founding documents.\n\nProfessional legal support at the registration stage helps avoid common mistakes: incorrect KVED selection, inadequate charter provisions, and issues with tax accounting policies.',
    },
  },
  {
    id: 'customs-disputes',
    slug: 'customs-disputes-strategy',
    title: {
      uk: 'Митні спори: стратегія захисту інтересів бізнесу',
      en: 'Customs disputes: a strategy for protecting business interests',
    },
    excerpt: {
      uk: 'Митні спори вимагають глибокого розуміння законодавства та практичного досвіду. Розглядаємо ключові аспекти ведення митних спорів в Україні.',
      en: 'Customs disputes require deep understanding of legislation and practical experience. We examine key aspects of handling customs disputes in Ukraine.',
    },
    category: { uk: 'Митниця та податки', en: 'Customs & Tax' },
    date: '2024-09-10',
    readingTime: 6,
    content: {
      uk: 'Митні спори — одна з найскладніших категорій юридичних проваджень, оскільки вони вимагають одночасного розуміння митного, податкового та адміністративного законодавства.\n\nНайпоширеніші причини митних спорів: неправильна класифікація товарів за ТН ЗЕД, визначення митної вартості, застосування пільг та квот, а також порушення процедур митного контролю.\n\nЕфективна стратегія захисту починається з ретельного аналізу обставин справи. Важливо вчасно оскаржити рішення митного органу, дотримуючись строків, передбачених законом.\n\nНаш досвід ведення митних спорів показує, що успіх залежить від якості підготовки документальної бази, глибини правового аналізу та вміння презентувати аргументи в судовому засіданні.\n\nРекомендуємо бізнесу проводити превентивний аудит митних операцій, щоб виявити потенційні ризики до того, як вони переростуть у спір.',
      en: 'Customs disputes are one of the most complex categories of legal proceedings, as they require simultaneous understanding of customs, tax, and administrative law.\n\nThe most common causes of customs disputes: incorrect classification of goods under the HS code, determination of customs value, application of benefits and quotas, and violations of customs control procedures.\n\nAn effective defense strategy begins with a thorough analysis of the case circumstances. It\'s crucial to timely appeal the customs authority\'s decision, complying with statutory deadlines.\n\nOur experience in handling customs disputes shows that success depends on the quality of document preparation, depth of legal analysis, and the ability to present arguments in court.\n\nWe recommend that businesses conduct a preventive audit of customs operations to identify potential risks before they escalate into a dispute.',
    },
  },
  {
    id: 'startup-legal',
    slug: 'startup-legal-foundation',
    title: {
      uk: 'Юридичний фундамент для стартапу: що потрібно знати засновнику',
      en: 'Legal foundation for a startup: what a founder needs to know',
    },
    excerpt: {
      uk: 'Ми розуміємо унікальні виклики, з якими стикаються стартапи в сфері інформаційних технологій. Огляд ключових юридичних аспектів.',
      en: 'We understand the unique challenges faced by IT startups. An overview of key legal aspects for founders.',
    },
    category: { uk: 'Технології та IT', en: 'Technology & IT' },
    date: '2024-08-05',
    readingTime: 8,
    content: {
      uk: 'Стартапи в сфері інформаційних технологій стикаються з унікальними юридичними викликами з першого дня існування. Правильний юридичний фундамент може визначити успіх або невдачу проекту.\n\nКлючові юридичні аспекти для стартапу:\n\n1. Вибір організаційно-правової форми та реєстрація компанії.\n2. Розподіл часток між засновниками та засновницькі договори.\n3. Захист інтелектуальної власності — патенти, торговельні марки, авторське право на програмний код.\n4. Договори з працівниками та підрядниками, включаючи положення про конфіденційність та неконкуренцію.\n5. Правові аспекти залучення інвестицій — term sheets, договори про конвертовані позики.\n\nПрофесійна юридична підтримка на ранніх етапах дозволяє уникнути конфліктів між засновниками, захистити інтелектуальну власність та створити надійну основу для залучення інвестицій.',
      en: 'IT startups face unique legal challenges from day one. A proper legal foundation can determine a project\'s success or failure.\n\nKey legal aspects for a startup:\n\n1. Choosing the legal form and registering the company.\n2. Distribution of shares among founders and founders\' agreements.\n3. Intellectual property protection — patents, trademarks, software code copyright.\n4. Employment and contractor agreements, including confidentiality and non-compete clauses.\n5. Legal aspects of fundraising — term sheets, convertible loan agreements.\n\nProfessional legal support at early stages helps avoid conflicts between founders, protect intellectual property, and create a solid foundation for attracting investment.',
    },
  },
];

export const loc = (field: Localized, lang: 'uk' | 'en') => field[lang] ?? field.uk;

export const sortedInsights = [...insights].sort((a, b) => b.date.localeCompare(a.date));

// Articles to feature for a language: English visitors only get articles that have an English version.
export const featuredInsights = (lang: 'uk' | 'en', count: number) =>
  sortedInsights.filter((a) => lang === 'uk' || hasEnglish(a)).slice(0, count);
