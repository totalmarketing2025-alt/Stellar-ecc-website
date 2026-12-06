const STATS_ENDPOINT = "/api/public/stats";
const REFRESH_INTERVAL = 60000;

const translations = {
en:{
navExperience:"Experience",experienceEyebrow:"01 / THE STELLAR EXPERIENCE",navOverview:"Overview",navSecurity:"Security",navFeatures:"Features",navGuidance:"Guidance",navDownload:"Download",navContact:"Contact",getApp:"Get the app",
eyebrow:"PRIVATE COMMUNICATION, REIMAGINED",heroTitle:"Your conversations.<br><span>Your space.</span>",heroCopy:"Stellar ECC brings your conversations together in one thoughtful space for everyday connection. Stay close to the people who matter, wherever the day takes you.",exploreApp:"Explore Stellar ECC",discoverSecurity:"Explore security",heroMeta:"A more personal way to stay connected.",
communityLabel:"THE STELLAR COMMUNITY",communityTitle:"Built for meaningful connections.",registeredLabel:"REGISTERED ACCOUNTS",statsLoading:"Connecting to public statistics…",statsLive:"Public statistics updated",statsUnavailable:"Statistics temporarily unavailable",
overviewEyebrow:"01 / THE PLATFORM",overviewTitle:'Communication with<br><span>privacy in focus.</span>',overviewCopy:"Created by I-WORKS in North Macedonia, Stellar brings messaging and calls together in a thoughtful space for everyday communication.",overviewNote:"Explore the protections described below, including their current scope and limitations.",
securityEyebrow:"02 / SECURITY & PRIVACY",securityTitle:"Privacy deserves<br><span>thoughtful design.</span>",securityIntro:"Stellar is shaped around a simple idea: communication should feel personal, considered and easy to make your own.",encryptionTitle:"Private conversations",encryptionCopy:"A considered space for the conversations you share every day.",deviceTitle:"Your Stellar experience",deviceCopy:"Thoughtful choices help make your Stellar experience feel like your own.",wantedTitle:"Wanted Mode",wantedCopy:"Wanted Mode adds another layer to the Stellar experience for people who want greater awareness around their account.",guardTitle:"Stellar GUARD",guardCopy:"A dedicated way to reach out with account concerns, with care for the people who make up the Stellar community.",previewStatus:"A STELLAR FEATURE",wantedNote:"Good communication begins with trust. Explore Stellar at your own pace and make the experience your own.",
featuresEyebrow:"03 / COMMUNICATION",featuresTitle:"Everything you need<br><span>to feel connected.</span>",featuresIntro:"Thoughtful ways to bring your conversations together.",messagingTitle:"Private messaging",messagingCopy:"One-to-one and group conversations with message-content protection.",voiceTitle:"Voice calls",voiceCopy:"Connect with people through voice communication.",videoTitle:"Video calls",videoCopy:"Bring conversations closer with video communication.",protectionTitle:"Device protection",protectionCopy:"Explore app access protection, local security events and user-controlled safety actions.",
guidanceEyebrow:"04 / SECURITY GUIDANCE",guidanceTitle:"A little care goes<br><span>a long way.</span>",guidanceIntro:"Help protect your account and device with these recommended practices.",tipOne:"Keep your account information private.",tipTwo:"Choose settings that suit the way you communicate.",tipThree:"Keep your devices current and in your care.",tipFour:"Share moments with the people you trust.",tipFive:"Stay thoughtful about what you share.",limitsTitle:"A thoughtful approach",limitsCopy:"The best connections begin with choices that feel right for you.",
downloadEyebrow:"05 / GET STARTED",downloadTitle:"Bring Stellar<br><span>into your day.</span>",downloadCopy:"Discover Stellar ECC, developed by I-WORKS.",downloadAndroid:"Download for Android",downloadAndroidRequirement:"Android 8.0 (API 26) or newer.",downloadWindows:"Download for Windows",downloadIos:"iOS — coming soon",downloadWindowsNote:"Windows 0.1.1+25 installer is available for download.",downloadRelease:"The latest Android release brings a smoother Stellar experience, ready to explore.",downloadReleaseLink:"Read Android release notes",downloadNote:"Android 0.1.3+31 · Android 8.0 (API 26) or newer.",contactEyebrow:"06 / CONTACT",securityTag1:"Private conversations",securityTag2:"Thoughtful design",securityTag3:"Your choices",contactTitle:"Get in touch.",contactCopy:"Questions, feedback or just want to learn more? We'd be glad to hear from you.",contactGeneral:"General inquiries",contactSupport:"Technical support",contactInfo:"General information",footerTagline:"Private communication. Thoughtfully built.",footerSecurity:"Security & privacy ↑",rights:"All rights reserved.",footerOrigin:"Developed in North Macedonia"
},
mk:{
navExperience:"Искуство",experienceEyebrow:"01 / ИСКУСТВОТО СО STELLAR",navOverview:"Преглед",navSecurity:"Безбедност",navFeatures:"Функции",navGuidance:"Препораки",navDownload:"Преземање",navContact:"Контакт",getApp:"Преземи ја апликацијата",
eyebrow:"ПРИВАТНА КОМУНИКАЦИЈА, НОВ ПРИСТАП",heroTitle:"Твоите разговори.<br><span>Твој простор.</span>",heroCopy:"Stellar ECC ги обединува разговорите во осмислен простор за секојдневна комуникација. Биди блиску до луѓето што ти значат, каде и да те однесе денот.",exploreApp:"Истражи го Stellar ECC",discoverSecurity:"Истражи ја безбедноста",heroMeta:"Повеќе свој начин да останеш поврзан.",
communityLabel:"ЗАЕДНИЦАТА STELLAR",communityTitle:"Создадена за значајни врски.",registeredLabel:"РЕГИСТРИРАНИ СМЕТКИ",statsLoading:"Поврзување со јавната статистика…",statsLive:"Јавната статистика е ажурирана",statsUnavailable:"Статистиката моментално не е достапна",
overviewEyebrow:"01 / ПЛАТФОРМАТА",overviewTitle:'Комуникација со<br><span>фокус на приватноста.</span>',overviewCopy:"Создаден од I-WORKS во Северна Македонија, Stellar ги обединува пораките и повиците во простор за секојдневна комуникација.",overviewNote:"Запознај се со опишаните заштити, нивниот тековен опсег и ограничувањата.",
securityEyebrow:"02 / БЕЗБЕДНОСТ И ПРИВАТНОСТ",securityTitle:"Приватноста заслужува<br><span>внимателен пристап.</span>",securityIntro:"Stellar се води од едноставна идеја: комуникацијата треба да биде лична, осмислена и прилагодена на тебе.",encryptionTitle:"Приватни разговори",encryptionCopy:"Осмислен простор за разговорите што ги споделуваш секој ден.",deviceTitle:"Твоето Stellar искуство",deviceCopy:"Практичните можности го прават Stellar искуство по твоја мерка.",wantedTitle:"Wanted Mode",wantedCopy:"Wanted Mode го надополнува Stellar за оние што сакаат поголема прегледност околу својата сметка.",guardTitle:"Stellar GUARD",guardCopy:"Посебен начин да побараш помош околу сметката, со внимание кон Stellar заедницата.",previewStatus:"ДЕЛ ОД STELLAR",wantedNote:"Добрата комуникација почнува со доверба. Истражувај го Stellar со свое темпо и приспособи го искуството на себе.",
featuresEyebrow:"03 / КОМУНИКАЦИЈА",featuresTitle:"Сè што ти треба<br><span>за да останеш поврзан.</span>",featuresIntro:"Осмислени начини за разговорите да ти бидат на едно место.",messagingTitle:"Приватни пораки",messagingCopy:"Разговори еден-на-еден и групни разговори со заштита на содржината на пораките.",voiceTitle:"Гласовни повици",voiceCopy:"Остани поврзан преку гласовна комуникација.",videoTitle:"Видео повици",videoCopy:"Приближи ги разговорите преку видео-комуникација.",protectionTitle:"Заштита на уредот",protectionCopy:"Истражи ја заштитата на пристапот до апликацијата, локалните безбедносни настани и дејствата што ги контролира корисникот.",
guidanceEyebrow:"04 / БЕЗБЕДНОСНИ ПРЕПОРАКИ",guidanceTitle:"Малку внимание<br><span>значи многу.</span>",guidanceIntro:"Заштити ги сметката и уредот со следниве препорачани практики.",tipOne:"Чувај ги податоците за сметката за себе.",tipTwo:"Избери поставки што ти одговараат.",tipThree:"Грижи се за уредите и одржувај ги ажурирани.",tipFour:"Споделувај моменти со луѓето на кои им веруваш.",tipFive:"Размисли што споделуваш.",limitsTitle:"Осмислен пристап",limitsCopy:"Добрите поврзувања почнуваат со избори што ти одговараат.",
downloadEyebrow:"05 / ЗАПОЧНИ",downloadTitle:"Вклучи го Stellar<br><span>во секојдневието.</span>",downloadCopy:"Запознај го Stellar ECC, развиен од I-WORKS.",downloadAndroid:"Преземи за Android",downloadAndroidRequirement:"Android 8.0 (API 26) или понова верзија.",downloadWindows:"Преземи за Windows",downloadIos:"iOS — наскоро",downloadWindowsNote:"Инсталерот за Windows 0.1.1+25 е достапен за преземање.",downloadRelease:"Најновата Android верзија нуди уште попријатно Stellar искуство.",downloadReleaseLink:"Прочитај ги Android белешките за изданието",downloadNote:"Android 0.1.3+31 · Android 8.0 (API 26) или понова верзија.",contactEyebrow:"06 / КОНТАКТ",securityTag1:"Приватни разговори",securityTag2:"Осмислен дизајн",securityTag3:"Твој избор",contactTitle:"Контактирај нè.",contactCopy:"Имаш прашање, предлог или сакаш да дознаеш повеќе? Пиши ни.",contactGeneral:"Општи прашања",contactSupport:"Техничка поддршка",contactInfo:"Општи информации",footerTagline:"Приватна комуникација. Внимателно создадена.",footerSecurity:"Безбедност и приватност ↑",rights:"Сите права се задржани.",footerOrigin:"Развиено во Северна Македонија"
},
sq:{
navExperience:"Përvoja",experienceEyebrow:"01 / PËRVOJA STELLAR",navOverview:"Përmbledhje",navSecurity:"Siguria",navFeatures:"Funksionet",navGuidance:"Udhëzime",navDownload:"Shkarko",navContact:"Kontakt",getApp:"Merr aplikacionin",
eyebrow:"KOMUNIKIM PRIVAT, I RIMENDUAR",heroTitle:"Bisedat tuaja.<br><span>Hapësira juaj.</span>",heroCopy:"Stellar ECC i sjell bisedat tuaja në një hapësirë të menduar për komunikimin e përditshëm. Qëndroni pranë njerëzve që kanë rëndësi për ju, kudo që t'ju çojë dita.",exploreApp:"Eksploroni Stellar ECC",discoverSecurity:"Eksploroni sigurinë",heroMeta:"Një mënyrë më personale për të qëndruar të lidhur.",
communityLabel:"KOMUNITETI STELLAR",communityTitle:"Krijuar për lidhje me kuptim.",registeredLabel:"LLOGARI TË REGJISTRUARA",statsLoading:"Po lidhet me statistikat publike…",statsLive:"Statistikat publike u përditësuan",statsUnavailable:"Statistikat nuk janë përkohësisht të disponueshme",
overviewEyebrow:"01 / PLATFORMA",overviewTitle:'Komunikim me<br><span>privatësinë në fokus.</span>',overviewCopy:"Krijuar nga I-WORKS në Maqedoninë e Veriut, Stellar bashkon mesazhet dhe telefonatat në një hapësirë të menduar për komunikimin e përditshëm.",overviewNote:"Njihuni me mbrojtjet e përshkruara më poshtë, përfshirë fushëveprimin dhe kufizimet e tyre aktuale.",
securityEyebrow:"02 / SIGURIA DHE PRIVATËSIA",securityTitle:"Privatësia meriton<br><span>kujdes të veçantë.</span>",securityIntro:"Stellar udhëhiqet nga një ide e thjeshtë: komunikimi duhet të jetë personal, i menduar dhe sipas mënyrës suaj.",encryptionTitle:"Biseda private",encryptionCopy:"Një hapësirë e menduar për bisedat që ndani çdo ditë.",deviceTitle:"Përvoja juaj Stellar",deviceCopy:"Mundësi të menduara ju ndihmojnë ta bëni përvojën Stellar tuajën.",wantedTitle:"Wanted Mode",wantedCopy:"Wanted Mode i shton përvojës Stellar një mundësi për ata që duan më shumë qartësi rreth llogarisë së tyre.",guardTitle:"Stellar GUARD",guardCopy:"Një mënyrë e veçantë për të kërkuar ndihmë për llogarinë, me kujdes për komunitetin Stellar.",previewStatus:"PJESË E STELLAR",wantedNote:"Komunikimi i mirë nis me besim. Eksploroni Stellar me ritmin tuaj dhe bëjeni përvojën personale.",
featuresEyebrow:"03 / KOMUNIKIMI",featuresTitle:"Gjithçka që ju duhet<br><span>për të qëndruar të lidhur.</span>",featuresIntro:"Mënyra të menduara për t’i mbajtur bisedat tuaja së bashku.",messagingTitle:"Mesazhe private",messagingCopy:"Biseda individuale dhe në grup me mbrojtje të përmbajtjes së mesazheve.",voiceTitle:"Thirrje zanore",voiceCopy:"Qëndroni të lidhur përmes komunikimit zanor.",videoTitle:"Thirrje video",videoCopy:"Afrojini bisedat me komunikim video.",protectionTitle:"Mbrojtja e pajisjes",protectionCopy:"Eksploroni mbrojtjen e qasjes në aplikacion, ngjarjet lokale të sigurisë dhe veprimet e kontrolluara nga përdoruesi.",
guidanceEyebrow:"04 / UDHËZIME PËR SIGURINË",guidanceTitle:"Pak kujdes<br><span>bën shumë.</span>",guidanceIntro:"Ndihmoni në mbrojtjen e llogarisë dhe pajisjes me këto praktika të rekomanduara.",tipOne:"Mbajini private të dhënat e llogarisë.",tipTwo:"Zgjidhni cilësimet që ju përshtaten.",tipThree:"Kujdesuni për pajisjet dhe mbajini të përditësuara.",tipFour:"Ndani momente me njerëzit që u besoni.",tipFive:"Mendoni me kujdes për atë që ndani.",limitsTitle:"Një qasje e menduar",limitsCopy:"Lidhjet e mira nisin me zgjedhje që ju përshtaten.",
downloadEyebrow:"05 / FILLONI",downloadTitle:"Silleni Stellar<br><span>në përditshmërinë tuaj.</span>",downloadCopy:"Zbuloni Stellar ECC, zhvilluar nga I-WORKS.",downloadAndroid:"Shkarko për Android",downloadAndroidRequirement:"Android 8.0 (API 26) ose më i ri.",downloadWindows:"Shkarko për Windows",downloadIos:"iOS — së shpejti",downloadWindowsNote:"Instaluesi Windows 0.1.1+25 është i disponueshëm për shkarkim.",downloadRelease:"Versioni më i ri për Android sjell një përvojë Stellar më të këndshme.",downloadReleaseLink:"Lexo shënimet e versionit Android",downloadNote:"Android 0.1.3+31 · Android 8.0 (API 26) ose më i ri.",contactEyebrow:"06 / KONTAKT",securityTag1:"Biseda private",securityTag2:"Dizajn i menduar",securityTag3:"Zgjedhjet tuaja",contactTitle:"Na kontaktoni.",contactCopy:"Pyetje, përshtypje apo dëshironi të dini më shumë? Na shkruani.",contactGeneral:"Pyetje të përgjithshme",contactSupport:"Mbështetje teknike",contactInfo:"Informacion i përgjithshëm",footerTagline:"Komunikim privat. I ndërtuar me kujdes.",footerSecurity:"Siguria dhe privatësia ↑",rights:"Të gjitha të drejtat të rezervuara.",footerOrigin:"Zhvilluar në Maqedoninë e Veriut"
},
ru:{
navExperience:"Опыт",experienceEyebrow:"01 / ОПЫТ STELLAR",navOverview:"Обзор",navSecurity:"Безопасность",navFeatures:"Возможности",navGuidance:"Рекомендации",navDownload:"Скачать",navContact:"Контакты",getApp:"Получить приложение",
eyebrow:"НОВЫЙ ВЗГЛЯД НА ЛИЧНОЕ ОБЩЕНИЕ",heroTitle:"Ваши разговоры.<br><span>Ваше пространство.</span>",heroCopy:"Stellar ECC объединяет ваши разговоры в удобном пространстве для повседневного общения. Оставайтесь ближе к тем, кто важен, где бы ни застал вас день.",exploreApp:"Открыть Stellar ECC",discoverSecurity:"О безопасности",heroMeta:"Более личный способ оставаться на связи.",
communityLabel:"СООБЩЕСТВО STELLAR",communityTitle:"Для значимых связей.",registeredLabel:"ЗАРЕГИСТРИРОВАННЫЕ АККАУНТЫ",statsLoading:"Подключение к общедоступной статистике…",statsLive:"Общедоступная статистика обновлена",statsUnavailable:"Статистика временно недоступна",
overviewEyebrow:"01 / ПЛАТФОРМА",overviewTitle:'Общение с акцентом<br><span>на конфиденциальность.</span>',overviewCopy:"Созданный I-WORKS в Северной Македонии, Stellar объединяет сообщения и звонки в продуманном пространстве для повседневного общения.",overviewNote:"Ознакомьтесь с описанными ниже средствами защиты, их текущими возможностями и ограничениями.",
securityEyebrow:"02 / БЕЗОПАСНОСТЬ И КОНФИДЕНЦИАЛЬНОСТЬ",securityTitle:"Конфиденциальность заслуживает<br><span>внимательного подхода.</span>",securityIntro:"В основе Stellar — простая идея: общение должно быть личным, продуманным и удобным для вас.",encryptionTitle:"Личные разговоры",encryptionCopy:"Продуманное пространство для общения каждый день.",deviceTitle:"Ваш опыт Stellar",deviceCopy:"Удобные возможности помогают сделать опыт Stellar по-настоящему вашим.",wantedTitle:"Wanted Mode",wantedCopy:"Wanted Mode дополняет Stellar для тех, кому важно лучше ориентироваться в вопросах своего аккаунта.",guardTitle:"Stellar GUARD",guardCopy:"Отдельный способ обратиться по вопросам аккаунта с вниманием к сообществу Stellar.",previewStatus:"ЧАСТЬ STELLAR",wantedNote:"Хорошее общение начинается с доверия. Изучайте Stellar в своём темпе и настраивайте опыт под себя.",
featuresEyebrow:"03 / ОБЩЕНИЕ",featuresTitle:"Всё необходимое,<br><span>чтобы быть на связи.</span>",featuresIntro:"Продуманные возможности для общения в одном месте.",messagingTitle:"Личные сообщения",messagingCopy:"Личные и групповые беседы с защитой содержимого сообщений.",voiceTitle:"Голосовые звонки",voiceCopy:"Оставайтесь на связи с помощью голосового общения.",videoTitle:"Видеозвонки",videoCopy:"Станьте ближе благодаря видеосвязи.",protectionTitle:"Защита устройства",protectionCopy:"Защита доступа к приложению, локальные события безопасности и действия под контролем пользователя.",
guidanceEyebrow:"04 / РЕКОМЕНДАЦИИ ПО БЕЗОПАСНОСТИ",guidanceTitle:"Немного внимания<br><span>много значит.</span>",guidanceIntro:"Помогите защитить аккаунт и устройство с помощью следующих рекомендаций.",tipOne:"Не распространяйте данные своего аккаунта.",tipTwo:"Выбирайте настройки, которые подходят вам.",tipThree:"Берегите устройства и поддерживайте их в актуальном состоянии.",tipFour:"Делитесь моментами с теми, кому доверяете.",tipFive:"Обдумывайте, чем делитесь.",limitsTitle:"Продуманный подход",limitsCopy:"Хорошее общение начинается с решений, которые подходят именно вам.",
downloadEyebrow:"05 / НАЧАТЬ",downloadTitle:"Откройте Stellar<br><span>для себя.</span>",downloadCopy:"Откройте для себя Stellar ECC от I-WORKS.",downloadAndroid:"Скачать для Android",downloadAndroidRequirement:"Android 8.0 (API 26) или новее.",downloadWindows:"Скачать для Windows",downloadIos:"iOS — скоро",downloadWindowsNote:"Установщик Windows 0.1.1+25 доступен для скачивания.",downloadRelease:"Последняя версия Android делает Stellar ещё удобнее.",downloadReleaseLink:"Читать примечания к Android-релизу",downloadNote:"Android 0.1.3+31 · Android 8.0 (API 26) или новее.",contactEyebrow:"06 / КОНТАКТЫ",securityTag1:"Личные разговоры",securityTag2:"Продуманный дизайн",securityTag3:"Ваш выбор",contactTitle:"Свяжитесь с нами.",contactCopy:"Есть вопросы, предложения или хотите узнать больше? Напишите нам.",contactGeneral:"Общие вопросы",contactSupport:"Техническая поддержка",contactInfo:"Общая информация",footerTagline:"Личное общение. Продуманный подход.",footerSecurity:"Безопасность и конфиденциальность ↑",rights:"Все права защищены.",footerOrigin:"Разработано в Северной Македонии"
},
fr:{
navExperience:"Expérience",experienceEyebrow:"01 / L’EXPÉRIENCE STELLAR",navOverview:"Présentation",navSecurity:"Sécurité",navFeatures:"Fonctionnalités",navGuidance:"Conseils",navDownload:"Télécharger",navContact:"Contact",getApp:"Obtenir l’application",
eyebrow:"LA COMMUNICATION PRIVÉE REPENSÉE",heroTitle:"Vos conversations.<br><span>Votre espace.</span>",heroCopy:"Stellar ECC réunit vos conversations dans un espace simple, pensé pour le quotidien. Restez proche des personnes qui comptent, où que la journée vous mène.",exploreApp:"Découvrir Stellar ECC",discoverSecurity:"Découvrir la sécurité",heroMeta:"Une façon plus personnelle de rester en contact.",
communityLabel:"LA COMMUNAUTÉ STELLAR",communityTitle:"Conçue pour des liens qui comptent.",registeredLabel:"COMPTES INSCRITS",statsLoading:"Connexion aux statistiques publiques…",statsLive:"Statistiques publiques mises à jour",statsUnavailable:"Statistiques temporairement indisponibles",
overviewEyebrow:"01 / LA PLATEFORME",overviewTitle:'Communiquer avec<br><span>la confidentialité au centre.</span>',overviewCopy:"Créé par I-WORKS en Macédoine du Nord, Stellar réunit messages et appels dans un espace pensé pour les échanges du quotidien.",overviewNote:"Découvrez les protections décrites ci-dessous, leur portée actuelle et leurs limites.",
securityEyebrow:"02 / SÉCURITÉ ET CONFIDENTIALITÉ",securityTitle:"La confidentialité mérite<br><span>une attention particulière.</span>",securityIntro:"Stellar s’inspire d’une idée simple : la communication doit être personnelle, réfléchie et adaptée à chacun.",encryptionTitle:"Des échanges personnels",encryptionCopy:"Un espace pensé pour les échanges que vous partagez chaque jour.",deviceTitle:"Votre expérience Stellar",deviceCopy:"Des options bien pensées vous permettent de faire de Stellar votre propre expérience.",wantedTitle:"Wanted Mode",wantedCopy:"Wanted Mode enrichit l’expérience Stellar pour celles et ceux qui souhaitent mieux suivre leur compte.",guardTitle:"Stellar GUARD",guardCopy:"Un moyen dédié de nous contacter au sujet de votre compte, avec attention pour la communauté Stellar.",previewStatus:"AU CŒUR DE STELLAR",wantedNote:"Une bonne communication commence par la confiance. Découvrez Stellar à votre rythme et faites-en une expérience personnelle.",
featuresEyebrow:"03 / COMMUNICATION",featuresTitle:"Tout pour<br><span>rester en contact.</span>",featuresIntro:"Des façons bien pensées de réunir vos conversations.",messagingTitle:"Messagerie privée",messagingCopy:"Conversations individuelles et de groupe avec protection du contenu des messages.",voiceTitle:"Appels vocaux",voiceCopy:"Restez en contact grâce aux communications vocales.",videoTitle:"Appels vidéo",videoCopy:"Rapprochez les conversations grâce à la vidéo.",protectionTitle:"Protection de l’appareil",protectionCopy:"Protection de l’accès à l’application, événements de sécurité locaux et actions contrôlées par l’utilisateur.",
guidanceEyebrow:"04 / CONSEILS DE SÉCURITÉ",guidanceTitle:"Un peu d’attention<br><span>fait la différence.</span>",guidanceIntro:"Contribuez à protéger votre compte et votre appareil grâce à ces bonnes pratiques.",tipOne:"Gardez vos informations de compte personnelles.",tipTwo:"Choisissez les réglages qui vous conviennent.",tipThree:"Prenez soin de vos appareils et gardez-les à jour.",tipFour:"Partagez des moments avec les personnes de confiance.",tipFive:"Réfléchissez à ce que vous partagez.",limitsTitle:"Une approche réfléchie",limitsCopy:"Les échanges de qualité commencent par des choix qui vous ressemblent.",
downloadEyebrow:"05 / COMMENCER",downloadTitle:"Faites une place à Stellar<br><span>dans votre quotidien.</span>",downloadCopy:"Découvrez Stellar ECC, développé par I-WORKS.",downloadAndroid:"Télécharger pour Android",downloadAndroidRequirement:"Android 8.0 (API 26) ou version ultérieure.",downloadWindows:"Télécharger pour Windows",downloadIos:"iOS — bientôt disponible",downloadWindowsNote:"L’installateur Windows 0.1.1+25 est disponible au téléchargement.",downloadRelease:"La dernière version Android offre une expérience Stellar encore plus agréable.",downloadReleaseLink:"Lire les notes de version Android",downloadNote:"Android 0.1.3+31 · Android 8.0 (API 26) ou version ultérieure.",contactEyebrow:"06 / CONTACT",securityTag1:"Échanges personnels",securityTag2:"Design réfléchi",securityTag3:"Vos choix",contactTitle:"Contactez-nous.",contactCopy:"Une question, une remarque ou envie d’en savoir plus ? Écrivez-nous.",contactGeneral:"Demandes générales",contactSupport:"Assistance technique",contactInfo:"Informations générales",footerTagline:"Communication privée. Conçue avec soin.",footerSecurity:"Sécurité et confidentialité ↑",rights:"Tous droits réservés.",footerOrigin:"Développé en Macédoine du Nord"
},
it:{
navExperience:"Esperienza",experienceEyebrow:"01 / L’ESPERIENZA STELLAR",navOverview:"Panoramica",navSecurity:"Sicurezza",navFeatures:"Funzioni",navGuidance:"Consigli",navDownload:"Download",navContact:"Contatti",getApp:"Scarica l’app",
eyebrow:"LA COMUNICAZIONE PRIVATA, RIPENSATA",heroTitle:"Le tue conversazioni.<br><span>Il tuo spazio.</span>",heroCopy:"Stellar ECC riunisce le tue conversazioni in uno spazio semplice, pensato per ogni giorno. Resta vicino alle persone che contano, ovunque ti porti la giornata.",exploreApp:"Scopri Stellar ECC",discoverSecurity:"Scopri la sicurezza",heroMeta:"Un modo più personale per restare in contatto.",
communityLabel:"LA COMMUNITY STELLAR",communityTitle:"Creata per connessioni significative.",registeredLabel:"ACCOUNT REGISTRATI",statsLoading:"Connessione alle statistiche pubbliche…",statsLive:"Statistiche pubbliche aggiornate",statsUnavailable:"Statistiche temporaneamente non disponibili",
overviewEyebrow:"01 / LA PIATTAFORMA",overviewTitle:'Comunicazione con<br><span>la privacy al centro.</span>',overviewCopy:"Creato da I-WORKS in Macedonia del Nord, Stellar riunisce messaggi e chiamate in uno spazio pensato per la comunicazione di ogni giorno.",overviewNote:"Scopri le protezioni descritte di seguito, il loro ambito attuale e i relativi limiti.",
securityEyebrow:"02 / SICUREZZA E PRIVACY",securityTitle:"La privacy merita<br><span>attenzione e cura.</span>",securityIntro:"Stellar nasce da un’idea semplice: la comunicazione deve essere personale, attenta e adatta a te.",encryptionTitle:"Conversazioni private",encryptionCopy:"Uno spazio pensato per le conversazioni che condividi ogni giorno.",deviceTitle:"La tua esperienza Stellar",deviceCopy:"Opzioni curate ti aiutano a rendere Stellar davvero tuo.",wantedTitle:"Wanted Mode",wantedCopy:"Wanted Mode arricchisce l’esperienza Stellar per chi desidera maggiore consapevolezza sul proprio account.",guardTitle:"Stellar GUARD",guardCopy:"Un modo dedicato per contattarci riguardo al tuo account, con attenzione alla comunità Stellar.",previewStatus:"NEL MONDO STELLAR",wantedNote:"La buona comunicazione nasce dalla fiducia. Scopri Stellar con i tuoi tempi e rendi personale la tua esperienza.",
featuresEyebrow:"03 / COMUNICAZIONE",featuresTitle:"Tutto ciò che serve<br><span>per sentirsi connessi.</span>",featuresIntro:"Modi semplici e curati per riunire le tue conversazioni.",messagingTitle:"Messaggistica privata",messagingCopy:"Conversazioni individuali e di gruppo con protezione del contenuto dei messaggi.",voiceTitle:"Chiamate vocali",voiceCopy:"Resta in contatto tramite comunicazione vocale.",videoTitle:"Videochiamate",videoCopy:"Avvicina le conversazioni con la comunicazione video.",protectionTitle:"Protezione del dispositivo",protectionCopy:"Protezione dell’accesso all’app, eventi di sicurezza locali e azioni controllate dall’utente.",
guidanceEyebrow:"04 / CONSIGLI PER LA SICUREZZA",guidanceTitle:"Un po’ di attenzione<br><span>fa la differenza.</span>",guidanceIntro:"Aiuta a proteggere account e dispositivo con queste pratiche consigliate.",tipOne:"Tieni per te i dati del tuo account.",tipTwo:"Scegli le impostazioni più adatte a te.",tipThree:"Prenditi cura dei dispositivi e mantienili aggiornati.",tipFour:"Condividi momenti con le persone di cui ti fidi.",tipFive:"Pensa a ciò che condividi.",limitsTitle:"Un approccio attento",limitsCopy:"Le relazioni migliori iniziano con scelte che ti fanno sentire a tuo agio.",
downloadEyebrow:"05 / INIZIA",downloadTitle:"Porta Stellar<br><span>nella tua giornata.</span>",downloadCopy:"Scopri Stellar ECC, sviluppato da I-WORKS.",downloadAndroid:"Scarica per Android",downloadAndroidRequirement:"Android 8.0 (API 26) o successivo.",downloadWindows:"Scarica per Windows",downloadIos:"iOS — prossimamente",downloadWindowsNote:"L’installer Windows 0.1.1+25 è disponibile per il download.",downloadRelease:"L’ultima versione Android offre un’esperienza Stellar ancora più fluida.",downloadReleaseLink:"Leggi le note di rilascio Android",downloadNote:"Android 0.1.3+31 · Android 8.0 (API 26) o successivo.",contactEyebrow:"06 / CONTATTI",securityTag1:"Conversazioni private",securityTag2:"Design curato",securityTag3:"Le tue scelte",contactTitle:"Contattaci.",contactCopy:"Domande, idee o vuoi saperne di più? Scrivici.",contactGeneral:"Richieste generali",contactSupport:"Assistenza tecnica",contactInfo:"Informazioni generali",footerTagline:"Comunicazione privata. Progettata con cura.",footerSecurity:"Sicurezza e privacy ↑",rights:"Tutti i diritti riservati.",footerOrigin:"Sviluppato in Macedonia del Nord"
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
