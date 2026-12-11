// Translations for the three site languages: kk (Kazakh), ru (Russian), en (English).
const TRANSLATIONS = {
  kk: {
    nav: { about: "Мен туралы", interests: "Қызығушылықтар", projects: "Жобалар", contact: "Байланыс" },
    hero: {
      kicker: "Жеке сайт",
      lead: "Сәлем! Мен ҚБТУ-де (Алматы) Ақпараттық жүйелер мамандығының 3-курс студентімін. Бұл жерде мен туралы, қызығушылықтарым мен жобаларым туралы білесіз.",
      cta: "Танысайық",
      photoAlt: "Анзара Нұрбектің суреті",
      caption: "Бұл — мен"
    },
    about: {
      title: "Мен туралы",
      photoAlt: "Балалық шақтағы суретім",
      caption: "Ауылдан бастау",
      s1: { t: "Бастау", p: "Алматы облысындағы шағын ауылда өстім." },
      s2: { t: "Қазір", p: "ҚБТУ, Ақпараттық жүйелер мамандығы, 3-курс. Бағдарламалау, деректер базалары, UML және бизнес негіздерін оқып жатырмын." },
      s3: { t: "Оқу мен жұмыс", p: "Оқумен қатар жұмыс істеймін. Бұл маған уақытты дұрыс жоспарлауды үйретеді." },
      s4: { t: "Келесі қадам", p: "Шетелде оқып, ары қарай дамығым келеді." }
    },
    interests: {
      title: "Қызығушылықтар",
      films: { t: "Фильмдер мен сериалдар", p: "Жақсы оқиға мен кейіпкерлерді жақсы көремін. Фильмдер маған басқа өмірлерді көруге мүмкіндік береді." },
      music: { t: "Музыка", p: "Құлағым музыкаға жақсы деп ойлаймын, музыкамен айналысып көргім келеді." },
      style: { t: "Стиль", p: "Сән мен стильге қызығамын, образ құрастыруды ұнатамын." },
      travel: { t: "Саяхат", p: "Басқа елдердің салт-дәстүрін, мәдениетін жақыннан көргім келеді." }
    },
    projects: {
      title: "Жобалар",
      p1: { tag: "Командалық жоба · BIS", t: "Volunteer Platform", p: "Еріктілер мен ұйымдарды байланыстыратын платформа. Семестрлік командалық жоба." },
      p2: { tag: "SIS 06 · Software Engineering", t: "EventSeat", p: "Іс-шараға тіркелу жүйесі екі тәсілмен жасалды: HTML/JavaScript коды және Google Forms/Sheets (low-code). Екі тәсіл салыстырылды." },
      p3: { tag: "Зертхана · UML", t: "Smart Campus", p: "Ақылды кампус жүйесінің UML диаграммалары, PlantUML-да жазылған." },
      p4: { tag: "Presentation Skills", t: "FoodRescue KZ", p: "Тамақ қалдықтарын азайтуға арналған идеяның бизнес-жоспары мен презентациясы." },
      p5: { tag: "TSIS 01", t: "Осы сайт", p: "Үш тілді (KZ / RU / EN) жеке сайт: HTML, CSS, JavaScript, қараңғы тақырып, телефонға бейімделген." }
    },
    contact: { title: "Байланыс", text: "Менің жобаларымды GitHub-тан көре аласыз." },
    footer: "Ақпараттық жүйелер, ҚБТУ"
  },
  ru: {
    nav: { about: "Обо мне", interests: "Интересы", projects: "Проекты", contact: "Контакты" },
    hero: {
      kicker: "Личный сайт",
      lead: "Привет! Я студентка 3 курса специальности «Информационные системы» в КБТУ (Алматы). Здесь вы узнаете обо мне, моих интересах и проектах.",
      cta: "Познакомимся",
      photoAlt: "Фото Анзары Нурбек",
      caption: "Это я"
    },
    about: {
      title: "Обо мне",
      photoAlt: "Моё детское фото",
      caption: "Всё началось в ауле",
      s1: { t: "Начало", p: "Я выросла в небольшом ауле Алматинской области." },
      s2: { t: "Сейчас", p: "КБТУ, «Информационные системы», 3 курс. Изучаю программирование, базы данных, UML и основы бизнеса." },
      s3: { t: "Учёба и работа", p: "Совмещаю учёбу с работой. Это учит меня правильно планировать время." },
      s4: { t: "Дальше", p: "Хочу учиться за границей и продолжать развиваться." }
    },
    interests: {
      title: "Интересы",
      films: { t: "Фильмы и сериалы", p: "Люблю хорошие истории и сильных персонажей. Фильмы позволяют увидеть другие жизни." },
      music: { t: "Музыка", p: "Думаю, что у меня хороший слух, и хочу попробовать себя в музыке." },
      style: { t: "Стиль", p: "Интересуюсь модой и стилем, люблю собирать образы." },
      travel: { t: "Путешествия", p: "Хочу вблизи увидеть традиции и культуру других стран." }
    },
    projects: {
      title: "Проекты",
      p1: { tag: "Командный проект · BIS", t: "Volunteer Platform", p: "Платформа, которая связывает волонтёров и организации. Командный семестровый проект." },
      p2: { tag: "SIS 06 · Software Engineering", t: "EventSeat", p: "Система регистрации на мероприятие, сделанная двумя способами: код на HTML/JavaScript и Google Forms/Sheets (low-code). Подходы сравнены." },
      p3: { tag: "Лабораторная · UML", t: "Smart Campus", p: "UML-диаграммы системы «умного кампуса», написанные в PlantUML." },
      p4: { tag: "Presentation Skills", t: "FoodRescue KZ", p: "Бизнес-план и презентация идеи по сокращению пищевых отходов." },
      p5: { tag: "TSIS 01", t: "Этот сайт", p: "Трёхъязычный (KZ / RU / EN) личный сайт: HTML, CSS, JavaScript, тёмная тема, адаптация под телефон." }
    },
    contact: { title: "Контакты", text: "Мои проекты можно посмотреть на GitHub." },
    footer: "Информационные системы, КБТУ"
  },
  en: {
    nav: { about: "About", interests: "Interests", projects: "Projects", contact: "Contact" },
    hero: {
      kicker: "Personal website",
      lead: "Hi! I'm a third-year Information Systems student at KBTU in Almaty. Here you can learn about me, my interests and my projects.",
      cta: "Let's meet",
      photoAlt: "Photo of Anzara Nurbek",
      caption: "This is me"
    },
    about: {
      title: "About me",
      photoAlt: "My childhood photo",
      caption: "It started in a village",
      s1: { t: "The start", p: "I grew up in a small village in Almaty Region." },
      s2: { t: "Now", p: "KBTU, Information Systems, 3rd year. I study programming, databases, UML and business fundamentals." },
      s3: { t: "Study and work", p: "I combine my studies with a job. It teaches me to plan my time well." },
      s4: { t: "Next", p: "I want to study abroad and keep growing." }
    },
    interests: {
      title: "Interests",
      films: { t: "Films and TV shows", p: "I love good stories and strong characters. Films let me see other lives." },
      music: { t: "Music", p: "I think I have a good ear, and I want to try making music." },
      style: { t: "Styling", p: "I'm into fashion and style and love putting outfits together." },
      travel: { t: "Travel", p: "I want to see the traditions and culture of other countries up close." }
    },
    projects: {
      title: "Projects",
      p1: { tag: "Team project · BIS", t: "Volunteer Platform", p: "A platform that connects volunteers and organisations. A team semester project." },
      p2: { tag: "SIS 06 · Software Engineering", t: "EventSeat", p: "An event registration system built two ways: HTML/JavaScript code and Google Forms/Sheets (low-code), then compared." },
      p3: { tag: "Lab · UML", t: "Smart Campus", p: "UML diagrams of a smart campus system, written in PlantUML." },
      p4: { tag: "Presentation Skills", t: "FoodRescue KZ", p: "A business plan and pitch for an idea to reduce food waste." },
      p5: { tag: "TSIS 01", t: "This website", p: "A three-language (KZ / RU / EN) personal site: HTML, CSS, JavaScript, dark theme, works on phones." }
    },
    contact: { title: "Contact", text: "You can see my projects on GitHub." },
    footer: "Information Systems, KBTU"
  }
};
