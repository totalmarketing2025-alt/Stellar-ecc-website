const STATS_ENDPOINT = "/api/public/stats";
const REFRESH_INTERVAL = 60000;

const translations = {
en:{
navExperience:"Experience",experienceEyebrow:"01 / THE STELLAR EXPERIENCE",navOverview:"Overview",navSecurity:"Our approach",navFeatures:"Features",navGuidance:"Guidance",navDownload:"Download",navContact:"Contact",navPrivacy:"Privacy policy",navDeleteAccount:"Delete account",getApp:"Get the app",
eyebrow:"PRIVATE COMMUNICATION, REIMAGINED",heroTitle:"Your conversations.<br><span>Your space.</span>",heroCopy:"Stellar ECC brings your conversations together in one thoughtful space for everyday connection. Stay close to the people who matter, wherever the day takes you.",exploreApp:"Explore Stellar ECC",discoverSecurity:"Explore our approach",heroMeta:"A more personal way to stay connected.",
communityLabel:"THE STELLAR COMMUNITY",communityTitle:"Built for meaningful connections.",registeredLabel:"REGISTERED ACCOUNTS",statsLoading:"Connecting to public statistics…",statsLive:"Public statistics updated",statsUnavailable:"Statistics temporarily unavailable",
overviewEyebrow:"01 / THE PLATFORM",overviewTitle:'A thoughtful space for<br><span>everyday connection.</span>',overviewCopy:"Created by I-WORKS in North Macedonia, Stellar brings messaging and calls together in a thoughtful space for everyday communication.",overviewNote:"Take a closer look at the experience and ideas behind Stellar.",
securityEyebrow:"02 / THE STELLAR APPROACH",approachTitle:"Connection, with a personal touch.",securityIntro:"Stellar is made for everyday conversations and the moments that bring people closer.",encryptionTitle:"Everyday conversations",encryptionCopy:"A space for everyday conversations with the people who matter.",deviceTitle:"A personal experience",deviceCopy:"Explore Stellar at your own pace and make it your own.",wantedTitle:"Wanted Mode",wantedCopy:"Discover Wanted Mode as part of the wider Stellar experience.",guardTitle:"Stellar GUARD",guardCopy:"Discover Stellar GUARD as part of the Stellar experience.",previewStatus:"A STELLAR FEATURE",wantedNote:"Good communication begins with trust. Explore Stellar at your own pace and make the experience your own.",
featuresEyebrow:"03 / COMMUNICATION",featuresTitle:"Everything you need<br><span>to feel connected.</span>",featuresIntro:"Thoughtful ways to bring your conversations together.",messagingTitle:"Private messaging",messagingCopy:"One-to-one and group conversations.",voiceTitle:"Voice calls",voiceCopy:"Connect with people through voice communication.",videoTitle:"Video calls",videoCopy:"Bring conversations closer with video communication.",protectionTitle:"Make Stellar your own",protectionCopy:"Discover the options available in Stellar.",
guidanceEyebrow:"04 / SECURITY GUIDANCE",guidanceTitle:"A little care goes<br><span>a long way.</span>",guidanceIntro:"Help protect your account and device with these recommended practices.",tipOne:"Keep your account information private.",tipTwo:"Choose settings that suit the way you communicate.",tipThree:"Keep your devices current and in your care.",tipFour:"Share moments with the people you trust.",tipFive:"Stay thoughtful about what you share.",limitsTitle:"A thoughtful approach",limitsCopy:"The best connections begin with choices that feel right for you.",
downloadEyebrow:"05 / GET STARTED",downloadTitle:"Bring Stellar<br><span>into your day.</span>",downloadCopy:"Discover Stellar ECC, developed by I-WORKS.",downloadAndroid:"Download for Android",downloadAndroidRequirement:"Available for Android.",downloadWindows:"Download for Windows",downloadIos:"iOS — coming soon",downloadWindowsNote:"Windows 0.1.8+46 · Group member controls, membership notices, and distinct sender colors.",downloadReleaseGroup:"Stellar ECC 0.1.8+47 adds owner and admin group controls, message and media permissions, slow mode, membership notices, history sync requests, and distinct sender colors.",downloadReleaseLink:"Read Android release notes",downloadNote:"Available for Android devices.",contactEyebrow:"06 / CONTACT",securityTag1:"Everyday connection",securityTag2:"Thoughtful design",securityTag3:"Your choices",contactTitle:"Get in touch.",contactCopy:"Questions, feedback or just want to learn more? We'd be glad to hear from you.",contactGeneral:"General inquiries",contactSupport:"Technical support",contactInfo:"General information",footerTagline:"Connection, made personal.",footerSecurity:"Our approach ↑",rights:"All rights reserved.",footerOrigin:"Developed in North Macedonia"
},
mk:{
navExperience:"Искуство",experienceEyebrow:"01 / ИСКУСТВОТО СО STELLAR",navOverview:"Преглед",navSecurity:"Нашиот пристап",navFeatures:"Функции",navGuidance:"Препораки",navDownload:"Преземање",navContact:"Контакт",navPrivacy:"Приватност",navDeleteAccount:"Избриши сметка",getApp:"Преземи ја апликацијата",
eyebrow:"ПРИВАТНА КОМУНИКАЦИЈА, НОВ ПРИСТАП",heroTitle:"Твоите разговори.<br><span>Твој простор.</span>",heroCopy:"Stellar ECC ги обединува разговорите во осмислен простор за секојдневна комуникација. Биди блиску до луѓето што ти значат, каде и да те однесе денот.",exploreApp:"Истражи го Stellar ECC",discoverSecurity:"Запознај го нашиот пристап",heroMeta:"Остани поврзан на свој начин.",
communityLabel:"ЗАЕДНИЦАТА STELLAR",communityTitle:"Создадена за значајни врски.",registeredLabel:"РЕГИСТРИРАНИ СМЕТКИ",statsLoading:"Поврзување со јавната статистика…",statsLive:"Јавната статистика е ажурирана",statsUnavailable:"Статистиката моментално не е достапна",
overviewEyebrow:"01 / ПЛАТФОРМАТА",overviewTitle:'Осмислен простор за<br><span>секојдневна комуникација.</span>',overviewCopy:"Создаден од I-WORKS во Северна Македонија, Stellar ги обединува пораките и повиците во простор за секојдневна комуникација.",overviewNote:"Погледни поблиску на искуството и идеите зад Stellar.",
securityEyebrow:"02 / ПРИСТАПОТ НА STELLAR",approachTitle:"Поврзување на свој начин.",securityIntro:"Stellar е создаден за секојдневните разговори и моментите што ги зближуваат луѓето.",encryptionTitle:"Разговори во секојдневието",encryptionCopy:"Простор за секојдневни разговори со луѓето што ти значат.",deviceTitle:"Искуство по твоја мерка",deviceCopy:"Истражувај го Stellar со свое темпо и доживеј го на свој начин.",wantedTitle:"Wanted Mode",wantedCopy:"Запознај го Wanted Mode како дел од поширокото Stellar искуство.",guardTitle:"Stellar GUARD",guardCopy:"Запознај го Stellar GUARD како дел од Stellar искуството.",previewStatus:"ДЕЛ ОД STELLAR",wantedNote:"Добрата комуникација почнува со доверба. Истражувај го Stellar со свое темпо и приспособи го искуството на себе.",
featuresEyebrow:"03 / КОМУНИКАЦИЈА",featuresTitle:"Сè што ти треба<br><span>за да останеш поврзан.</span>",featuresIntro:"Осмислени начини за разговорите да ти бидат на едно место.",messagingTitle:"Приватни пораки",messagingCopy:"Разговори еден-на-еден и групни разговори.",voiceTitle:"Гласовни повици",voiceCopy:"Остани поврзан преку гласовна комуникација.",videoTitle:"Видео повици",videoCopy:"Приближи ги разговорите преку видео-комуникација.",protectionTitle:"Stellar по твоја мерка",protectionCopy:"Запознај се со можностите на Stellar.",
guidanceEyebrow:"04 / БЕЗБЕДНОСНИ ПРЕПОРАКИ",guidanceTitle:"Малку внимание<br><span>значи многу.</span>",guidanceIntro:"Заштити ги сметката и уредот со следниве препорачани практики.",tipOne:"Чувај ги податоците за сметката за себе.",tipTwo:"Избери поставки што ти одговараат.",tipThree:"Грижи се за уредите и одржувај ги ажурирани.",tipFour:"Споделувај моменти со луѓето на кои им веруваш.",tipFive:"Размисли што споделуваш.",limitsTitle:"Осмислен пристап",limitsCopy:"Добрите поврзувања почнуваат со избори што ти одговараат.",
downloadEyebrow:"05 / ЗАПОЧНИ",downloadTitle:"Вклучи го Stellar<br><span>во секојдневието.</span>",downloadCopy:"Запознај го Stellar ECC, развиен од I-WORKS.",downloadAndroid:"Преземи за Android",downloadAndroidRequirement:"Достапно за Android.",downloadWindows:"Преземи за Windows",downloadIos:"iOS — наскоро",downloadWindowsNote:"Windows 0.1.8+46 · Управување со членови, известувања за членство и различни бои за испраќачите.",downloadReleaseGroup:"Stellar ECC 0.1.8+47 додава контроли за сопственик и администратори на групата, дозволи за пораки и медиуми, бавен режим, известувања за членство, барања за синхронизација на историја и различни бои за испраќачите.",downloadReleaseLink:"Прочитај ги Android белешките за изданието",downloadNote:"Достапно за уреди со Android.",contactEyebrow:"06 / КОНТАКТ",securityTag1:"Секојдневни разговори",securityTag2:"Осмислен дизајн",securityTag3:"Твој избор",contactTitle:"Контактирај нè.",contactCopy:"Имаш прашање, предлог или сакаш да дознаеш повеќе? Пиши ни.",contactGeneral:"Општи прашања",contactSupport:"Техничка поддршка",contactInfo:"Општи информации",footerTagline:"Поврзување со личен печат.",footerSecurity:"Нашиот пристап ↑",rights:"Сите права се задржани.",footerOrigin:"Развиено во Северна Македонија"
},
sq:{
navExperience:"Përvoja",experienceEyebrow:"01 / PËRVOJA STELLAR",navOverview:"Përmbledhje",navSecurity:"Qasja jonë",navFeatures:"Funksionet",navGuidance:"Udhëzime",navDownload:"Shkarko",navContact:"Kontakt",navPrivacy:"Privatësia",navDeleteAccount:"Fshi llogarinë",getApp:"Merr aplikacionin",
eyebrow:"KOMUNIKIM PRIVAT, I RIMENDUAR",heroTitle:"Bisedat tuaja.<br><span>Hapësira juaj.</span>",heroCopy:"Stellar ECC i sjell bisedat tuaja në një hapësirë të menduar për komunikimin e përditshëm. Qëndroni pranë njerëzve që kanë rëndësi për ju, kudo që t'ju çojë dita.",exploreApp:"Eksploroni Stellar ECC",discoverSecurity:"Njihuni me qasjen tonë",heroMeta:"Një mënyrë më personale për të qëndruar të lidhur.",
communityLabel:"KOMUNITETI STELLAR",communityTitle:"Krijuar për lidhje me kuptim.",registeredLabel:"LLOGARI TË REGJISTRUARA",statsLoading:"Po lidhet me statistikat publike…",statsLive:"Statistikat publike u përditësuan",statsUnavailable:"Statistikat nuk janë përkohësisht të disponueshme",
overviewEyebrow:"01 / PLATFORMA",overviewTitle:'Një hapësirë e menduar për<br><span>komunikimin e përditshëm.</span>',overviewCopy:"Krijuar nga I-WORKS në Maqedoninë e Veriut, Stellar bashkon mesazhet dhe telefonatat në një hapësirë të menduar për komunikimin e përditshëm.",overviewNote:"Njihuni më nga afër me përvojën dhe idetë pas Stellar.",
securityEyebrow:"02 / QASJA E STELLAR",approachTitle:"Lidhje me një prekje personale.",securityIntro:"Stellar është krijuar për bisedat e përditshme dhe momentet që i afrojnë njerëzit.",encryptionTitle:"Bisedat e përditshme",encryptionCopy:"Një hapësirë për bisedat e përditshme me njerëzit që kanë rëndësi për ju.",deviceTitle:"Një përvojë personale",deviceCopy:"Eksploroni Stellar me ritmin tuaj dhe bëjeni përvojën tuaj.",wantedTitle:"Wanted Mode",wantedCopy:"Njihuni me Wanted Mode si pjesë të përvojës së përgjithshme Stellar.",guardTitle:"Stellar GUARD",guardCopy:"Njihuni me Stellar GUARD si pjesë të përvojës Stellar.",previewStatus:"PJESË E STELLAR",wantedNote:"Komunikimi i mirë nis me besim. Eksploroni Stellar me ritmin tuaj dhe bëjeni përvojën personale.",
featuresEyebrow:"03 / KOMUNIKIMI",featuresTitle:"Gjithçka që ju duhet<br><span>për të qëndruar të lidhur.</span>",featuresIntro:"Mënyra të menduara për t’i mbajtur bisedat tuaja së bashku.",messagingTitle:"Mesazhe private",messagingCopy:"Biseda individuale dhe në grup.",voiceTitle:"Thirrje zanore",voiceCopy:"Qëndroni të lidhur përmes komunikimit zanor.",videoTitle:"Thirrje video",videoCopy:"Afrojini bisedat me komunikim video.",protectionTitle:"Bëjeni Stellar tuajin",protectionCopy:"Zbuloni mundësitë që ofron Stellar.",
guidanceEyebrow:"04 / UDHËZIME PËR SIGURINË",guidanceTitle:"Pak kujdes<br><span>bën shumë.</span>",guidanceIntro:"Ndihmoni në mbrojtjen e llogarisë dhe pajisjes me këto praktika të rekomanduara.",tipOne:"Mbajini private të dhënat e llogarisë.",tipTwo:"Zgjidhni cilësimet që ju përshtaten.",tipThree:"Kujdesuni për pajisjet dhe mbajini të përditësuara.",tipFour:"Ndani momente me njerëzit që u besoni.",tipFive:"Mendoni me kujdes për atë që ndani.",limitsTitle:"Një qasje e menduar",limitsCopy:"Lidhjet e mira nisin me zgjedhje që ju përshtaten.",
downloadEyebrow:"05 / FILLONI",downloadTitle:"Silleni Stellar<br><span>në përditshmërinë tuaj.</span>",downloadCopy:"Zbuloni Stellar ECC, zhvilluar nga I-WORKS.",downloadAndroid:"Shkarko për Android",downloadAndroidRequirement:"I disponueshëm për Android.",downloadWindows:"Shkarko për Windows",downloadIos:"iOS — së shpejti",downloadWindowsNote:"Windows 0.1.8+46 · Menaxhimi i anëtarëve, njoftimet për anëtarësimin dhe ngjyra të veçanta për dërguesit.",downloadReleaseGroup:"Stellar ECC 0.1.8+47 shton kontrolle për pronarin dhe administratorët e grupit, leje për mesazhe dhe media, modalitet të ngadaltë, njoftime për anëtarësimin, kërkesa për sinkronizimin e historikut dhe ngjyra të dallueshme për dërguesit.",downloadReleaseLink:"Lexo shënimet e versionit Android",downloadNote:"I disponueshëm për pajisjet Android.",contactEyebrow:"06 / KONTAKT",securityTag1:"Komunikim i përditshëm",securityTag2:"Dizajn i menduar",securityTag3:"Zgjedhjet tuaja",contactTitle:"Na kontaktoni.",contactCopy:"Pyetje, përshtypje apo dëshironi të dini më shumë? Na shkruani.",contactGeneral:"Pyetje të përgjithshme",contactSupport:"Mbështetje teknike",contactInfo:"Informacion i përgjithshëm",footerTagline:"Lidhje me një prekje personale.",footerSecurity:"Qasja jonë ↑",rights:"Të gjitha të drejtat të rezervuara.",footerOrigin:"Zhvilluar në Maqedoninë e Veriut"
},
ru:{
navExperience:"Опыт",experienceEyebrow:"01 / ОПЫТ STELLAR",navOverview:"Обзор",navSecurity:"Наш подход",navFeatures:"Возможности",navGuidance:"Рекомендации",navDownload:"Скачать",navContact:"Контакты",navPrivacy:"Конфиденциальность",navDeleteAccount:"Удалить аккаунт",getApp:"Получить приложение",
eyebrow:"НОВЫЙ ВЗГЛЯД НА ЛИЧНОЕ ОБЩЕНИЕ",heroTitle:"Ваши разговоры.<br><span>Ваше пространство.</span>",heroCopy:"Stellar ECC объединяет ваши разговоры в удобном пространстве для повседневного общения. Оставайтесь ближе к тем, кто важен, где бы ни застал вас день.",exploreApp:"Открыть Stellar ECC",discoverSecurity:"Узнайте о нашем подходе",heroMeta:"Более личный способ оставаться на связи.",
communityLabel:"СООБЩЕСТВО STELLAR",communityTitle:"Для значимых связей.",registeredLabel:"ЗАРЕГИСТРИРОВАННЫЕ АККАУНТЫ",statsLoading:"Подключение к общедоступной статистике…",statsLive:"Общедоступная статистика обновлена",statsUnavailable:"Статистика временно недоступна",
overviewEyebrow:"01 / ПЛАТФОРМА",overviewTitle:'Продуманное пространство<br><span>для общения каждый день.</span>',overviewCopy:"Созданный I-WORKS в Северной Македонии, Stellar объединяет сообщения и звонки в продуманном пространстве для повседневного общения.",overviewNote:"Познакомьтесь ближе с возможностями и идеями Stellar.",
securityEyebrow:"02 / ПОДХОД STELLAR",approachTitle:"Общение с личным подходом.",securityIntro:"Stellar создан для повседневных разговоров и моментов, которые сближают людей.",encryptionTitle:"Общение каждый день",encryptionCopy:"Пространство для повседневного общения с теми, кто вам дорог.",deviceTitle:"Личный опыт",deviceCopy:"Знакомьтесь с Stellar в удобном для вас темпе и сделайте его своим.",wantedTitle:"Wanted Mode",wantedCopy:"Познакомьтесь с Wanted Mode как частью общего опыта Stellar.",guardTitle:"Stellar GUARD",guardCopy:"Познакомьтесь со Stellar GUARD как частью Stellar.",previewStatus:"ЧАСТЬ STELLAR",wantedNote:"Хорошее общение начинается с доверия. Изучайте Stellar в своём темпе и настраивайте опыт под себя.",
featuresEyebrow:"03 / ОБЩЕНИЕ",featuresTitle:"Всё необходимое,<br><span>чтобы быть на связи.</span>",featuresIntro:"Продуманные возможности для общения в одном месте.",messagingTitle:"Личные сообщения",messagingCopy:"Личные и групповые разговоры.",voiceTitle:"Голосовые звонки",voiceCopy:"Оставайтесь на связи с помощью голосового общения.",videoTitle:"Видеозвонки",videoCopy:"Станьте ближе благодаря видеосвязи.",protectionTitle:"Stellar по-вашему",protectionCopy:"Откройте для себя возможности Stellar.",
guidanceEyebrow:"04 / РЕКОМЕНДАЦИИ ПО БЕЗОПАСНОСТИ",guidanceTitle:"Немного внимания<br><span>много значит.</span>",guidanceIntro:"Помогите защитить аккаунт и устройство с помощью следующих рекомендаций.",tipOne:"Не распространяйте данные своего аккаунта.",tipTwo:"Выбирайте настройки, которые подходят вам.",tipThree:"Берегите устройства и поддерживайте их в актуальном состоянии.",tipFour:"Делитесь моментами с теми, кому доверяете.",tipFive:"Обдумывайте, чем делитесь.",limitsTitle:"Продуманный подход",limitsCopy:"Хорошее общение начинается с решений, которые подходят именно вам.",
downloadEyebrow:"05 / НАЧАТЬ",downloadTitle:"Откройте Stellar<br><span>для себя.</span>",downloadCopy:"Откройте для себя Stellar ECC от I-WORKS.",downloadAndroid:"Скачать для Android",downloadAndroidRequirement:"Доступно для Android.",downloadWindows:"Скачать для Windows",downloadIos:"iOS — скоро",downloadWindowsNote:"Windows 0.1.8+46 · Управление участниками, уведомления о членстве и разные цвета отправителей.",downloadReleaseGroup:"Stellar ECC 0.1.8+47 добавляет управление владельцем и администраторами группы, разрешения на сообщения и медиа, замедленный режим, уведомления об участниках, запросы синхронизации истории и разные цвета отправителей.",downloadReleaseLink:"Читать примечания к Android-релизу",downloadNote:"Доступно для устройств Android.",contactEyebrow:"06 / КОНТАКТЫ",securityTag1:"Общение каждый день",securityTag2:"Продуманный дизайн",securityTag3:"Ваш выбор",contactTitle:"Свяжитесь с нами.",contactCopy:"Есть вопросы, предложения или хотите узнать больше? Напишите нам.",contactGeneral:"Общие вопросы",contactSupport:"Техническая поддержка",contactInfo:"Общая информация",footerTagline:"Общение с личным подходом.",footerSecurity:"Наш подход ↑",rights:"Все права защищены.",footerOrigin:"Разработано в Северной Македонии"
},
fr:{
navExperience:"Expérience",experienceEyebrow:"01 / L’EXPÉRIENCE STELLAR",navOverview:"Présentation",navSecurity:"Notre approche",navFeatures:"Fonctionnalités",navGuidance:"Conseils",navDownload:"Télécharger",navContact:"Contact",navPrivacy:"Confidentialité",navDeleteAccount:"Supprimer le compte",getApp:"Obtenir l’application",
eyebrow:"LA COMMUNICATION PRIVÉE REPENSÉE",heroTitle:"Vos conversations.<br><span>Votre espace.</span>",heroCopy:"Stellar ECC réunit vos conversations dans un espace simple, pensé pour le quotidien. Restez proche des personnes qui comptent, où que la journée vous mène.",exploreApp:"Découvrir Stellar ECC",discoverSecurity:"Découvrez notre approche",heroMeta:"Une façon plus personnelle de rester en contact.",
communityLabel:"LA COMMUNAUTÉ STELLAR",communityTitle:"Conçue pour des liens qui comptent.",registeredLabel:"COMPTES INSCRITS",statsLoading:"Connexion aux statistiques publiques…",statsLive:"Statistiques publiques mises à jour",statsUnavailable:"Statistiques temporairement indisponibles",
overviewEyebrow:"01 / LA PLATEFORME",overviewTitle:'Un espace pensé pour<br><span>les échanges du quotidien.</span>',overviewCopy:"Créé par I-WORKS en Macédoine du Nord, Stellar réunit messages et appels dans un espace pensé pour les échanges du quotidien.",overviewNote:"Découvrez de plus près l’expérience et les idées qui inspirent Stellar.",
securityEyebrow:"02 / L’APPROCHE STELLAR",approachTitle:"Le lien, avec une touche personnelle.",securityIntro:"Stellar est pensé pour les échanges du quotidien et les moments qui rapprochent.",encryptionTitle:"Les échanges du quotidien",encryptionCopy:"Un espace pour échanger chaque jour avec les personnes qui comptent.",deviceTitle:"Une expérience personnelle",deviceCopy:"Découvrez Stellar à votre rythme et appropriez-vous l’expérience.",wantedTitle:"Wanted Mode",wantedCopy:"Découvrez Wanted Mode parmi les fonctionnalités de Stellar.",guardTitle:"Stellar GUARD",guardCopy:"Découvrez Stellar GUARD parmi les fonctionnalités de Stellar.",previewStatus:"AU CŒUR DE STELLAR",wantedNote:"Une bonne communication commence par la confiance. Découvrez Stellar à votre rythme et faites-en une expérience personnelle.",
featuresEyebrow:"03 / COMMUNICATION",featuresTitle:"Tout pour<br><span>rester en contact.</span>",featuresIntro:"Des façons bien pensées de réunir vos conversations.",messagingTitle:"Messagerie privée",messagingCopy:"Des conversations individuelles et en groupe.",voiceTitle:"Appels vocaux",voiceCopy:"Restez en contact grâce aux communications vocales.",videoTitle:"Appels vidéo",videoCopy:"Rapprochez les conversations grâce à la vidéo.",protectionTitle:"Un Stellar à votre image",protectionCopy:"Découvrez les possibilités offertes par Stellar.",
guidanceEyebrow:"04 / CONSEILS DE SÉCURITÉ",guidanceTitle:"Un peu d’attention<br><span>fait la différence.</span>",guidanceIntro:"Contribuez à protéger votre compte et votre appareil grâce à ces bonnes pratiques.",tipOne:"Gardez vos informations de compte personnelles.",tipTwo:"Choisissez les réglages qui vous conviennent.",tipThree:"Prenez soin de vos appareils et gardez-les à jour.",tipFour:"Partagez des moments avec les personnes de confiance.",tipFive:"Réfléchissez à ce que vous partagez.",limitsTitle:"Une approche réfléchie",limitsCopy:"Les échanges de qualité commencent par des choix qui vous ressemblent.",
downloadEyebrow:"05 / COMMENCER",downloadTitle:"Faites une place à Stellar<br><span>dans votre quotidien.</span>",downloadCopy:"Découvrez Stellar ECC, développé par I-WORKS.",downloadAndroid:"Télécharger pour Android",downloadAndroidRequirement:"Disponible sur Android.",downloadWindows:"Télécharger pour Windows",downloadIos:"iOS — bientôt disponible",downloadWindowsNote:"Windows 0.1.8+46 · Gestion des membres, notifications d’adhésion et couleurs distinctes pour les expéditeurs.",downloadReleaseGroup:"Stellar ECC 0.1.8+47 ajoute des contrôles de groupe pour le propriétaire et les administrateurs, des autorisations pour les messages et les médias, un mode lent, des notifications d’adhésion, des demandes de synchronisation de l’historique et des couleurs distinctes pour les expéditeurs.",downloadReleaseLink:"Lire les notes de version Android",downloadNote:"Disponible sur les appareils Android.",contactEyebrow:"06 / CONTACT",securityTag1:"Les échanges du quotidien",securityTag2:"Design réfléchi",securityTag3:"Vos choix",contactTitle:"Contactez-nous.",contactCopy:"Une question, une remarque ou envie d’en savoir plus ? Écrivez-nous.",contactGeneral:"Demandes générales",contactSupport:"Assistance technique",contactInfo:"Informations générales",footerTagline:"Le lien, avec une touche personnelle.",footerSecurity:"Notre approche ↑",rights:"Tous droits réservés.",footerOrigin:"Développé en Macédoine du Nord"
},
it:{
navExperience:"Esperienza",experienceEyebrow:"01 / L’ESPERIENZA STELLAR",navOverview:"Panoramica",navSecurity:"Il nostro approccio",navFeatures:"Funzioni",navGuidance:"Consigli",navDownload:"Download",navContact:"Contatti",navPrivacy:"Privacy",navDeleteAccount:"Elimina account",getApp:"Scarica l’app",
eyebrow:"LA COMUNICAZIONE PRIVATA, RIPENSATA",heroTitle:"Le tue conversazioni.<br><span>Il tuo spazio.</span>",heroCopy:"Stellar ECC riunisce le tue conversazioni in uno spazio semplice, pensato per ogni giorno. Resta vicino alle persone che contano, ovunque ti porti la giornata.",exploreApp:"Scopri Stellar ECC",discoverSecurity:"Scopri il nostro approccio",heroMeta:"Un modo più personale per restare in contatto.",
communityLabel:"LA COMMUNITY STELLAR",communityTitle:"Creata per connessioni significative.",registeredLabel:"ACCOUNT REGISTRATI",statsLoading:"Connessione alle statistiche pubbliche…",statsLive:"Statistiche pubbliche aggiornate",statsUnavailable:"Statistiche temporaneamente non disponibili",
overviewEyebrow:"01 / LA PIATTAFORMA",overviewTitle:'Uno spazio pensato per<br><span>la comunicazione quotidiana.</span>',overviewCopy:"Creato da I-WORKS in Macedonia del Nord, Stellar riunisce messaggi e chiamate in uno spazio pensato per la comunicazione di ogni giorno.",overviewNote:"Scopri più da vicino l’esperienza e le idee alla base di Stellar.",
securityEyebrow:"02 / L’APPROCCIO STELLAR",approachTitle:"Connessioni, con un tocco personale.",securityIntro:"Stellar è pensato per le conversazioni quotidiane e i momenti che avvicinano le persone.",encryptionTitle:"Conversazioni di ogni giorno",encryptionCopy:"Uno spazio per parlare ogni giorno con le persone che contano.",deviceTitle:"Un’esperienza personale",deviceCopy:"Scopri Stellar con i tuoi tempi e rendi l’esperienza tua.",wantedTitle:"Wanted Mode",wantedCopy:"Scopri Wanted Mode all’interno dell’esperienza Stellar.",guardTitle:"Stellar GUARD",guardCopy:"Scopri Stellar GUARD all’interno dell’esperienza Stellar.",previewStatus:"NEL MONDO STELLAR",wantedNote:"La buona comunicazione nasce dalla fiducia. Scopri Stellar con i tuoi tempi e rendi personale la tua esperienza.",
featuresEyebrow:"03 / COMUNICAZIONE",featuresTitle:"Tutto ciò che serve<br><span>per sentirsi connessi.</span>",featuresIntro:"Modi semplici e curati per riunire le tue conversazioni.",messagingTitle:"Messaggistica privata",messagingCopy:"Conversazioni individuali e di gruppo.",voiceTitle:"Chiamate vocali",voiceCopy:"Resta in contatto tramite comunicazione vocale.",videoTitle:"Videochiamate",videoCopy:"Avvicina le conversazioni con la comunicazione video.",protectionTitle:"Stellar, a modo tuo",protectionCopy:"Scopri le possibilità offerte da Stellar.",
guidanceEyebrow:"04 / CONSIGLI PER LA SICUREZZA",guidanceTitle:"Un po’ di attenzione<br><span>fa la differenza.</span>",guidanceIntro:"Aiuta a proteggere account e dispositivo con queste pratiche consigliate.",tipOne:"Tieni per te i dati del tuo account.",tipTwo:"Scegli le impostazioni più adatte a te.",tipThree:"Prenditi cura dei dispositivi e mantienili aggiornati.",tipFour:"Condividi momenti con le persone di cui ti fidi.",tipFive:"Pensa a ciò che condividi.",limitsTitle:"Un approccio attento",limitsCopy:"Le relazioni migliori iniziano con scelte che ti fanno sentire a tuo agio.",
downloadEyebrow:"05 / INIZIA",downloadTitle:"Porta Stellar<br><span>nella tua giornata.</span>",downloadCopy:"Scopri Stellar ECC, sviluppato da I-WORKS.",downloadAndroid:"Scarica per Android",downloadAndroidRequirement:"Disponibile per Android.",downloadWindows:"Scarica per Windows",downloadIos:"iOS — prossimamente",downloadWindowsNote:"Windows 0.1.8+46 · Gestione dei membri, notifiche di ingresso e uscita e colori distinti per mittente.",downloadReleaseGroup:"Stellar ECC 0.1.8+47 aggiunge controlli di gruppo per proprietario e amministratori, autorizzazioni per messaggi e contenuti multimediali, modalità lenta, notifiche sui membri, richieste di sincronizzazione della cronologia e colori distinti per i mittenti.",downloadReleaseLink:"Leggi le note di rilascio Android",downloadNote:"Disponibile sui dispositivi Android.",contactEyebrow:"06 / CONTATTI",securityTag1:"Connessioni quotidiane",securityTag2:"Design curato",securityTag3:"Le tue scelte",contactTitle:"Contattaci.",contactCopy:"Domande, idee o vuoi saperne di più? Scrivici.",contactGeneral:"Richieste generali",contactSupport:"Assistenza tecnica",contactInfo:"Informazioni generali",footerTagline:"Connessioni, con un tocco personale.",footerSecurity:"Il nostro approccio ↑",rights:"Tutti i diritti riservati.",footerOrigin:"Sviluppato in Macedonia del Nord"
}
};


