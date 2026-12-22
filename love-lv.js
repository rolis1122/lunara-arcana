// Saderības sadaļa: latviešu teksti (apkopoti no daudziem gabaliņiem, lai gandrīz katram pārim būtu savs lasījums)
window.LOVE = window.LOVE || {};
window.LOVE.lv = {
  ui: {
    title: 'Saderība', sub: 'Kā sader jūsu zvaigznes mīlestībā',
    intro: 'Ievadiet abu partneru vārdus un dzimšanas datumus. Laiks un vieta nav obligāti, bet ar tiem lasījums kļūst precīzāks.',
    p1: 'Pirmais partneris', p2: 'Otrais partneris', name: 'Vārds', date: 'Dzimšanas datums', time: 'Dzimšanas laiks', place: 'Dzimšanas vieta', opt: 'neobligāti', noPlace: '— nezinu / nenorādīt —',
    go: 'Kā sader mūsu zvaigznes?', errName: 'Lūdzu, ierakstiet abu partneru vārdus.', errDate: 'Lūdzu, ievadiet abu partneru dzimšanas datumus.', errCalc: m => 'Aprēķina kļūda: ' + m,
    gathering: 'Zvaigznes tuvojas viena otrai…', overall: 'Kopējā saderība', themesTitle: 'Pa tēmām', starsTitle: 'Zvaigžņu pārskats', extra: 'papildu', extraNote: 'Šī tēma parādās, jo norādīts dzimšanas laiks un vieta.',
    hint: 'Ar dzimšanas laiku un vietu abiem partneriem tiek pievienotas arī Mēness un Ascendenta tēmas.',
    again: 'Pārbaudīt citu pāri', sun: 'Saule', moon: 'Mēness', asc: 'Ascendents', venus: 'Venera', mars: 'Marss', mercury: 'Merkurs',
    approx: 'Aprēķins veikts pēc datuma; precīzāk kļūst, ja zināms dzimšanas laiks un vieta.',
    sumHead: 'Kopsavilkums', strong: 'Stiprākā puse', weak: 'Vājākā puse', bestLbl: 'Vislabāk jums sader:', careLbl: 'Vairāk uzmanības prasa:'
  },
  sg: ['Auna','Vērša','Dvīņu','Vēža','Lauvas','Jaunavas','Svaru','Skorpiona','Strēlnieka','Mežāža','Ūdensvīra','Zivju'],
  tn: ['Mīlestība', 'Kaisle', 'Sarunas', 'Uzticēšanās', 'Ikdiena', 'Emocionālā tuvība', 'Pirmais iespaids'],
  pn: ['Venera', 'Marss', 'Merkurs', 'Saule', 'Saule', 'Mēness', 'Ascendents'],
  conn: ['bet', 'kamēr', 'savukārt'],
  ph: [
    // 0 mīlestība (Venera)
    ['mīl kvēli un tieši, grib iekarot un pirmais sper soli', 'mīl lēni, uzticīgi un ar visām maņām: maigums, garšas un pieskārieni', 'mīl ar vārdiem, jokiem un ziņkāri, un garlaicība ir lielākais ienaidnieks', 'mīl sirsnīgi un sargājoši, meklē mājas siltumu un drošību', 'mīl dāsni un lepni, grib apbrīnu un lielas jūtu izpausmes', 'mīl ar rūpēm un darbiem: pamana sīkumus un palīdz praktiski', 'mīl harmoniju, skaistumu un līdzsvaru, meklē īstu pāri', 'mīl dziļi un absolūti, atdodas pilnībā vai nemaz', 'mīl brīvību un piedzīvojumus, grib līdzgaitnieku, ar ko kopā augt', 'mīl nopietni un uz ilgu laiku, jūtas rāda lēni, bet uzticīgi', 'mīl neparasti, sākumā kā draugu, un rūpīgi sargā savu brīvību', 'mīl sapņaini un bezgala maigi, mēdz mīļoto idealizēt'],
    // 1 kaisle (Marss)
    ['iedegas acumirklī un kaislību izrāda tieši un enerģiski', 'kaislību izrāda lēni, juteklīgi un neatlaidīgi', 'kaislību sāk ar flirtu un spēlēm, un meklē daudzveidību', 'kaislību vada noskaņojums un drošības sajūta', 'kaislību izrāda teatrāli un siltumā, grib justies vēlams', 'kaislību izrāda uzmanīgi un nesteidzoties, tā atklājas tikai uzticoties', 'kaislību vada skaistums un romantika, grib gan tuvību, gan eleganci', 'kaislību piedzīvo intensīvi, magnētiski un reizēm pārņemoši', 'kaislību izrāda rotaļīgi un atklāti, grib smieties un izpētīt', 'kaislību valda ar savaldību, bet tai piemīt ļoti liela izturība', 'kaislību izrāda negaidīti un mīl eksperimentēt', 'kaislību piedzīvo sapņaini, pašaizliedzīgi un ļoti jūtīgi'],
    // 2 sarunas (Merkurs)
    ['runā tieši, ātri un bez aplinkiem', 'runā lēni un pārdomāti, un stingri stāv pie sava', 'runā daudz, ātri un asprātīgi, un vienmēr ar jautājumu', 'saprot caur jūtām un atceras sāpes, runā maigi', 'runā izteiksmīgi un ar sirdi, grib, lai viņu uzklausa', 'runā precīzi un loģiski, pamana detaļas un mēdz kritizēt', 'runā diplomātiski, meklē kompromisu un ilgi izšķiras', 'runā dziļi un vērīgi, pamana to, kas palicis nepateikts', 'runā godīgi un plaši, dažkārt pārāk tieši', 'runā īsi un lietišķi, domā ilgtermiņā', 'domā oriģināli, runā par idejām un bieži pārsteidz', 'domā ar intuīciju un tēliem, un vārdos var zaudēt konkrētību'],
    // 3 uzticēšanās (Saule)
    ['uzticību pierāda ar rīcību un aizstāv savējos, tikai pacietība dažkārt izsīkst', 'uzticību tur kā klints, bet lēni piedod un grūti maina domas', 'uzticas tiem, ar ko var sarunāties, un mainīgums dažkārt rada nedrošību', 'uzticas lēni, bet, kad uzticas, mīl ļoti sargājoši', 'izturas lojāli un lepni, un vēlas cieņu un atzinību', 'uzticību pierāda ar palīdzību un rūpēm par sīkumiem, un tomēr vērtē kritiski', 'uzticas, kad jūtas vienlīdzīgi un taisnīgi, un nepanes konfliktus', 'uzticas retam, bet uz mūžu, un slepenība vai greizsirdība ir pārbaude', 'uzticas ar godīgumu, bet baidās no ierobežojumiem', 'uzticību būvē gadiem, droši un atbildīgi', 'uzticas caur draudzību un brīvību, un nepanes kontroli', 'uzticas intuitīvi un mēdz piedot pārāk daudz'],
    // 4 ikdiena (Saule)
    ['dienu sāk ar enerģiju, grib kustību un ātri nogurst no rutīnas', 'mīl mierīgu, stabilu ikdienu ar komfortu un labu ēdienu', 'ikdienā vajag daudzveidību un dara daudz lietu vienlaikus', 'mājas padara par svētnīcu un rūpējas par tuviniekiem', 'ikdienā grib prieku, uzmanību un mazliet greznības', 'ikdienā ievēro kārtību, plānus un tīrību', 'ikdienā grib skaistu, mierīgu un taisnīgu vidi', 'ikdienā dzīvo intensīvi, mēdz ieslēgties sevī un lēmumus pieņem dziļi', 'ikdienā alkst kustības, ceļojumu un jaunas pieredzes', 'ikdienā dzīvo disciplinēti un atbildīgi, mīl plānus un mērķus', 'ikdienā dzīvo neatkarīgi, mīl draugus un nestandarta risinājumus', 'ikdienā dzīvo savā tempā un mēdz aizmirst laiku un praktiskos darbus'],
    // 5 emocionālā tuvība (Mēness)
    ['emocijas izrāda ātri un spēcīgi, bet tās arī ātri norimst', 'jūtas labi, kad ir miers, drošība un pieskārieni', 'jūtas apstrādā ar sarunām, un klusums viņu satrauc', 'jūt ļoti smalki un stipri piesaistās mājām un atmiņām', 'emocionāli grib siltumu, uzslavu un uzmanību', 'jūtas mēģina sakārtot un analizēt, un rūpējas par citiem', 'emocionālo mieru atrod harmonijā un nemīl strīdus', 'jūt dziļi un noslēgti, pārdzīvo ļoti spēcīgi', 'emocionāli vajag brīvību un optimismu', 'jūtas rāda atturīgi, bet iekšēji jūt lielu atbildību', 'emocionāli vajag telpu un dažkārt distanci', 'ļoti iejūtas un uztver citu garastāvokli kā savu'],
    // 6 pirmais iespaids (Ascendents)
    ['pirmajā brīdī atstāj drosmīga un enerģiska cilvēka iespaidu', 'pirmajā brīdī izstaro mieru un uzticamību', 'pirmajā brīdī atstāj jautra, runīga un ziņkārīga cilvēka iespaidu', 'pirmajā brīdī atstāj maiga un gādīga cilvēka iespaidu', 'pirmajā brīdī izstaro pašpārliecību un spožumu', 'pirmajā brīdī atstāj kārtīga, mierīga un vērīga cilvēka iespaidu', 'pirmajā brīdī atstāj šarmanta un eleganta cilvēka iespaidu', 'pirmajā brīdī izstaro noslēpumainību un intensitāti', 'pirmajā brīdī atstāj atvērta, jautra un brīva cilvēka iespaidu', 'pirmajā brīdī atstāj nopietna un uzticama cilvēka iespaidu', 'pirmajā brīdī atstāj oriģināla un mazliet noslēgta cilvēka iespaidu', 'pirmajā brīdī atstāj sapņaina un maiga cilvēka iespaidu']
  ],
  op: [
    ['Mīlestības ziņā jūsu zvaigznes sader apbrīnojami labi: starp jums ir dabiska, silta pievilkšanās.', 'Mīlestībā jums ir gan kopīgas pieskaņas, gan atšķirības, un tieši tās padara attiecības dzīvas.', 'Mīlestības valodas jums ir ļoti atšķirīgas, taču tieši tādi pāri bieži iemācās viens otru patiesi saprast.'],
    ['Kaislības ziņā starp jums dzirksteļo: pievilkšanās ir spēcīga un dabiska.', 'Kaislība starp jums ir mainīga: dažkārt liesmo, dažkārt dus, un abi stāvokļi ir normāli.', 'Kaislība jums veidojas lēnāk vai atšķirīgos ritmos, un tai vajag laiku un sarunas.'],
    ['Sarunās jūs saprotaties viegli: pat klusumā bieži jūtat, ko otrs domā.', 'Sarunās jums ir labi mirkļi un arī nesaprašanās, un ar labu gribu tās viegli pārvarēt.', 'Sarunās jūs mēdzat domāt un izteikties atšķirīgi, tāpēc vajag vairāk pacietības un precizēšanas.'],
    ['Uzticēšanās jums veidojas dabiski: jūtat, ka uz otru var paļauties.', 'Uzticēšanās jums nāk ar laiku, soli pa solim, un katrs pārbaudīts solis to stiprina.', 'Uzticēšanās jums var prasīt vairāk pūļu, jo vērtības un jūtu ritms atšķiras, taču tā ir veidojama.'],
    ['Ikdienā jūs dzīvojat gandrīz vienā ritmā, tāpēc kopdzīve šķiet viegla.', 'Ikdienā jums ir gan kopīgi ieradumi, gan jautājumi, par kuriem jāvienojas.', 'Ikdienā jūsu ritmi un ieradumi atšķiras, un kopdzīvē vajag skaidras vienošanās.'],
    ['Emocionāli jūs saprotat viens otru ļoti dziļi, bieži bez vārdiem.', 'Emocionāli jūs saprotat viens otru daļēji, un atklāta saruna palīdz aizpildīt tukšumus.', 'Emocionāli jūs jūtat un izrādāt jūtas atšķirīgi, tāpēc tuvībai vajag maigumu un pacietību.'],
    ['Pirmais iespaids jūs saista: jau no sākuma starp jums ir simpātijas.', 'Pirmais iespaids ir jauktas jūtas: interese ir, bet pazīšanās ļauj atklāt vairāk.', 'Pirmais iespaids var būt atturīgs, bet pazīšanās laikā jūs atklājat viens otru jaunā gaismā.']
  ],
  asp: [
    { conj: 'Jūsu Veneras atrodas ļoti tuvu viena otrai, tāpēc mīlestību saprotat gandrīz vienādi un atpazīstat viens otra vēlmes.', sext: 'Jūsu Veneras ir sekstilā, tāpēc maigums veidojas viegli un viens otram ir patīkami dāvāt prieku.', square: 'Jūsu Veneras ir kvadrātā: mīlestību izrādāt atšķirīgi, un tas prasa mācīties viens otra valodu.', trine: 'Jūsu Veneras ir trīsstūrī, kas dod dabisku saskaņu un viegli plūstošas jūtas.', opp: 'Jūsu Veneras ir opozīcijā: jūs piesaista kā pretpoli, bet vēlmes mēdz būt pretējas.', none: 'Jūsu Veneras nav tiešā aspektā, tāpēc mīlestības valoda veidojas pakāpeniski, bez gatavas formulas.' },
    { conj: 'Jūsu Marsi ir kopā vienā vietā, tāpēc dziņas un temperaments jums ir ļoti līdzīgi.', sext: 'Jūsu Marsi ir sekstilā, tāpēc enerģija papildina viena otru un kopīgi darbi veicas viegli.', square: 'Jūsu Marsi ir kvadrātā: tas dod dzirksteļošanu, bet arī strīdus par to, kurš vada.', trine: 'Jūsu Marsi ir trīsstūrī, tāpēc rīcības ritms un vēlmes saskan dabiski.', opp: 'Jūsu Marsi ir opozīcijā: starp jums ir spēcīga pievilkšanās, kas var pārvērsties pretstāvēšanā.', none: 'Jūsu Marsi nesaistās tiešā aspektā, tāpēc ritms jāatrod pa ceļam, bet tas nav šķērslis.' },
    { conj: 'Jūsu Merkuri ir ļoti tuvu, tāpēc domājat un runājat līdzīgi, un viens otra teikumus var pabeigt.', sext: 'Jūsu Merkuri ir sekstilā, tāpēc saruna plūst viegli un ideju apmaiņa ir patīkama.', square: 'Jūsu Merkuri ir kvadrātā: domāšanas veids atšķiras, un nesaprašanās notiek, ja netiek precizēts.', trine: 'Jūsu Merkuri ir trīsstūrī, kas dod vieglu, dabisku sarunu plūdumu.', opp: 'Jūsu Merkuri ir opozīcijā: skatāties uz lietām no pretējām pusēm, un katrs var iemācīties no otra.', none: 'Jūsu Merkuri nav tiešā aspektā, tāpēc saprašanās veidojas ar laiku un praksi.' },
    { conj: 'Jūsu Saules ir ļoti tuvu viena otrai, tāpēc jūs viens otru atpazīstat kā līdzīgu dvēseli.', sext: 'Jūsu Saules ir sekstilā, kas dod labu savstarpēju atbalstu un cieņu.', square: 'Jūsu Saules ir kvadrātā: raksturi dažkārt saduras, bet tas rada arī izaugsmi.', trine: 'Jūsu Saules ir trīsstūrī, tāpēc raksturi saskan un viens otram ir viegli uzticēties.', opp: 'Jūsu Saules ir opozīcijā: jūs esat kā diena un nakts, kas papildina viens otru.', none: 'Jūsu Saules nav tiešā aspektā, tāpēc saikne veidojas pakāpeniski un bez spiediena.' },
    null,
    { conj: 'Jūsu Mēneši ir kopā vienā vietā, tāpēc emocionālās vajadzības jums ir ļoti līdzīgas.', sext: 'Jūsu Mēneši ir sekstilā, tāpēc jūs viegli atbalstāt viens otru grūtos brīžos.', square: 'Jūsu Mēneši ir kvadrātā: emociju ritms atšķiras, un tuvībai vajag jūtīgumu.', trine: 'Jūsu Mēneši ir trīsstūrī, kas dod siltu, drošu emocionālu saikni.', opp: 'Jūsu Mēneši ir opozīcijā: viens otram atklājat to, ko pašam trūkst, bet jūtu valodas ir pretējas.', none: 'Jūsu Mēneši nav tiešā aspektā, tāpēc emocionālā saprašanās veidojas ar laiku.' },
    { conj: 'Jūsu Ascendenti ir ļoti tuvu, tāpēc jūs viens otru uztverat kā pazīstamu jau no pirmās tikšanās.', sext: 'Jūsu Ascendenti ir sekstilā, tāpēc starp jums ir viegla simpātija.', square: 'Jūsu Ascendenti ir kvadrātā: pirmais iespaids ir ar dzirksti, bet var būt arī sadursme.', trine: 'Jūsu Ascendenti ir trīsstūrī, tāpēc jūs dabiski piemērojaties viens otra manierēm.', opp: 'Jūsu Ascendenti ir opozīcijā: pretēji, bet pievilcīgi iespaidi, kas piesaista.', none: 'Jūsu Ascendenti nav tiešā aspektā, tāpēc iespaids veidojas bez gataviem stereotipiem.' }
  ],
  adv: [
    ['Dāvājiet viens otram mazus mīlestības rituālus, un jūtas augs vēl vairāk.', 'Pasakiet skaļi to, ko vēlaties, jo otrs nevar uzminēt mīlestības valodu.'],
    ['Uzturiet dzirksti ar nelieliem pārsteigumiem un kopīgiem piedzīvojumiem.', 'Runājiet par vēlmēm bez steigas, un kaislība sāks plūst vieglāk.'],
    ['Turpiniet runāt par visu, arī par sīkumiem, tā saikne kļūs vēl stiprāka.', 'Pirms sāpināties, pajautājiet: “Vai es tevi pareizi sapratu?”'],
    ['Saglabājiet vārdu un solījumus, tie ir jūsu spēks.', 'Uzticību audzējiet ar mazām, bet regulārām drošības zīmēm.'],
    ['Saglabājiet kopīgas rutīnas, kas jums patīk, un ieplānojiet laiku tikai diviem.', 'Vienojieties par mājas darbiem un personīgo laiku, tad ikdiena kļūs vieglāka.'],
    ['Dalieties ar jūtām atklāti, jūsu emocionālā saikne ir dārgums.', 'Dodiet viens otram laiku apstrādāt jūtas un nesteidziet ar secinājumiem.'],
    ['Saglabājiet pirmo dienu intereses garu, jautājiet viens otram jaunus jautājumus.', 'Nevērtējiet pēc pirmā iespaida, dodiet pazīšanās laikam iespēju.']
  ],
  el: [
    'Uguns un uguns: abi iedegas ātri, tāpēc ir daudz enerģijas, kaislības un arī strīdu, kas apdziest tikpat ātri.',
    'Zeme un zeme: jūs abi vērtējat drošību un stabilitāti, tāpēc kopīgi spējat uzcelt kaut ko ilgstošu.',
    'Gaiss un gaiss: jūs saista sarunas un idejas, un attiecības ir vieglas, bet jūtām jādod arī dziļums.',
    'Ūdens un ūdens: jūs jūtat viens otru bez vārdiem, un attiecības ir ļoti emocionālas un dziļas.',
    'Uguns un zeme: viens dod dzirksti, otrs stabilitāti, un kopā jūs varat īstenot idejas, ja cienāt atšķirīgo tempu.',
    'Uguns un gaiss: gaiss sildina uguni, tāpēc jūs viens otru iedvesmojat un jums ir jautri kopā.',
    'Uguns un ūdens: spēcīga pievilkšanās ar pretēju temperamentu, kur liesma un viļņi mācās sadzīvot.',
    'Zeme un gaiss: praktiskums satiek ideju, un abi var iemācīties viens no otra, ja ir gatavi saprast atšķirīgo skatījumu.',
    'Zeme un ūdens: ļoti piemērota kombinācija, kur zeme tur formu un ūdens baro, un rodas drošība un maigums.',
    'Gaiss un ūdens: prāts satiek jūtas, un tas var būt gan bagātinoši, gan mulsinoši, ja nerunājat par to atklāti.'
  ],
  mod: {
    cc: 'Abi esat iniciatīvas cilvēki, tāpēc dažkārt jāsaprot, kurš šoreiz vada.',
    ff: 'Abi esat noturīgi un uzticīgi, bet reizēm abi stūrgalvīgi, un jāmācās piekāpties.',
    mm: 'Abi esat elastīgi un viegli pielāgojaties, tikai dažkārt trūkst skaidra virziena.',
    cf: 'Viens uzsāk, otrs noturas: tas ir lielisks līdzsvars, ja cienāt viens otra lomu.',
    cm: 'Viens rāda virzienu, otrs viegli pielāgojas, un tas bieži strādā labi.',
    fm: 'Viens tur stabilitāti, otrs dod elastību, un kopā jūs viegli tiekat galā ar pārmaiņām.'
  },
  kw: ['drosmi', 'stabilitāti', 'ziņkāri', 'jūtīgumu', 'lepnumu', 'praktiskumu', 'harmoniju', 'dziļumu', 'brīvības tieksmi', 'mērķtiecību', 'oriģinalitāti', 'iztēli'],
  dec: {
    first: '{n} Saule ir {si}, pašā pirmajā dekādē, tāpēc {s} īpašības izpaužas visskaidrāk.',
    other: '{n} Saule ir {si}, {k}. dekādē, kur jūtama arī {dg} zīmes ietekme: tā pievieno {kw}.'
  },
  ov: [
    'Zvaigznes jūs savieno ļoti spēcīgi: tā ir reta un krāšņa saderība.',
    'Zvaigznes jums ir ļoti labvēlīgas: starp jums ir daudz kopīga un patīkama saskaņa.',
    'Zvaigznes rāda labu pamatu ar interesantām atšķirībām: tas ir pāris, kam ir ko attīstīt.',
    'Zvaigznes rāda saderību ar izaicinājumiem: attiecībām vajag sarunas un pacietību, bet tās var būt ļoti dziļas.',
    'Zvaigznes rāda, ka jums būs jāiegulda daudz pūļu, bet tieši šādi pāri bieži kļūst par spēcīgākajiem mācību biedriem.'
  ],
  cl: [
    'Sargājiet šo dāvanu un saglabājiet cieņu viens pret otru.',
    'Turpiniet to, kas jums jau darbojas, un neaizmirstiet par maziem prieka mirkļiem.',
    'Sarunas un atklātība ir jūsu labākie palīgi.',
    'Pacietība un humors ir jūsu stiprākie palīgi.',
    'Atcerieties: zvaigznes rāda tendences, bet pāri veido jūsu izvēles un rūpes.'
  ]
};
