// Apgrieztās kārtis, kopsavilkums un turēšanas teksti
window.TAROT_X = {
  lv: {
    majorsRev: [
      'Neapdomība vai bailes sākt. Pārbaudiet, vai steidzaties, vai tieši vilcinaties.',
      'Neizmantotas spējas vai manipulācija. Esiet godīgs pret sevi un citiem.',
      'Ignorēta intuīcija vai slēpti noslēpumi. Apstāsties un ieklausīties sevī.',
      'Radošuma bloks vai pārmērīga rūpēšanās par citiem. Atcerieties parūpēties par sevi.',
      'Stūrgalvība vai kontroles zaudēšana. Stingrība var kļūt par cietsirdību.',
      'Vecu uzskatu ierobežojumi. Var nākt laiks domāt pašam un iet savu ceļu.',
      'Nesaskaņa, šaubas vai nepareiza izvēle. Pārskatiet vērtības attiecībās.',
      'Virziena zudums vai pārāk liela steiga. Atgūstiet kontroli pār sevi.',
      'Nedrošība un spēka zaudējums. Atgādiniet sev par savu iekšējo drosmi.',
      'Pārlieka izolācija. Laiks atgriezties pie cilvēkiem, tikai iepriekš pārdomājot.',
      'Neveiksmes posms vai pretestība pārmaiņām. Tas ir pagaidu, un ritenis atkal pagriezīsies.',
      'Netaisnība vai izvairīšanās no atbildības. Pārbaudiet, vai esat godīgs.',
      'Kavēšanās un nevēlēšanās atlaist. Upuris nenes jēgu, ja neko nemaina.',
      'Pretošanās nenovēršamām pārmaiņām. Turēšanās pie vecā aizkavē jauno.',
      'Nelīdzsvars un pārmērības. Ir laiks atrast mēru.',
      'Atbrīvošanās no važām. Jūs sākat saprast, kas jūs notur, un spējat to pārtraukt.',
      'Izvairīšanās no pārmaiņām vai to sekām. Sagrāve tiek atlikta, bet nepazūd.',
      'Cerības zudums vai nogurums. Atgūstiet ticību mazos soļos.',
      'Bailes sāk rimt, un patiesība kļūst skaidrāka. Esiet uzmanīgs ar pašapmānu.',
      'Īslaicīgi mākoņi un pārāk liels optimisms. Prieks nāks, bet bez steigas.',
      'Pašpārmetumi vai atteikšanās no izmaiņām. Piedodiet sev un ejiet tālāk.',
      'Nepabeigts cikls vai kavēšanās. Vēl nedaudz jāpaveic līdz piepildījumam.'
    ],
    rankRev: ['iespēja kavējas vai tiek palaista garām','nelīdzsvars un grūtības izlemt','nesaskaņas un šķēršļi sadarbībā','stagnācija vai pārāk stingra turēšanās pie vecā','zaudējuma pieņemšana un lēna atlabšana','pieķeršanās pagātnei un grūtības iet tālāk','apjukums, atlikšana vai pašapmāns','motivācijas trūkums vai steiga un paviršība','nepilnīgs piepildījums vai pārāk stingra kontrole','pārslodze vai nepabeigts cikls','nenobriedums un kavējas ziņas','pārsteidzība vai nepastāvība','neaizsargātība vai pārmērīga rūpēšanās par citiem','varas ļaunprātīga izmantošana vai stūrgalvība'],
    suitArea: ['Jūtu jomā: ','Domu un sarunu jomā: ','Naudas un darba jomā: ','Enerģijas un mērķu jomā: '],
    ui: {
      hold: 'Turiet nospiestu uz kavas, lai jauktu kārtis', holding: 'Kārtis tiek jauktas… atlaidiet, kad sajūtat', tooShort: 'Turiet mazliet ilgāk, lai kārtis labi sajauktos', rev: 'apgriezta',
      sumTitle: 'Kopsavilkums', p1: 'Jūsu stāsts', sepN: ' · ',
      line: (lab, nm, rev) => lab + ': ' + nm + (rev ? ' (apgriezta)' : ''),
      toneMajor: 'Vairākas lielās kārtis norāda uz svarīgu dzīves posmu, kas prasa vērību.',
      toneRev: 'Daudzas kārtis ir apgrieztas, tātad ir vērts palēnināt tempu un pārdomāt, kas jūs kavē.',
      toneCalm: 'Kopumā kārtis stāsta par mierīgu un dabisku virzību uz priekšu.',
      toneLove: 'Mīlestībā svarīgi ir godīgi runāt par jūtām un ieklausīties otrā.',
      tail: 'Šis ir izklaides un pārdomu stāsts, patiesais lēmums vienmēr ir jūsu.'
    }
  },
  en: {
    majorsRev: [
      'Recklessness or fear of starting. Check whether you are rushing or hesitating.',
      'Unused abilities or manipulation. Be honest with yourself and others.',
      'Ignored intuition or hidden secrets. Stop and listen within.',
      'A creative block or too much caring for others. Remember to look after yourself.',
      'Stubbornness or loss of control. Firmness can turn into harshness.',
      'Limits of old beliefs. It may be time to think for yourself and follow your own path.',
      'Disharmony, doubt or a wrong choice. Review your values in relationships.',
      'Loss of direction or too much haste. Regain control of yourself.',
      'Insecurity and loss of strength. Remind yourself of your inner courage.',
      'Too much isolation. Time to return to people, but think first.',
      'A spell of bad luck or resistance to change. It is temporary, and the wheel will turn again.',
      'Unfairness or avoiding responsibility. Check whether you are being honest.',
      'Delay and unwillingness to let go. A sacrifice has no meaning if nothing changes.',
      'Resisting inevitable change. Holding on to the old delays the new.',
      'Imbalance and excess. It is time to find moderation.',
      'Breaking free of chains. You begin to see what holds you and can stop it.',
      'Avoiding change or its consequences. The collapse is postponed, not gone.',
      'Loss of hope or exhaustion. Regain faith in small steps.',
      'Fears begin to fade and the truth becomes clearer. Beware of self-deception.',
      'Passing clouds and too much optimism. Joy will come, but not in a rush.',
      'Self-blame or refusing change. Forgive yourself and move on.',
      'An unfinished cycle or delay. A little more to do before fulfilment.'
    ],
    rankRev: ['an opportunity is delayed or missed','imbalance and difficulty deciding','disagreement and obstacles in cooperation','stagnation or holding on too tightly to the old','accepting a loss and slow recovery','clinging to the past and difficulty moving on','confusion, procrastination or self-deception','lack of motivation, or haste and carelessness','incomplete fulfilment or too much control','overload or an unfinished cycle','immaturity and delayed news','recklessness or inconsistency','vulnerability or caring too much for others','abuse of power or stubbornness'],
    suitArea: ['In feelings: ','In thoughts and talks: ','In money and work: ','In energy and goals: '],
    ui: {
      hold: 'Press and hold the deck to shuffle the cards', holding: 'Shuffling… release when it feels right', tooShort: 'Hold a little longer so the cards mix well', rev: 'reversed',
      sumTitle: 'Summary', p1: 'Your story', sepN: ' · ',
      line: (lab, nm, rev) => lab + ': ' + nm + (rev ? ' (reversed)' : ''),
      toneMajor: 'Several major cards point to an important stage of life that asks for attention.',
      toneRev: 'Many cards are reversed, so it is worth slowing down and thinking about what holds you back.',
      toneCalm: 'Overall the cards speak of a calm and natural move forward.',
      toneLove: 'In love it matters to speak honestly about feelings and to listen to the other.',
      tail: 'This is a story for entertainment and reflection; the real decision is always yours.'
    }
  },
  ru: {
    majorsRev: [
      'Безрассудство или страх начать. Проверьте, не спешите ли вы и не медлите ли.',
      'Неиспользованные способности или манипуляция. Будьте честны с собой и другими.',
      'Игнорируемая интуиция или скрытые тайны. Остановитесь и прислушайтесь к себе.',
      'Творческий блок или излишняя забота о других. Не забывайте заботиться о себе.',
      'Упрямство или потеря контроля. Твёрдость может стать жёсткостью.',
      'Ограничения старых убеждений. Возможно, пора думать самому и идти своим путём.',
      'Разлад, сомнение или неверный выбор. Пересмотрите ценности в отношениях.',
      'Потеря направления или слишком большая спешка. Верните контроль над собой.',
      'Неуверенность и потеря сил. Напомните себе о своей внутренней смелости.',
      'Слишком большая изоляция. Пора вернуться к людям, но сначала подумайте.',
      'Полоса неудач или сопротивление переменам. Это временно, колесо снова повернётся.',
      'Несправедливость или избегание ответственности. Проверьте, честны ли вы.',
      'Задержка и нежелание отпускать. Жертва бессмысленна, если ничего не меняется.',
      'Сопротивление неизбежным переменам. Привязанность к старому задерживает новое.',
      'Дисбаланс и крайности. Пора найти меру.',
      'Освобождение от цепей. Вы начинаете понимать, что вас держит, и можете это прекратить.',
      'Избегание перемен или их последствий. Крах отложен, но не исчез.',
      'Потеря надежды или усталость. Возвращайте веру маленькими шагами.',
      'Страхи начинают отступать, и правда становится яснее. Остерегайтесь самообмана.',
      'Временные тучи и слишком большой оптимизм. Радость придёт, но без спешки.',
      'Самообвинение или отказ от перемен. Простите себя и идите дальше.',
      'Незавершённый цикл или задержка. Осталось немного до исполнения.'
    ],
    rankRev: ['возможность задерживается или упущена','дисбаланс и трудность с выбором','разногласия и препятствия в сотрудничестве','застой или слишком цепкое удерживание старого','принятие потери и медленное восстановление','привязанность к прошлому и трудность идти дальше','путаница, откладывание или самообман','нехватка мотивации либо спешка и небрежность','неполное удовлетворение или чрезмерный контроль','перегрузка или незавершённый цикл','незрелость и задержка новостей','безрассудство или непостоянство','уязвимость или чрезмерная забота о других','злоупотребление властью или упрямство'],
    suitArea: ['В чувствах: ','В мыслях и разговорах: ','В деньгах и работе: ','В энергии и целях: '],
    ui: {
      hold: 'Нажмите и удерживайте колоду, чтобы перемешать карты', holding: 'Карты перемешиваются… отпустите, когда почувствуете', tooShort: 'Подержите чуть дольше, чтобы карты хорошо перемешались', rev: 'перевёрнутая',
      sumTitle: 'Итог', p1: 'Ваша история', sepN: ' · ',
      line: (lab, nm, rev) => lab + ': ' + nm + (rev ? ' (перевёрнутая)' : ''),
      toneMajor: 'Несколько старших арканов указывают на важный этап жизни, требующий внимания.',
      toneRev: 'Многие карты перевёрнуты, значит, стоит замедлиться и подумать, что вас тормозит.',
      toneCalm: 'В целом карты говорят о спокойном и естественном движении вперёд.',
      toneLove: 'В любви важно честно говорить о чувствах и слышать другого.',
      tail: 'Это история для развлечения и размышлений, а настоящее решение всегда за вами.'
    }
  }
};
// merge love spread back to three cards
window.TAROT.lv.pos.love = ['Jūs','Otrs cilvēks','Jūsu saikne'];
window.TAROT.en.pos.love = ['You','The other person','Your bond'];
window.TAROT.ru.pos.love = ['Вы','Другой человек','Ваша связь'];
['lv','en','ru'].forEach(l => Object.assign(window.TAROT[l].ui, window.TAROT_X[l].ui));
