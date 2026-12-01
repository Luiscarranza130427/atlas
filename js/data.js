/**
 * ATLAS — Explora el mundo
 * Diccionarios de localización en español, curiosidades verificadas
 * y catálogo completo de respaldo local (250 países y territorios).
 */
(() => {
  'use strict';

  const REGION_LABELS_ES = Object.freeze({
    Americas: 'América',
    Europe: 'Europa',
    Asia: 'Asia',
    Africa: 'África',
    Oceania: 'Oceanía',
    Polar: 'Antártida',
    Antarctic: 'Antártida',
    'Antarctic Ocean': 'Antártida'
  });

  const CONTINENT_ORDER = Object.freeze([
    'América',
    'Europa',
    'Asia',
    'África',
    'Oceanía',
    'Antártida'
  ]);

  const SUBREGION_LABELS_ES = Object.freeze({
    'Southern Asia': 'Asia meridional',
    'Northern Europe': 'Europa septentrional',
    'Southern Europe': 'Europa meridional',
    'Northern Africa': 'África septentrional',
    Polynesia: 'Polinesia',
    'Middle Africa': 'África central',
    Caribbean: 'Caribe',
    Antarctica: 'Antártida',
    'South America': 'América del Sur',
    'Western Asia': 'Asia occidental',
    'Australia and New Zealand': 'Australia y Nueva Zelanda',
    'Central Europe': 'Europa central',
    'Eastern Europe': 'Europa oriental',
    'Western Europe': 'Europa occidental',
    'Central America': 'América Central',
    'Western Africa': 'África occidental',
    'Northern America': 'América del Norte',
    'North America': 'América del Norte',
    'Southern Africa': 'África meridional',
    'South Antarctic Ocean': 'Océano Antártico Sur',
    'Eastern Africa': 'África oriental',
    'South-Eastern Asia': 'Sudeste Asiático',
    'Eastern Asia': 'Asia oriental',
    Melanesia: 'Melanesia',
    Micronesia: 'Micronesia',
    Antarctic: 'Antártida',
    'Central Asia': 'Asia central'
  });

  const CAPITAL_LABELS_ES = Object.freeze({
    Algiers: 'Argel',
    Athens: 'Atenas',
    Baghdad: 'Bagdad',
    Beijing: 'Pekín',
    Belgrade: 'Belgrado',
    Bern: 'Berna',
    Brussels: 'Bruselas',
    Bucharest: 'Bucarest',
    Cairo: 'El Cairo',
    Canberra: 'Camberra',
    Copenhagen: 'Copenhague',
    Damascus: 'Damasco',
    Dublin: 'Dublín',
    'Guatemala City': 'Ciudad de Guatemala',
    Hanoi: 'Hanói',
    Havana: 'La Habana',
    Jakarta: 'Yakarta',
    Jerusalem: 'Jerusalén',
    Kathmandu: 'Katmandú',
    Kyiv: 'Kiev',
    Lisbon: 'Lisboa',
    London: 'Londres',
    Luxembourg: 'Luxemburgo',
    'Mexico City': 'Ciudad de México',
    Monaco: 'Mónaco',
    Moscow: 'Moscú',
    Muscat: 'Mascate',
    'New Delhi': 'Nueva Delhi',
    'Panama City': 'Ciudad de Panamá',
    'Port-au-Prince': 'Puerto Príncipe',
    Prague: 'Praga',
    Reykjavik: 'Reikiavik',
    Riyadh: 'Riad',
    Rome: 'Roma',
    Seoul: 'Seúl',
    Singapore: 'Singapur',
    Stockholm: 'Estocolmo',
    Taipei: 'Taipéi',
    Tehran: 'Teherán',
    Tokyo: 'Tokio',
    Tripoli: 'Trípoli',
    Tunis: 'Túnez',
    'Vatican City': 'Ciudad del Vaticano',
    Vienna: 'Viena',
    Warsaw: 'Varsovia',
    'Washington, D.C.': 'Washington D. C.'
  });

  const LANGUAGE_OVERRIDES_ES = Object.freeze({
    kun: 'Kunama',
    nrb: 'Nara',
    hif: 'Hindi de Fiyi',
    rtm: 'Rotumano',
    'Fiji Hindi': 'Hindi de Fiyi',
    Kunama: 'Kunama',
    Nara: 'Nara',
    Rotuman: 'Rotumano'
  });

  const CURRENCY_OVERRIDES_ES = Object.freeze({
    CKD: 'Dólar de las Islas Cook',
    FOK: 'Corona feroesa',
    GGP: 'Libra de Guernsey',
    'IMP[G]': 'Libra de la Isla de Man',
    'JEP[G]': 'Libra de Jersey',
    KID: 'Dólar de Kiribati',
    PND: 'Dólar de las Islas Pitcairn',
    'TVD[G]': 'Dólar tuvaluano'
  });

  const CURIOSITIES = Object.freeze([
    {
      id: 'francia-husos-horarios',
      category: 'Husos horarios',
      title: 'El país con doce husos horarios simultáneos',
      metric: '12 husos horarios',
      summary:
        'Aunque la Francia metropolitana opera bajo una sola hora en Europa occidental, sus departamentos y colectividades de ultramar en el Caribe, el océano Índico y la Polinesia Francesa en el Pacífico le otorgan la mayor dispersión horaria del mundo.',
      countryCode: 'FR',
      countryLabel: 'Francia',
      source: 'Bureau des Longitudes · Guinness World Records',
      image: {
        src: 'assets/images/curiosidad-polinesia.webp',
        width: 960,
        height: 512,
        alt: 'Vista aérea de la laguna turquesa y el monte Otemanu en Bora Bora, Polinesia Francesa'
      }
    },
    {
      id: 'chimborazo-centro-tierra',
      category: 'Geodesia y relieve',
      title: 'La cumbre más alejada del centro de la Tierra',
      metric: '6.384 km del núcleo',
      summary:
        'Debido al abultamiento ecuatorial de nuestro planeta, la cima del volcán Chimborazo en los Andes ecuatorianos (6.263 m s. n. m.) está más lejos del centro terrestre que la del Everest, convirtiéndose en el punto superficial más próximo al espacio.',
      countryCode: 'EC',
      countryLabel: 'Ecuador',
      source: 'Instituto Geográfico Militar de Ecuador · IRD',
      image: {
        src: 'assets/images/curiosidad-chimborazo.webp',
        width: 960,
        height: 638,
        alt: 'Glaciares y ladera andina del volcán Chimborazo en Ecuador bajo cielo despejado'
      }
    },
    {
      id: 'titicaca-lago-navegable',
      category: 'Hidrografía andina',
      title: 'Navegación comercial a más de 3.800 metros de altitud',
      metric: '3.812 m s. n. m.',
      summary:
        'Compartido entre Perú y Bolivia en pleno altiplano andino, el lago Titicaca es el cuerpo de agua navegable comercialmente más alto de la Tierra y conserva culturas lacustres vivas sobre islas flotantes de totora.',
      countryCode: 'PE',
      countryLabel: 'Perú',
      source: 'Autoridad Binacional Autónoma del Lago Titicaca',
      image: {
        src: 'assets/images/curiosidad-titicaca.webp',
        width: 960,
        height: 465,
        alt: 'Amanecer sobre las aguas serenas del lago Titicaca en el altiplano de Puno, Perú'
      }
    },
    {
      id: 'canada-lagos-glaciares',
      category: 'Ecosistemas boreales',
      title: 'Más de la mitad de los lagos naturales del planeta',
      metric: '8.891 km de frontera',
      summary:
        'El retroceso glaciar esculpió cientos de miles de cuencas de agua dulce en Canadá, que concentran más del 50 % de los lagos naturales del mundo. Además, comparte con Estados Unidos la frontera terrestre internacional más extensa.',
      countryCode: 'CA',
      countryLabel: 'Canadá',
      source: 'Natural Resources Canada · International Boundary Commission',
      image: {
        src: 'assets/images/curiosidad-canada.webp',
        width: 960,
        height: 540,
        alt: 'Aguas verde esmeralda del lago Moraine rodeadas por picos nevados en Banff, Canadá'
      }
    },
    {
      id: 'kiribati-cuatro-hemisferios',
      category: 'Cartografía global',
      title: 'El único país ubicado en los cuatro hemisferios',
      metric: '4 hemisferios',
      summary:
        'Los 33 atolones e islas coralinas de Kiribati se distribuyen a lo largo del ecuador y del meridiano 180°, de modo que su territorio abarca simultáneamente los hemisferios norte, sur, oriental y occidental en el Pacífico central.',
      countryCode: 'KI',
      countryLabel: 'Kiribati',
      source: 'UN Geospatial · Atlas Cartográfico del Pacífico',
      image: {
        src: 'assets/images/curiosidad-kiribati.webp',
        width: 960,
        height: 502,
        alt: 'Vista aérea del atolón coralino de Tarawa Sur rodeado por el océano Pacífico en Kiribati'
      }
    },
    {
      id: 'noruega-fiordos-unesco',
      category: 'Geomorfología costera',
      title: 'Fiordos profundos esculpidos por la última glaciación',
      metric: 'Más de 1.000 fiordos',
      summary:
        'La costa recortada de Noruega supera los 100.000 kilómetros si se incluyen sus islas y ensenadas. Enclaves como el fiordo de Geiranger combinan paredes verticales de granito, cascadas de deshielo y ecosistemas marinos profundos.',
      countryCode: 'NO',
      countryLabel: 'Noruega',
      source: 'UNESCO World Heritage Centre · Kartverket',
      image: {
        src: 'assets/images/curiosidad-noruega.webp',
        width: 960,
        height: 330,
        alt: 'Fiordo de Reine y picos graníticos en el archipiélago de Lofoten, Noruega'
      }
    }
  ]);

  /* Tuplas compactas: [code, code3, name, nativeName, capital, region, subregion, population, area, languages, currencies, latlng, timezones, borders] */
  const RAW_FALLBACK_TUPLES = [["AF","AFG","Afganistán","افغانستان","Kabul","Asia","Asia meridional",40218234,652230,["Pastún","Uzbeko","Turcomano"],["Afgani afgano (AFN · ؋)"],[33,65],["UTC+04:30"],["IRN","PAK","TKM","UZB","TJK","CHN"]],["AX","ALA","Islas Aland","Åland","Mariehamn","Europa","Europa septentrional",28875,1580,["Sueco"],["Euro (EUR · €)"],[60.116667,19.9],["UTC+02:00"],[]],["AL","ALB","Albania","Shqipëria","Tirana","Europa","Europa meridional",2837743,28748,["Albanés"],["Lek albanés (ALL · L)"],[41,20],["UTC+01:00"],["MNE","GRC","MKD","UNK"]],["DZ","DZA","Argelia","الجزائر","Argel","África","África septentrional",44700000,2381741,["Árabe"],["Dinar argelino (DZD · د.ج)"],[28,3],["UTC+01:00"],["TUN","LBY","NER","ESH","MRT","MLI","MAR"]],["AS","ASM","Samoa Americana","American Samoa","Pago Pago","Oceanía","Polinesia",55197,199,["Inglés","Samoano"],["Dólar estadounidense (USD · $)"],[-14.33333333,-170],["UTC-11:00"],[]],["AD","AND","Andorra","","Andorra la Vella","Europa","Europa meridional",77265,468,["Catalán"],["Euro (EUR · €)"],[42.5,1.5],["UTC+01:00"],["FRA","ESP"]],["AO","AGO","Angola","","Luanda","África","África central",32866268,1246700,["Portugués"],["Kuanza angoleño (AOA · Kz)"],[-12.5,18.5],["UTC+01:00"],["COG","COD","ZMB","NAM"]],["AI","AIA","Anguila","Anguilla","The Valley","América","Caribe",13452,91,["Inglés"],["Dólar del Caribe Oriental (XCD · $)"],[18.25,-63.16666666],["UTC-04:00"],[]],["AQ","ATA","Antártida","Antarctica","Sin capital registrada","Antártida","Antártida",1000,14000000,["Inglés","Ruso"],["Sin moneda oficial"],[-74.65,4.48],["UTC-03:00","UTC+03:00","UTC+05:00","UTC+06:00","UTC+07:00","UTC+08:00","UTC+10:00","UTC+12:00"],[]],["AG","ATG","Antigua y Barbuda","Antigua and Barbuda","Saint John's","América","Caribe",97928,442,["Inglés"],["Dólar del Caribe Oriental (XCD · $)"],[17.05,-61.8],["UTC-04:00"],[]],["AR","ARG","Argentina","","Buenos Aires","América","América del Sur",45376763,2780400,["Español","Guaraní"],["Peso argentino (ARS · $)"],[-34,-64],["UTC-03:00"],["BOL","BRA","CHL","PRY","URY"]],["AM","ARM","Armenia","Հայաստան","Yerevan","Asia","Asia occidental",2963234,29743,["Armenio"],["Dram armenio (AMD · ֏)"],[40,45],["UTC+04:00"],["AZE","GEO","IRN","TUR"]],["AW","ABW","Aruba","","Oranjestad","América","Caribe",106766,180,["Neerlandés","Punyabí"],["Florín arubeño (AWG · ƒ)"],[12.5,-69.96666666],["UTC-04:00"],[]],["AU","AUS","Australia","","Camberra","Oceanía","Australia y Nueva Zelanda",25687041,7692024,["Inglés"],["Dólar australiano (AUD · $)"],[-27,133],["UTC+05:00","UTC+06:30","UTC+07:00","UTC+08:00","UTC+09:30","UTC+10:00","UTC+10:30","UTC+11:30"],[]],["AT","AUT","Austria","Österreich","Viena","Europa","Europa central",8917205,83871,["Alemán"],["Euro (EUR · €)"],[47.33333333,13.33333333],["UTC+01:00"],["CZE","DEU","HUN","ITA","LIE","SVK","SVN","CHE"]],["AZ","AZE","Azerbaiyán","Azərbaycan","Baku","Asia","Asia occidental",10110116,86600,["Azerbaiyano"],["Manat azerbaiyano (AZN · ₼)"],[40.5,47.5],["UTC+04:00"],["ARM","GEO","IRN","RUS","TUR"]],["BS","BHS","Bahamas","","Nassau","América","Caribe",393248,13943,["Inglés"],["Dólar bahameño (BSD · $)"],[24.25,-76],["UTC-05:00"],[]],["BH","BHR","Baréin","‏البحرين","Manama","Asia","Asia occidental",1701583,765,["Árabe"],["Dinar bareiní (BHD · .د.ب)"],[26,50.55],["UTC+03:00"],[]],["BD","BGD","Bangladés","Bangladesh","Dhaka","Asia","Asia meridional",164689383,147570,["Bengalí"],["Taka bangladesí (BDT · ৳)"],[24,90],["UTC+06:00"],["MMR","IND"]],["BB","BRB","Barbados","","Bridgetown","América","Caribe",287371,430,["Inglés"],["Dólar barbadense (BBD · $)"],[13.16666666,-59.53333333],["UTC-04:00"],[]],["BY","BLR","Bielorrusia","Белару́сь","Minsk","Europa","Europa oriental",9398861,207600,["Bielorruso","Ruso"],["Rublo bielorruso (BYN · Br)","Rublo bielorruso (2000–2016) (BYR · Br)"],[53,28],["UTC+03:00"],["LVA","LTU","POL","RUS","UKR"]],["BE","BEL","Bélgica","België","Bruselas","Europa","Europa occidental",11555997,30528,["Neerlandés","Francés","Alemán"],["Euro (EUR · €)"],[50.83333333,4],["UTC+01:00"],["FRA","DEU","LUX","NLD"]],["BZ","BLZ","Belice","Belize","Belmopan","América","América Central",397621,22966,["Inglés","Español"],["Dólar beliceño (BZD · $)"],[17.25,-88.75],["UTC-06:00"],["GTM","MEX"]],["BJ","BEN","Benín","Bénin","Porto-Novo","África","África occidental",12123198,112622,["Francés"],["Franco CFA de África Occidental (XOF · Fr)"],[9.5,2.25],["UTC+01:00"],["BFA","NER","NGA","TGO"]],["BM","BMU","Bermudas","Bermuda","Hamilton","América","América del Norte",63903,54,["Inglés"],["Dólar bermudeño (BMD · $)"],[32.33333333,-64.75],["UTC-04:00"],[]],["BT","BTN","Bután","ʼbrug-yul","Thimphu","Asia","Asia meridional",771612,38394,["Dzongkha"],["Gultrum butanés (BTN · Nu.)","Rupia india (INR · ₹)"],[27.5,90.5],["UTC+06:00"],["CHN","IND"]],["BO","BOL","Bolivia","","Sucre","América","América del Sur",11673029,1098581,["Español","Aimara","Quechua"],["Boliviano (BOB · Bs.)"],[-17,-65],["UTC-04:00"],["ARG","BRA","CHL","PRY","PER"]],["BQ","BES","Caribe neerlandés","Bonaire","Kralendijk","América","Caribe",17408,294,["Neerlandés"],["Dólar estadounidense (USD · $)"],[12.15,-68.266667],["UTC-04:00"],[]],["BA","BIH","Bosnia y Herzegovina","Bosna i Hercegovina","Sarajevo","Europa","Europa meridional",3280815,51209,["Bosnio","Croata","Serbio"],["Marco convertible de Bosnia y Herzegovina (BAM · KM)"],[44,18],["UTC+01:00"],["HRV","MNE","SRB"]],["BW","BWA","Botsuana","Botswana","Gaborone","África","África meridional",2351625,582000,["Inglés","Setsuana"],["Pula botsuano (BWP · P)"],[-22,24],["UTC+02:00"],["NAM","ZAF","ZMB","ZWE"]],["BV","BVT","Isla Bouvet","Bouvetøya","Sin capital registrada","Antártida","Océano Antártico Sur",0,49,["Noruego","Noruego bokmal","Noruego nynorsk"],["Corona noruega (NOK · kr)"],[-54.43333333,3.4],["UTC+01:00"],[]],["BR","BRA","Brasil","","Brasília","América","América del Sur",212559409,8515767,["Portugués"],["Real brasileño (BRL · R$)"],[-10,-55],["UTC-05:00","UTC-04:00","UTC-03:00","UTC-02:00"],["ARG","BOL","COL","FRA","GUF","GUY","PRY","PER","SUR","URY","VEN"]],["IO","IOT","Territorio Británico del Océano Índico","British Indian Ocean Territory","Diego Garcia","África","África oriental",3000,60,["Inglés"],["Dólar estadounidense (USD · $)"],[-6,71.5],["UTC+06:00"],[]],["UM","UMI","Islas menores alejadas de EE. UU.","United States Minor Outlying Islands","Sin capital registrada","América","América del Norte",300,0,["Inglés"],["Libra esterlina (GBP · £)"],null,["UTC-11:00","UTC-10:00","UTC+12:00"],[]],["VG","VGB","Islas Vírgenes Británicas","British Virgin Islands","Road Town","América","Caribe",30237,151,["Inglés"],["Dólar estadounidense (USD · $)"],[18.431383,-64.62305],["UTC-04:00"],[]],["VI","VIR","Islas Vírgenes de EE. UU.","Virgin Islands of the United States","Charlotte Amalie","América","Caribe",106290,346.36,["Inglés"],["Dólar estadounidense (USD · $)"],[18.34,-64.93],["UTC-04:00"],[]],["BN","BRN","Brunéi","Negara Brunei Darussalam","Bandar Seri Begawan","Asia","Sudeste Asiático",437483,5765,["Malayo"],["Dólar bruneano (BND · $)","Dólar singapurense (SGD · $)"],[4.5,114.66666666],["UTC+08:00"],["MYS"]],["BG","BGR","Bulgaria","България","Sofia","Europa","Europa oriental",6927288,110879,["Búlgaro"],["Leva búlgara (BGN · лв)"],[43,25],["UTC+02:00"],["GRC","MKD","ROU","SRB","TUR"]],["BF","BFA","Burkina Faso","","Ouagadougou","África","África occidental",20903278,272967,["Francés","Fula"],["Franco CFA de África Occidental (XOF · Fr)"],[13,-2],["UTC"],["BEN","CIV","GHA","MLI","NER","TGO"]],["BI","BDI","Burundi","","Gitega","África","África oriental",11890781,27834,["Francés","Kirundi"],["Franco burundés (BIF · Fr)"],[-3.5,30],["UTC+02:00"],["COD","RWA","TZA"]],["KH","KHM","Camboya","Kâmpŭchéa","Phnom Penh","Asia","Sudeste Asiático",16718971,181035,["Jemer"],["Riel camboyano (KHR · ៛)","Dólar estadounidense (USD · $)"],[13,105],["UTC+07:00"],["LAO","THA","VNM"]],["CM","CMR","Camerún","Cameroon","Yaoundé","África","África central",26545864,475442,["Inglés","Francés"],["Franco CFA de África Central (XAF · Fr)"],[6,12],["UTC+01:00"],["CAF","TCD","COG","GNQ","GAB","NGA"]],["CA","CAN","Canadá","Canada","Ottawa","América","América del Norte",38005238,9984670,["Inglés","Francés"],["Dólar canadiense (CAD · $)"],[60,-95],["UTC-08:00","UTC-07:00","UTC-06:00","UTC-05:00","UTC-04:00","UTC-03:30"],["USA"]],["CV","CPV","Cabo Verde","","Praia","África","África occidental",555988,4033,["Portugués"],["Escudo de Cabo Verde (CVE · Esc)"],[16,-24],["UTC-01:00"],[]],["KY","CYM","Islas Caimán","Cayman Islands","George Town","América","Caribe",65720,264,["Inglés"],["Dólar de las Islas Caimán (KYD · $)"],[19.5,-80.5],["UTC-05:00"],[]],["CF","CAF","República Centroafricana","Ködörösêse tî Bêafrîka","Bangui","África","África central",4829764,622984,["Francés","Sango"],["Franco CFA de África Central (XAF · Fr)"],[7,21],["UTC+01:00"],["CMR","TCD","COD","COG","SSD","SDN"]],["TD","TCD","Chad","Tchad","N'Djamena","África","África central",16425859,1284000,["Francés","Árabe"],["Franco CFA de África Central (XAF · Fr)"],[15,19],["UTC+01:00"],["CMR","CAF","LBY","NER","NGA","SDN"]],["CL","CHL","Chile","","Santiago","América","América del Sur",19116209,756102,["Español"],["Peso chileno (CLP · $)"],[-30,-71],["UTC-06:00","UTC-04:00"],["ARG","BOL","PER"]],["CN","CHN","China","中国","Pekín","Asia","Asia oriental",1402112000,9640011,["Chino"],["Yuan renminbi (CNY · ¥)"],[35,105],["UTC+08:00"],["AFG","BTN","MMR","HKG","IND","KAZ","PRK","KGZ","LAO","MAC","MNG","PAK","RUS","TJK","VNM","NPL"]],["CX","CXR","Isla de Navidad","Christmas Island","Flying Fish Cove","Oceanía","Australia y Nueva Zelanda",2072,135,["Inglés"],["Dólar australiano (AUD · $)"],[-10.5,105.66666666],["UTC+07:00"],[]],["CC","CCK","Islas Cocos","Cocos (Keeling) Islands","West Island","Oceanía","Australia y Nueva Zelanda",550,14,["Inglés"],["Dólar australiano (AUD · $)"],[-12.5,96.83333333],["UTC+06:30"],[]],["CO","COL","Colombia","","Bogotá","América","América del Sur",50882884,1141748,["Español"],["Peso colombiano (COP · $)"],[4,-72],["UTC-05:00"],["BRA","ECU","PAN","PER","VEN"]],["KM","COM","Comoras","Komori","Moroni","África","África oriental",869595,1862,["Árabe","Francés"],["Franco comorense (KMF · Fr)"],[-12.16666666,44.25],["UTC+03:00"],[]],["CG","COG","Congo","République du Congo","Brazzaville","África","África central",5518092,342000,["Francés","Lingala"],["Franco CFA de África Central (XAF · Fr)"],[-1,15],["UTC+01:00"],["AGO","CMR","CAF","COD","GAB"]],["CD","COD","República Democrática del Congo","République démocratique du Congo","Kinshasa","África","África central",89561404,2344858,["Francés","Lingala","Kongo","Suajili","Luba-katanga"],["Franco congoleño (CDF · Fr)"],[0,25],["UTC+01:00","UTC+02:00"],["AGO","BDI","CAF","COG","RWA","SSD","TZA","UGA","ZMB"]],["CK","COK","Islas Cook","Cook Islands","Avarua","Oceanía","Polinesia",18100,236,["Inglés","Rarotongano"],["Dólar neozelandés (NZD · $)","Dólar de las Islas Cook (CKD · $)"],[-21.23333333,-159.76666666],["UTC-10:00"],[]],["CR","CRI","Costa Rica","","San José","América","América Central",5094114,51100,["Español"],["Colón costarricense (CRC · ₡)"],[10,-84],["UTC-06:00"],["NIC","PAN"]],["HR","HRV","Croacia","Hrvatska","Zagreb","Europa","Europa meridional",4047200,56594,["Croata"],["Euro (EUR · €)"],[45.16666666,15.5],["UTC+01:00"],["BIH","HUN","MNE","SRB","SVN"]],["CU","CUB","Cuba","","La Habana","América","Caribe",11326616,109884,["Español"],["Peso cubano convertible (CUC · $)","Peso cubano (CUP · $)"],[21.5,-80],["UTC-05:00"],[]],["CW","CUW","Curazao","Curaçao","Willemstad","América","Caribe",155014,444,["Neerlandés","Punyabí","Inglés"],["Florín antillano (ANG · ƒ)"],[12.116667,-68.933333],["UTC-04:00"],[]],["CY","CYP","Chipre","Κύπρος","Nicosia","Europa","Europa meridional",1207361,9251,["Griego","Turco","Armenio"],["Euro (EUR · €)"],[35,33],["UTC+02:00"],["GBR"]],["CZ","CZE","Chequia","Česká republika","Praga","Europa","Europa central",10698896,78865,["Checo","Eslovaco"],["Corona checa (CZK · Kč)"],[49.75,15.5],["UTC+01:00"],[]],["DK","DNK","Dinamarca","Danmark","Copenhague","Europa","Europa septentrional",5831404,43094,["Danés"],["Corona danesa (DKK · kr)"],[56,10],["UTC-04:00","UTC-03:00","UTC-01:00","UTC","UTC+01:00"],["DEU"]],["DJ","DJI","Yibuti","Djibouti","Djibouti","África","África oriental",988002,23200,["Francés","Árabe"],["Franco yibutiano (DJF · Fr)"],[11.5,43],["UTC+03:00"],["ERI","ETH","SOM"]],["DM","DMA","Dominica","","Roseau","América","Caribe",71991,751,["Inglés"],["Dólar del Caribe Oriental (XCD · $)"],[15.41666666,-61.33333333],["UTC-04:00"],[]],["DO","DOM","República Dominicana","","Santo Domingo","América","Caribe",10847904,48671,["Español"],["Peso dominicano (DOP · $)"],[19,-70.66666666],["UTC-04:00"],["HTI"]],["EC","ECU","Ecuador","","Quito","América","América del Sur",17643060,276841,["Español"],["Dólar estadounidense (USD · $)"],[-2,-77.5],["UTC-06:00","UTC-05:00"],["COL","PER"]],["EG","EGY","Egipto","مصر‎","El Cairo","África","África septentrional",102334403,1002450,["Árabe"],["Libra egipcia (EGP · £)"],[27,30],["UTC+02:00"],["ISR","LBY","SDN"]],["SV","SLV","El Salvador","","San Salvador","América","América Central",6486201,21041,["Español"],["Dólar estadounidense (USD · $)"],[13.83333333,-88.91666666],["UTC-06:00"],["GTM","HND"]],["GQ","GNQ","Guinea Ecuatorial","","Malabo","África","África central",1402985,28051,["Español","Francés","Portugués","Fang"],["Franco CFA de África Central (XAF · Fr)"],[2,10],["UTC+01:00"],["CMR","GAB"]],["ER","ERI","Eritrea","ኤርትራ","Asmara","África","África oriental",5352000,117600,["Tigriña","Árabe","Inglés","Tigré","Kunama","Saho","Blin","Nara","Afar"],["Nakfa eritreo (ERN · Nfk)"],[15,39],["UTC+03:00"],["DJI","ETH","SDN"]],["EE","EST","Estonia","Eesti","Tallinn","Europa","Europa septentrional",1331057,45227,["Estonio"],["Euro (EUR · €)"],[59,26],["UTC+02:00"],["LVA","RUS"]],["ET","ETH","Etiopía","ኢትዮጵያ","Addis Ababa","África","África oriental",114963583,1104300,["Amárico"],["Bir etíope (ETB · Br)"],[8,38],["UTC+03:00"],["DJI","ERI","KEN","SOM","SSD","SDN"]],["FK","FLK","Islas Malvinas","Falkland Islands","Stanley","América","América del Sur",2563,12173,["Inglés"],["Libra malvinense (FKP · £)"],[-51.75,-59],["UTC-04:00"],[]],["FO","FRO","Islas Feroe","Føroyar","Tórshavn","Europa","Europa septentrional",48865,1393,["Feroés"],["Corona danesa (DKK · kr)","Corona feroesa (FOK · kr)"],[62,-7],["UTC+00:00"],[]],["FJ","FJI","Fiyi","Fiji","Suva","Oceanía","Melanesia",896444,18272,["Inglés","Fiyiano","Hindi de Fiyi","Rotumano"],["Dólar fiyiano (FJD · $)"],[-18,175],["UTC+12:00"],[]],["FI","FIN","Finlandia","Suomi","Helsinki","Europa","Europa septentrional",5530719,338424,["Finés","Sueco"],["Euro (EUR · €)"],[64,26],["UTC+02:00"],["NOR","SWE","RUS"]],["FR","FRA","Francia","France","Paris","Europa","Europa occidental",67391582,640679,["Francés"],["Euro (EUR · €)"],[46,2],["UTC-10:00","UTC-09:30","UTC-09:00","UTC-08:00","UTC-04:00","UTC-03:00","UTC+01:00","UTC+02:00","UTC+03:00","UTC+04:00","UTC+05:00","UTC+10:00","UTC+11:00","UTC+12:00"],["AND","BEL","DEU","ITA","LUX","MCO","ESP","CHE"]],["GF","GUF","Guayana Francesa","Guyane française","Cayenne","América","América del Sur",254541,0,["Francés"],["Euro (EUR · €)"],[4,-53],["UTC-03:00"],["BRA","SUR"]],["PF","PYF","Polinesia Francesa","Polynésie française","Papeetē","Oceanía","Polinesia",280904,4167,["Francés"],["Franco CFP (XPF · Fr)"],[-15,-140],["UTC-10:00","UTC-09:30","UTC-09:00"],[]],["TF","ATF","Territorios Australes Franceses","Territoire des Terres australes et antarctiques françaises","Port-aux-Français","África","África meridional",140,7747,["Francés"],["Euro (EUR · €)"],[-49.25,69.167],["UTC+05:00"],[]],["GA","GAB","Gabón","Gabon","Libreville","África","África central",2225728,267668,["Francés"],["Franco CFA de África Central (XAF · Fr)"],[-1,11.75],["UTC+01:00"],["CMR","COG","GNQ"]],["GM","GMB","Gambia","","Banjul","África","África occidental",2416664,11295,["Inglés"],["Dalasi gambiano (GMD · D)"],[13.46666666,-16.56666666],["UTC+00:00"],["SEN"]],["GE","GEO","Georgia","საქართველო","Tbilisi","Asia","Asia occidental",3714000,69700,["Georgiano"],["Lari georgiano (GEL · ლ)"],[42,43.5],["UTC-04:00"],["ARM","AZE","RUS","TUR"]],["DE","DEU","Alemania","Deutschland","Berlin","Europa","Europa central",83240525,357114,["Alemán"],["Euro (EUR · €)"],[51,9],["UTC+01:00"],["AUT","BEL","CZE","DNK","FRA","LUX","NLD","POL","CHE"]],["GH","GHA","Ghana","","Accra","África","África occidental",31072945,238533,["Inglés"],["Cedi ghanés (GHS · ₵)"],[8,-2],["UTC"],["BFA","CIV","TGO"]],["GI","GIB","Gibraltar","","Gibraltar","Europa","Europa meridional",33691,6,["Inglés"],["Libra gibraltareña (GIP · £)"],[36.13333333,-5.35],["UTC+01:00"],["ESP"]],["GR","GRC","Grecia","Ελλάδα","Atenas","Europa","Europa meridional",10715549,131990,["Griego"],["Euro (EUR · €)"],[39,22],["UTC+02:00"],["ALB","BGR","TUR","MKD"]],["GL","GRL","Groenlandia","Kalaallit Nunaat","Nuuk","América","América del Norte",56367,2166086,["Groenlandés"],["Corona danesa (DKK · kr)"],[72,-40],["UTC-04:00","UTC-03:00","UTC-01:00","UTC+00:00"],[]],["GD","GRD","Granada","Grenada","St. George's","América","Caribe",112519,344,["Inglés"],["Dólar del Caribe Oriental (XCD · $)"],[12.11666666,-61.66666666],["UTC-04:00"],[]],["GP","GLP","Guadalupe","Guadeloupe","Basse-Terre","América","Caribe",400132,0,["Francés"],["Euro (EUR · €)"],[16.25,-61.583333],["UTC-04:00"],[]],["GU","GUM","Guam","","Hagåtña","Oceanía","Micronesia",168783,549,["Inglés","Chamorro","Español"],["Dólar estadounidense (USD · $)"],[13.46666666,144.78333333],["UTC+10:00"],[]],["GT","GTM","Guatemala","","Ciudad de Guatemala","América","América Central",16858333,108889,["Español"],["Quetzal guatemalteco (GTQ · Q)"],[15.5,-90.25],["UTC-06:00"],["BLZ","SLV","HND","MEX"]],["GG","GGY","Guernesey","Guernsey","St. Peter Port","Europa","Europa septentrional",62999,78,["Inglés","Francés"],["Libra esterlina (GBP · £)","Libra de Guernsey (GGP · £)"],[49.46666666,-2.58333333],["UTC+00:00"],[]],["GN","GIN","Guinea","Guinée","Conakry","África","África occidental",13132792,245857,["Francés","Fula"],["Franco guineano (GNF · Fr)"],[11,-10],["UTC"],["CIV","GNB","LBR","MLI","SEN","SLE"]],["GW","GNB","Guinea-Bisáu","Guiné-Bissau","Bissau","África","África occidental",1967998,36125,["Portugués"],["Franco CFA de África Occidental (XOF · Fr)"],[12,-15],["UTC"],["GIN","SEN"]],["GY","GUY","Guyana","","Georgetown","América","América del Sur",786559,214969,["Inglés"],["Dólar guyanés (GYD · $)"],[5,-59],["UTC-04:00"],["BRA","SUR","VEN"]],["HT","HTI","Haití","Haïti","Puerto Príncipe","América","Caribe",11402533,27750,["Francés","Criollo haitiano"],["Gurde haitiano (HTG · G)"],[19,-72.41666666],["UTC-05:00"],["DOM"]],["HM","HMD","Islas Heard y McDonald","Heard Island and McDonald Islands","Sin capital registrada","Antártida","Antártida",0,412,["Inglés"],["Dólar australiano (AUD · $)"],[-53.1,72.51666666],["UTC+05:00"],[]],["VA","VAT","Ciudad del Vaticano","Status Civitatis Vaticanae","Ciudad del Vaticano","Europa","Europa meridional",451,0.44,["Latín","Italiano","Francés","Alemán"],["Euro (EUR · €)"],[41.9,12.45],["UTC+01:00"],["ITA"]],["HN","HND","Honduras","","Tegucigalpa","América","América Central",9904608,112492,["Español"],["Lempira hondureño (HNL · L)"],[15,-86.5],["UTC-06:00"],["GTM","SLV","NIC"]],["HU","HUN","Hungría","Magyarország","Budapest","Europa","Europa central",9749763,93028,["Húngaro"],["Forinto húngaro (HUF · Ft)"],[47,20],["UTC+01:00"],["AUT","HRV","ROU","SRB","SVK","SVN","UKR"]],["HK","HKG","RAE de Hong Kong (China)","香港","City of Victoria","Asia","Asia oriental",7481800,1104,["Inglés","Chino"],["Dólar hongkonés (HKD · $)"],[22.25,114.16666666],["UTC+08:00"],["CHN"]],["IS","ISL","Islandia","Ísland","Reykjavík","Europa","Europa septentrional",366425,103000,["Islandés"],["Corona islandesa (ISK · kr)"],[65,-18],["UTC"],[]],["IN","IND","India","भारत","Nueva Delhi","Asia","Asia meridional",1380004385,3287590,["Hindi","Inglés"],["Rupia india (INR · ₹)"],[20,77],["UTC+05:30"],["AFG","BGD","BTN","MMR","CHN","NPL","PAK","LKA"]],["ID","IDN","Indonesia","","Yakarta","Asia","Sudeste Asiático",273523621,1904569,["Indonesio"],["Rupia indonesia (IDR · Rp)"],[-5,120],["UTC+07:00","UTC+08:00","UTC+09:00"],["TLS","MYS","PNG"]],["CI","CIV","Côte d’Ivoire","Côte d'Ivoire","Yamoussoukro","África","África occidental",26378275,322463,["Francés"],["Franco CFA de África Occidental (XOF · Fr)"],[8,-5],["UTC"],["BFA","GHA","GIN","LBR","MLI"]],["IR","IRN","Irán","ایران","Teherán","Asia","Asia meridional",83992953,1648195,["Persa"],["Rial iraní (IRR · ﷼)"],[32,53],["UTC+03:30"],["AFG","ARM","AZE","IRQ","PAK","TUR","TKM"]],["IQ","IRQ","Irak","العراق","Bagdad","Asia","Asia occidental",40222503,438317,["Árabe","Kurdo"],["Dinar iraquí (IQD · ع.د)"],[33,44],["UTC+03:00"],["IRN","JOR","KWT","SAU","SYR","TUR"]],["IE","IRL","Irlanda","Éire","Dublín","Europa","Europa septentrional",4994724,70273,["Irlandés","Inglés"],["Euro (EUR · €)"],[53,-8],["UTC"],["GBR"]],["IM","IMN","Isla de Man","Isle of Man","Douglas","Europa","Europa septentrional",85032,572,["Inglés","Manés"],["Libra esterlina (GBP · £)","Libra de la Isla de Man (IMP · £)"],[54.25,-4.5],["UTC+00:00"],[]],["IL","ISR","Israel","יִשְׂרָאֵל","Jerusalén","Asia","Asia occidental",9216900,20770,["Hebreo","Árabe"],["Nuevo séquel israelí (ILS · ₪)"],[31.5,34.75],["UTC+02:00"],["EGY","JOR","LBN","SYR"]],["IT","ITA","Italia","","Roma","Europa","Europa meridional",59554023,301336,["Italiano"],["Euro (EUR · €)"],[42.83333333,12.83333333],["UTC+01:00"],["AUT","FRA","SMR","SVN","CHE","VAT"]],["JM","JAM","Jamaica","","Kingston","América","Caribe",2961161,10991,["Inglés"],["Dólar jamaicano (JMD · $)"],[18.25,-77.5],["UTC-05:00"],[]],["JP","JPN","Japón","日本","Tokio","Asia","Asia oriental",125836021,377930,["Japonés"],["Yen japonés (JPY · ¥)"],[36,138],["UTC+09:00"],[]],["JE","JEY","Jersey","","Saint Helier","Europa","Europa septentrional",100800,116,["Inglés","Francés"],["Libra esterlina (GBP · £)","Libra de Jersey (JEP · £)"],[49.25,-2.16666666],["UTC+01:00"],[]],["JO","JOR","Jordania","الأردن","Amman","Asia","Asia occidental",10203140,89342,["Árabe"],["Dinar jordano (JOD · د.ا)"],[31,36],["UTC+03:00"],["IRQ","ISR","SAU","SYR"]],["KZ","KAZ","Kazajistán","Қазақстан","Nur-Sultan","Asia","Asia central",18754440,2724900,["Kazajo","Ruso"],["Tengue kazajo (KZT · ₸)"],[48,68],["UTC+05:00","UTC+06:00"],["CHN","KGZ","RUS","TKM","UZB"]],["KE","KEN","Kenia","Kenya","Nairobi","África","África oriental",53771300,580367,["Inglés","Suajili"],["Chelín keniano (KES · Sh)"],[1,38],["UTC+03:00"],["ETH","SOM","SSD","TZA","UGA"]],["KI","KIR","Kiribati","","South Tarawa","Oceanía","Micronesia",119446,811,["Inglés"],["Dólar australiano (AUD · $)","Dólar de Kiribati (KID · $)"],[1.41666666,173],["UTC+12:00","UTC+13:00","UTC+14:00"],[]],["KW","KWT","Kuwait","الكويت","Kuwait City","Asia","Asia occidental",4270563,17818,["Árabe"],["Dinar kuwaití (KWD · د.ك)"],[29.5,45.75],["UTC+03:00"],["IRQ","SAU"]],["KG","KGZ","Kirguistán","Кыргызстан","Bishkek","Asia","Asia central",6591600,199951,["Kirguís","Ruso"],["Som kirguís (KGS · с)"],[41,75],["UTC+06:00"],["CHN","KAZ","TJK","UZB"]],["LA","LAO","Laos","ສາທາລະນະລັດ ປະຊາທິປະໄຕ ປະຊາຊົນລາວ","Vientiane","Asia","Sudeste Asiático",7275556,236800,["Lao"],["Kip laosiano (LAK · ₭)"],[18,105],["UTC+07:00"],["MMR","KHM","CHN","THA","VNM"]],["LV","LVA","Letonia","Latvija","Riga","Europa","Europa septentrional",1901548,64559,["Letón"],["Euro (EUR · €)"],[57,25],["UTC+02:00"],["BLR","EST","LTU","RUS"]],["LB","LBN","Líbano","لبنان","Beirut","Asia","Asia occidental",6825442,10452,["Árabe","Francés"],["Libra libanesa (LBP · ل.ل)"],[33.83333333,35.83333333],["UTC+02:00"],["ISR","SYR"]],["LS","LSO","Lesoto","Lesotho","Maseru","África","África meridional",2142252,30355,["Inglés","Sotho meridional"],["Loti lesotense (LSL · L)","Rand sudafricano (ZAR · R)"],[-29.5,28.5],["UTC+02:00"],["ZAF"]],["LR","LBR","Liberia","","Monrovia","África","África occidental",5057677,111369,["Inglés"],["Dólar liberiano (LRD · $)"],[6.5,-9.5],["UTC"],["GIN","CIV","SLE"]],["LY","LBY","Libia","‏ليبيا","Trípoli","África","África septentrional",6871287,1759540,["Árabe"],["Dinar libio (LYD · ل.د)"],[25,17],["UTC+01:00"],["DZA","TCD","EGY","NER","SDN","TUN"]],["LI","LIE","Liechtenstein","","Vaduz","Europa","Europa central",38137,160,["Alemán"],["Franco suizo (CHF · Fr)"],[47.26666666,9.53333333],["UTC+01:00"],["AUT","CHE"]],["LT","LTU","Lituania","Lietuva","Vilnius","Europa","Europa septentrional",2794700,65300,["Lituano"],["Euro (EUR · €)"],[56,24],["UTC+02:00"],["BLR","LVA","POL","RUS"]],["LU","LUX","Luxemburgo","Lëtzebuerg","Luxemburgo","Europa","Europa occidental",632275,2586,["Francés","Alemán","Luxemburgués"],["Euro (EUR · €)"],[49.75,6.16666666],["UTC+01:00"],["BEL","FRA","DEU"]],["MO","MAC","RAE de Macao (China)","澳門","Sin capital registrada","Asia","Asia oriental",649342,30,["Chino","Portugués"],["Pataca macaense (MOP · P)"],[22.16666666,113.55],["UTC+08:00"],["CHN"]],["MK","MKD","Macedonia del Norte","Македонија","Skopje","Europa","Europa meridional",2083380,25713,["Macedonio"],["Dinar macedonio (MKD · ден)"],[41.83333333,22],["UTC+01:00"],["ALB","BGR","GRC","UNK","SRB"]],["MG","MDG","Madagascar","Madagasikara","Antananarivo","África","África oriental",27691019,587041,["Francés","Malgache"],["Ariari malgache (MGA · Ar)"],[-20,47],["UTC+03:00"],[]],["MW","MWI","Malaui","Malawi","Lilongwe","África","África oriental",19129955,118484,["Inglés","Nyanja"],["Kuacha malauí (MWK · MK)"],[-13.5,34],["UTC+02:00"],["MOZ","TZA","ZMB"]],["MY","MYS","Malasia","Malaysia","Kuala Lumpur","Asia","Sudeste Asiático",32365998,330803,["Malayo"],["Ringit malasio (MYR · RM)"],[2.5,112.5],["UTC+08:00"],["BRN","IDN","THA"]],["MV","MDV","Maldivas","Maldives","Malé","Asia","Asia meridional",540542,300,["Divehi"],["Rufiya maldiva (MVR · .ރ)"],[3.25,73],["UTC+05:00"],[]],["ML","MLI","Mali","","Bamako","África","África occidental",20250834,1240192,["Francés"],["Franco CFA de África Occidental (XOF · Fr)"],[17,-4],["UTC"],["DZA","BFA","GIN","CIV","MRT","NER","SEN"]],["MT","MLT","Malta","","Valletta","Europa","Europa meridional",525285,316,["Maltés","Inglés"],["Euro (EUR · €)"],[35.83333333,14.58333333],["UTC+01:00"],[]],["MH","MHL","Islas Marshall","M̧ajeļ","Majuro","Oceanía","Micronesia",59194,181,["Inglés","Marshalés"],["Dólar estadounidense (USD · $)"],[9,168],["UTC+12:00"],[]],["MQ","MTQ","Martinica","Martinique","Fort-de-France","América","Caribe",378243,0,["Francés"],["Euro (EUR · €)"],[14.666667,-61],["UTC-04:00"],[]],["MR","MRT","Mauritania","موريتانيا","Nouakchott","África","África occidental",4649660,1030700,["Árabe"],["Uguiya (1973–2017) (MRO · UM)"],[20,-12],["UTC"],["DZA","MLI","SEN","ESH"]],["MU","MUS","Mauricio","Maurice","Port Louis","África","África oriental",1265740,2040,["Inglés"],["Rupia mauriciana (MUR · ₨)"],[-20.28333333,57.55],["UTC+04:00"],[]],["YT","MYT","Mayotte","","Mamoudzou","África","África oriental",226915,0,["Francés"],["Euro (EUR · €)"],[-12.83333333,45.16666666],["UTC+03:00"],[]],["MX","MEX","México","","Ciudad de México","América","América del Norte",128932753,1964375,["Español"],["Peso mexicano (MXN · $)"],[23,-102],["UTC-08:00","UTC-07:00","UTC-06:00"],["BLZ","GTM","USA"]],["FM","FSM","Micronesia","","Palikir","Oceanía","Micronesia",115021,702,["Inglés"],["Dólar estadounidense (USD · $)"],[6.91666666,158.25],["UTC+10:00","UTC+11:00"],[]],["MD","MDA","Moldavia","Moldova","Chișinău","Europa","Europa oriental",2617820,33846,["Rumano"],["Leu moldavo (MDL · L)"],[47,29],["UTC+02:00"],["ROU","UKR"]],["MC","MCO","Mónaco","Monaco","Mónaco","Europa","Europa occidental",39244,2.02,["Francés"],["Euro (EUR · €)"],[43.73333333,7.4],["UTC+01:00"],["FRA"]],["MN","MNG","Mongolia","Монгол улс","Ulan Bator","Asia","Asia oriental",3278292,1564110,["Mongol"],["Tugrik mongol (MNT · ₮)"],[46,105],["UTC+07:00","UTC+08:00"],["CHN","RUS"]],["ME","MNE","Montenegro","Црна Гора","Podgorica","Europa","Europa meridional",621718,13812,["Serbio","Bosnio","Albanés","Croata"],["Euro (EUR · €)"],[42.5,19.3],["UTC+01:00"],["ALB","BIH","HRV","UNK","SRB"]],["MS","MSR","Montserrat","","Plymouth","América","Caribe",4922,102,["Inglés"],["Dólar del Caribe Oriental (XCD · $)"],[16.75,-62.2],["UTC-04:00"],[]],["MA","MAR","Marruecos","المغرب","Rabat","África","África septentrional",36910558,446550,["Árabe"],["Dírham marroquí (MAD · د.م.)"],[32,-5],["UTC"],["DZA","ESH","ESP"]],["MZ","MOZ","Mozambique","Moçambique","Maputo","África","África oriental",31255435,801590,["Portugués"],["Metical mozambiqueño (MZN · MT)"],[-18.25,35],["UTC+02:00"],["MWI","ZAF","SWZ","TZA","ZMB","ZWE"]],["MM","MMR","Myanmar (Birmania)","Myanma","Naypyidaw","Asia","Sudeste Asiático",54409794,676578,["Birmano"],["Kiat de Myanmar (MMK · Ks)"],[22,98],["UTC+06:30"],["BGD","CHN","IND","LAO","THA"]],["NA","NAM","Namibia","","Windhoek","África","África meridional",2540916,825615,["Inglés","Afrikáans"],["Dólar namibio (NAD · $)","Rand sudafricano (ZAR · R)"],[-22,17],["UTC+01:00"],["AGO","BWA","ZAF","ZMB"]],["NR","NRU","Nauru","","Yaren","Oceanía","Micronesia",10834,21,["Inglés","Nauruano"],["Dólar australiano (AUD · $)"],[-0.53333333,166.91666666],["UTC+12:00"],[]],["NP","NPL","Nepal","नेपाल","Katmandú","Asia","Asia meridional",29136808,147181,["Nepalí"],["Rupia nepalí (NPR · ₨)"],[28,84],["UTC+05:45"],["CHN","IND"]],["NL","NLD","Países Bajos","Nederland","Amsterdam","Europa","Europa occidental",17441139,41850,["Neerlandés"],["Euro (EUR · €)"],[52.5,5.75],["UTC-04:00","UTC+01:00"],["BEL","DEU"]],["NC","NCL","Nueva Caledonia","Nouvelle-Calédonie","Nouméa","Oceanía","Melanesia",271960,18575,["Francés"],["Franco CFP (XPF · Fr)"],[-21.5,165.5],["UTC+11:00"],[]],["NZ","NZL","Nueva Zelanda","New Zealand","Wellington","Oceanía","Australia y Nueva Zelanda",5084300,270467,["Inglés","Maorí"],["Dólar neozelandés (NZD · $)"],[-41,174],["UTC-11:00","UTC-10:00","UTC+12:00","UTC+12:45","UTC+13:00"],[]],["NI","NIC","Nicaragua","","Managua","América","América Central",6624554,130373,["Español"],["Córdoba oro (NIO · C$)"],[13,-85],["UTC-06:00"],["CRI","HND"]],["NE","NER","Níger","Niger","Niamey","África","África occidental",24206636,1267000,["Francés"],["Franco CFA de África Occidental (XOF · Fr)"],[16,8],["UTC+01:00"],["DZA","BEN","BFA","TCD","LBY","MLI","NGA"]],["NG","NGA","Nigeria","","Abuja","África","África occidental",206139587,923768,["Inglés"],["Naira nigeriano (NGN · ₦)"],[10,8],["UTC+01:00"],["BEN","CMR","TCD","NER"]],["NU","NIU","Niue","Niuē","Alofi","Oceanía","Polinesia",1470,260,["Inglés"],["Dólar neozelandés (NZD · $)"],[-19.03333333,-169.86666666],["UTC-11:00"],[]],["NF","NFK","Isla Norfolk","Norfolk Island","Kingston","Oceanía","Australia y Nueva Zelanda",2302,36,["Inglés"],["Dólar australiano (AUD · $)"],[-29.03333333,167.95],["UTC+11:30"],[]],["KP","PRK","Corea del Norte","북한","Pyongyang","Asia","Asia oriental",25778815,120538,["Coreano"],["Won norcoreano (KPW · ₩)"],[40,127],["UTC+09:00"],["CHN","KOR","RUS"]],["MP","MNP","Islas Marianas del Norte","Northern Mariana Islands","Saipan","Oceanía","Micronesia",57557,464,["Inglés","Chamorro"],["Dólar estadounidense (USD · $)"],[15.2,145.75],["UTC+10:00"],[]],["NO","NOR","Noruega","Norge","Oslo","Europa","Europa septentrional",5379475,323802,["Noruego","Noruego bokmal","Noruego nynorsk"],["Corona noruega (NOK · kr)"],[62,10],["UTC+01:00"],["FIN","SWE","RUS"]],["OM","OMN","Omán","عمان","Mascate","Asia","Asia occidental",5106622,309500,["Árabe"],["Rial omaní (OMR · ر.ع.)"],[21,57],["UTC+04:00"],["SAU","ARE","YEM"]],["PK","PAK","Pakistán","Pakistan","Islamabad","Asia","Asia meridional",220892331,881912,["Urdu","Inglés"],["Rupia pakistaní (PKR · ₨)"],[30,70],["UTC+05:00"],["AFG","CHN","IND","IRN"]],["PW","PLW","Palaos","Palau","Ngerulmud","Oceanía","Micronesia",18092,459,["Inglés"],["Dólar estadounidense (USD · $)"],[7.5,134.5],["UTC+09:00"],[]],["PS","PSE","Territorios Palestinos","فلسطين","Ramallah","Asia","Asia occidental",4803269,0,["Árabe"],["Libra egipcia (EGP · E£)","Nuevo séquel israelí (ILS · ₪)","Dinar jordano (JOD · د.أ)"],[31.9,35.2],["UTC+02:00"],["ISR","EGY","JOR"]],["PA","PAN","Panamá","","Ciudad de Panamá","América","América Central",4314768,75417,["Español"],["Balboa panameño (PAB · B/.)","Dólar estadounidense (USD · $)"],[9,-80],["UTC-05:00"],["COL","CRI"]],["PG","PNG","Papúa Nueva Guinea","Papua Niugini","Port Moresby","Oceanía","Melanesia",8947027,462840,["Inglés"],["Kina papú (PGK · K)"],[-6,147],["UTC+10:00"],["IDN"]],["PY","PRY","Paraguay","","Asunción","América","América del Sur",7132530,406752,["Español","Guaraní"],["Guaraní paraguayo (PYG · ₲)"],[-23,-58],["UTC-04:00"],["ARG","BOL","BRA"]],["PE","PER","Perú","","Lima","América","América del Sur",32971846,1285216,["Español"],["Sol peruano (PEN · S/.)"],[-10,-76],["UTC-05:00"],["BOL","BRA","CHL","COL","ECU"]],["PH","PHL","Filipinas","Pilipinas","Manila","Asia","Sudeste Asiático",109581085,342353,["Inglés"],["Peso filipino (PHP · ₱)"],[13,122],["UTC+08:00"],[]],["PN","PCN","Islas Pitcairn","Pitcairn Islands","Adamstown","Oceanía","Polinesia",56,47,["Inglés"],["Dólar neozelandés (NZD · $)","Dólar de las Islas Pitcairn (PND · $)"],[-25.06666666,-130.1],["UTC-08:00"],[]],["PL","POL","Polonia","Polska","Varsovia","Europa","Europa central",37950802,312679,["Polaco"],["Esloti polaco (PLN · zł)"],[52,20],["UTC+01:00"],["BLR","CZE","DEU","LTU","RUS","SVK","UKR"]],["PT","PRT","Portugal","","Lisboa","Europa","Europa meridional",10305564,92090,["Portugués"],["Euro (EUR · €)"],[39.5,-8],["UTC-01:00","UTC"],["ESP"]],["PR","PRI","Puerto Rico","","San Juan","América","Caribe",3194034,8870,["Español","Inglés"],["Dólar estadounidense (USD · $)"],[18.25,-66.5],["UTC-04:00"],[]],["QA","QAT","Catar","قطر","Doha","Asia","Asia occidental",2881060,11586,["Árabe"],["Rial catarí (QAR · ر.ق)"],[25.5,51.25],["UTC+03:00"],["SAU"]],["XK","UNK","Kosovo","Republika e Kosovës","Pristina","Europa","Europa oriental",1775378,10908,["Albanés","Serbio"],["Euro (EUR · €)"],[42.666667,21.166667],["UTC+01:00"],["ALB","MKD","MNE","SRB"]],["RE","REU","Reunión","La Réunion","Saint-Denis","África","África oriental",840974,0,["Francés"],["Euro (EUR · €)"],[-21.15,55.5],["UTC+04:00"],[]],["RO","ROU","Rumanía","România","Bucarest","Europa","Europa oriental",19286123,238391,["Rumano"],["Leu rumano (RON · lei)"],[46,25],["UTC+02:00"],["BGR","HUN","MDA","SRB","UKR"]],["RU","RUS","Rusia","Россия","Moscú","Europa","Europa oriental",144104080,17124442,["Ruso"],["Rublo ruso (RUB · ₽)"],[60,100],["UTC+03:00","UTC+04:00","UTC+06:00","UTC+07:00","UTC+08:00","UTC+09:00","UTC+10:00","UTC+11:00","UTC+12:00"],["AZE","BLR","CHN","EST","FIN","GEO","KAZ","PRK","LVA","LTU","MNG","NOR","POL","UKR"]],["RW","RWA","Ruanda","Rwanda","Kigali","África","África oriental",12952209,26338,["Kinyarwanda","Inglés","Francés"],["Franco ruandés (RWF · Fr)"],[-2,30],["UTC+02:00"],["BDI","COD","TZA","UGA"]],["BL","BLM","San Bartolomé","Saint-Barthélemy","Gustavia","América","Caribe",9417,21,["Francés"],["Euro (EUR · €)"],[18.5,-63.41666666],["UTC-04:00"],[]],["SH","SHN","Santa Elena","Saint Helena","Jamestown","África","África occidental",4255,0,["Inglés"],["Libra de Santa Elena (SHP · £)"],[-15.95,-5.7],["UTC+00:00"],[]],["KN","KNA","San Cristóbal y Nieves","Saint Kitts and Nevis","Basseterre","América","Caribe",53192,261,["Inglés"],["Dólar del Caribe Oriental (XCD · $)"],[17.33333333,-62.75],["UTC-04:00"],[]],["LC","LCA","Santa Lucía","Saint Lucia","Castries","América","Caribe",183629,616,["Inglés"],["Dólar del Caribe Oriental (XCD · $)"],[13.88333333,-60.96666666],["UTC-04:00"],[]],["MF","MAF","San Martín","Saint-Martin","Marigot","América","Caribe",38659,53,["Inglés","Francés","Neerlandés"],["Euro (EUR · €)"],[18.08333333,-63.95],["UTC-04:00"],["SXM","NLD"]],["PM","SPM","San Pedro y Miquelón","Saint-Pierre-et-Miquelon","Saint-Pierre","América","América del Norte",6069,242,["Francés"],["Euro (EUR · €)"],[46.83333333,-56.33333333],["UTC-03:00"],[]],["VC","VCT","San Vicente y las Granadinas","Saint Vincent and the Grenadines","Kingstown","América","Caribe",110947,389,["Inglés"],["Dólar del Caribe Oriental (XCD · $)"],[13.25,-61.2],["UTC-04:00"],[]],["WS","WSM","Samoa","","Apia","Oceanía","Polinesia",198410,2842,["Samoano","Inglés"],["Tala samoano (WST · T)"],[-13.58333333,-172.33333333],["UTC+13:00"],[]],["SM","SMR","San Marino","","City of San Marino","Europa","Europa meridional",33938,61,["Italiano"],["Euro (EUR · €)"],[43.76666666,12.41666666],["UTC+01:00"],["ITA"]],["ST","STP","Santo Tomé y Príncipe","São Tomé e Príncipe","São Tomé","África","África central",219161,964,["Portugués"],["Dobra (1977–2017) (STD · Db)"],[1,7],["UTC"],[]],["SA","SAU","Arabia Saudí","العربية السعودية","Riad","Asia","Asia occidental",34813867,2149690,["Árabe"],["Rial saudí (SAR · ر.س)"],[25,45],["UTC+03:00"],["IRQ","JOR","KWT","OMN","QAT","ARE","YEM"]],["SG","SGP","Singapur","Singapore","Singapur","Asia","Sudeste Asiático",5685807,710,["Inglés","Malayo","Tamil","Chino"],["Dólar singapurense (SGD · $)"],[1.36666666,103.8],["UTC+08:00"],[]],["SN","SEN","Senegal","Sénégal","Dakar","África","África occidental",16743930,196722,["Francés"],["Franco CFA de África Occidental (XOF · Fr)"],[14,-14],["UTC"],["GMB","GIN","GNB","MLI","MRT"]],["RS","SRB","Serbia","Србија","Belgrado","Europa","Europa meridional",6908224,88361,["Serbio"],["Dinar serbio (RSD · дин.)"],[44,21],["UTC+01:00"],["BIH","BGR","HRV","HUN","UNK","MKD","MNE","ROU"]],["SC","SYC","Seychelles","","Victoria","África","África oriental",98462,452,["Francés","Inglés"],["Rupia seychellense (SCR · ₨)"],[-4.58333333,55.66666666],["UTC+04:00"],[]],["SL","SLE","Sierra Leona","Sierra Leone","Freetown","África","África occidental",7976985,71740,["Inglés"],["Leona sierraleonesa (1964–2022) (SLL · Le)"],[8.5,-11.5],["UTC"],["GIN","LBR"]],["SX","SXM","Sint Maarten","","Philipsburg","América","Caribe",40812,34,["Neerlandés","Inglés"],["Florín antillano (ANG · ƒ)"],[18.033333,-63.05],["UTC-04:00"],["MAF"]],["SK","SVK","Eslovaquia","Slovensko","Bratislava","Europa","Europa central",5458827,49037,["Eslovaco"],["Euro (EUR · €)"],[48.66666666,19.5],["UTC+01:00"],["AUT","CZE","HUN","POL","UKR"]],["SI","SVN","Eslovenia","Slovenija","Ljubljana","Europa","Europa meridional",2100126,20273,["Esloveno"],["Euro (EUR · €)"],[46.11666666,14.81666666],["UTC+01:00"],["AUT","HRV","ITA","HUN"]],["SB","SLB","Islas Salomón","Solomon Islands","Honiara","Oceanía","Melanesia",686878,28896,["Inglés"],["Dólar salomonense (SBD · $)"],[-8,159],["UTC+11:00"],[]],["SO","SOM","Somalia","Soomaaliya","Mogadishu","África","África oriental",15893219,637657,["Somalí","Árabe"],["Chelín somalí (SOS · Sh)"],[10,49],["UTC+03:00"],["DJI","ETH","KEN"]],["ZA","ZAF","Sudáfrica","South Africa","Pretoria","África","África meridional",59308690,1221037,["Afrikáans","Inglés","Ndebele meridional","Sotho meridional","Suazi","Setsuana","Tsonga","Venda","Xhosa","Zulú"],["Rand sudafricano (ZAR · R)"],[-29,24],["UTC+02:00"],["BWA","LSO","MOZ","NAM","SWZ","ZWE"]],["GS","SGS","Islas Georgia del Sur y Sandwich del Sur","South Georgia","King Edward Point","América","América del Sur",30,0,["Inglés"],["Libra malvinense (FKP · £)"],[-54.5,-37],["UTC-02:00"],[]],["KR","KOR","Corea del Sur","대한민국","Seúl","Asia","Asia oriental",51780579,100210,["Coreano"],["Won surcoreano (KRW · ₩)"],[37,127.5],["UTC+09:00"],["PRK"]],["ES","ESP","España","","Madrid","Europa","Europa meridional",47351567,505992,["Español"],["Euro (EUR · €)"],[40,-4],["UTC","UTC+01:00"],["AND","FRA","GIB","PRT","MAR"]],["LK","LKA","Sri Lanka","śrī laṃkāva","Sri Jayawardenepura Kotte","Asia","Asia meridional",21919000,65610,["Cingalés","Tamil"],["Rupia esrilanquesa (LKR · Rs)"],[7,81],["UTC+05:30"],["IND"]],["SD","SDN","Sudán","السودان","Khartoum","África","África septentrional",43849269,1886068,["Árabe","Inglés"],["Libra sudanesa (SDG · ج.س.)"],[15,30],["UTC+03:00"],["CAF","TCD","EGY","ERI","ETH","LBY","SSD"]],["SS","SSD","Sudán del Sur","South Sudan","Juba","África","África central",11193729,619745,["Inglés"],["Libra sursudanesa (SSP · £)"],[7,30],["UTC+03:00"],["CAF","COD","ETH","KEN","SDN","UGA"]],["SR","SUR","Surinam","Suriname","Paramaribo","América","América del Sur",586634,163820,["Neerlandés"],["Dólar surinamés (SRD · $)"],[4,-56],["UTC-03:00"],["BRA","FRA","GUF","GUY"]],["SJ","SJM","Svalbard y Jan Mayen","Svalbard og Jan Mayen","Longyearbyen","Europa","Europa septentrional",2562,0,["Noruego"],["Corona noruega (NOK · kr)"],[78,20],["UTC+01:00"],[]],["SZ","SWZ","Esuatini","Swaziland","Mbabane","África","África meridional",1160164,17364,["Inglés","Suazi"],["Lilangeni esuatiní (SZL · L)"],[-26.5,31.5],["UTC+02:00"],["MOZ","ZAF"]],["SE","SWE","Suecia","Sverige","Estocolmo","Europa","Europa septentrional",10353442,450295,["Sueco"],["Corona sueca (SEK · kr)"],[62,15],["UTC+01:00"],["FIN","NOR"]],["CH","CHE","Suiza","Schweiz","Berna","Europa","Europa central",8636896,41284,["Alemán","Francés","Italiano","Romanche"],["Franco suizo (CHF · Fr)"],[47,8],["UTC+01:00"],["AUT","FRA","ITA","LIE","DEU"]],["SY","SYR","Siria","سوريا","Damasco","Asia","Asia occidental",17500657,185180,["Árabe"],["Libra siria (SYP · £)"],[35,38],["UTC+02:00"],["IRQ","ISR","JOR","LBN","TUR"]],["TW","TWN","Taiwán","臺灣","Taipéi","Asia","Asia oriental",23503349,36193,["Chino"],["Nuevo dólar taiwanés (TWD · $)"],[23.5,121],["UTC+08:00"],[]],["TJ","TJK","Tayikistán","Тоҷикистон","Dushanbe","Asia","Asia central",9537642,143100,["Tayiko","Ruso"],["Somoni tayiko (TJS · ЅМ)"],[39,71],["UTC+05:00"],["AFG","CHN","KGZ","UZB"]],["TZ","TZA","Tanzania","","Dodoma","África","África oriental",59734213,945087,["Suajili","Inglés"],["Chelín tanzano (TZS · Sh)"],[-6,35],["UTC+03:00"],["BDI","COD","KEN","MWI","MOZ","RWA","UGA","ZMB"]],["TH","THA","Tailandia","ประเทศไทย","Bangkok","Asia","Sudeste Asiático",69799978,513120,["Tailandés"],["Bat tailandés (THB · ฿)"],[15,100],["UTC+07:00"],["MMR","KHM","LAO","MYS"]],["TL","TLS","Timor-Leste","","Dili","Asia","Sudeste Asiático",1318442,14874,["Portugués"],["Dólar estadounidense (USD · $)"],[-8.83333333,125.91666666],["UTC+09:00"],["IDN"]],["TG","TGO","Togo","","Lomé","África","África occidental",8278737,56785,["Francés"],["Franco CFA de África Occidental (XOF · Fr)"],[8,1.16666666],["UTC"],["BEN","BFA","GHA"]],["TK","TKL","Tokelau","","Fakaofo","Oceanía","Polinesia",1411,12,["Inglés"],["Dólar neozelandés (NZD · $)"],[-9,-172],["UTC+13:00"],[]],["TO","TON","Tonga","","Nuku'alofa","Oceanía","Polinesia",105697,747,["Inglés","Tongano"],["Paanga tongano (TOP · T$)"],[-20,-175],["UTC+13:00"],[]],["TT","TTO","Trinidad y Tobago","Trinidad and Tobago","Port of Spain","América","Caribe",1399491,5130,["Inglés"],["Dólar de Trinidad y Tobago (TTD · $)"],[11,-61],["UTC-04:00"],[]],["TN","TUN","Túnez","تونس","Túnez","África","África septentrional",11818618,163610,["Árabe"],["Dinar tunecino (TND · د.ت)"],[34,9],["UTC+01:00"],["DZA","LBY"]],["TR","TUR","Turquía","Türkiye","Ankara","Asia","Asia occidental",84339067,783562,["Turco"],["Lira turca (TRY · ₺)"],[39,35],["UTC+03:00"],["ARM","AZE","BGR","GEO","GRC","IRN","IRQ","SYR"]],["TM","TKM","Turkmenistán","Türkmenistan","Ashgabat","Asia","Asia central",6031187,488100,["Turcomano","Ruso"],["Manat turcomano (TMT · m)"],[40,60],["UTC+05:00"],["AFG","IRN","KAZ","UZB"]],["TC","TCA","Islas Turcas y Caicos","Turks and Caicos Islands","Cockburn Town","América","Caribe",38718,948,["Inglés"],["Dólar estadounidense (USD · $)"],[21.75,-71.58333333],["UTC-04:00"],[]],["TV","TUV","Tuvalu","","Funafuti","Oceanía","Polinesia",11792,26,["Inglés"],["Dólar australiano (AUD · $)","Dólar tuvaluano (TVD · $)"],[-8,178],["UTC+12:00"],[]],["UG","UGA","Uganda","","Kampala","África","África oriental",45741000,241550,["Inglés","Suajili"],["Chelín ugandés (UGX · Sh)"],[1,32],["UTC+03:00"],["COD","KEN","RWA","SSD","TZA"]],["UA","UKR","Ucrania","Україна","Kiev","Europa","Europa oriental",44134693,603700,["Ucraniano"],["Grivna ucraniana (UAH · ₴)"],[49,32],["UTC+02:00"],["BLR","HUN","MDA","POL","ROU","RUS","SVK"]],["AE","ARE","Emiratos Árabes Unidos","دولة الإمارات العربية المتحدة","Abu Dhabi","Asia","Asia occidental",9890400,83600,["Árabe"],["Dírham de los Emiratos Árabes Unidos (AED · د.إ)"],[24,54],["UTC+04:00"],["OMN","SAU"]],["GB","GBR","Reino Unido","United Kingdom","Londres","Europa","Europa septentrional",67215293,242900,["Inglés"],["Libra esterlina (GBP · £)"],[54,-2],["UTC-08:00","UTC-05:00","UTC-04:00","UTC-03:00","UTC-02:00","UTC","UTC+01:00","UTC+02:00","UTC+06:00"],["IRL"]],["US","USA","Estados Unidos","United States","Washington D. C.","América","América del Norte",329484123,9629091,["Inglés"],["Dólar estadounidense (USD · $)"],[38,-97],["UTC-12:00","UTC-11:00","UTC-10:00","UTC-09:00","UTC-08:00","UTC-07:00","UTC-06:00","UTC-05:00","UTC-04:00","UTC+10:00","UTC+12:00"],["CAN","MEX"]],["UY","URY","Uruguay","","Montevideo","América","América del Sur",3473727,181034,["Español"],["Peso uruguayo (UYU · $)"],[-33,-56],["UTC-03:00"],["ARG","BRA"]],["UZ","UZB","Uzbekistán","O‘zbekiston","Tashkent","Asia","Asia central",34232050,447400,["Uzbeko","Ruso"],["Sum uzbeko (UZS · so'm)"],[41,64],["UTC+05:00"],["AFG","KAZ","KGZ","TJK","TKM"]],["VU","VUT","Vanuatu","","Port Vila","Oceanía","Melanesia",307150,12189,["Bislama","Inglés","Francés"],["Vatu vanuatense (VUV · Vt)"],[-16,167],["UTC+11:00"],[]],["VE","VEN","Venezuela","","Caracas","América","América del Sur",28435943,916445,["Español"],["Bolívar venezolano (2008–2018) (VEF · Bs S)"],[8,-66],["UTC-04:00"],["BRA","COL","GUY"]],["VN","VNM","Vietnam","Việt Nam","Hanói","Asia","Sudeste Asiático",97338583,331212,["Vietnamita"],["Dong vietnamita (VND · ₫)"],[16.16666666,107.83333333],["UTC+07:00"],["KHM","CHN","LAO"]],["WF","WLF","Wallis y Futuna","Wallis et Futuna","Mata-Utu","Oceanía","Polinesia",11750,142,["Francés"],["Franco CFP (XPF · Fr)"],[-13.3,-176.2],["UTC+12:00"],[]],["EH","ESH","Sáhara Occidental","الصحراء الغربية","El Aaiún","África","África septentrional",510713,266000,["Español"],["Dírham marroquí (MAD · د.م.)","Dinar argelino (DZD · د.ج)"],[24.5,-13],["UTC+00:00"],["DZA","MRT","MAR"]],["YE","YEM","Yemen","اليَمَن","Sana'a","Asia","Asia occidental",29825968,527968,["Árabe"],["Rial yemení (YER · ﷼)"],[15,48],["UTC+03:00"],["OMN","SAU"]],["ZM","ZMB","Zambia","","Lusaka","África","África oriental",18383956,752618,["Inglés"],["Kuacha zambiano (ZMW · ZK)"],[-15,30],["UTC+02:00"],["AGO","BWA","COD","MWI","MOZ","NAM","TZA","ZWE"]],["ZW","ZWE","Zimbabue","Zimbabwe","Harare","África","África meridional",14862927,390757,["Inglés","Shona","Ndebele septentrional"],["Kuacha zambiano (ZMW · K)"],[-20,30],["UTC+02:00"],["BWA","MOZ","ZAF","ZMB"]]];

  const FALLBACK_COUNTRIES = Object.freeze(
    RAW_FALLBACK_TUPLES.map(
      ([
        code,
        code3,
        name,
        nativeName,
        capital,
        region,
        subregion,
        population,
        area,
        languages,
        currencies,
        latlng,
        timezones,
        borders
      ]) => ({
        code,
        code3,
        name,
        officialName: '',
        nativeName,
        capital,
        region,
        subregion,
        population,
        area,
        languages,
        currencies,
        latlng,
        timezones,
        borders
      })
    )
  );

  window.ATLAS_DATA = Object.freeze({
    REGION_LABELS_ES,
    CONTINENT_ORDER,
    SUBREGION_LABELS_ES,
    CAPITAL_LABELS_ES,
    LANGUAGE_OVERRIDES_ES,
    CURRENCY_OVERRIDES_ES,
    CURIOSITIES,
    FALLBACK_COUNTRIES
  });
})();
