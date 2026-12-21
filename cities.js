// [nosaukums, platums, garums, laika josla]
window.CITIES = {
  'lv': [
    ['Rīga',56.95,24.11],['Daugavpils',55.87,26.54],['Liepāja',56.51,21.01],['Jelgava',56.65,23.72],['Jūrmala',56.97,23.77],
    ['Ventspils',57.39,21.56],['Rēzekne',56.51,27.34],['Valmiera',57.54,25.43],['Jēkabpils',56.50,25.86],['Ogre',56.82,24.60],
    ['Tukums',56.97,23.16],['Cēsis',57.31,25.27],['Sigulda',57.15,24.86],['Kuldīga',56.97,21.97],['Saldus',56.66,22.49],
    ['Talsi',57.24,22.59],['Dobele',56.62,23.28],['Bauska',56.41,24.19],['Madona',56.85,26.22],['Limbaži',57.51,24.71],
    ['Aizkraukle',56.60,25.25],['Ludza',56.55,27.72],['Preiļi',56.29,26.73],['Krāslava',55.90,27.17],['Gulbene',57.18,26.75],
    ['Alūksne',57.42,27.05],['Smiltene',57.42,25.90],['Saulkrasti',57.26,24.41],['Salaspils',56.86,24.35],['Olaine',56.78,23.94],
    ['Balvi',57.13,27.27],['Valka',57.78,26.02]
  ].map(c => c.concat('Europe/Riga')),
  'eu': [
    ['Tallina',59.44,24.75,'Europe/Tallinn'],['Tartu',58.38,26.72,'Europe/Tallinn'],['Viļņa',54.69,25.28,'Europe/Vilnius'],['Kauņa',54.90,23.89,'Europe/Vilnius'],
    ['Helsinki',60.17,24.94,'Europe/Helsinki'],['Stokholma',59.33,18.07,'Europe/Stockholm'],['Oslo',59.91,10.75,'Europe/Oslo'],
    ['Kopenhāgena',55.68,12.57,'Europe/Copenhagen'],['Berlīne',52.52,13.40,'Europe/Berlin'],['Varšava',52.23,21.01,'Europe/Warsaw'],
    ['Londona',51.51,-0.13,'Europe/London'],['Dublina',53.35,-6.26,'Europe/Dublin'],['Parīze',48.86,2.35,'Europe/Paris'],
    ['Madride',40.42,-3.70,'Europe/Madrid'],['Roma',41.90,12.50,'Europe/Rome'],['Amsterdama',52.37,4.90,'Europe/Amsterdam'],
    ['Brisele',50.85,4.35,'Europe/Brussels'],['Vīne',48.21,16.37,'Europe/Vienna'],['Prāga',50.08,14.44,'Europe/Prague'],
    ['Budapešta',47.50,19.04,'Europe/Budapest'],['Atēnas',37.98,23.73,'Europe/Athens'],['Lisabona',38.72,-9.14,'Europe/Lisbon'],
    ['Cīrihe',47.38,8.54,'Europe/Zurich'],['Stambula',41.01,28.98,'Europe/Istanbul'],['Kijiva',50.45,30.52,'Europe/Kyiv'],
    ['Minska',53.90,27.57,'Europe/Minsk'],['Maskava',55.76,37.62,'Europe/Moscow'],['Sanktpēterburga',59.93,30.34,'Europe/Moscow']
  ],
  'world': [
    ['Ņujorka',40.71,-74.01,'America/New_York'],['Čikāga',41.88,-87.63,'America/Chicago'],['Losandželosa',34.05,-118.24,'America/Los_Angeles'],
    ['Toronto',43.65,-79.38,'America/Toronto'],['Sidneja',-33.87,151.21,'Australia/Sydney'],['Tokija',35.68,139.69,'Asia/Tokyo'],
    ['Dubaija',25.20,55.27,'Asia/Dubai'],['Tbilisi',41.72,44.79,'Asia/Tbilisi'],['Taškenta',41.30,69.24,'Asia/Tashkent'],
    ['Almati',43.24,76.89,'Asia/Almaty'],['Telaviva',32.09,34.78,'Asia/Jerusalem']
  ]
};

