// Saskarnes teksti trīs valodās (LV / EN / RU)
(function () {
  const I = window.I18N;
  I.lv.ui = {
    tagline: '✦ Astroloģija · Taro · Likteņa zīmes ✦', pathAstroTitle: 'Dzimšanas horoskops', pathAstroText: 'Uzzīmējam jūsu zvaigžņu karti pēc precīziem aprēķiniem: planētas, mājas, mīlestība un veiksme, un čats ar zvaigžņu skaidrotāju.', pathTarotTitle: 'Taro kārtis', pathTarotText: 'Uzdodiet jautājumu, izvelciet kārti un uzziniet, ko tā saka.', soon: '✦ Drīzumā ✦', tarotGo: '✦ Izvilkt kārti ✦', loveGo: '✦ Pārbaudīt saderību ✦',
    pathLoveTitle: 'Saderība', pathLoveText: 'Ievadiet divu cilvēku datumus un uzziniet, cik labi sader jūsu zvaigznes: mīlestība, kaisle, sarunas un uzticēšanās. ',
    lPname: 'Vietas nosaukums (pilsēta, valsts)', pnamePh: 'Piemēram: Cēsis, Latvija', linkManual: 'vai ievadīt koordinātas pašam', looking: 'Meklēju vietu…', errPlace: 'Šādu vietu neatradu. Lūdzu, izvēlieties tuvāko pilsētu no saraksta.', errPlaceEmpty: 'Lūdzu, ierakstiet dzimšanas vietu.', groupOrder: ['lv','eu','world'],
    home: 'Sākums', backHome: 'Atgriezties uz sākumu',
    code: 'lv', htmlLang: 'lv', aiLang: 'Latvian',
    title: 'Lunara Arkana', sub: 'Zvaigžņu zīmes un kāršu stāsti',
    start: '✦ Sākt jaunu sesiju ✦', hint: 'Uzziniet, ko par jums stāsta zvaigznes: mīlestība, veiksme un raksturs.',
    guest: 'Viesis', newsess: '↩ Jauna sesija', otherPlace: 'cita vieta',
    magicLabel: 'Ierakstiet vai ierunājiet visu vienā teikumā', magicPh: 'Piemēram: dzimu 1990. gada 15. maijā pulksten 14:30 Cēsīs',
    mic: '🎤 Ierunāt', micStop: '⏹ Apturēt', fill: '✨ Aizpildīt automātiski',
    listening: 'Klausos… runājiet un pēc tam spiediet „Apturēt".', thinking: 'Domāju…',
    needInput: 'Vispirms ierakstiet vai ierunājiet savus datus.',
    filledGo: p => 'Dati aizpildīti' + (p ? ' (vieta: ' + p + ')' : '') + ', aprēķinu horoskopu…',
    missing: l => 'Nesapratu: ' + l.join(', ') + '. Papildiniet tālāk vai ierakstiet vēlreiz.',
    missDate: 'datumu', missTime: 'laiku', missPlace: 'vietu',
    fillFail: 'Neizdevās aizpildīt automātiski. Ievadiet datus pašu.', micDenied: 'Mikrofons nav atļauts. Varat rakstīt tekstu.', micFail: 'Balss ievade neizdevās, rakstiet tekstu.',
    lName: 'Vārds (nav obligāts)', lDate: 'Dzimšanas datums', lTime: 'Dzimšanas laiks (vietējais; ja nezināt, atstājiet tukšu)', lPlace: 'Dzimšanas vieta', optOther: 'Cita vieta (ierakstīt pašam)…',
    lLat: 'Platums (piem. 56.95)', lLon: 'Garums (piem. 24.11; rietumos ar mīnusu)', lTz: 'Laika josla (piem. Europe/Riga)', lUtc: 'vai nobīde no UTC stundās (piem. 2)',
    lNotime: 'Dzimšanas laiku nezinu (mājas netiks rādītas)', go: 'Lasīt manas zvaigznes',
    errDate: 'Lūdzu, ievadiet dzimšanas datumu.', errTime: 'Lūdzu, ievadiet laiku vai atzīmējiet, ka laiks nav zināms.',
    errTz: 'Laika josla nav atpazīta. Izmantojiet formu Europe/Riga vai ievadiet nobīdi no UTC.', errManual: 'Lūdzu, ievadiet platumu, garumu un laika joslu vai nobīdi no UTC (piemēram, 2).',
    errCalc: m => 'Radās kļūda aprēķinā: ' + m,
    legend: 'Zaļas līnijas: labvēlīgi aspekti · Sarkanas: spriedze · Dzeltenas: savienojumi · ℞ atpakaļejoša kustība',
    tableTitle: 'Planētu tabula', th: ['Planēta', 'Zīme', 'Grādi', 'Māja'], house: n => n + '. māja', asc: 'Ascendents', mc: 'Debesu vidus',
    info: (name, utc, off) => (name ? name + ' · ' : '') + 'Laiks pēc pasaules laika (UTC): ' + utc + ' (laika josla UTC' + off + ')',
    infoNoTime: ' · Dzimšanas laiks nav zināms, tāpēc mājas un ascendents nav rādīti, un Mēness pozīcija var nedaudz atšķirties.',
    infoHouses: t => ' · Māju sistēma: ' + (t === 'Placidus' ? 'Placidus' : 'veselu zīmju'),
    chatTitle: '💬 Jautājiet par savu horoskopu', chatPh: 'Rakstiet jautājumu un spiediet Enter', send: 'Sūtīt',
    chatNA: 'Čats šeit nav pieejams. Atveriet lapu Claude lietotnē.', chatErr: 'Neizdevās saņemt atbildi. Mēģiniet vēlreiz.', chatRate: 'Neizdevās saņemt atbildi (pārāk daudz pieprasījumu, pagaidiet brīdi).', chatDenied: 'Neizdevās saņemt atbildi (atļauja nav dota).',
    cOverall: 'Jūs kopumā', cPers: 'Personība', cWork: 'Karjera un darbs', cMoney: 'Nauda un vērtības', tapTheme: 'Nospiediet uz tēmas, lai atvērtu pilnu aprakstu', cLove: '♥ Mīlestība un attiecības', cLuck: '✦ Veiksme un iespējas', cExtra: 'Papildus',
    pIn: (p, i) => p + ' ' + I.lv.signGen[i] + ' zīmē', pHouse: (p, n) => p + ' ' + n + '. mājā',
    themes: t => ' (tēmas: ' + t + ')', moonLove: p => p + ' parāda, ko jūs emocionāli vēlaties attiecībās: ', seventh: s => '7. māja (partnerība) ' + s,
    aspHead: p => p + ' aspekti:', aspTitle: 'planētas', these: 'šīs planētas', retroList: 'Atpakaļejošās planētas',
    satLine: (s, n) => s + (n ? ', ' + n + '. mājā' : ''),
    groups: { lv: 'Latvija', eu: 'Eiropa', world: 'Citur pasaulē' }
  };
  I.lv.signGen = ['Auna','Vērša','Dvīņu','Vēža','Lauvas','Jaunavas','Svaru','Skorpiona','Strēlnieka','Mežāža','Ūdensvīra','Zivju'];

  I.en.ui = {
    tagline: '✦ Astrology · Tarot · Signs of Fate ✦', pathAstroTitle: 'Birth Chart', pathAstroText: 'We draw your star map from precise calculations: planets, houses, love and luck, and a chat with a star interpreter.', pathTarotTitle: 'Tarot Cards', pathTarotText: 'Ask a question, draw a card and discover what it says.', soon: '✦ Coming soon ✦', tarotGo: '✦ Draw a card ✦', loveGo: '✦ Check compatibility ✦',
    pathLoveTitle: 'Compatibility', pathLoveText: 'Enter two people’s birth dates and see how well your stars match: love, passion, conversation and trust.',
    lPname: 'Place name (city, country)', pnamePh: 'For example: Boston, USA', linkManual: 'or enter coordinates yourself', looking: 'Looking up the place…', errPlace: 'Could not find that place. Please choose the nearest city from the list.', errPlaceEmpty: 'Please enter the place of birth.', groupOrder: ['eu','world','lv'],
    home: 'Home', backHome: 'Back to the start',
    code: 'en', htmlLang: 'en', aiLang: 'English',
    title: 'Lunara Arcana', sub: 'The stars and the stories of the cards',
    start: '✦ Start a new session ✦', hint: 'Find out what the stars say about you: love, luck and character.',
    guest: 'Guest', newsess: '↩ New session', otherPlace: 'other place',
    magicLabel: 'Type or say everything in one sentence', magicPh: 'For example: I was born on 15 May 1990 at 2:30 pm in Cēsis',
    mic: '🎤 Speak', micStop: '⏹ Stop', fill: '✨ Fill in automatically',
    listening: 'Listening… speak, then press “Stop”.', thinking: 'Thinking…',
    needInput: 'First type or say your details.',
    filledGo: p => 'Details filled in' + (p ? ' (place: ' + p + ')' : '') + ', calculating your chart…',
    missing: l => 'I did not understand: ' + l.join(', ') + '. Add it below or try again.',
    missDate: 'the date', missTime: 'the time', missPlace: 'the place',
    fillFail: 'Automatic fill failed. Please enter the details yourself.', micDenied: 'Microphone not allowed. You can type instead.', micFail: 'Voice input failed, please type.',
    lName: 'Name (optional)', lDate: 'Date of birth', lTime: 'Time of birth (local; leave empty if unknown)', lPlace: 'Place of birth', optOther: 'Other place (type it yourself)…',
    lLat: 'Latitude (e.g. 56.95)', lLon: 'Longitude (e.g. 24.11; west is negative)', lTz: 'Time zone (e.g. Europe/Riga)', lUtc: 'or offset from UTC in hours (e.g. 2)',
    lNotime: 'I do not know the time of birth (houses will not be shown)', go: 'Read my stars',
    errDate: 'Please enter the date of birth.', errTime: 'Please enter the time or tick that the time is unknown.',
    errTz: 'Time zone not recognised. Use a form like Europe/Riga or enter the offset from UTC.', errManual: 'Please enter latitude, longitude and a time zone or offset from UTC (for example 2).',
    errCalc: m => 'Calculation error: ' + m,
    legend: 'Green lines: favourable aspects · Red: tension · Yellow: conjunctions · ℞ retrograde motion',
    tableTitle: 'Planet table', th: ['Planet', 'Sign', 'Degrees', 'House'], house: n => 'House ' + n, asc: 'Ascendant', mc: 'Midheaven',
    info: (name, utc, off) => (name ? name + ' · ' : '') + 'Universal time (UTC): ' + utc + ' (time zone UTC' + off + ')',
    infoNoTime: ' · Time of birth unknown, so houses and the ascendant are not shown, and the Moon position may differ slightly.',
    infoHouses: t => ' · House system: ' + (t === 'Placidus' ? 'Placidus' : 'whole sign'),
    chatTitle: '💬 Ask about your chart', chatPh: 'Type a question and press Enter', send: 'Send',
    chatNA: 'Chat is not available here. Open the page in the Claude app.', chatErr: 'Could not get an answer. Please try again.', chatRate: 'Could not get an answer (too many requests, wait a moment).', chatDenied: 'Could not get an answer (permission not given).',
    cOverall: 'You overall', cPers: 'Personality', cWork: 'Career and work', cMoney: 'Money and values', tapTheme: 'Tap a topic to open the full description', cLove: '♥ Love and relationships', cLuck: '✦ Luck and opportunities', cExtra: 'Extra',
    pIn: (p, i) => p + ' in ' + I.en.signs[i], pHouse: (p, n) => p + ' in house ' + n,
    themes: t => ' (themes: ' + t + ')', moonLove: p => p + ' shows what you emotionally want in relationships: ', seventh: s => '7th house (partnership) ' + s,
    aspHead: p => p + ' aspects:', these: 'these planets', retroList: 'Retrograde planets',
    satLine: (s, n) => s + (n ? ', house ' + n : ''),
    groups: { lv: 'Latvia', eu: 'Europe', world: 'Elsewhere in the world' }
  };
  I.en.signIn = I.en.signs.map(s => 'in ' + s);

  I.ru.ui = {
    tagline: '✦ Астрология · Таро · Знаки судьбы ✦', pathAstroTitle: 'Натальная карта', pathAstroText: 'Рисуем вашу звёздную карту по точным расчётам: планеты, дома, любовь и удача, и чат с толкователем звёзд.', pathTarotTitle: 'Карты Таро', pathTarotText: 'Задайте вопрос, вытяните карту и узнайте, что она говорит.', soon: '✦ Скоро ✦', tarotGo: '✦ Вытянуть карту ✦', loveGo: '✦ Проверить совместимость ✦',
    pathLoveTitle: 'Совместимость', pathLoveText: 'Введите даты рождения двоих и узнайте, как совпадают ваши звёзды: любовь, страсть, общение и доверие.',
    lPname: 'Название места (город, страна)', pnamePh: 'Например: Бостон, США', linkManual: 'или ввести координаты самому', looking: 'Ищу место…', errPlace: 'Такое место не найдено. Пожалуйста, выберите ближайший город из списка.', errPlaceEmpty: 'Пожалуйста, укажите место рождения.', groupOrder: ['eu','world','lv'],
    home: 'Главная', backHome: 'Вернуться в начало',
    code: 'ru', htmlLang: 'ru', aiLang: 'Russian',
    title: 'Lunara Arcana', sub: 'Звёзды и истории карт',
    start: '✦ Начать новую сессию ✦', hint: 'Узнайте, что о вас говорят звёзды: любовь, удача и характер.',
    guest: 'Гость', newsess: '↩ Новая сессия', otherPlace: 'другое место',
    magicLabel: 'Напишите или произнесите всё одним предложением', magicPh: 'Например: я родился 15 мая 1990 года в 14:30 в Цесисе',
    mic: '🎤 Сказать', micStop: '⏹ Остановить', fill: '✨ Заполнить автоматически',
    listening: 'Слушаю… говорите, затем нажмите «Остановить».', thinking: 'Думаю…',
    needInput: 'Сначала напишите или произнесите свои данные.',
    filledGo: p => 'Данные заполнены' + (p ? ' (место: ' + p + ')' : '') + ', считаю карту…',
    missing: l => 'Не понял: ' + l.join(', ') + '. Дополните ниже или повторите.',
    missDate: 'дату', missTime: 'время', missPlace: 'место',
    fillFail: 'Не удалось заполнить автоматически. Введите данные сами.', micDenied: 'Микрофон не разрешён. Можно написать текст.', micFail: 'Голосовой ввод не удался, напишите текст.',
    lName: 'Имя (необязательно)', lDate: 'Дата рождения', lTime: 'Время рождения (местное; если не знаете, оставьте пустым)', lPlace: 'Место рождения', optOther: 'Другое место (написать самому)…',
    lLat: 'Широта (напр. 56.95)', lLon: 'Долгота (напр. 24.11; запад — с минусом)', lTz: 'Часовой пояс (напр. Europe/Riga)', lUtc: 'или смещение от UTC в часах (напр. 2)',
    lNotime: 'Время рождения не знаю (дома показаны не будут)', go: 'Читать мои звёзды',
    errDate: 'Пожалуйста, введите дату рождения.', errTime: 'Пожалуйста, введите время или отметьте, что время неизвестно.',
    errTz: 'Часовой пояс не распознан. Используйте вид Europe/Riga или введите смещение от UTC.', errManual: 'Пожалуйста, введите широту, долготу и часовой пояс или смещение от UTC (например, 2).',
    errCalc: m => 'Ошибка расчёта: ' + m,
    legend: 'Зелёные линии: благоприятные аспекты · Красные: напряжение · Жёлтые: соединения · ℞ ретроградное движение',
    tableTitle: 'Таблица планет', th: ['Планета', 'Знак', 'Градусы', 'Дом'], house: n => n + '-й дом', asc: 'Асцендент', mc: 'Середина неба',
    info: (name, utc, off) => (name ? name + ' · ' : '') + 'Всемирное время (UTC): ' + utc + ' (часовой пояс UTC' + off + ')',
    infoNoTime: ' · Время рождения неизвестно, поэтому дома и асцендент не показаны, а положение Луны может немного отличаться.',
    infoHouses: t => ' · Система домов: ' + (t === 'Placidus' ? 'Плацидус' : 'равные знаки'),
    chatTitle: '💬 Спросите о своей карте', chatPh: 'Напишите вопрос и нажмите Enter', send: 'Отправить',
    chatNA: 'Чат здесь недоступен. Откройте страницу в приложении Claude.', chatErr: 'Не удалось получить ответ. Попробуйте ещё раз.', chatRate: 'Не удалось получить ответ (слишком много запросов, подождите).', chatDenied: 'Не удалось получить ответ (нет разрешения).',
    cOverall: 'Вы в целом', cPers: 'Личность', cWork: 'Карьера и работа', cMoney: 'Деньги и ценности', tapTheme: 'Нажмите на тему, чтобы открыть полное описание', cLove: '♥ Любовь и отношения', cLuck: '✦ Удача и возможности', cExtra: 'Дополнительно',
    pIn: (p, i) => p + ' ' + I.ru.signIn[i], pHouse: (p, n) => p + ' в ' + n + '-м доме',
    themes: t => ' (темы: ' + t + ')', moonLove: p => p + ' показывает, чего вы эмоционально хотите в отношениях: ', seventh: s => '7-й дом (партнёрство) ' + s,
    aspHead: p => 'Аспекты: ' + p, these: 'эти планеты', retroList: 'Ретроградные планеты',
    satLine: (s, n) => s + (n ? ', ' + n + '-й дом' : ''),
    groups: { lv: 'Латвия', eu: 'Европа', world: 'Другие страны' }
  };
  I.ru.signIn = ['в Овне','в Тельце','в Близнецах','в Раке','во Льве','в Деве','в Весах','в Скорпионе','в Стрельце','в Козероге','в Водолее','в Рыбах'];
  I.lv.signIn = I.lv.signGen.map(s => s + ' zīmē');
  I.lv.ui.pIn = (p, i) => p + ' ' + I.lv.signIn[i];
  I.lv.ui.aspHead = p => p === 'Venera' ? 'Veneras aspekti:' : p === 'Jupiters' ? 'Jupitera aspekti:' : p + ' aspekti:';
  I.lv.signsGen = I.lv.signGen;

  ['lv','en','ru'].forEach(l => { I[l].ui.titleH = '✦ ' + I[l].ui.title + ' ✦'; });

  window.CITY_NAMES = {
    en: { 'Rīga':'Riga','Daugavpils':'Daugavpils','Liepāja':'Liepāja','Jelgava':'Jelgava','Jūrmala':'Jūrmala','Ventspils':'Ventspils','Rēzekne':'Rēzekne','Valmiera':'Valmiera','Jēkabpils':'Jēkabpils','Ogre':'Ogre','Tukums':'Tukums','Cēsis':'Cēsis','Sigulda':'Sigulda','Kuldīga':'Kuldīga','Saldus':'Saldus','Talsi':'Talsi','Dobele':'Dobele','Bauska':'Bauska','Madona':'Madona','Limbaži':'Limbaži','Aizkraukle':'Aizkraukle','Ludza':'Ludza','Preiļi':'Preiļi','Krāslava':'Krāslava','Gulbene':'Gulbene','Alūksne':'Alūksne','Smiltene':'Smiltene','Saulkrasti':'Saulkrasti','Salaspils':'Salaspils','Olaine':'Olaine','Balvi':'Balvi','Valka':'Valka',
      'Tallina':'Tallinn','Tartu':'Tartu','Viļņa':'Vilnius','Kauņa':'Kaunas','Helsinki':'Helsinki','Stokholma':'Stockholm','Oslo':'Oslo','Kopenhāgena':'Copenhagen','Berlīne':'Berlin','Varšava':'Warsaw','Londona':'London','Dublina':'Dublin','Parīze':'Paris','Madride':'Madrid','Roma':'Rome','Amsterdama':'Amsterdam','Brisele':'Brussels','Vīne':'Vienna','Prāga':'Prague','Budapešta':'Budapest','Atēnas':'Athens','Lisabona':'Lisbon','Cīrihe':'Zurich','Stambula':'Istanbul','Kijiva':'Kyiv','Minska':'Minsk','Maskava':'Moscow','Sanktpēterburga':'Saint Petersburg',
      'Ņujorka':'New York','Čikāga':'Chicago','Losandželosa':'Los Angeles','Toronto':'Toronto','Sidneja':'Sydney','Tokija':'Tokyo','Dubaija':'Dubai','Tbilisi':'Tbilisi','Taškenta':'Tashkent','Almati':'Almaty','Telaviva':'Tel Aviv' },
    ru: { 'Rīga':'Рига','Daugavpils':'Даугавпилс','Liepāja':'Лиепая','Jelgava':'Елгава','Jūrmala':'Юрмала','Ventspils':'Вентспилс','Rēzekne':'Резекне','Valmiera':'Валмиера','Jēkabpils':'Екабпилс','Ogre':'Огре','Tukums':'Тукумс','Cēsis':'Цесис','Sigulda':'Сигулда','Kuldīga':'Кулдига','Saldus':'Салдус','Talsi':'Талси','Dobele':'Добеле','Bauska':'Бауска','Madona':'Мадона','Limbaži':'Лимбажи','Aizkraukle':'Айзкраукле','Ludza':'Лудза','Preiļi':'Прейли','Krāslava':'Краслава','Gulbene':'Гулбене','Alūksne':'Алуксне','Smiltene':'Смилтене','Saulkrasti':'Саулкрасты','Salaspils':'Саласпилс','Olaine':'Олайне','Balvi':'Балви','Valka':'Валка',
      'Tallina':'Таллин','Tartu':'Тарту','Viļņa':'Вильнюс','Kauņa':'Каунас','Helsinki':'Хельсинки','Stokholma':'Стокгольм','Oslo':'Осло','Kopenhāgena':'Копенгаген','Berlīne':'Берлин','Varšava':'Варшава','Londona':'Лондон','Dublina':'Дублин','Parīze':'Париж','Madride':'Мадрид','Roma':'Рим','Amsterdama':'Амстердам','Brisele':'Брюссель','Vīne':'Вена','Prāga':'Прага','Budapešta':'Будапешт','Atēnas':'Афины','Lisabona':'Лиссабон','Cīrihe':'Цюрих','Stambula':'Стамбул','Kijiva':'Киев','Minska':'Минск','Maskava':'Москва','Sanktpēterburga':'Санкт-Петербург',
      'Ņujorka':'Нью-Йорк','Čikāga':'Чикаго','Losandželosa':'Лос-Анджелес','Toronto':'Торонто','Sidneja':'Сидней','Tokija':'Токио','Dubaija':'Дубай','Tbilisi':'Тбилиси','Taškenta':'Ташкент','Almati':'Алматы','Telaviva':'Тель-Авив' }
  };
})();
