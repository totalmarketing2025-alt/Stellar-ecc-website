(() => {
  const stage = document.getElementById('stellarScreenStage');
  if (!stage) return;

  const translations = {
    en: {
      pin: "Show PIN check", monitor: "Show monitoring",
      wanted: "Wanted Mode monitors selected USB, Bluetooth, Wi-Fi and power changes when enabled. A detected event starts a 10-second PIN check. If the check expires while alerts are allowed, Stellar clears its local app data on this Android device. With alerts blocked, the event stays pending PIN review.",
      guard: "Stellar Guard uses a nine-digit code to identify an account. If a user confirms sending a theft report and the code matches an active account, the server automatically revokes that account’s access. Other reports go to moderators for review. A matching code alone does not prove theft."
    },
    mk: {
      pin: "Прикажи PIN-проверка", monitor: "Прикажи следење",
      wanted: "Кога е вклучен, Wanted Mode следи одредени промени кај USB, Bluetooth, Wi-Fi и напојувањето. Кога ќе забележи настан, имаш 10 секунди да внесеш PIN. Ако времето истече додека известувањата се дозволени, Stellar ги брише своите локални податоци на тој Android уред. Ако известувањата се блокирани, настанот останува за проверка со PIN.",
      guard: "Stellar Guard користи деветцифрен код за да ја идентификува сметката. Откако корисникот ќе го потврди испраќањето на пријавата за кражба, серверот автоматски го укинува пристапот до сметката ако кодот се совпаѓа со активна сметка. Другите пријави ги разгледува модератор. Совпаѓањето на кодот само по себе не докажува кражба."
    },
    sq: {
      pin: "Shfaq kontrollin me PIN", monitor: "Shfaq monitorimin",
      wanted: "Kur aktivizohet, Wanted Mode monitoron ndryshime te USB, Bluetooth, Wi-Fi dhe furnizimi me energji. Një ngjarje nis një kontroll 10-sekondësh me PIN. Nëse koha mbaron ndërsa njoftimet lejohen, Stellar fshin të dhënat lokale në atë pajisje Android. Kur njoftimet bllokohen, ngjarja mbetet për verifikim me PIN.",
      guard: "Stellar Guard identifikon një llogari me kod nëntëshifror. Kur konfirmohet dërgimi i një raporti vjedhjeje dhe kodi përputhet me një llogari aktive, qasja e saj revokohet automatikisht. Moderatorët shqyrtojnë raportet e tjera. Përputhja e kodit nuk provon vjedhjen."
    },
    ru: {
      pin: "Показать проверку PIN", monitor: "Показать мониторинг",
      wanted: "Когда режим Wanted Mode включён, он отслеживает некоторые изменения USB, Bluetooth, Wi-Fi и питания. При событии даётся 10 секунд на ввод PIN. Если время истечёт и уведомления разрешены, Stellar удалит свои локальные данные на этом устройстве Android. Если уведомления заблокированы, событие останется для проверки с помощью PIN.",
      guard: "Stellar Guard определяет аккаунт по девятизначному коду. После подтверждения отправки сообщения о краже доступ автоматически отзывается, если код соответствует активному аккаунту. Остальные сообщения проверяют модераторы. Совпадение кода само по себе не доказывает кражу."
    },
    fr: {
      pin: "Afficher la vérification du PIN", monitor: "Afficher la surveillance",
      wanted: "Une fois activé, Wanted Mode surveille certains changements liés à l’USB, au Bluetooth, au Wi-Fi et à l’alimentation. Un événement déclenche une vérification du code PIN de 10 secondes. À l’expiration du délai, si les alertes sont autorisées, Stellar efface ses données locales sur cet appareil Android. Si les alertes sont bloquées, l’événement reste à vérifier par code PIN.",
      guard: "Stellar Guard identifie un compte par un code à neuf chiffres. Lorsque l’envoi d’un signalement de vol est confirmé et que le code correspond à un compte actif, son accès est automatiquement révoqué. Les modérateurs examinent les autres signalements. La correspondance du code ne prouve pas le vol."
    },
    it: {
      pin: "Mostra verifica del PIN", monitor: "Mostra monitoraggio",
      wanted: "Una volta attivata, la modalità Wanted Mode controlla alcune variazioni di USB, Bluetooth, Wi-Fi e alimentazione. Un evento avvia una verifica del PIN di 10 secondi. Se il tempo scade con gli avvisi consentiti, Stellar cancella i propri dati locali su quel dispositivo Android. Se gli avvisi sono bloccati, l’evento resta in attesa di verifica del PIN.",
      guard: "Stellar Guard identifica un account tramite un codice a nove cifre. Quando l’invio di una segnalazione di furto è confermato e il codice corrisponde a un account attivo, l’accesso viene revocato automaticamente. I moderatori esaminano le altre segnalazioni. La corrispondenza del codice non prova il furto."
    }
  };
  const tabs = [...document.querySelectorAll('.stellar-tab[data-screen]')];
  const image = stage.querySelector('img');
  const heading = document.getElementById('stellarScreenTitle');
  const description = document.getElementById('stellarScreenDescription');
  const hero = document.querySelector('.stellar-hero-phone img');
  const wantedView = document.createElement('button');
  wantedView.className = 'stellar-tab stellar-wanted-view';
  wantedView.type = 'button';
  wantedView.setAttribute('aria-controls', stage.id);
  description.after(wantedView);
  const descriptions = { chats: 'chat', inchat: 'inchat', voice: 'voice', video: 'video', security: 'security', settings: 'settings' };
  let selected = tabs[0];
  let showWantedPin = false;

  function render() {
    const language = document.documentElement.lang;
    const copy = translations[language] || translations.en;
    const labels = window.stellarShowcaseTranslations[language] || window.stellarShowcaseTranslations.en;
    const screen = selected.dataset.screen;
    hero.alt = labels.tabChats;
    heading.textContent = selected.textContent;
    description.textContent = copy[screen] || labels[descriptions[screen] + 'Desc'];
    wantedView.hidden = screen !== 'wanted';
    wantedView.textContent = showWantedPin ? copy.monitor : copy.pin;
    image.alt = screen === 'wanted' && showWantedPin ? copy.pin : selected.textContent;
    const imageKey = screen === 'wanted' && showWantedPin ? 'wanted-pin' : screen;
    const source = '/android-screens/' + imageKey + '.webp';
    if (image.getAttribute('src') !== source) image.src = source;
    stage.setAttribute('aria-labelledby', selected.id);
    for (const tab of tabs) {
      tab.setAttribute('aria-selected', String(tab === selected));
      tab.tabIndex = tab === selected ? 0 : -1;
    }
  }

  wantedView.addEventListener('click', () => {
    showWantedPin = !showWantedPin;
    render();
  });
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => {
      if (selected !== tab) showWantedPin = false;
      selected = tab;
      render();
    });
    tab.addEventListener('keydown', event => {
      let next;
      switch (event.key) {
        case 'ArrowLeft': next = (index - 1 + tabs.length) % tabs.length; break;
        case 'ArrowRight': next = (index + 1) % tabs.length; break;
        case 'Home': next = 0; break;
        case 'End': next = tabs.length - 1; break;
        default: return;
      }
      event.preventDefault();
      if (selected !== tabs[next]) showWantedPin = false;
      selected = tabs[next];
      render();
      selected.focus();
    });
  });
  document.addEventListener('stellar-language-change', render);
  render();
})();
