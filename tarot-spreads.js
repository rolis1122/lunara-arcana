// Trīs tēmu izlikumi: Ātrā atbilde (1), Sirds un ceļš (3), Likteņa krusts (10)
(function () {
  const P = {
    lv: {
      quick: ['Jūsu kārts'], heart: ['Pagātne', 'Tagadne', 'Nākotne'], heartLove: ['Jūs', 'Otrs cilvēks', 'Jūsu saikne'],
      cross: ['Tagadne', 'Izaicinājums', 'Pamats', 'Nesenā pagātne', 'Mērķis', 'Tuvā nākotne', 'Jūs pats', 'Apkārtējā vide', 'Cerības un bailes', 'Iznākums'],
      ui: { sQ: 'Ātrā atbilde', sH: 'Sirds un ceļš', sC: 'Likteņa krusts', cQ: '1 kārts · jā / nē', cH: '3 kārtis', cC: '10 kārtis',
        dQ: 'Viena kārts īsai atbildei uz jā vai nē jautājumu.',
        dH: 'Trīs kārtis mīlestībai, karjerai vai citam svarīgam jautājumam.',
        dC: 'Desmit kārtis: liels, dziļš izklājums. Kārtis izklājas pašas.',
        dealing: 'Kārtis tiek izklātas…' },
      narr: (f, lvl) => 'Situācijas centrā — ' + f(1) + '; tai pretī — ' + f(2) + '. Pamatā — ' + f(3) + ', nesenā pagātne — ' + f(4) + ', tuvākā nākotne — ' + f(6) + '. Jūsu iekšējais stāvoklis — ' + f(7) + ', apkārtējā vide — ' + f(8) + ', cerības un bailes — ' + f(9) + '. Viss ved uz iznākumu — ' + f(10) + '. ' +
        ['Iznākums prasa piesardzību: padomājiet, ko varat mainīt jau tagad.', 'Iznākums ir atvērts un lielā mērā atkarīgs no jūsu izvēlēm.', 'Iznākums izskatās labvēlīgs: ejiet uz priekšu pārliecināti.'][lvl]
    },
    en: {
      quick: ['Your card'], heart: ['Past', 'Present', 'Future'], heartLove: ['You', 'The other person', 'Your bond'],
      cross: ['Present', 'Challenge', 'Foundation', 'Recent past', 'Goal', 'Near future', 'Yourself', 'Surroundings', 'Hopes and fears', 'Outcome'],
      ui: { sQ: 'Quick Answer', sH: 'Heart & Path', sC: 'Cross of Fate', cQ: '1 card · yes / no', cH: '3 cards', cC: '10 cards',
        dQ: 'One card for a short answer to a yes or no question.',
        dH: 'Three cards for love, career or another important question.',
        dC: 'Ten cards: the big, deep spread. The cards lay themselves out.',
        dealing: 'The cards are being laid out…' },
      narr: (f, lvl) => 'At the centre of the situation — ' + f(1) + '; crossing it — ' + f(2) + '. The foundation — ' + f(3) + ', the recent past — ' + f(4) + ', the near future — ' + f(6) + '. Your inner state — ' + f(7) + ', your surroundings — ' + f(8) + ', hopes and fears — ' + f(9) + '. It all leads to the outcome — ' + f(10) + '. ' +
        ['The outcome asks for care: think about what you can change already now.', 'The outcome is open and largely depends on your choices.', 'The outcome looks favourable: go forward with confidence.'][lvl]
    },
    ru: {
      quick: ['Ваша карта'], heart: ['Прошлое', 'Настоящее', 'Будущее'], heartLove: ['Вы', 'Другой человек', 'Ваша связь'],
      cross: ['Настоящее', 'Вызов', 'Основа', 'Недавнее прошлое', 'Цель', 'Ближайшее будущее', 'Вы сами', 'Окружение', 'Надежды и страхи', 'Итог'],
      ui: { sQ: 'Быстрый ответ', sH: 'Сердце и путь', sC: 'Крест судьбы', cQ: '1 карта · да / нет', cH: '3 карты', cC: '10 карт',
        dQ: 'Одна карта для короткого ответа на вопрос «да» или «нет».',
        dH: 'Три карты для любви, карьеры или другого важного вопроса.',
        dC: 'Десять карт: большой, глубокий расклад. Карты выкладываются сами.',
        dealing: 'Карты раскладываются…' },
      narr: (f, lvl) => 'В центре ситуации — ' + f(1) + '; поперёк неё — ' + f(2) + '. Основа — ' + f(3) + ', недавнее прошлое — ' + f(4) + ', ближайшее будущее — ' + f(6) + '. Ваше внутреннее состояние — ' + f(7) + ', окружение — ' + f(8) + ', надежды и страхи — ' + f(9) + '. Всё ведёт к итогу — ' + f(10) + '. ' +
        ['Итог требует осторожности: подумайте, что можно изменить уже сейчас.', 'Итог открыт и во многом зависит от ваших решений.', 'Итог выглядит благоприятным: двигайтесь вперёд уверенно.'][lvl]
    }
  };
  ['lv', 'en', 'ru'].forEach(l => {
    const T = window.TAROT[l], p = P[l];
    ['quick', 'heart', 'heartLove', 'cross'].forEach(k => { T.pos[k] = p[k]; });
    Object.assign(T.ui, p.ui);
    window.TAROT_X[l].ui.crossNarr = p.narr;
  });
})();
