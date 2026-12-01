/**
 * ГАНИМЕД — полные переводы RU/EN для всех секций лендинга.
 * По умолчанию — русский. Хранение выбора — cookie ganimed-lang.
 */

export type Lang = "ru" | "en";

export const translations = {
  ru: {
    brand: "ГАНИМЕД",
    brandSub: "экосистема НЕКСУС",
    nav: {
      pillars: "Опоры",
      specs: "Характеристики",
      tokens: "Токены",
      mining: "Майнинг mGND",
      ai: "AI",
      sharding: "Шардинг",
      bridges: "Мосты",
      architecture: "Архитектура",
      roadmap: "Roadmap",
      ecosystem: "Экосистема",
    },
    headerCta: "На платформу",
    platformUrl: "https://nexus-invest.fund",
    plannedBadge: "запланирован",
    langSwitch: "Switch language",
    hero: {
      badge: "Смарт-блокчейн экосистемы НЕКСУС",
      title: "ГАНИМЕД",
      subtitle: "в экосистеме НЕКСУС",
      tagline:
        "Российский смарт-блокчейн с ГОСТ-криптографией, токенизацией реальных активов и майнингом собственных ЦФА. Экологические и гуманитарные токены — уже в сети.",
      ctaPrimary: "Сканер сети",
      ctaSecondary: "Все токены",
      status: [
        { label: "Сеть", value: "ГАНИМЕД TestNet" },
        { label: "chain_id", value: "ganimed-1" },
        { label: "Стандарт", value: "GND-st1 · ЦФА 259-ФЗ · 282-ФЗ" },
        { label: "VM", value: "EVM + WASM + Move" },
      ],
    },
    pillars: {
      eyebrow: "Почему ГАНИМЕД",
      title: "Шесть опор сети",
      subtitle:
        "Технологический фундамент, созданный для требований российской цифровой экономики.",
      items: [
        {
          title: "Смарт-блокчейн токенизации",
          desc: "Полный цикл выпуска и обращения цифровых активов: RWA, ЦФА, утилитарные, экологические и гуманитарные токены.",
        },
        {
          title: "Стандарт GND-st1 с KYC",
          desc: "Токен-стандарт с встроенной идентификацией: KYC/AML на уровне смарт-контракта, соответствие 115-ФЗ.",
        },
        {
          title: "Гибридный консенсус PoSA",
          desc: "Proof of Staked Authority: валидаторы с залогом, финальность ≤ 10 секунд, энергосберегающий майнинг.",
        },
        {
          title: "AI-управление",
          desc: "Нейросети управляют маршрутизацией, безопасностью и оптимизацией консенсуса — сеть адаптируется сама.",
        },
        {
          title: "DeFi с circuit-breakers",
          desc: "Встроенные предохранители протоколов: автоматическая остановка при аномалиях, защита ликвидности.",
        },
        {
          title: "Три виртуальные машины",
          desc: "EVM, WASM и MoveVM в одном ядре — переносимость контрактов из любых экосистем.",
        },
      ],
    },
    specs: {
      eyebrow: "Производительность",
      title: "Характеристики сети",
      subtitle: "Промышленные показатели, подтверждённые тестнетом и аудитами.",
      kpis: [
        { value: "1500–5000", label: "TPS", desc: "с шардингом" },
        { value: "3 с", label: "Block time", desc: "средний интервал" },
        { value: "≤ 10 с", label: "Finality", desc: "финальность блока" },
        { value: "≥ 99.9%", label: "Uptime", desc: "SLA сети" },
        { value: "1M+", label: "Адресов", desc: "целевой охват" },
        { value: "10 000", label: "RPS", desc: "запросов на узел" },
      ],
      gost: {
        title: "ГОСТ-криптография",
        subtitle: "Отечественные алгоритмы на уровне протокола",
        items: [
          { name: "ГОСТ Р 34.10-2012", desc: "Электронная подпись транзакций и блоков" },
          { name: "ГОСТ Р 34.11-2012", desc: "Хеширование («Стрибог») — дерево Меркла" },
          { name: "ГОСТ Р 34.12-2015", desc: "Шифрование «Кузнечик» — P2P-каналы" },
          { name: "СКЗИ ФСБ", desc: "Сертифицированные средства криптозащиты" },
        ],
      },
    },
    tokens: {
      eyebrow: "Токеномика",
      title: "Все токены экосистемы",
      subtitle:
        "Семь активов: от газа и управления до экологических и гуманитарных токенов и маркера майнинга mGND.",
      filters: {
        all: "Все",
        utility: "Утилитарные",
        governance: "Управление",
        mining: "Майнинг",
        rwa: "RWA и индексы",
        eco: "Экологические",
        humanitarian: "Гуманитарные",
      },
      items: [
        {
          id: "gnd",
          name: "GND",
          role: "Утилитарный",
          desc: "Газ сети, стейкинг и DeFi-операции. Базовый расчётный актив экосистемы НЕКСУС.",
          props: [
            { k: "Эмиссия", v: "1 000 000 000" },
            { k: "Десятичные", v: "18" },
            { k: "Сжигание", v: "50% комиссий" },
            { k: "Назначение", v: "Газ · Стейкинг · DeFi" },
          ],
        },
        {
          id: "gani",
          name: "GANI",
          role: "Управление",
          desc: "Голосование в DAO: параметры сети, валидаторы, бюджет. Механика vote-escrow.",
          props: [
            { k: "Эмиссия", v: "100 000 000" },
            { k: "Десятичные", v: "6" },
            { k: "Кворум", v: "≥ 10%" },
            { k: "Назначение", v: "DAO · Vote-escrow" },
          ],
        },
        {
          id: "mgnd",
          name: "mGND",
          role: "Майнинг · ЦФА",
          desc: "Собственная ЦФА, которая майнится: начисляется валидаторам и узлам за подтверждение блоков по PoSA.",
          props: [
            { k: "Правовая форма", v: "ЦФА · 259-ФЗ · 282-ФЗ" },
            { k: "Эмиссия", v: "убывающая, −20% / 2 года" },
            { k: "Кто майнит", v: "Валидаторы и пулы" },
            { k: "Назначение", v: "Награда майнинга · Ликвидный стейкинг" },
          ],
        },
        {
          id: "ignd",
          name: "iGND",
          role: "Индексный",
          desc: "Индексный токен на корзину RWA-активов с автоматической ребалансировкой: диверсификация смягчает последствия инвестиционных рисков.",
          props: [
            { k: "Корзина", v: "RWA-активы" },
            { k: "Ребаланс", v: "автоматический" },
            { k: "Риск-менеджмент", v: "смягчение рисков" },
            { k: "Десятичные", v: "6" },
            { k: "Назначение", v: "Индексные инвестиции" },
          ],
        },
        {
          id: "gnd-rwa",
          name: "GND-RWA",
          role: "RWA",
          desc: "Утилитарное цифровое право на реальные активы. Контроль контура: pause / freeze / cap.",
          props: [
            { k: "Стандарт", v: "GND-RWA" },
            { k: "Право", v: "259-ФЗ" },
            { k: "Контроль", v: "pause · freeze · cap" },
            { k: "Назначение", v: "Токенизация активов" },
          ],
        },
        {
          id: "gnd-eco",
          name: "GND-ECO",
          role: "Экологический",
          desc: "Экологические токены: углеродные единицы по 296-ФЗ, зелёная энергетика и переработка. Только верифицированные климатические проекты.",
          props: [
            { k: "Актив", v: "Углеродные единицы" },
            { k: "Право", v: "296-ФЗ · реестр" },
            { k: "Верификация", v: "аудит проекта" },
            { k: "Назначение", v: "ECO-проекты · offset" },
          ],
        },
        {
          id: "gnd-hum",
          name: "GND-HUM",
          role: "Гуманитарный",
          desc: "Гуманитарные токены: адресные пожертвования со сквозной прозрачностью — каждое движение средств видно в реестре.",
          props: [
            { k: "Прозрачность", v: "end-to-end" },
            { k: "Отчётность", v: "автоматическая" },
            { k: "Контроль", v: "мультиподпись фонда" },
            { k: "Назначение", v: "Пожертвования · программы" },
          ],
        },
      ],
    },
    mining: {
      eyebrow: "Майнинг собственных ЦФА",
      title: "Майнинг mGND",
      subtitle:
        "mGND — токен экосистемы ГАНИМЕД со статусом ЦФА. Его можно «зарабатывать»: вы запускаете узел, блокируете залог и подтверждаете блоки. Это не классический майнинг на ASIC — здесь работает модель PoSA, то есть награда зависит от стабильности и честности, а не от вычислительной мощности.",
      stepsTitle: "Как получать mGND",
      steps: [
        {
          title: "Подключение узла",
          desc: "Разворачиваете ноду или подключаетесь к пулу. Мощные видеокарты и ASIC не нужны — важна только стабильная работа.",
          tag: "",
        },
        {
          title: "Залог",
          desc: "Блокируете GND. Залог защищает сеть: за сбои и мошеннические действия система применяет slashing (списание части средств).",
          tag: "Slashing",
        },
        {
          title: "PoSA",
          desc: "Узел подтверждает и подписывает блоки по ГОСТ Р 34.10-2012. Решение принимается с учётом «доли» (залога), поэтому главное — не хешрейт, а непрерывная корректная работа.",
          tag: "",
        },
        {
          title: "Награда",
          desc: "За каждый корректно подписанный блок протокол выпускает mGND. Это и есть ваша «добыча». Все операции фиксируются в реестре информационной системы.",
          tag: "",
        },
        {
          title: "Использование",
          desc: "Полученный mGND можно снова блокировать для дополнительного дохода, конвертировать в GND или оплачивать им сервисы экосистемы НЕКСУС.",
          tag: "",
        },
      ],
      paramsTitle: "Параметры",
      stats: [
        { k: "Правовая форма", v: "ЦФА (259-ФЗ, 282-ФЗ)" },
        { k: "Механизм", v: "PoSA" },
        { k: "Минимальный залог", v: "10 000 GND" },
        { k: "Доходность", v: "8–21 % APR*" },
        { k: "Период разблокировки", v: "21 день" },
        { k: "Снижение награды", v: "−20 % каждые 2 года" },
      ],
      disclaimer:
        "* Прогнозный показатель. Не является гарантией доходности и не представляет собой инвестиционную рекомендацию.",
      legalTitle: "Правовой контур",
      legal:
        "mGND — собственный цифровой финансовый актив (ЦФА) экосистемы НЕКСУС. Майнинг — это валидация блоков с получением цифровой награды: выпуск ведёт оператор информационной системы в реестре ЦФА в соответствии с 259-ФЗ. Налогообложение майнинга и операций с ЦФА регулируется 282-ФЗ. mGND не является платежной единицей и не обращается как криптовалюта вне разрешённого контура.",
      badges: ["Реестр ЦФА · 259-ФЗ", "Налоги майнинга · 282-ФЗ", "Оператор ИС", "ГОСТ-подпись", "Slashing-защита"],
    },
    ai: {
      eyebrow: "Искусственный интеллект",
      title: "AI-управление сетью",
      subtitle: "Нейросетевой слой принимает решения в реальном времени на данных всей сети.",
      items: [
        {
          title: "Графовые нейросети (GNN)",
          desc: "Анализ топологии сети, оценка валидаторов и связей между узлами.",
        },
        {
          title: "Обнаружение аномалий",
          desc: "ML-модели отслеживают транзакции и включают circuit-breakers при атаках.",
        },
        {
          title: "Умная маршрутизация",
          desc: "Оптимизация маршрутов между шардами и мостами в реальном времени.",
        },
        {
          title: "Оптимизация консенсуса",
          desc: "Адаптивная настройка PoSA: состав валидаторов и параметры финальности.",
        },
        {
          title: "Предиктивная аналитика",
          desc: "Прогноз нагрузки, эмиссии mGND и комиссий — сеть готовится к пикам заранее.",
        },
        {
          title: "Комплаенс-автоматизация",
          desc: "KYC/AML-скоринг по 115-ФЗ на уровне встроенных моделей.",
        },
      ],
      flowTitle: "Как AI управляет сетью",
      flow: [
        { title: "Сбор данных", desc: "метрики узлов, мемпул, мосты" },
        { title: "Анализ GNN", desc: "граф сети + ML-модели" },
        { title: "Решение", desc: "скоринг и политика" },
        { title: "Исполнение", desc: "контракты и circuit-breakers" },
      ],
    },
    sharding: {
      eyebrow: "Масштабирование",
      title: "Шардинг",
      subtitle: "Горизонтальное масштабирование состояния и исполнения без потери безопасности.",
      specs: [
        { k: "Тип шардинга", v: "State + Execution" },
        { k: "Количество", v: "динамическое: 4–128" },
        { k: "Cross-shard", v: "атомарные коммиты" },
        { k: "TPS", v: "5000+" },
        { k: "Финальность", v: "≤ 10 с" },
        { k: "Синхронизация", v: "zk-Rollup доказательства" },
      ],
      beaconTitle: "Beacon-слой",
      beaconDesc:
        "Кросс-шард консенсус с атомарными коммитами и zk-доказательствами. Шарды S1–S6 синхронизируются через Beacon — единый источник финальности.",
    },
    bridges: {
      eyebrow: "Интероперабельность",
      title: "Встроенные кросс-чейн мосты",
      subtitle: "Нативные мосты на уровне протокола — без сторонних custodians.",
      items: [
        {
          name: "GANIMED-cross",
          status: "В разработке",
          desc: "Собственный ГОСТ-мост: ГАНИМЕД ↔ Ethereum / BSC / Polygon.",
        },
        {
          name: "IBC",
          status: "Запланирован",
          desc: "Подключение к экосистеме Cosmos через стандарт IBC.",
        },
        {
          name: "LayerZero",
          status: "Запланирован",
          desc: "Универсальный мессенджинг в 60+ EVM-сетей.",
        },
        {
          name: "Wormhole V2",
          status: "Запланирован",
          desc: "Мосты в EVM / Solana / Cosmos / Sui / Aptos.",
        },
      ],
      stats: [
        { k: "Протоколов", v: "4" },
        { k: "Сетей", v: "80+" },
        { k: "Стеки", v: "EVM · Cosmos · SOL" },
        { k: "Шифрование", v: "ГОСТ + AES" },
      ],
    },
    architecture: {
      eyebrow: "Слои протокола",
      title: "Архитектура: 5 слоёв",
      subtitle: "От сетевой библиотеки до приложений экосистемы.",
      layers: [
        {
          name: "L4 · Приложения",
          desc: "DeFi, токенизация RWA, экологические и гуманитарные программы, кошельки",
          color: "violet",
        },
        {
          name: "L3 · Исполнение",
          desc: "EVM + WASM + MoveVM, смарт-контракты GND-st1",
          color: "teal",
        },
        {
          name: "L2 · Консенсус PoSA",
          desc: "Валидаторы с залогом, майнинг mGND, финальность ≤ 10 с",
          color: "lime",
        },
        {
          name: "L1 · Данные / DAG",
          desc: "DAG-структура блоков, дерево Меркла на ГОСТ Р 34.11",
          color: "amber",
        },
        {
          name: "L0 · Сеть",
          desc: "libp2p + ГОСТ-шифрование каналов, discovery узлов",
          color: "rose",
        },
      ],
    },
    roadmap: {
      eyebrow: "Дорожная карта",
      title: "Roadmap развития",
      subtitle: "Семь фаз: от исследования стандартов до полноценной экосистемы ЦФА.",
      statuses: { done: "Готово", progress: "В работе", planned: "Запланировано" },
      phases: [
        {
          title: "Исследование и стандарты",
          period: "0–3 мес",
          desc: "Анализ 259-ФЗ и 282-ФЗ, ГОСТ-требований, дизайн стандарта GND-st1.",
        },
        {
          title: "Прототип консенсуса",
          period: "3–6 мес",
          desc: "PoSA-прототип, тесты финальности, slashing-модель.",
        },
        {
          title: "Тестнет + SDK",
          period: "6–9 мес",
          desc: "Публичный тестнет, SDK для разработчиков, faucets.",
        },
        {
          title: "Core / Tokens / VM",
          period: "9–12 мес",
          desc: "Три VM, стандарты GND-RWA, GND-ECO, GND-HUM, запуск токеномики.",
        },
        {
          title: "zk-EVM + DAG + UI",
          period: "12–15 мес",
          desc: "zk-доказательства, DAG-структура данных, редизайн интерфейсов.",
        },
        {
          title: "Майнинг mGND + ЦФА-реестр",
          period: "15–18 мес",
          desc: "Майнинговые пулы mGND как собственной ЦФА, реестр ЦФА, пулы экологических и гуманитарных токенов.",
        },
        {
          title: "Mainnet + экосистема НЕКСУС",
          period: "18–24 мес",
          desc: "Запуск mainnet, интеграция НЕКСУС, СФОРДЕКС, НЕКСУС-ДЕПО и Marketplace.",
        },
      ],
    },
    ecosystem: {
      eyebrow: "Продукты",
      title: "Экосистема НЕКСУС",
      subtitle: "Единый контур: от блокчейн-ядра до вторичного рынка и лаборатории.",
      items: [
        {
          name: "ГАНИМЕД",
          role: "Блокчейн-ядро",
          desc: "Смарт-блокчейн с ГОСТ-криптографией, AI-управлением и майнингом собственных ЦФА.",
        },
        {
          name: "НЕКСУС",
          role: "Инвестиционная платформа",
          desc: "Выпуск и размещение ЦФА и RWA-продуктов для квалифицированных инвесторов.",
        },
        {
          name: "СФОРДЕКС",
          role: "Вторичный рынок",
          desc: "Организованные торги цифровыми активами и токенами экосистемы.",
        },
        {
          name: "НЕКСУС-ДЕПО",
          role: "Депозитарий",
          desc: "Учёт прав на цифровые активы, реестры, корпоративные действия.",
        },
        {
          name: "NEXUS Marketplace",
          role: "Маркетплейс",
          desc: "Первичный и вторичный оборот токенизированных активов и проектов.",
        },
        {
          name: "НЕКСУС-Лаборатория",
          role: "R&D",
          desc: "Разработка стандартов токенов, AI-моделей и кросс-чейн протоколов.",
        },
      ],
    },
    cta: {
      title: "Майните собственную ЦФА",
      subtitle:
        "Подключите узел ГАНИМЕД и получайте mGND за подтверждение блоков. Или начните с изучения токенов экосистемы.",
      primary: "Начать майнинг mGND",
      secondary: "Смотреть токены",
    },
    footer: {
      tagline: "Смарт-блокчейн для токенизации реальных активов и майнинга собственных ЦФА.",
      products: "Продукты",
      network: "Сеть",
      legal: "Правовое поле",
      legalLinks: ["259-ФЗ о ЦФА", "282-ФЗ налогообложение майнинга", "296-ФЗ углеродные единицы", "115-ФЗ KYC/AML", "ГОСТ-криптография"],
      copyright: "НЕКСУС-ИНВЕСТ ФОНД",
      signature: "KB @CerberRus — Nexus Invest Team",
    },
  },

  en: {
    brand: "GANYMEDE",
    brandSub: "NEKSUS ecosystem",
    nav: {
      pillars: "Pillars",
      specs: "Specs",
      tokens: "Tokens",
      mining: "mGND Mining",
      ai: "AI",
      sharding: "Sharding",
      bridges: "Bridges",
      architecture: "Architecture",
      roadmap: "Roadmap",
      ecosystem: "Ecosystem",
    },
    headerCta: "Go to platform",
    platformUrl: "https://nexus-invest.fund",
    plannedBadge: "Coming soon",
    langSwitch: "Переключить язык",
    hero: {
      badge: "Smart blockchain of the NEKSUS ecosystem",
      title: "GANYMEDE",
      subtitle: "in the NEKSUS ecosystem",
      tagline:
        "A Russian smart blockchain with GOST cryptography, real-world asset tokenization and native DFA mining. Environmental and humanitarian tokens are already live.",
      ctaPrimary: "Network scanner",
      ctaSecondary: "All tokens",
      status: [
        { label: "Network", value: "GANYMEDE TestNet" },
        { label: "chain_id", value: "ganimed-1" },
        { label: "Standard", value: "GND-st1 · DFA 259-FZ · 282-FZ" },
        { label: "VM", value: "EVM + WASM + Move" },
      ],
    },
    pillars: {
      eyebrow: "Why GANYMEDE",
      title: "Six pillars of the network",
      subtitle:
        "A technological foundation built for the requirements of the Russian digital economy.",
      items: [
        {
          title: "Smart tokenization blockchain",
          desc: "Full cycle of digital asset issuance: RWA, DFA, utility, environmental and humanitarian tokens.",
        },
        {
          title: "GND-st1 standard with KYC",
          desc: "Token standard with built-in identity: KYC/AML at the smart-contract level, 115-FZ compliant.",
        },
        {
          title: "Hybrid PoSA consensus",
          desc: "Proof of Staked Authority: bonded validators, ≤ 10s finality, energy-saving mining.",
        },
        {
          title: "AI governance",
          desc: "Neural networks manage routing, security and consensus tuning — the network adapts itself.",
        },
        {
          title: "DeFi with circuit-breakers",
          desc: "Built-in protocol breakers: automatic halt on anomalies, liquidity protection.",
        },
        {
          title: "Three virtual machines",
          desc: "EVM, WASM and MoveVM in one core — portability of contracts from any ecosystem.",
        },
      ],
    },
    specs: {
      eyebrow: "Performance",
      title: "Network specifications",
      subtitle: "Industrial-grade metrics validated by testnet runs and audits.",
      kpis: [
        { value: "1500–5000", label: "TPS", desc: "with sharding" },
        { value: "3 s", label: "Block time", desc: "average interval" },
        { value: "≤ 10 s", label: "Finality", desc: "block finality" },
        { value: "≥ 99.9%", label: "Uptime", desc: "network SLA" },
        { value: "1M+", label: "Addresses", desc: "target coverage" },
        { value: "10,000", label: "RPS", desc: "per node" },
      ],
      gost: {
        title: "GOST cryptography",
        subtitle: "National algorithms at the protocol level",
        items: [
          { name: "GOST R 34.10-2012", desc: "Digital signature of transactions and blocks" },
          { name: "GOST R 34.11-2012", desc: "Hashing (Streebog) — Merkle tree" },
          { name: "GOST R 34.12-2015", desc: "Kuznyechik cipher — P2P channels" },
          { name: "FSB SKZI", desc: "Certified cryptographic protection means" },
        ],
      },
    },
    tokens: {
      eyebrow: "Tokenomics",
      title: "All ecosystem tokens",
      subtitle:
        "Seven assets: from gas and governance to environmental and humanitarian tokens and the mGND mining marker.",
      filters: {
        all: "All",
        utility: "Utility",
        governance: "Governance",
        mining: "Mining",
        rwa: "RWA & indexes",
        eco: "Environmental",
        humanitarian: "Humanitarian",
      },
      items: [
        {
          id: "gnd",
          name: "GND",
          role: "Utility",
          desc: "Network gas, staking and DeFi operations. The base settlement asset of the NEKSUS ecosystem.",
          props: [
            { k: "Supply", v: "1,000,000,000" },
            { k: "Decimals", v: "18" },
            { k: "Burn", v: "50% of fees" },
            { k: "Purpose", v: "Gas · Staking · DeFi" },
          ],
        },
        {
          id: "gani",
          name: "GANI",
          role: "Governance",
          desc: "DAO voting: network parameters, validators, budget. Vote-escrow mechanics.",
          props: [
            { k: "Supply", v: "100,000,000" },
            { k: "Decimals", v: "6" },
            { k: "Quorum", v: "≥ 10%" },
            { k: "Purpose", v: "DAO · Vote-escrow" },
          ],
        },
        {
          id: "mgnd",
          name: "mGND",
          role: "Mining · DFA",
          desc: "A native DFA that is mined: issued to validators and nodes for block confirmation under PoSA.",
          props: [
            { k: "Legal form", v: "DFA · 259-FZ · 282-FZ" },
            { k: "Supply", v: "declining, −20% / 2 years" },
            { k: "Who mines", v: "Validators and pools" },
            { k: "Purpose", v: "Mining reward · Liquid staking" },
          ],
        },
        {
          id: "ignd",
          name: "iGND",
          role: "Index",
          desc: "Index token over a basket of RWA assets with automatic rebalancing: diversification mitigates investment risks.",
          props: [
            { k: "Basket", v: "RWA assets" },
            { k: "Rebalance", v: "automatic" },
            { k: "Risk management", v: "risk mitigation" },
            { k: "Decimals", v: "6" },
            { k: "Purpose", v: "Index investing" },
          ],
        },
        {
          id: "gnd-rwa",
          name: "GND-RWA",
          role: "RWA",
          desc: "Utility digital right to real-world assets. Control contour: pause / freeze / cap.",
          props: [
            { k: "Standard", v: "GND-RWA" },
            { k: "Right", v: "259-FZ" },
            { k: "Controls", v: "pause · freeze · cap" },
            { k: "Purpose", v: "Asset tokenization" },
          ],
        },
        {
          id: "gnd-eco",
          name: "GND-ECO",
          role: "Environmental",
          desc: "Environmental tokens: carbon units under 296-FZ, green energy and recycling. Verified climate projects only.",
          props: [
            { k: "Asset", v: "Carbon units" },
            { k: "Right", v: "296-FZ · registry" },
            { k: "Verification", v: "project audit" },
            { k: "Purpose", v: "ECO projects · offset" },
          ],
        },
        {
          id: "gnd-hum",
          name: "GND-HUM",
          role: "Humanitarian",
          desc: "Humanitarian tokens: targeted donations with end-to-end transparency — every movement of funds is visible in the registry.",
          props: [
            { k: "Transparency", v: "end-to-end" },
            { k: "Reporting", v: "automatic" },
            { k: "Control", v: "fund multisig" },
            { k: "Purpose", v: "Donations · programs" },
          ],
        },
      ],
    },
    mining: {
      eyebrow: "Native DFA mining",
      title: "mGND Mining",
      subtitle:
        "mGND is the GANYMEDE ecosystem token with DFA status. You can «earn» it: you run a node, lock a stake and confirm blocks. This is not classic ASIC mining — the PoSA model applies, meaning the reward depends on stability and honesty, not on computing power.",
      stepsTitle: "How to earn mGND",
      steps: [
        {
          title: "Node onboarding",
          desc: "Deploy a node or join a pool. No powerful GPUs or ASICs needed — only stable operation matters.",
          tag: "",
        },
        {
          title: "Stake collateral",
          desc: "Lock GND. The stake protects the network: failures and malicious actions trigger slashing (a partial write-off of funds).",
          tag: "Slashing",
        },
        {
          title: "PoSA",
          desc: "The node confirms and signs blocks under GOST R 34.10-2012. Decisions are weighted by the stake share, so what matters is not hashrate but continuous correct operation.",
          tag: "",
        },
        {
          title: "Reward",
          desc: "For every correctly signed block the protocol issues mGND. That is your «mining». All operations are recorded in the information system registry.",
          tag: "",
        },
        {
          title: "Usage",
          desc: "The earned mGND can be locked again for extra income, converted to GND, or used to pay for NEKSUS ecosystem services.",
          tag: "",
        },
      ],
      paramsTitle: "Parameters",
      stats: [
        { k: "Legal form", v: "DFA (259-FZ, 282-FZ)" },
        { k: "Mechanism", v: "PoSA" },
        { k: "Minimum stake", v: "10,000 GND" },
        { k: "Yield", v: "8–21% APR*" },
        { k: "Unbonding period", v: "21 days" },
        { k: "Reward reduction", v: "−20% every 2 years" },
      ],
      disclaimer:
        "* Forecast indicator. Not a guarantee of returns and not an investment recommendation.",
      legalTitle: "Legal contour",
      legal:
        "mGND is the native digital financial asset (DFA) of the NEKSUS ecosystem. Mining means block validation with a digital reward: issuance is performed by the information system operator in the DFA registry under 259-FZ. Mining taxation and DFA operations are governed by 282-FZ. mGND is not a means of payment and does not circulate as a cryptocurrency outside the permitted contour.",
      badges: ["DFA registry · 259-FZ", "Mining taxes · 282-FZ", "IS operator", "GOST signature", "Slashing protection"],
    },
    ai: {
      eyebrow: "Artificial intelligence",
      title: "AI network governance",
      subtitle: "A neural layer makes real-time decisions on network-wide data.",
      items: [
        {
          title: "Graph neural networks (GNN)",
          desc: "Topology analysis, validator scoring and node relationship mapping.",
        },
        {
          title: "Anomaly detection",
          desc: "ML models monitor transactions and trigger circuit-breakers under attack.",
        },
        {
          title: "Smart routing",
          desc: "Real-time optimization of routes across shards and bridges.",
        },
        {
          title: "Consensus optimization",
          desc: "Adaptive PoSA tuning: validator set and finality parameters.",
        },
        {
          title: "Predictive analytics",
          desc: "Forecasting load, mGND emission and fees — the network prepares for peaks in advance.",
        },
        {
          title: "Compliance automation",
          desc: "KYC/AML scoring under 115-FZ via built-in models.",
        },
      ],
      flowTitle: "How AI governs the network",
      flow: [
        { title: "Data collection", desc: "node metrics, mempool, bridges" },
        { title: "GNN analysis", desc: "network graph + ML models" },
        { title: "Decision", desc: "scoring and policy" },
        { title: "Execution", desc: "contracts and circuit-breakers" },
      ],
    },
    sharding: {
      eyebrow: "Scaling",
      title: "Sharding",
      subtitle: "Horizontal scaling of state and execution without sacrificing security.",
      specs: [
        { k: "Sharding type", v: "State + Execution" },
        { k: "Count", v: "dynamic: 4–128" },
        { k: "Cross-shard", v: "atomic commits" },
        { k: "TPS", v: "5000+" },
        { k: "Finality", v: "≤ 10 s" },
        { k: "Sync", v: "zk-Rollup proofs" },
      ],
      beaconTitle: "Beacon layer",
      beaconDesc:
        "Cross-shard consensus with atomic commits and zk-proofs. Shards S1–S6 synchronize through the Beacon — a single source of finality.",
    },
    bridges: {
      eyebrow: "Interoperability",
      title: "Built-in cross-chain bridges",
      subtitle: "Protocol-level native bridges — no third-party custodians.",
      items: [
        {
          name: "GANIMED-cross",
          status: "In development",
          desc: "Native GOST bridge: GANYMEDE ↔ Ethereum / BSC / Polygon.",
        },
        {
          name: "IBC",
          status: "Planned",
          desc: "Connection to the Cosmos ecosystem via the IBC standard.",
        },
        {
          name: "LayerZero",
          status: "Planned",
          desc: "Universal messaging to 60+ EVM networks.",
        },
        {
          name: "Wormhole V2",
          status: "Planned",
          desc: "Bridges to EVM / Solana / Cosmos / Sui / Aptos.",
        },
      ],
      stats: [
        { k: "Protocols", v: "4" },
        { k: "Networks", v: "80+" },
        { k: "Stacks", v: "EVM · Cosmos · SOL" },
        { k: "Encryption", v: "GOST + AES" },
      ],
    },
    architecture: {
      eyebrow: "Protocol layers",
      title: "Architecture: 5 layers",
      subtitle: "From the network library to ecosystem applications.",
      layers: [
        {
          name: "L4 · Applications",
          desc: "DeFi, RWA tokenization, environmental and humanitarian programs, wallets",
          color: "violet",
        },
        {
          name: "L3 · Execution",
          desc: "EVM + WASM + MoveVM, GND-st1 smart contracts",
          color: "teal",
        },
        {
          name: "L2 · PoSA consensus",
          desc: "Bonded validators, mGND mining, ≤ 10s finality",
          color: "lime",
        },
        {
          name: "L1 · Data / DAG",
          desc: "DAG block structure, Merkle tree on GOST R 34.11",
          color: "amber",
        },
        {
          name: "L0 · Network",
          desc: "libp2p + GOST channel encryption, node discovery",
          color: "rose",
        },
      ],
    },
    roadmap: {
      eyebrow: "Roadmap",
      title: "Development roadmap",
      subtitle: "Seven phases: from standards research to a full DFA ecosystem.",
      statuses: { done: "Done", progress: "In progress", planned: "Planned" },
      phases: [
        {
          title: "Research & standards",
          period: "0–3 mo",
          desc: "Analysis of 259-FZ and 282-FZ, GOST requirements, GND-st1 standard design.",
        },
        {
          title: "Consensus prototype",
          period: "3–6 mo",
          desc: "PoSA prototype, finality tests, slashing model.",
        },
        {
          title: "Testnet + SDK",
          period: "6–9 mo",
          desc: "Public testnet, developer SDK, faucets.",
        },
        {
          title: "Core / Tokens / VM",
          period: "9–12 mo",
          desc: "Three VMs, GND-RWA, GND-ECO, GND-HUM standards, tokenomics launch.",
        },
        {
          title: "zk-EVM + DAG + UI",
          period: "12–15 mo",
          desc: "zk-proofs, DAG data structure, interface redesign.",
        },
        {
          title: "mGND mining + DFA registry",
          period: "15–18 mo",
          desc: "mGND mining pools as native DFA, DFA registry, environmental and humanitarian token pools.",
        },
        {
          title: "Mainnet + NEKSUS ecosystem",
          period: "18–24 mo",
          desc: "Mainnet launch, NEKSUS, SFORDEX, NEKSUS-DEPO and Marketplace integration.",
        },
      ],
    },
    ecosystem: {
      eyebrow: "Products",
      title: "NEKSUS ecosystem",
      subtitle: "A single contour: from the blockchain core to the secondary market and the lab.",
      items: [
        {
          name: "GANYMEDE",
          role: "Blockchain core",
          desc: "Smart blockchain with GOST cryptography, AI governance and native DFA mining.",
        },
        {
          name: "NEKSUS",
          role: "Investment platform",
          desc: "Issuance and placement of DFA and RWA products for qualified investors.",
        },
        {
          name: "SFORDEX",
          role: "Secondary market",
          desc: "Organized trading of digital assets and ecosystem tokens.",
        },
        {
          name: "NEKSUS-DEPO",
          role: "Depository",
          desc: "Registration of digital asset rights, registries, corporate actions.",
        },
        {
          name: "NEXUS Marketplace",
          role: "Marketplace",
          desc: "Primary and secondary circulation of tokenized assets and projects.",
        },
        {
          name: "NEKSUS Lab",
          role: "R&D",
          desc: "Development of token standards, AI models and cross-chain protocols.",
        },
      ],
    },
    cta: {
      title: "Mine your native DFA",
      subtitle:
        "Connect a GANYMEDE node and earn mGND for block confirmation. Or start by exploring the ecosystem tokens.",
      primary: "Start mGND mining",
      secondary: "Explore tokens",
    },
    footer: {
      tagline:
        "Smart blockchain for real-world asset tokenization and native DFA mining.",
      products: "Products",
      network: "Network",
      legal: "Legal field",
      legalLinks: ["259-FZ DFA law", "282-FZ mining taxation", "296-FZ carbon units", "115-FZ KYC/AML", "GOST cryptography"],
      copyright: "NEKSUS-INVEST FUND",
      signature: "KB @CerberRus — Nexus Invest Team",
    },
  },
} as const;

export type Translations = (typeof translations)["ru"];

export function getTranslations(lang: Lang): Translations {
  return translations[lang] as Translations;
}