const stellarShowcaseTranslations = {
  "en": {
    "showcaseTitle": "A closer look at<br><span>Stellar ECC.</span>",
    "showcaseIntro": "Explore a few of the moments that make up the Stellar experience. The screens shown here are illustrative.",
    "showcaseKicker": "THE STELLAR EXPERIENCE",
    "showcaseAria": "STELLAR interface previews",
    "showcaseNote": "ILLUSTRATIVE PREVIEW · FOR PRESENTATION",
    "tabChats": "Chats",
    "tabInChat": "In chat",
    "tabVoice": "Voice",
    "tabVideo": "Video",
    "tabSecurity": "Security",
    "tabSettings": "Settings",
    "chatTitle": "Your conversations, clearly organized.",
    "chatDesc": "A focused chat list with search, identity avatars and access to conversations.",
    "inchatTitle": "Conversation, without distraction.",
    "inchatDesc": "Message bubbles, media attachments, call actions and disappearing-message indicators.",
    "voiceTitle": "A familiar voice experience.",
    "voiceDesc": "A streamlined call interface with an avatar, call status and dedicated controls.",
    "videoTitle": "Face to face, on your terms.",
    "videoDesc": "Video calling with a remote view, local preview and essential camera controls.",
    "securityTitle": "Clarity around your security.",
    "securityDesc": "Device management, contact verification and privacy controls.",
    "settingsTitle": "Control your environment.",
    "settingsDesc": "Identity, security and personal preferences in a straightforward interface.",
    "search": "Search chats and contacts",
    "seeMeeting": "See you at the meeting.",
    "projectUpdate": "Project update received.",
    "voiceMessage": "Voice message · 0:12",
    "imageAttachment": "New image attachment",
    "disappearing": "Disappearing messages",
    "msgHi": "Hi! Is everything ready for tomorrow?",
    "msgYes": "Yes, all set. I will send the details shortly.",
    "msgPerfect": "Perfect, thank you.",
    "messagePlaceholder": "Message",
    "callVoice": "Voice call",
    "callVideo": "Video call",
    "remotePreview": "REMOTE VIDEO PREVIEW",
    "you": "YOU",
    "connected": "Connected · 02:14",
    "securityCenter": "Security Center",
    "score": "SECURITY SCORE",
    "activeDevices": "Active devices",
    "sessionManagement": "Session management",
    "verifyContacts": "Verify contacts (QR)",
    "encryptionFingerprint": "Encryption fingerprint",
    "privacySettings": "Privacy settings",
    "myProfile": "My profile",
    "safetyNumber": "Safety number / QR",
    "notificationPrivacy": "Notification privacy",
    "preferences": "Preferences",
    "appDemoAria": "STELLAR ECC application interface demonstration"
  },
  "mk": {
    "showcaseTitle": "Поблиску до<br><span>Stellar ECC.</span>",
    "showcaseIntro": "Погледни дел од искуството што го нуди Stellar. Екраните се илустративен приказ.",
    "showcaseKicker": "ИСКУСТВОТО СО STELLAR",
    "showcaseAria": "Прикази на интерфејсот на STELLAR",
    "showcaseNote": "ИЛУСТРАТИВЕН ПРИКАЗ · ЗА ПРЕЗЕНТАЦИЈА",
    "tabChats": "Разговори",
    "tabInChat": "Во разговор",
    "tabVoice": "Глас",
    "tabVideo": "Видео",
    "tabSecurity": "Безбедност",
    "tabSettings": "Поставки",
    "chatTitle": "Разговорите, уредно организирани.",
    "chatDesc": "Прегледна листа со пребарување, профилни икони и пристап до разговорите.",
    "inchatTitle": "Разговор без одвлекување внимание.",
    "inchatDesc": "Пораки, прилози, дејства за повици и показатели за пораки што исчезнуваат.",
    "voiceTitle": "Познато искуство со гласовни повици.",
    "voiceDesc": "Едноставен приказ на повик со профилна икона, состојба и посебни контроли.",
    "videoTitle": "Разговор лице в лице, по ваши услови.",
    "videoDesc": "Видео повик со приказ на соговорникот, сопствен преглед и основни контроли на камерата.",
    "securityTitle": "Јасен преглед на безбедноста.",
    "securityDesc": "Управување со уреди, проверка на контакти и контроли за приватност.",
    "settingsTitle": "Прилагодете го вашето опкружување.",
    "settingsDesc": "Идентитет, безбедност и лични претпочитувања на едноставен начин.",
    "search": "Пребарај разговори и контакти",
    "seeMeeting": "Се гледаме на состанокот.",
    "projectUpdate": "Пристигна ажурирање за проектот.",
    "voiceMessage": "Говорна порака · 0:12",
    "imageAttachment": "Нов прилог со слика",
    "disappearing": "Пораки што исчезнуваат",
    "msgHi": "Здраво! Дали сè е подготвено за утре?",
    "msgYes": "Да, сè е подготвено. Наскоро ќе ги испратам деталите.",
    "msgPerfect": "Одлично, благодарам.",
    "messagePlaceholder": "Порака",
    "callVoice": "Гласовен повик",
    "callVideo": "Видео повик",
    "remotePreview": "ПРЕГЛЕД НА ВИДЕОТО ОД СОГОВОРНИКОТ",
    "you": "ВИЕ",
    "connected": "Поврзано · 02:14",
    "securityCenter": "Центар за безбедност",
    "score": "БЕЗБЕДНОСНА ОЦЕНКА",
    "activeDevices": "Активни уреди",
    "sessionManagement": "Управување со сесии",
    "verifyContacts": "Потврди контакти (QR)",
    "encryptionFingerprint": "Отпечаток на шифрирањето",
    "privacySettings": "Поставки за приватност",
    "myProfile": "Мој профил",
    "safetyNumber": "Безбедносен број / QR",
    "notificationPrivacy": "Приватност на известувањата",
    "preferences": "Претпочитувања",
    "appDemoAria": "Демо-приказ на интерфејсот на апликацијата STELLAR ECC"
  },
  "sq": {
    "showcaseTitle": "Një vështrim më i afërt te<br><span>Stellar ECC.</span>",
    "showcaseIntro": "Zbuloni disa nga momentet që përbëjnë përvojën Stellar. Ekranet janë ilustruese.",
    "showcaseKicker": "PËRVOJA STELLAR",
    "showcaseAria": "Pamje paraprake të ndërfaqes STELLAR",
    "showcaseNote": "PAMJE ILUSTRUESE · PËR PREZANTIM",
    "tabChats": "Bisedat",
    "tabInChat": "Në bisedë",
    "tabVoice": "Zë",
    "tabVideo": "Video",
    "tabSecurity": "Siguria",
    "tabSettings": "Cilësimet",
    "chatTitle": "Bisedat tuaja, të organizuara qartë.",
    "chatDesc": "Një listë e qartë bisedash me kërkim, ikona profili dhe qasje në biseda.",
    "inchatTitle": "Bisedë pa shpërqendrime.",
    "inchatDesc": "Mesazhe, bashkëngjitje mediatike, veprime për thirrje dhe tregues për mesazhet që zhduken.",
    "voiceTitle": "Përvojë e njohur e thirrjeve zanore.",
    "voiceDesc": "Ndërfaqe e thjeshtë thirrjeje me ikonë profili, gjendje dhe kontrolle të posaçme.",
    "videoTitle": "Ballë për ballë, sipas kushteve tuaja.",
    "videoDesc": "Thirrje me video, pamje të bashkëbiseduesit, parapamje lokale dhe kontrolle thelbësore të kamerës.",
    "securityTitle": "Qartësi për sigurinë tuaj.",
    "securityDesc": "Menaxhim pajisjesh, verifikim kontaktesh dhe kontrolle të privatësisë.",
    "settingsTitle": "Kontrolloni mjedisin tuaj.",
    "settingsDesc": "Identiteti, siguria dhe preferencat personale në një ndërfaqe të thjeshtë.",
    "search": "Kërko biseda dhe kontakte",
    "seeMeeting": "Shihemi në takim.",
    "projectUpdate": "U pranua përditësimi i projektit.",
    "voiceMessage": "Mesazh zanor · 0:12",
    "imageAttachment": "Bashkëngjitje e re me imazh",
    "disappearing": "Mesazhe që zhduken",
    "msgHi": "Përshëndetje! A është gjithçka gati për nesër?",
    "msgYes": "Po, gjithçka është gati. Do t’i dërgoj detajet së shpejti.",
    "msgPerfect": "Shkëlqyeshëm, faleminderit.",
    "messagePlaceholder": "Mesazh",
    "callVoice": "Thirrje zanore",
    "callVideo": "Thirrje me video",
    "remotePreview": "PARAPAMJE E VIDEOS NGA BASHKËBISEDUESI",
    "you": "JU",
    "connected": "E lidhur · 02:14",
    "securityCenter": "Qendra e sigurisë",
    "score": "REZULTATI I SIGURISË",
    "activeDevices": "Pajisjet aktive",
    "sessionManagement": "Menaxhimi i sesioneve",
    "verifyContacts": "Verifiko kontaktet (QR)",
    "encryptionFingerprint": "Gjurmë dixhitale e enkriptimit",
    "privacySettings": "Cilësimet e privatësisë",
    "myProfile": "Profili im",
    "safetyNumber": "Numri i sigurisë / QR",
    "notificationPrivacy": "Privatësia e njoftimeve",
    "preferences": "Preferencat",
    "appDemoAria": "Demonstrim i ndërfaqes së aplikacionit STELLAR ECC"
  },
  "ru": {
    "showcaseTitle": "Ближе познакомьтесь<br><span>со Stellar ECC.</span>",
    "showcaseIntro": "Откройте для себя моменты, из которых складывается опыт Stellar. Экраны представлены для наглядности.",
    "showcaseKicker": "ОПЫТ STELLAR",
    "showcaseAria": "Образцы интерфейса STELLAR",
    "showcaseNote": "ИЛЛЮСТРАТИВНЫЙ ОБРАЗЕЦ · ДЛЯ ПРЕЗЕНТАЦИИ",
    "tabChats": "Чаты",
    "tabInChat": "В чате",
    "tabVoice": "Голос",
    "tabVideo": "Видео",
    "tabSecurity": "Безопасность",
    "tabSettings": "Настройки",
    "chatTitle": "Ваши переписки удобно организованы.",
    "chatDesc": "Удобный список чатов с поиском, аватарами и быстрым переходом к перепискам.",
    "inchatTitle": "Переписка без отвлекающих деталей.",
    "inchatDesc": "Сообщения, вложения, действия для вызовов и индикаторы исчезающих сообщений.",
    "voiceTitle": "Привычный формат голосового вызова.",
    "voiceDesc": "Простой экран вызова с аватаром, статусом и отдельными элементами управления.",
    "videoTitle": "Личное общение на ваших условиях.",
    "videoDesc": "Видеозвонок с изображением собеседника, локальным предпросмотром и основными настройками камеры.",
    "securityTitle": "Понятная информация о безопасности.",
    "securityDesc": "Управление устройствами, проверка контактов и настройки конфиденциальности.",
    "settingsTitle": "Настройте приложение под себя.",
    "settingsDesc": "Идентификация, безопасность и личные предпочтения в простом интерфейсе.",
    "search": "Поиск чатов и контактов",
    "seeMeeting": "До встречи.",
    "projectUpdate": "Получено обновление проекта.",
    "voiceMessage": "Голосовое сообщение · 0:12",
    "imageAttachment": "Новое изображение",
    "disappearing": "Исчезающие сообщения",
    "msgHi": "Привет! Всё готово к завтрашнему дню?",
    "msgYes": "Да, всё готово. Скоро отправлю подробности.",
    "msgPerfect": "Отлично, спасибо.",
    "messagePlaceholder": "Сообщение",
    "callVoice": "Голосовой вызов",
    "callVideo": "Видеозвонок",
    "remotePreview": "ВИДЕО СОБЕСЕДНИКА",
    "you": "ВЫ",
    "connected": "На связи · 02:14",
    "securityCenter": "Центр безопасности",
    "score": "ОЦЕНКА БЕЗОПАСНОСТИ",
    "activeDevices": "Активные устройства",
    "sessionManagement": "Управление сеансами",
    "verifyContacts": "Проверить контакты (QR)",
    "encryptionFingerprint": "Отпечаток ключа шифрования",
    "privacySettings": "Настройки конфиденциальности",
    "myProfile": "Мой профиль",
    "safetyNumber": "Номер безопасности / QR",
    "notificationPrivacy": "Конфиденциальность уведомлений",
    "preferences": "Предпочтения",
    "appDemoAria": "Демонстрация интерфейса приложения STELLAR ECC"
  },
  "fr": {
    "showcaseTitle": "Découvrez de plus près<br><span>Stellar ECC.</span>",
    "showcaseIntro": "Explorez quelques moments qui composent l’expérience Stellar. Les écrans présentés sont illustratifs.",
    "showcaseKicker": "L’EXPÉRIENCE STELLAR",
    "showcaseAria": "Aperçus de l’interface STELLAR",
    "showcaseNote": "APERÇU ILLUSTRATIF · À TITRE DE PRÉSENTATION",
    "tabChats": "Discussions",
    "tabInChat": "En discussion",
    "tabVoice": "Audio",
    "tabVideo": "Vidéo",
    "tabSecurity": "Sécurité",
    "tabSettings": "Paramètres",
    "chatTitle": "Vos discussions, clairement organisées.",
    "chatDesc": "Une liste de discussions claire avec recherche, avatars et accès aux conversations.",
    "inchatTitle": "Une conversation sans distraction.",
    "inchatDesc": "Bulles de message, pièces jointes, actions d’appel et indicateurs de messages éphémères.",
    "voiceTitle": "Une expérience d’appel familière.",
    "voiceDesc": "Une interface d’appel épurée avec avatar, état de l’appel et commandes dédiées.",
    "videoTitle": "En face à face, selon vos conditions.",
    "videoDesc": "Appel vidéo avec vue distante, aperçu local et commandes essentielles de la caméra.",
    "securityTitle": "La sécurité en toute clarté.",
    "securityDesc": "Gestion des appareils, vérification des contacts et contrôles de confidentialité.",
    "settingsTitle": "Configurez votre environnement.",
    "settingsDesc": "Identité, sécurité et préférences personnelles dans une interface simple.",
    "search": "Rechercher des discussions et des contacts",
    "seeMeeting": "À bientôt à la réunion.",
    "projectUpdate": "Mise à jour du projet reçue.",
    "voiceMessage": "Message vocal · 0:12",
    "imageAttachment": "Nouvelle image jointe",
    "disappearing": "Messages éphémères",
    "msgHi": "Salut ! Tout est prêt pour demain ?",
    "msgYes": "Oui, tout est prêt. Je vous envoie les détails bientôt.",
    "msgPerfect": "Parfait, merci.",
    "messagePlaceholder": "Message",
    "callVoice": "Appel vocal",
    "callVideo": "Appel vidéo",
    "remotePreview": "APERÇU VIDÉO DISTANT",
    "you": "VOUS",
    "connected": "Connecté · 02:14",
    "securityCenter": "Centre de sécurité",
    "score": "SCORE DE SÉCURITÉ",
    "activeDevices": "Appareils actifs",
    "sessionManagement": "Gestion des sessions",
    "verifyContacts": "Vérifier les contacts (QR)",
    "encryptionFingerprint": "Empreinte de chiffrement",
    "privacySettings": "Paramètres de confidentialité",
    "myProfile": "Mon profil",
    "safetyNumber": "Numéro de sécurité / QR",
    "notificationPrivacy": "Confidentialité des notifications",
    "preferences": "Préférences",
    "appDemoAria": "Démonstration de l’interface de l’application STELLAR ECC"
  },
  "it": {
    "showcaseTitle": "Scopri da vicino<br><span>Stellar ECC.</span>",
    "showcaseIntro": "Esplora alcuni momenti che compongono l’esperienza Stellar. Le schermate sono illustrative.",
    "showcaseKicker": "L’ESPERIENZA STELLAR",
    "showcaseAria": "Anteprime dell’interfaccia STELLAR",
    "showcaseNote": "ANTEPRIMA ILLUSTRATIVA · A SCOPO DI PRESENTAZIONE",
    "tabChats": "Chat",
    "tabInChat": "In chat",
    "tabVoice": "Voce",
    "tabVideo": "Video",
    "tabSecurity": "Sicurezza",
    "tabSettings": "Impostazioni",
    "chatTitle": "Le tue conversazioni, organizzate con chiarezza.",
    "chatDesc": "Un elenco chat ordinato con ricerca, avatar e accesso alle conversazioni.",
    "inchatTitle": "Una conversazione senza distrazioni.",
    "inchatDesc": "Messaggi, allegati multimediali, azioni di chiamata e indicatori dei messaggi effimeri.",
    "voiceTitle": "Un’esperienza di chiamata familiare.",
    "voiceDesc": "Un’interfaccia semplice con avatar, stato della chiamata e controlli dedicati.",
    "videoTitle": "A tu per tu, alle tue condizioni.",
    "videoDesc": "Videochiamata con vista dell’interlocutore, anteprima locale e controlli essenziali della fotocamera.",
    "securityTitle": "Sicurezza spiegata con chiarezza.",
    "securityDesc": "Gestione dei dispositivi, verifica dei contatti e controlli della privacy.",
    "settingsTitle": "Personalizza il tuo ambiente.",
    "settingsDesc": "Identità, sicurezza e preferenze personali in un’interfaccia semplice.",
    "search": "Cerca chat e contatti",
    "seeMeeting": "Ci vediamo alla riunione.",
    "projectUpdate": "Aggiornamento del progetto ricevuto.",
    "voiceMessage": "Messaggio vocale · 0:12",
    "imageAttachment": "Nuovo allegato immagine",
    "disappearing": "Messaggi effimeri",
    "msgHi": "Ciao! È tutto pronto per domani?",
    "msgYes": "Sì, è tutto pronto. Ti mando i dettagli a breve.",
    "msgPerfect": "Perfetto, grazie.",
    "messagePlaceholder": "Messaggio",
    "callVoice": "Chiamata vocale",
    "callVideo": "Videochiamata",
    "remotePreview": "ANTEPRIMA VIDEO DELL’INTERLOCUTORE",
    "you": "TU",
    "connected": "Connesso · 02:14",
    "securityCenter": "Centro sicurezza",
    "score": "PUNTEGGIO SICUREZZA",
    "activeDevices": "Dispositivi attivi",
    "sessionManagement": "Gestione sessioni",
    "verifyContacts": "Verifica contatti (QR)",
    "encryptionFingerprint": "Impronta di crittografia",
    "privacySettings": "Impostazioni privacy",
    "myProfile": "Il mio profilo",
    "safetyNumber": "Numero di sicurezza / QR",
    "notificationPrivacy": "Privacy delle notifiche",
    "preferences": "Preferenze",
    "appDemoAria": "Dimostrazione dell’interfaccia dell’app STELLAR ECC"
  }
};
window.stellarShowcaseTranslations = stellarShowcaseTranslations;
const UI_LABELS = {
  en: {
    home:"Stellar ECC home", menuOpen:"Open navigation", menuClose:"Close navigation",
    navigation:"Main navigation", language:"Choose language", community:"Community statistics",
    title:"Stellar ECC — Your space for conversation",
    description:"A more personal way to stay connected. Discover Stellar ECC from I-WORKS and download for Android or Windows.",
    ogTitle:"Stellar ECC — Your conversations. Your space.",
    ogDescription:"Meet Stellar ECC: a thoughtful space for everyday conversations and calls."
  },
  mk: {
    home:"Почетна страница на Stellar ECC", menuOpen:"Отвори навигација", menuClose:"Затвори навигација",
    navigation:"Главна навигација", language:"Избери јазик", community:"Статистика на заедницата",
    title:"Stellar ECC — Твој простор за разговори",
    description:"Повеќе свој начин да останеш поврзан. Запознај го Stellar ECC од I-WORKS и преземи го за Android или Windows.",
    ogTitle:"Stellar ECC — Твоите разговори. Твој простор.",
    ogDescription:"Запознај го Stellar ECC — осмислен простор за секојдневни разговори и повици."
  },
  sq: {
    home:"Faqja kryesore e Stellar ECC", menuOpen:"Hap navigimin", menuClose:"Mbyll navigimin",
    navigation:"Navigimi kryesor", language:"Zgjidhni gjuhën", community:"Statistikat e komunitetit",
    title:"Stellar ECC — Hapësira jote e komunikimit",
    description:"Një mënyrë më personale për të qëndruar të lidhur. Njihuni me Stellar ECC nga I-WORKS për Android ose Windows.",
    ogTitle:"Stellar ECC — Bisedat tuaja. Hapësira juaj.",
    ogDescription:"Njihuni me Stellar ECC: një hapësirë e menduar për bisedat dhe telefonatat e përditshme."
  },
  ru: {
    home:"Главная страница Stellar ECC", menuOpen:"Открыть навигацию", menuClose:"Закрыть навигацию",
    navigation:"Главная навигация", language:"Выберите язык", community:"Статистика сообщества",
    title:"Stellar ECC — Ваше пространство для общения",
    description:"Более личный способ оставаться на связи. Познакомьтесь со Stellar ECC от I-WORKS и загрузите приложение для Android или Windows.",
    ogTitle:"Stellar ECC — Ваши разговоры. Ваше пространство.",
    ogDescription:"Познакомьтесь со Stellar ECC — продуманным пространством для повседневного общения и звонков."
  },
  fr: {
    home:"Accueil de Stellar ECC", menuOpen:"Ouvrir la navigation", menuClose:"Fermer la navigation",
    navigation:"Navigation principale", language:"Choisir la langue", community:"Statistiques de la communauté",
    title:"Stellar ECC — Votre espace de communication",
    description:"Une façon plus personnelle de rester en contact. Découvrez Stellar ECC par I-WORKS sur Android et Windows.",
    ogTitle:"Stellar ECC — Vos conversations. Votre espace.",
    ogDescription:"Découvrez Stellar ECC : un espace pensé pour les conversations et les appels du quotidien."
  },
  it: {
    home:"Pagina iniziale di Stellar ECC", menuOpen:"Apri navigazione", menuClose:"Chiudi navigazione",
    navigation:"Navigazione principale", language:"Scegli la lingua", community:"Statistiche della community",
    title:"Stellar ECC — Il tuo spazio di comunicazione",
    description:"Un modo più personale per restare in contatto. Scopri Stellar ECC di I-WORKS per Android e Windows.",
    ogTitle:"Stellar ECC — Le tue conversazioni. Il tuo spazio.",
    ogDescription:"Scopri Stellar ECC: uno spazio pensato per le conversazioni e le chiamate di ogni giorno."
  }
};

