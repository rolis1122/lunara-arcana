// Taro: jautājuma tēmas un tēmu teksti (LV). Viss darbojas lapā, bez AI.
window.TT = window.TT || {};
window.TT.lv = {
  // vārdu sakņu saraksts; '=' beigās nozīmē visu vārdu
  topics: {
    love: { sym: '❤️', name: 'Mīlestība', stems: ['prec', 'laulīb', 'laulāt', 'kāzu', 'bildin', 'saderin', 'atgriez', 'dzīvesbiedr', 'pusīt', 'vientuļ', 'satikš', 'otrā pus', 'kaisl', 'mīl', 'mīļ', 'attiecīb', 'partner', 'vīrs', 'vīru', 'sieva', 'sievu', 'kāzas', 'precē', 'randiņ', 'iemīl', 'romant', 'bijušā', 'bijušais', 'šķirt', 'kaislīb', 'draudzen', 'puisis', 'puisi', 'meitene', 'tuvīb', 'dvēseles'] },
    work: { sym: '💼', name: 'Darbs un karjera', stems: ['pensij', 'darbā', 'darbu', 'darbinie', 'atlaiš', 'jaunu darb', 'štat', 'nodarb', 'stud', 'diplom', 'mācīb', 'darb', 'karjer', 'amat', 'atlaiž', 'uzņēmum', 'bizn', 'projekt', 'priekšniek', 'kolēģ', 'intervij', 'profesij', 'studij', 'eksāmen', 'skolā', 'universitāt', 'paaugstin', 'vakanc', 'nodarbošan'] },
    money: { sym: '🪙', name: 'Nauda', stems: ['naudu', 'naudas', 'iztik', 'bagāt', 'nabag', 'pelnī', 'algu', 'pensij', 'atmaksā', 'aizņem', 'īpašum', 'dzīvokli nopirk', 'izdevum', 'nauda', 'naud', 'finans', 'ienākum', 'parād', 'kredīt', 'banka', 'bankā', 'ieguldī', 'bagāt', 'alga', 'algu', 'algas', 'tērē', 'pirkt', 'nopirkt', 'pārdot', 'pelņ', 'uzkrāj', 'mantojum', 'loterij', 'maksāt'] },
    health: { sym: '🌿', name: 'Pašsajūta', stems: ['vesel', 'slim', 'zāles', 'zāļ', 'operē', 'grūtniec', 'dzemd', 'atveseļ', 'miegu', 'ķermeņ', 'svar', 'nogurs', 'izdegš', 'veselīb', 'stres', 'veselīg', 'slim', 'ārst', 'ķermen', 'nogurum', 'noguris', 'nogurusi', 'sāp', 'operāc', 'miegs', 'miega', 'svars', 'svaru', 'stress', 'izveseļ', 'imunit', 'pašsajūt', 'spēku', 'enerģij', 'trauksm', 'depresij'] },
    family: { sym: '🏠', name: 'Ģimene', stems: ['grūtn', 'bērniņ', 'vecāki', 'vecākie', 'pamāt', 'audžu', 'radu', 'ģimenē', 'mājās', 'māti','mātes', 'ģimen', 'māte', 'mātei', 'mamma', 'mammu', 'mammai', 'tēvs', 'tēvu', 'tētis', 'tēti', 'bērn', 'dēl', 'meitu', 'meita', 'brāl', 'māsa', 'māsu', 'vecāk', 'radinie', 'radi', 'vecmāmiņ', 'vectēv', 'mājas', 'mājok', 'dzīvokl'] },
    friend: { sym: '🤝', name: 'Draudzība', stems: ['draudz', 'draugs', 'draugu', 'draugi', 'draugie', 'kolektīv', 'klasesbiedr', 'kursa biedr', 'draudz', 'draug', 'biedr', 'paziņ', 'kompānij', 'sabiedr', 'kaimiņ'] },
    growth: { sym: '🌱', name: 'Personīgā izaugsme', stems: [ 'mērķi', 'kāpēc es', 'kas es esmu', 'sevis', 'pašattīst', 'pārmain', 'harmonij', 'iekšēj miers', 'nozīm', 'karma', 'likten', 'sevi', 'sevī', 'sev ', 'attīst', 'garīg', 'mērķ', 'dzīves jēg', 'jēga', 'jēgu', 'dzīves ceļ', 'pašapzin', 'izaugsm', 'mieru', 'iekšēj', 'talant', 'aicinājum', 'laimīg', 'pārliecīb', 'pašvērtīb', 'sapņ', 'māci'] },
    choice: { sym: '🧭', name: 'Izvēle un lēmums', stems: ['izvēlē', 'izvēlēt', 'lēmu', 'izlemj', 'jāizvēl', 'vai braukt', 'vai palikt', 'vai iet', 'vai sākt', 'vai pāriet', 'vai pieņemt', 'vai atteikt', 'vai riskēt', 'vai pirkt', 'vai pārdot', 'kuru', 'kuram', 'izvēl', 'lēmum', 'izlem', 'dilemm', 'starp ', 'kuru ', 'kurš ', 'kura ', 'kas labāk', 'vai labāk', 'pieņemt', 'pārcelt', 'pārvākt', 'aizbraukt', 'palikt', 'jāizlemj', 'riskēt', 'iespēj'] }
  },
  order: ['love', 'work', 'money', 'health', 'family', 'friend', 'growth', 'choice'],
  qtype: {
    when: ['kad ', 'cik ilgi', 'cik drīz', 'cik ātri', 'kad?'],
    yesno: ['vai '],
    act: ['ko man darīt', 'ko lai dar', 'kā man rīkot', 'kā rīkot', 'ko darīt', 'kā lai', 'kā man', 'kā būtu', 'kā to', 'ko man vajag', 'ko man vajadz']
  },
  // padoms pēc tēmas un kārts grupas: [taisna, apgriezta]; grupas: 0 kausi, 1 zobeni, 2 monētas, 3 zizļi, 4 griba/sākums, 5 intuīcija/klusums, 6 pārpilnība/mīlestība, 7 pārmaiņas/pārbaudījums
  adv: {
    love: [
      ['Jūtu ziņā viss plūst: atvērta sirds un sirsnība šobrīd nes tuvību.', 'Jūtas ir apslāpētas vai neizteiktas. Pirms sirds atveras, godīgi atzīstiet sev, ko patiesībā vēlaties.'],
      ['Attiecībās svarīga ir skaidra un godīga saruna. Mierīgi izteikts vārds var daudz atrisināt.', 'Neizteikti pārmetumi vai pārpratumi nospiež attiecības. Centieties mazāk strīdēties un vairāk klausīties.'],
      ['Mīlestība šeit izpaužas ar uzticību, rūpēm un pastāvīgu klātbūtni, nevis skaļiem vārdiem.', 'Pieķeršanās vai pārāk liels praktiskums var nomākt romantiku. Atrodiet laiku tuvībai.'],
      ['Kaislība un dzirkstele ir klāt. Attiecībās ir dzīvība un vēlme iet kopā uz priekšu.', 'Kaislība var uzliesmot strīdos vai izdegt. Pirms rīkojaties, ievelciet elpu.'],
      ['Nepieciešama drosme: pirmo soli sirds lietās var spert pats, ja esat gatavs.', 'Nenoteiktība vai pārāk liela steiga traucē tuvībai. Ļaujiet attiecībām nobriest savā tempā.'],
      ['Klusums un intuīcija vada šeit. Ieklausieties, ko sirds jūt, un nesteidziniet notikumus.', 'Slēpta sāpe vai pašapmāns. Pirms atkal uzticaties, dodiet sev laiku.'],
      ['Ļoti laba zīme mīlestībai: saskaņa, siltums un pateicība stiprina saikni.', 'Mīlestība ir, bet to kavē šaubas vai nenovērtēšana. Atgādiniet viens otram, kas jūs vieno.'],
      ['Attiecības piedzīvo pārmaiņas vai pārbaudi. Patiesais nostiprināsies, bet nepatiesais atkritīs.', 'Vecs modelis atkārtojas, un to grūti pārtraukt. Atpazīstiet to un izvēlieties citādi.']
    ],
    work: [
      ['Darbā jums palīdz sirsnība un labas attiecības ar cilvēkiem. Radošums un cilvēcība ir jūsu spēks.', 'Darbā iespējams nogurums vai neapmierinātība. Parūpējieties par savām vajadzībām, pirms izdegat.'],
      ['Skaidra doma un laba komunikācija ved uz panākumiem. Svarīgi pareizi formulēt un pierakstīt vienošanos.', 'Darbā iespējami pārpratumi vai spriedze. Pārbaudiet detaļas un nesteidzieties ar vārdiem.'],
      ['Pacietīgs, godīgs darbs nes stabilus rezultātus. Jūsu uzcītība tiks novērtēta.', 'Aizķeršanās pie sīkumiem vai nestabilitāte. Pārskatiet plānus un neuztveriet visu pārāk smagi.'],
      ['Enerģija, iniciatīva un ideju pārpilnība. Laiks uzsākt vai virzīt projektu.', 'Enerģija izkliedēta, projekti stāv uz vietas. Izvēlieties vienu galveno mērķi.'],
      ['Laiks rīkoties un uzņemties vadību. Jauns sākums darbā vai jauna ideja prasa drosmi.', 'Pārāk straujš vai nedrošs sākums. Pārdomājiet soļus, pirms ķeraties pie darba.'],
      ['Pārdomas un apmācība ir svarīgas. Padomājiet, kas jums darbā patiešām ir jēgpilns.', 'Slēpta informācija vai neskaidrs virziens. Neuzņemieties pārāk daudz, pirms viss ir skaidrs.'],
      ['Panākumi un atzinība ir tuvu. Jūsu darbs nes augļus, un jūs varat justies novērtēts.', 'Panākumi aizkavējas vai tiek nenovērtēti. Esiet pacietīgs un neļaujiet sevi izmantot.'],
      ['Darbā gaidāmas pārmaiņas vai pārbaudījums. Pielāgošanās ir atslēga, un jaunais var izrādīties labāks.', 'Pretestība pārmaiņām aizkavē attīstību. Atlaidiet to, kas vairs nedarbojas.']
    ],
    money: [
      ['Finanses uzlabojas, ja pieņemat lēmumus ar mieru. Dāsnums un pateicība piesaista pārpilnību.', 'Pārmērīga tērēšana vai finanšu lēmumi emociju varā. Pirms pirkuma pagaidiet dienu.'],
      ['Skaidra domāšana palīdz ar naudu. Pārskatiet izdevumus, līgumus un pierakstiet plānu.', 'Neskaidrības vai bailes par naudu rada steigu. Neparakstiet un nesolieties, nepārlasot detaļas.'],
      ['Stabili ienākumi un pārdomāta uzkrāšana. Šī ir vissaulīgākā kārts naudas jautājumiem.', 'Skopums vai izšķērdība. Meklējiet vidusceļu starp drošību un baudu.'],
      ['Ienākumu avoti aug, ja rīkojaties aktīvi. Jaunas iespējas peļņai var parādīties caur darbu vai iniciatīvu.', 'Plāni ir plaši, bet pamata trūkst. Nesāciet jaunu, kamēr nav drošības rezerves.'],
      ['Jauns finanšu sākums vai iespēja. Izmantojiet to, bet ar skaidru plānu.', 'Pārsteidzīgs ieguldījums vai riskants solis. Vispirms pārbaudiet, ko tieši iegūsiet.'],
      ['Naudas lietās uzticieties intuīcijai, bet nesteidzieties. Labākais lēmums nobriest klusumā.', 'Slēpti izdevumi vai neskaidra aina. Sakārtojiet pārskatu, pirms ko mainiet.'],
      ['Labvēlīgs periods finansēm: pārpilnība un atbalsts. Dalieties un sargājiet iegūto.', 'Pārāk liela paļaušanās uz veiksmi. Turiet kārtībā to, kas jums jau ir.'],
      ['Finansēs iespējamas svārstības vai pārbaudījums. Sagatavojiet rezervi un neriskējiet ar visu uzreiz.', 'Pretošanās nepieciešamajām izmaiņām izdevumos. Jo ātrāk pielāgosieties, jo vieglāk būs.']
    ],
    health: [
      ['Emocionālais līdzsvars un maigums pret sevi atbalsta labsajūtu. Atļaujiet sev atpūsties un izjust.', 'Emocijas var nogurdināt. Ļaujiet sev izrunāties un neslogot sevi ar citu sāpēm.'],
      ['Domu miers ir svarīgs. Mazāk uztraukumu un pārdomu, vairāk skaidru, mierinošu paradumu.', 'Raizes un nemiers neļauj atpūsties. Palīdz elpošana, pastaigas un tuva cilvēka saruna.'],
      ['Regulārs ritms, kustība un parasti paradumi atbalsta ķermeni. Mazi soļi ir pietiekami.', 'Ignorēts nogurums vai nesakārtots režīms. Ieklausieties ķermenī un nemēģiniet visu izturēt.'],
      ['Enerģija un dzīvesprieks atgriežas, ja kustaties un darāt to, kas patīk.', 'Izdegšanas draudi. Pārāk daudz uzdevumu vienlaikus, ieplānojiet atpūtu.'],
      ['Jauns sākums rūpēs par sevi: ieradumi, ko sāksiet tagad, ilgs.', 'Nepacietība pret sevi vai pārsteidzīgas izmaiņas. Atgriezieties pie lēnas, saudzīgas pieejas.'],
      ['Kluss atpūtas laiks, miegs un introspekcija palīdz atgūties. Ieklausieties savās vajadzībām.', 'Pārāk ilga noslēgšanās vai ignorēti signāli. Ja kaut kas uztrauc, pārrunājiet ar ārstu.'],
      ['Labs laiks atveseļošanai un spēka atgūšanai. Parūpējieties, un jūs jutīsieties labāk.', 'Pārāk liela paļaušanās, ka viss vienalga būs labi. Nepamirstiet par regulāriem pamatiem.'],
      ['Ķermenis un prāts prasa pārmaiņas paradumos. Pārslodzes signāli ir jāņem vērā.', 'Veco paradumu atkārtošanās. Mazs, bet pastāvīgs solis dod vairāk nekā liela apņemšanās.']
    ],
    family: [
      ['Ģimenē valda sirsnība un atbalsts. Atklātas jūtas un kopīgs laiks stiprina saites.', 'Neizrunātas sāpes ģimenē. Izrādiet sapratni un padomājiet, kas katram patiesi vajadzīgs.'],
      ['Svarīga ir godīga saruna ģimenē. Mierīgi izrunāti jautājumi attīra gaisu.', 'Strīdi vai nesaprašanās. Neizsakiet kritiku asi un dodiet otram iespēju izteikties.'],
      ['Stabilitāte, droša māja un praktiska palīdzība. Rūpes izpaužas darbos.', 'Pārāk liela kontrole vai materiāli strīdi. Atcerieties, ka tuvība ir svarīgāka par lietām.'],
      ['Ģimenē ir dzīvība, kopīgi plāni un enerģija. Svētki vai kopīgi notikumi tuvina.', 'Pārāk daudz skaļuma vai spriedzes mājās. Atrodiet laiku mierīgai kopābūšanai.'],
      ['Laiks uzņemties atbildību vai iezīmēt jaunu kārtību ģimenē. Droši, bet laipni.', 'Spītība vai cīņa par varu mājās. Pagaidiet un meklējiet kompromisu.'],
      ['Mājās vajadzīgs miers un klusums. Ieklausieties tuvajos un pasakiet to, kas ir uz sirds.', 'Noslēgšanās vai neizteikti noslēpumi. Pamazām atveriet sarunu, nespiežot.'],
      ['Ļoti laba zīme ģimenei: mīlestība, kopā būšana un pateicība. Svinēšana un pārpilnība.', 'Ģimenes saites šķiet nenovērtētas. Pateicieties un pavadiet kopā laiku, kas nav steidzīgs.'],
      ['Ģimenē ir pārmaiņas vai pārbaudījums. Piedodiet un meklējiet jaunu kopīgu kārtību.', 'Vecas sāpes vai lomas atkārtojas. Atpazīstiet to un mēģiniet reaģēt citādi.']
    ],
    friend: [
      ['Draudzībā liela sirsnība un uzticēšanās. Tuvs cilvēks var sniegt atbalstu.', 'Draudzībā iespējama vilšanās vai neizteiktas jūtas. Pasakiet to, kas sāp, laipni.'],
      ['Svarīga godīga saruna. Skaidra komunikācija stiprina draudzību.', 'Pārpratumi vai aizmugures runas. Pārbaudiet faktus, pirms ticat.'],
      ['Draudzība, kas pārbaudīta laikā, un praktiska palīdzība. Uzticamība svarīgāka par daudzumu.', 'Draudzība balstās uz izdevīgumu vai pienākumu. Padomājiet, kas tiešām ir svarīgs.'],
      ['Jautra kompānija un jauni kontakti. Kopīgas aktivitātes tuvina.', 'Konkurence vai strīdi grupā. Nenovērtējiet draugus pēc panākumiem.'],
      ['Laiks sākt jaunu draudzību vai atjaunot veco. Pirmais solis ir pie jums.', 'Pārsteidzīga uzticēšanās vai spiediens. Ļaujiet draudzībai augt dabiski.'],
      ['Mazs, bet uzticams loks ir labāks par lielu pūli. Ieklausieties intuīcijā par cilvēkiem.', 'Vientulība vai slēpti nolūki. Esiet uzmanīgs, kam uzticat noslēpumus.'],
      ['Draudzība plaukst: prieks, pateicība un kopā svinēšana.', 'Draudzība tiek uztverta kā pašsaprotama. Parādiet cilvēkiem, ka viņi jums ir svarīgi.'],
      ['Draudzība piedzīvo pārbaudi vai maiņu. Daži cilvēki paliks, citi aizies, un tas ir dabiski.', 'Veci strīdi vai atkarība. Atlaidiet to, kas vairs neatbalsta.']
    ],
    growth: [
      ['Iekšējā izaugsme sākas ar jūtām: ieklausieties sevī un esiet laipns pret sevi.', 'Emocijas jūs ierobežo. Atzīstiet jūtas, bet neļaujiet tām vadīt visu.'],
      ['Skaidra domāšana un patiesība pret sevi. Pamanīt savus ierobežojošos domu modeļus jau ir izaugsme.', 'Pašvērtēšana un bažas pārņem. Aizstājiet kritiku ar atbalstošu iekšējo balsi.'],
      ['Izaugsme notiek pa soļiem: ieradumi, ko turat, veido jūsu nākotni.', 'Pārāk liela uzmanība rezultātam. Ļaujiet sev mācīties bez steigas.'],
      ['Iedvesma un enerģija ved pie jūsu aicinājuma. Radiet, kustieties, izmēģiniet.', 'Enerģija izkliedēta. Izvēlieties vienu virzienu un tam pieturieties.'],
      ['Jauns solis un drosme būt pašam. Sāciet mazu, bet sāciet.', 'Šaubas par sevi vai bailes. Neatlieciet līdz „ideālam brīdim”.'],
      ['Klusums, introspekcija un intuīcija sniedz atbildes. Ieplānojiet laiku pabūt vienatnē.', 'Izvairīšanās no iekšējās balss. Neslēpieties darbībā, kad vajadzīgs apstāties.'],
      ['Laba izaugsmes zīme: pateicība, prieks un jūsu spēku atzīšana. Svinējiet to, ko jau esat sasniedzis.', 'Nenovērtējat savu progresu. Atgādiniet sev, cik tālu esat nonācis.'],
      ['Dzīve rosina jūs mainīties. Pārbaudījums šeit ir skolotājs, un tas, kas sāp, rāda, kur augt.', 'Pretošanās pārmaiņām. Atļaujiet sev atlaist veco, ko vairs neesat.']
    ],
    choice: [
      ['Izvēloties, paklausiet sirdij, bet pārbaudiet, vai tā nerunā tikai vēlmju vārdā.', 'Emocijas aizmiglo skatu. Neizlemiet, kamēr jūtaties pārāk satraukts vai aizkustināts.'],
      ['Izvērtējiet godīgi: faktus, plusus un mīnusus. Skaidra galva palīdz izšķirties.', 'Pārāk daudz domāšanas bez rīcības. Izvēlieties kritērijus un izlemiet.'],
      ['Padomājiet par praktiskajām sekām: izmaksām, stabilitāti un ilgtermiņa labumu.', 'Bailes zaudēt drošību kavē izvēli. Pajautājiet sev, kas ir lielāks risks: palikt vai mainīties.'],
      ['Izvēle, kas jūs iedvesmo un rada enerģiju, parasti ir pareizā. Uzdrošinieties.', 'Izkliedētas vēlmes. Atrodiet to, kas jums tiešām svarīgs, un sāciet ar to.'],
      ['Laiks izdarīt izvēli un uzņemties atbildību. Izlēmīgs solis dod skaidrību.', 'Steiga vai vilcināšanās. Atvēliet noteiktu laiku lēmumam un tad izlemiet.'],
      ['Atbilde jau ir jūsos. Dodiet sev klusu brīdi un ieklausieties pirms izšķirties.', 'Neskaidra aina, trūkst informācijas. Neizlemiet, kamēr nav skaidrāk.'],
      ['Lēmums, kas nes harmoniju un abpusēju labumu, ir pareizais. Uzticieties tam.', 'Lēmumu ietekmē citi vai vēlme patikt. Izvēlieties to, kas der jums.'],
      ['Šī ir izšķirīga izvēle, kas maina virzienu. Tas var būt grūti, bet dod jaunu sākumu.', 'Izvairīšanās no lēmuma tikai atliek to. Izvēle, ko neizdarāt, tāpat ir izvēle.']
    ]
  },
  // kopējais vērtējums pēc tēmas: [grūti, jaukti, labi]
  verdict: {
    love: ['Kārtis liek būt maigam un pacietīgam: jūtu jomā šobrīd jāpārdomā, kas patiesi svarīgs.', 'Mīlestības jomā ir gan gaišais, gan jautājumi. Saruna un sirsnība palīdzēs izlīdzināt nesakritības.', 'Mīlestības jomā kārtis ir labvēlīgas: ļaujiet jūtām plūst un esiet atvērts.'],
    work: ['Darba jomā gaidāma spriedze vai šaubas. Pārdomājiet soļus un neuztveriet grūtības kā sodu.', 'Darbā ir gan iespējas, gan šķēršļi. Esiet elastīgs un virziet spēkus uz galveno.', 'Darba jomā kārtis ir atbalstošas: rīkojieties droši, panākumi ir tuvu.'],
    money: ['Naudas lietās kārtis aicina uz piesardzību: neriskējiet ar pēdējo un sakārtojiet rezervi.', 'Finansēs ir gan iespējas, gan jāuzmanās. Plāns un mērenība atnesīs mieru.', 'Finanšu jomā tendence laba: iespējas aug, ja rīkojaties pārdomāti.'],
    health: ['Kārtis atgādina: parūpējieties par atpūtu un neignorējiet nogurumu. Ja kas uztrauc, konsultējieties ar ārstu. Taro nav medicīnisks padoms.', 'Pašsajūta mainīga: ieklausieties ķermenī, atrodiet savu ritmu un nesalīdziniet sevi ar citiem. Taro nav medicīnisks padoms.', 'Kārtis rāda spēka un atveseļošanās atbalstu. Turpiniet saudzīgi rūpēties par sevi. Taro nav medicīnisks padoms.'],
    family: ['Ģimenes jomā jāpieliek pacietība un sapratne. Dažreiz klusums un laipns vārds var daudz mainīt.', 'Ģimenē ir gan siltums, gan nesaskaņas. Atklāta saruna palīdzēs.', 'Ģimenē kārtis nes siltumu un tuvību. Pavadiet kopā laiku, un saites kļūs stiprākas.'],
    friend: ['Draudzībā iespējama atsvešināšanās vai vilšanās. Meklējiet godīgu sarunu un sargājiet sevi.', 'Draudzībā ir gan tuvība, gan jautājumi. Tie, kas patiesi svarīgi, paliks.', 'Draudzības jomā kārtis ir sirsnīgas: kompānija, prieks un atbalsts ir tuvu.'],
    growth: ['Izaugsmes ceļš šobrīd prasa pacietību. Grūtības ir mācība, nevis spriedums.', 'Izaugsmē ir gan gaismas, gan ēnas. Atļaujiet sev mācīties pamazām.', 'Izaugsmes jomā kārtis ir iedvesmojošas: jūs esat uz laba ceļa, turpiniet.'],
    choice: ['Izvēlē kārtis aicina nesteigties un padomāt par sekām. Uzticieties savai gudrībai, nevis bailēm.', 'Abās izvēles pusēs ir gan plusi, gan mīnusi. Izvēlieties to, ar ko varēsiet mierīgi dzīvot.', 'Izvēlē kārtis rāda labvēlīgu virzienu. Uzticieties sev un rīkojieties.']
  },
  general: ['Kopumā kārtis aicina pamanīt, ko šobrīd jums vēlas pateikt dzīve.'],
  yes: ['Atbilde drīzāk ir jā: kārtis atbalsta jūsu iecerēto virzienu.', 'Atbilde nav viennozīmīga. Daudz kas atkarīgs no jūsu pašu rīcības un no tā, cik godīgi izvērtēsiet situāciju.', 'Atbilde šobrīd drīzāk ir nē vai ne tagad. Kārtis iesaka nesteigties un pārskatīt plānu.'],
  actLead: 'Rīcībai kārtis iesaka:',
  act: ['rīkoties ar sirdi un drosmi, bet saudzīgi pret sevi un citiem', 'skaidri formulēt, ko vēlaties, un par to godīgi runāt', 'tikt uz priekšu pa mazam solim un uzticēties pārbaudītām metodēm', 'izmantot savu enerģiju un iniciatīvu, bet neizkliedēties', 'sperot pirmo soli, nevis gaidot ideālo brīdi', 'dot sev laiku klusumam un ieklausīties iekšējā balsī pirms rīcības', 'turēties pie tā, kas jums dod prieku un pateicību', 'pieņemt pārmaiņas un atlaist to, kas vairs nedarbojas'],
  whenLead: 'Par laiku:',
  when: ['jūtu jomā tas var notikt pāris mēnešu laikā, kad jūtas nobriest', 'pārmaiņas gaidāmas drīz, dažu nedēļu laikā, kad nonāks ziņas vai saruna', 'pārmaiņas nāks lēni, sezonas vai pusgada laikā, ar pacietību', 'ļoti drīz, dienu vai nedēļu laikā, kad ķersieties pie rīcības', 'notikumi atkarīgi no jūsu gatavības: tad, kad izdarīsiet pirmo soli'],
  suitDom: ['Daudz kausu kāršu: šajā jautājumā galvenās ir jūtas un attiecības.', 'Daudz zobenu kāršu: šajā jautājumā svarīgi domas, vārdi un skaidrība.', 'Daudz monētu kāršu: šajā jautājumā svarīgas praktiskas lietas, drošība un rezultāti.', 'Daudz zizļu kāršu: šajā jautājumā svarīga enerģija, griba un rīcība.'],
  majorDom: 'Daudz lielo arkanu: jautājums skar svarīgu dzīves posmu, un notikumi nav nejauši.'
};