// papildu lielākās pilsētas (angļu un krievu versijai)
(function () {
  const more = {
    eu: [['Milāna',45.46,9.19,'Europe/Rome','Milan','Милан'],['Barselona',41.39,2.17,'Europe/Madrid','Barcelona','Барселона'],['Minhene',48.14,11.58,'Europe/Berlin','Munich','Мюнхен'],['Hamburga',53.55,9.99,'Europe/Berlin','Hamburg','Гамбург'],['Frankfurte',50.11,8.68,'Europe/Berlin','Frankfurt','Франкфурт'],['Krakova',50.06,19.94,'Europe/Warsaw','Krakow','Краков'],['Gdaņska',54.35,18.65,'Europe/Warsaw','Gdansk','Гданьск'],['Belgrada',44.79,20.45,'Europe/Belgrade','Belgrade','Белград'],['Zagreba',45.81,15.98,'Europe/Zagreb','Zagreb','Загреб'],['Sofija',42.70,23.32,'Europe/Sofia','Sofia','София'],['Bukareste',44.43,26.10,'Europe/Bucharest','Bucharest','Бухарест'],['Harkova',49.99,36.23,'Europe/Kyiv','Kharkiv','Харьков'],['Odesa',46.48,30.72,'Europe/Kyiv','Odesa','Одесса'],['Ļvova',49.84,24.03,'Europe/Kyiv','Lviv','Львов'],['Novosibirska',55.03,82.92,'Asia/Novosibirsk','Novosibirsk','Новосибирск'],['Jekaterinburga',56.84,60.61,'Asia/Yekaterinburg','Yekaterinburg','Екатеринбург']],
    world: [['Pekina',39.90,116.41,'Asia/Shanghai','Beijing','Пекин'],['Šanhaja',31.23,121.47,'Asia/Shanghai','Shanghai','Шанхай'],['Deli',28.61,77.21,'Asia/Kolkata','Delhi','Дели'],['Mumbaja',19.08,72.88,'Asia/Kolkata','Mumbai','Мумбаи'],['Bangkoka',13.76,100.50,'Asia/Bangkok','Bangkok','Бангкок'],['Singapūra',1.35,103.82,'Asia/Singapore','Singapore','Сингапур'],['Seula',37.57,126.98,'Asia/Seoul','Seoul','Сеул'],['Kaira',30.04,31.24,'Africa/Cairo','Cairo','Каир'],['Keiptauna',-33.92,18.42,'Africa/Johannesburg','Cape Town','Кейптаун'],['Mehiko',19.43,-99.13,'America/Mexico_City','Mexico City','Мехико'],['Sanpaulu',-23.55,-46.63,'America/Sao_Paulo','São Paulo','Сан-Паулу'],['Buenosairesa',-34.60,-58.38,'America/Argentina/Buenos_Aires','Buenos Aires','Буэнос-Айрес'],['Sanfrancisko',37.77,-122.42,'America/Los_Angeles','San Francisco','Сан-Франциско'],['Vašingtona',38.91,-77.04,'America/New_York','Washington','Вашингтон'],['Maiami',25.76,-80.19,'America/New_York','Miami','Майами'],['Bostona',42.36,-71.06,'America/New_York','Boston','Бостон'],['Vankūvera',49.28,-123.12,'America/Vancouver','Vancouver','Ванкувер'],['Melburna',-37.81,144.96,'Australia/Melbourne','Melbourne','Мельбурн'],['Baku',40.41,49.87,'Asia/Baku','Baku','Баку'],['Erevāna',40.18,44.51,'Asia/Yerevan','Yerevan','Ереван']]
  };
  Object.keys(more).forEach(g => more[g].forEach(r => {
    window.CITIES[g].push([r[0], r[1], r[2], r[3]]);
    window.CITY_NAMES.en[r[0]] = r[4]; window.CITY_NAMES.ru[r[0]] = r[5];
  }));
})();