const languageSelect = document.getElementById("languageSelect");
const userCounter = document.getElementById("registeredUsers");
const statsStatus = document.getElementById("statsStatus");
const communityStrip = document.querySelector(".community-strip");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

let statsState = "loading";

function updateStatsStatus(dictionary) {
  if (!statsStatus) return;

  const statusKey = {
    loading: "statsLoading",
    live: "statsLive",
    unavailable: "statsUnavailable"
  }[statsState];

  statsStatus.textContent = dictionary[statusKey];
}

function applyLanguage(language) {
  if (!translations[language]) language = "en";

  const dictionary = { ...translations[language], ...stellarShowcaseTranslations[language] };
  const labels = UI_LABELS[language] || UI_LABELS.en;

  document.documentElement.lang = language;

  document.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.textContent = dictionary[key];
    }
  });

  document.querySelectorAll("[data-i18n-aria]").forEach(element => {
    const key = element.dataset.i18nAria;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.setAttribute("aria-label", dictionary[key]);
    }
  });

  document.querySelectorAll("[data-i18n-html]").forEach(element => {
    const key = element.dataset.i18nHtml;
    if (Object.prototype.hasOwnProperty.call(dictionary, key)) {
      element.innerHTML = dictionary[key];
    }
  });

  document.title = labels.title;

  const metaDescription = document.querySelector('meta[name="description"]');
  const ogTitle = document.querySelector('meta[property="og:title"]');
  const ogDescription = document.querySelector('meta[property="og:description"]');

  if (metaDescription) metaDescription.content = labels.description;
  if (ogTitle) ogTitle.content = labels.ogTitle;
  if (ogDescription) ogDescription.content = labels.ogDescription;

  const brand = document.querySelector(".brand");
  const mainNav = document.querySelector("nav[aria-label]");
  const languageLabel = document.querySelector("#languageSelect");
  const community = document.querySelector(".community-strip");

  if (brand) brand.setAttribute("aria-label", labels.home);
  if (mainNav) mainNav.setAttribute("aria-label", labels.navigation);
  if (languageLabel) languageLabel.setAttribute("aria-label", labels.language);
  const languageText = document.querySelector('label[for="languageSelect"]');
  if (languageText) languageText.textContent = labels.language;
  if (community) community.setAttribute("aria-label", labels.community);

  if (menuToggle) {
    const isOpen = navLinks && navLinks.classList.contains("open");
    menuToggle.setAttribute("aria-label", isOpen ? labels.menuClose : labels.menuOpen);
  }

  document.dispatchEvent(new Event("stellar-language-change"));

  updateStatsStatus(dictionary);

  try {
    localStorage.setItem("stellar-language", language);
  } catch (_) {}
}

let savedLanguage = "en";

try {
  savedLanguage = localStorage.getItem("stellar-language") || "en";
} catch (_) {}

if (!translations[savedLanguage]) savedLanguage = "en";

if (languageSelect) {
  languageSelect.value = savedLanguage;
  languageSelect.addEventListener("change", event => {
    applyLanguage(event.target.value);
  });
}

applyLanguage(savedLanguage);

async function loadRegisteredUsers() {
  if (!userCounter || !statsStatus) return;

  try {
    const response = await fetch(STATS_ENDPOINT, {
      headers: { Accept: "application/json" },
      cache: "no-store"
    });

    if (!response.ok) throw new Error("Statistics endpoint unavailable");

    const data = await response.json();
    const count = data.registeredUsers;

    if (!Number.isSafeInteger(count) || count < 0) {
      throw new Error("Invalid statistics response");
    }

    userCounter.textContent = count.toLocaleString(document.documentElement.lang);
    statsState = "live";
    if (communityStrip) communityStrip.hidden = false;
  } catch (_) {
    userCounter.textContent = "—";
    statsState = "unavailable";
    if (communityStrip) communityStrip.hidden = true;
  }

  const dictionary = translations[document.documentElement.lang] || translations.en;
  updateStatsStatus(dictionary);
}

if (menuToggle && navLinks) {
  navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      applyLanguage(document.documentElement.lang);
    });
  });
}

const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

loadRegisteredUsers();
setInterval(loadRegisteredUsers, REFRESH_INTERVAL);
