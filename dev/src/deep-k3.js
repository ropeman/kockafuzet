/* Környezet 3: more content for the thin topics. Each row: [level, question, answer, wrong answers, hint]. */

/* A víz */
WATER3.push(
  [2, 'Hol párolog el gyorsabban a pocsolya?', 'napos, szeles helyen', ['árnyékban, szélcsendben', 'egy hideg pincében', 'éjszaka a hidegben'], 'A meleg és a szél gyorsítja a párolgást.'],
  [2, 'Mi a csapadék?', 'a felhőből lehulló víz: eső, hó, jégeső', ['a folyó vize', 'a tenger hulláma', 'a forrás vize'], 'A felhőben a cseppek összeállnak, és ha elég nehezek, lehullanak.'],
  [2, 'Melyik csapadék?', 'a hó', ['a szél', 'a villám', 'a szivárvány'], 'Csapadék az eső, a hó, a jégeső, de a harmat és a dér is.'],
  [2, 'Mi a jégeső?', 'a felhőből hulló jégdarabok', ['a befagyott tó', 'a jégcsap', 'a hóember'], 'Nyári zivatarban is eshet: a felhő magasában a cseppek megfagynak.'],
  [2, 'Mi a harmat?', 'a hajnalra a fűszálakon lecsapódott vízcseppek', ['a reggeli eső', 'a jég olvadéka', 'a fák nedve'], 'Éjszaka lehűl a talaj, és a levegő párája a hideg fűre csapódik le.'],
  [2, 'Mi a dér?', 'a fagyos éjszaka után a növényekre rakódott jégkristályok', ['a nyári zápor', 'a meleg pára', 'a hó olvadéka'], 'Ha fagypont alá hűl a felszín, a pára jégkristályként rakódik le.'],
  [2, 'Mi a köd?', 'a talaj közelében lebegő apró vízcseppek, mintha a felhő a földre szállt volna', ['füst', 'por', 'hó'], 'Ködben nehéz messzire látni, ezért autóban ilyenkor ködlámpát kapcsolnak.'],
  [2, 'Honnan kapják a vizet a folyók?', 'a csapadékból, a forrásokból és a hóolvadásból', ['a tengerből folyik beléjük', 'a gyárakból', 'a sivatagból'], 'A patakok egyesülnek, folyóvá válnak.'],
  [2, 'Hová folyik végül a legtöbb folyó vize?', 'a tengerbe', ['a felhőkbe', 'vissza a forráshoz', 'a sivatagba'], 'A Duna például a Fekete-tengerbe ömlik.'],
  [2, 'Mi a forrás?', 'ahol a föld alatti víz a felszínre tör', ['a folyó torkolata', 'egy mesterséges tó', 'a tenger hulláma'], 'A forrásból patak indulhat.'],
  [3, 'Miért úszik a jég a víz tetején?', 'mert a jég könnyebb, mint ugyanannyi víz', ['mert a jég meleg', 'mert a víz taszítja a jeget', 'mert a jég mindig mozog'], 'Fagyáskor a víz kitágul, ezért egy pohárnyi jég könnyebb, mint egy pohárnyi víz.'],
  [3, 'Miért repedhet szét a vízzel teli üveg a fagyban?', 'mert a víz fagyáskor kitágul', ['mert a jég összehúzódik', 'mert az üveg megolvad', 'mert a víz elpárolog'], 'A jég több helyet foglal, mint a víz, amiből lett.'],
  [3, 'Miért élik túl a halak a telet a befagyott tóban?', 'mert a jég csak a tó tetején képződik, alatta víz marad', ['mert a halak melegek', 'mert a halak elköltöznek', 'mert a halak is megfagynak, majd tavasszal felolvadnak'], 'A jégréteg alatt a tó mélyén nem fagy meg a víz.'],
  [3, 'Milyen víz az ivóvíz?', 'tiszta, egészségre ártalmatlan víz', ['bármilyen víz', 'a tengervíz', 'a pocsolya vize'], 'A vízművek ellenőrzik, hogy a csapvíz iható legyen.'],
  [3, 'Mit csinál a szennyvíztisztító telep?', 'megtisztítja a használt vizet, mielőtt visszaengedik a folyóba', ['vizet gyárt', 'befagyasztja a vizet', 'sót tesz a vízbe'], 'A tisztítás nélkül a szennyvíz megmérgezné a folyók élővilágát.'],
  [3, 'Mi szennyezi a vizeket?', 'a vízbe öntött vegyszer és a szemét', ['a halak', 'a vízinövények', 'a kavicsok'], 'Olajat, festéket, gyógyszert soha ne öntsünk a lefolyóba.'],
  [3, 'Melyik Magyarország legnagyobb tava?', 'a Balaton', ['a Velencei-tó', 'a Tisza-tó', 'a Hévízi-tó'], 'A Balaton Közép-Európa legnagyobb tava.'],
  [3, 'Hogyan lesz a felhőből eső?', 'a felhő apró cseppjei összeállnak, és nehézzé válnak', ['a szél kirázza a felhőből', 'a Nap kiszívja a felhőből', 'a felhő elolvad'], 'A nagy, nehéz cseppek már nem tudnak lebegni, lehullanak.'],
  [3, 'Mi a termálvíz?', 'a föld mélyéből feltörő meleg víz', ['a hűtőben tartott víz', 'a tengervíz', 'a hólé'], 'Magyarország gazdag termálvízben. Termálfürdők: Hévíz, Bük, Hajdúszoboszló.'],
  [3, 'Mi a gyógyvíz?', 'olyan termálvíz, amelynek ásványai jót tesznek az egészségnek', ['a csapvíz', 'a tengervíz', 'az esővíz'], 'A gyógyvizekben sokféle ásványi anyag van oldva.'],
  [3, 'Melyik tavunk vize meleg még télen is, mert meleg forrás táplálja?', 'a Hévízi-tó', ['a Balaton', 'a Velencei-tó', 'a Tisza-tó'], 'A Hévízi-tó a világ egyik legnagyobb természetes termáltava.'],
  [3, 'A Föld vizének körülbelül mekkora része sós víz?', 'kb. 97%', ['kb. 3%', 'kb. 50%', 'kb. 10%'], 'A Föld vizének legnagyobb része a sós tengerekben és óceánokban van.']);

/* A különleges víz: keverékek, oldatok, változások.
   The two level-3 rows about getting salt back and filtering sand are also in more.js, so they leave this list. */
for (const q of ['Hogyan kaphatod vissza a sót a sós vízből?', 'Hogyan választhatod szét a homokot és a vizet?']) { const i = MIX.findIndex(f => f[1] === q); if (i >= 0) MIX.splice(i, 1); }
MIX.push(
  [1, 'Milyen ízű lesz a víz, ha sót oldunk fel benne?', 'sós', ['édes', 'savanyú', 'keserű'], 'A só eltűnik a vízben, de az íze megmarad.'],
  [1, 'Melyik oldódik fel a vízben?', 'a cukor', ['a homok', 'a kavics', 'az olaj'], 'A cukor és a só oldódik, a homok és a kavics leülepszik, az olaj a víz tetején marad.'],
  [1, 'Melyiket NEM tudjuk vízben feloldani?', 'a kavicsot', ['a sót', 'a cukrot', 'a szörpöt'], 'A kavics leül a pohár aljára, bármeddig keverjük.'],
  [1, 'Milyen lesz a víz, ha szörpöt keverünk bele?', 'színes és édes', ['sós és átlátszó', 'kemény', 'jéghideg'], 'A szörp elkeveredik a vízzel.'],
  [1, 'Milyen víz folyik a Dunában?', 'édesvíz', ['sós víz', 'tengervíz', 'szódavíz'], 'A folyóink vize édesvíz.'],
  [1, 'Mi lesz a jégkockával egy pohár vízben a meleg szobában?', 'elolvad', ['megnő', 'kővé válik', 'sós lesz'], 'A melegben a jég megolvad, vízzé válik.'],
  [1, 'Mit tegyél, hogy hamarabb feloldódjon a cukor a teában?', 'kanállal megkeverem', ['beteszem a hűtőbe', 'letakarom', 'várok egy hetet'], 'A keverés gyorsítja az oldódást.'],
  [2, 'Melyik keverék NEM oldat?', 'a homokos víz', ['a sós víz', 'a cukros víz', 'a szörp'], 'A homok szemcséi látszanak, és leülepednek. Az oldatban nem látszanak a szemcsék.'],
  [2, 'Mi a keverék?', 'több anyag összekeverve', ['egyetlen tiszta anyag', 'egy fajta fém', 'a víz gőze'], 'Keverék például a gyümölcssaláta vagy a homokos víz.'],
  [2, 'Mi történik a tojással főzéskor?', 'megkeményedik, és nem lesz újra folyós', ['megolvad', 'feloldódik', 'elpárolog'], 'Ez a változás nem fordítható vissza.'],
  [2, 'Mi marad a fa elégése után?', 'hamu', ['jég', 'gőz', 'só'], 'Az égés nem fordítható vissza: a fát nem kapjuk vissza a hamuból.'],
  [3, 'Melyik oldódik fel gyorsabban a teában?', 'a kristálycukor', ['a kockacukor', 'egyforma gyorsan'], 'Az apró szemcsék hamarabb feloldódnak, mint egy nagy darab.'],
  [3, 'Mi történik, ha nagyon sok sót teszünk egy pohár vízbe?', 'egy idő után nem oldódik több, a só leül az aljára', ['a víz megfagy', 'a víz édes lesz', 'akármennyi só feloldódik'], 'Egy pohár víz csak bizonyos mennyiségű sót tud feloldani.'],
  [3, 'Hogyan választod szét az olajat és a vizet?', 'hagyom állni, és a felső olajréteget óvatosan leöntöm', ['szitával', 'mágnessel', 'erős keveréssel'], 'Az olaj a víz tetején gyűlik össze.'],
  [3, 'Melyik változás során keletkezik új anyag?', 'a fa elégésekor', ['a jég olvadásakor', 'a víz forrásakor', 'a cukor oldódásakor'], 'Égéskor hamu és füst keletkezik. Olvadás, forrás és oldódás után az anyag ugyanaz marad.'],
  [3, 'Mi történik a vasszöggel, ha sokáig nedves helyen van?', 'megrozsdásodik', ['megolvad', 'feloldódik', 'kizöldül'], 'A rozsda a vasból keletkezik víz és levegő hatására.'],
  [3, 'Miért szórnak sót télen a jeges útra?', 'mert a sós víz csak hidegebben fagy meg, így a jég elolvad', ['hogy jobban csússzon', 'hogy a madarak megegyék', 'hogy fehér legyen az út'], 'Az édesvíz 0 °C-on fagy meg, a sós víz csak hidegebben.'],
  [3, 'Hogyan tisztítja meg a természet a földbe szivárgó esővizet?', 'a talaj és a kavics rétegei megszűrik', ['a halak megisszák a piszkot', 'a szél kifújja belőle a piszkot', 'a Nap kifehéríti'], 'Ezért tiszta a mélyből feltörő forrásvíz.']);

/* Napok, hónapok, évszakok, kalendárium */
CAL.push(
  [1, 'Melyik napon kezdődik az új év?', 'január 1-jén', ['december 24-én', 'március 1-jén', 'szeptember 1-jén'], 'Szilveszter éjfélkor kezdődik az új év.'],
  [1, 'Mikor van szilveszter?', 'december 31-én', ['január 1-jén', 'december 24-én', 'december 6-án'], 'Az év utolsó napja.'],
  [1, 'Melyik napon jön a Mikulás?', 'december 6-án', ['december 24-én', 'november 11-én', 'január 6-án'], 'Előtte este kitisztítjuk a cipőnket, és kitesszük az ablakba.'],
  [1, 'Melyik évszak után jön a tavasz?', 'a tél után', ['a nyár után', 'az ősz után'], 'Tavasz, nyár, ősz, tél, aztán újra tavasz.'],
  [2, 'Melyik napon ünnepeljük az 1848-as forradalmat?', 'március 15-én', ['augusztus 20-án', 'október 23-án', 'május 1-jén'], 'Ilyenkor kokárdát tűzünk a ruhánkra.'],
  [2, 'Mikor van anyák napja Magyarországon?', 'május első vasárnapján', ['március 8-án', 'december 24-én', 'június 1-jén'], 'Ilyenkor verssel és virággal köszöntjük az anyukákat és a nagymamákat.'],
  [2, 'Melyik hónapban van a gyereknap?', 'májusban', ['decemberben', 'márciusban', 'októberben'], 'Magyarországon május utolsó vasárnapja a gyereknap.'],
  [2, 'Mikor van mindenszentek?', 'november 1-jén', ['november 11-én', 'október 23-án', 'december 24-én'], 'Ilyenkor gyertyát gyújtunk elhunyt szeretteink emlékére.'],
  [3, 'Hány napból áll egy év, ha nem szökőév?', '365', ['360', '366', '300'], 'Szökőévben 366 nap van, mert a február 29 napos.'],
  [3, 'Hány napos a február szökőévben?', '29', ['28', '30', '31'], 'Más években a február 28 napos.'],
  [3, 'Milyen gyakran van szökőév?', 'négyévente', ['minden évben', 'kétévente', 'tízévente'], 'Ilyenkor a február 29 napos, az év 366 napos.'],
  [3, 'Körülbelül hány hét egy év?', '52', ['12', '30', '100'], '365 nap : 7 nap = 52 hét és még 1 nap.'],
  [3, 'Melyik napon emlékezünk az 1956-os forradalomra?', 'október 23-án', ['március 15-én', 'augusztus 20-án', 'december 6-án'], 'Október 23. nemzeti ünnepünk.'],
  [3, 'Mikor a leghosszabb a nappal?', 'június 21. körül, a nyári napfordulókor', ['december 21. körül', 'március 21. körül', 'szeptember 23. körül'], 'Ilyenkor kel fel legkorábban és nyugszik le legkésőbb a Nap.'],
  [3, 'Mikor a legrövidebb a nappal?', 'december 21. körül, a téli napfordulókor', ['június 21. körül', 'március 21. körül', 'augusztus 20-án'], 'Ezután a nappalok már újra hosszabbodnak.'],
  [3, 'Mikor egyforma hosszú a nappal és az éjszaka?', 'a tavaszi és az őszi napéjegyenlőségkor', ['a nyári napfordulókor', 'a téli napfordulókor', 'soha'], 'Március 21. és szeptember 23. körül 12 óra a nappal és 12 óra az éjszaka.']);

/* Budapest */
BP.push(
  [1, 'Melyik közlekedési eszköz jár Budapesten a föld alatt?', 'a metró', ['a villamos', 'a hajó', 'a trolibusz'], 'Budapesten négy metróvonal van.'],
  [1, 'Milyen terület Pest?', 'sík', ['hegyes', 'dombos', 'sziget'], 'Pest a Duna keleti partján, sík területen fekszik, Buda dombos.'],
  [1, 'Hol van a budai Vár?', 'a Várhegyen', ['a Városligetben', 'a Margit-szigeten', 'a Csepel-szigeten'], 'A Várhegyen áll a Budavári Palota, a Mátyás-templom és a Halászbástya.'],
  [1, 'Melyik megye veszi körül Budapestet?', 'Pest megye', ['Fejér megye', 'Baranya megye', 'Heves megye'], 'Budapest Pest megye közepén fekszik, de nem tartozik a megyéhez.'],
  [1, 'Hol van Budapesten az állatkert?', 'a Városligetben', ['a Gellért-hegyen', 'a Várhegyen', 'a Csepel-szigeten'], 'A Fővárosi Állat- és Növénykert az ország egyik legrégebbi állatkertje.'],
  [2, 'Hány metróvonal van Budapesten?', '4', ['1', '2', '10'], 'M1, M2, M3, M4. A legrégebbi az M1, a kisföldalatti.'],
  [2, 'Melyik a legmagasabb pont Budapesten?', 'a János-hegy', ['a Gellért-hegy', 'a Várhegy', 'a Kékes'], 'A János-hegy 528 méter magas.'],
  [2, 'Hová visz fel a Budavári Sikló?', 'a Várhegyre', ['a Gellért-hegyre', 'a János-hegyre', 'a Margit-szigetre'], 'A sikló a Lánchíd budai hídfőjétől indul.'],
  [2, 'Mi a budapesti Gyermekvasút?', 'kisvasút a budai hegyekben, amelyen gyerekek dolgoznak', ['egy játszótér', 'egy játékbolt', 'egy földalatti'], 'A jegykezelők és a forgalmisták iskolás gyerekek, felnőttek felügyeletével.'],
  [2, 'Melyik nagy gyógyfürdő van a Városligetben?', 'a Széchenyi fürdő', ['a Gellért fürdő', 'a Rudas fürdő', 'a Hévízi-tó'], 'A Széchenyi fürdő Európa egyik legnagyobb fürdője.'],
  [2, 'Melyik nagy, fedett piac áll a Szabadság híd pesti hídfőjénél?', 'a Nagyvásárcsarnok', ['az Országház', 'az Operaház', 'a Vigadó'], 'Itt zöldséget, gyümölcsöt, húst és fűszerpaprikát is árulnak.'],
  [3, 'Ki tervezte az Országházat?', 'Steindl Imre', ['Ybl Miklós', 'Petőfi Sándor', 'Széchenyi István'], 'Az Országház Magyarország legnagyobb épülete.'],
  [3, 'Ki kezdeményezte a Lánchíd megépítését?', 'Széchenyi István', ['Kossuth Lajos', 'Petőfi Sándor', 'Mátyás király'], 'Ezért hivatalos neve Széchenyi Lánchíd.'],
  [3, 'Mikor adták át a Lánchidat?', '1849-ben', ['1000-ben', '1873-ban', '1956-ban'], 'Ez volt az első állandó híd Buda és Pest között.'],
  [3, 'Mire utal, hogy az Országház és a Szent István-bazilika kupolája is 96 méter magas?', 'a honfoglalás évére, 896-ra', ['a város lakóinak számára', 'a hidak számára', 'semmire'], 'Így emlékeznek a honfoglalásra, amelynek 1000. évfordulóját 1896-ban ünnepelték.'],
  [3, 'Mi áll a Hősök terén?', 'a Millenniumi emlékmű a honfoglaló vezérek szobraival', ['a Lánchíd', 'az Országház', 'a Citadella'], 'Középen Árpád és a vezérek lovas szobrai állnak.'],
  [3, 'Melyik kilátó áll a János-hegyen?', 'az Erzsébet-kilátó', ['a Citadella', 'a Halászbástya', 'a Szabadság-szobor'], 'Erzsébet királynéról nevezték el.']);

/* Növények */
HERBS.push(
  [1, 'Melyik növény friss leveléből készül hűsítő tea?', 'a menta', ['a pipacs', 'a búza', 'a tölgy'], 'A menta levele illatos, a teája frissítő.'],
  [1, 'Miből őrlik a lisztet?', 'a búza szeméből', ['a krumpliból', 'a cukorrépából', 'a fakéregből'], 'A malomban a gabona szemét megőrlik.'],
  [1, 'Melyik növény mérgező, nem szabad megenni?', 'a gyöngyvirág', ['a petrezselyem', 'a sárgarépa', 'az alma'], 'A gyöngyvirág szép és illatos, de minden része mérgező.'],
  [1, 'Melyik gyümölcs nő fán?', 'az alma', ['az eper', 'a görögdinnye', 'a szőlő'], 'Az eper a földön nő, a dinnye a földön kúszik, a szőlő tőkén, kapaszkodva nő.'],
  [1, 'Melyik gyümölcs nő a földön kúszó növényen?', 'a görögdinnye', ['a cseresznye', 'a körte', 'a szilva'], 'A dinnye indái a földön kúsznak.'],
  [1, 'Melyik termés kemény héját kell feltörni, hogy megehessük a belsejét?', 'a dióét', ['a szilváét', 'a szőlőét', 'az eperét'], 'A diót diótörővel törjük fel.'],
  [1, 'Melyik nagy sárga virágú növény magjából készül étolaj?', 'a napraforgó', ['a pipacs', 'a tulipán', 'a búza'], 'A napraforgó nagy, sárga virágából sok mag lesz.'],
  [1, 'Melyik zöldségtől könnyezik a szemünk, amikor felvágjuk?', 'a vöröshagymától', ['a sárgarépától', 'a krumplitól', 'a salátától'], 'A hagymából csípős anyag száll fel, ez csípi a szemünket.'],
  [2, 'Melyik növényből készül nálunk a cukor?', 'a cukorrépából', ['a napraforgóból', 'a búzából', 'a burgonyából'], 'A cukorrépa gyökerében sok cukor van.'],
  [2, 'Melyik illatos, lila virágú növényt varrják kis párnába a szekrénybe?', 'a levendulát', ['a petrezselymet', 'a kaprot', 'a búzát'], 'A levendula illata nyugtató, a molyokat is távol tartja.'],
  [2, 'Melyik gyümölcsnek van a belsejében egy nagy, kemény magja?', 'az őszibaracknak', ['a szőlőnek', 'az epernek', 'a banánnak'], 'Csonthéjas gyümölcs a barack, a szilva, a cseresznye és a meggy.']);

/* Erdő, mező, vízpart */
FOREST.push(
  [2, 'Miért kell az erdőben csendben lenni?', 'hogy ne zavarjuk az állatokat', ['hogy meghalljuk a buszt', 'mert a fák alszanak', 'mert tilos beszélni'], 'Az erdő az állatok otthona, mi csak vendégek vagyunk.'],
  [2, 'Hol szabad tüzet rakni az erdőben?', 'csak a kijelölt tűzrakó helyen', ['bárhol', 'a száraz avarban', 'egy fa tövében'], 'Egy elhagyott tűzből könnyen erdőtűz lesz.'],
  [2, 'Melyik állat alszik téli álmot?', 'a sün', ['az őz', 'a róka', 'a vaddisznó'], 'A sün avarkupacban alussza át a telet.'],
  [2, 'Hogyan vészeli át a telet a gólya?', 'elköltözik melegebb tájakra', ['téli álmot alszik', 'a nádasban bújik el', 'fehér tollat növeszt'], 'A gólya ősszel Afrikába repül, tavasszal visszatér.'],
  [2, 'Melyik fa nő szívesen a vízparton?', 'a fűz', ['a bükk', 'a lucfenyő', 'a tölgy'], 'A fűz és a nyár a vizes talajt szereti.'],
  [2, 'Melyik lombhullató fa?', 'a tölgy', ['a lucfenyő', 'az erdeifenyő', 'a tiszafa'], 'A tűlevelűek többsége télen is zöld, a lombos fák ősszel lehullatják a levelüket.'],
  [3, 'Melyik a tápláléklánc helyes sorrendje?', 'fű → nyúl → róka', ['róka → fű → nyúl', 'nyúl → róka → fű', 'fű → róka → nyúl'], 'Elöl a növény, utána a növényevő, végül a ragadozó.'],
  [3, 'Melyik lebontó élőlény?', 'a gomba', ['a róka', 'a tölgy', 'az őz'], 'A gombák és a baktériumok lebontják az elhalt növényeket és állatokat.'],
  [3, 'Miért fontosak a lebontók az erdőben?', 'az elhalt leveleket és állatokat termőfölddé alakítják', ['megeszik a fák rügyeit', 'elűzik a madarakat', 'kiszárítják a talajt'], 'Nélkülük az erdőt ellepné a lehullott avar.'],
  [3, 'Miért épít gátat a hód?', 'hogy felduzzassza a vizet, és a vára bejárata víz alatt legyen', ['hogy napozzon rajta', 'hogy átkeljen a folyón', 'hogy halat fogjon'], 'A víz alatti bejárat védi a ragadozóktól.'],
  [3, 'Mi történne, ha egy területről eltűnnének a rókák?', 'elszaporodnának az egerek és a nyulak', ['azonnal kipusztulna a fű', 'több róka lenne', 'semmi sem változna'], 'A ragadozók szabályozzák a növényevők számát.'],
  [3, 'Mi a közös a nádban, a sásban és a gyékényben?', 'jól bírják, ha a tövük vízben áll', ['mind fák', 'télen is virágoznak', 'a sivatagban élnek'], 'Ezek a vízpart jellegzetes növényei.'],
  [3, 'Milyen kapcsolat van a méh és a virág között?', 'a méh nektárt gyűjt, és közben beporozza a virágot', ['a méh megeszi a virágot', 'a virág megeszi a méhet', 'semmilyen'], 'Beporzás nélkül nem lenne termés.'],
  [3, 'Miért hasznos a katica a kertben?', 'megeszi a növényeket károsító levéltetveket', ['beporozza a fákat', 'mézet készít', 'lazítja a talajt'], 'A katica a kertész barátja.']);

/* Világtájak és térkép */
addFacts('kornyezet-3', 'vilagtaj', [
  [1, 'Merre jár nálunk a Nap délben?', 'délen', ['északon', 'keleten', 'nyugaton'], 'Délben a Nap déli irányban, a legmagasabban jár.'],
  [1, 'Hol van a térképen a dél?', 'lent', ['fent', 'balra', 'jobbra'], 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat.'],
  [1, 'Hol van a térképen a kelet?', 'jobbra', ['balra', 'fent', 'lent'], 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat.'],
  [1, 'Hol van a térképen a nyugat?', 'balra', ['jobbra', 'fent', 'lent'], 'Fent az észak, lent a dél, jobbra a kelet, balra a nyugat.'],
  [1, 'Mit jelent az É betű az iránytűn?', 'észak', ['kelet', 'dél', 'nyugat'], 'É: észak, K: kelet, D: dél, Ny: nyugat.'],
  [1, 'Mit jelent a K betű az iránytűn?', 'kelet', ['észak', 'dél', 'nyugat'], 'É: észak, K: kelet, D: dél, Ny: nyugat.'],
  [1, 'Mit jelent a D betű az iránytűn?', 'dél', ['észak', 'kelet', 'nyugat'], 'É: észak, K: kelet, D: dél, Ny: nyugat.'],
  [1, 'Mit jelent az Ny rövidítés az iránytűn?', 'nyugat', ['észak', 'kelet', 'dél'], 'É: észak, K: kelet, D: dél, Ny: nyugat.'],
  [1, 'Melyik napszakban van a Nap keleten?', 'reggel', ['délben', 'este', 'éjfélkor'], 'Reggel keleten kel fel a Nap.'],
  [1, 'Melyik napszakban van a Nap nyugaton?', 'este', ['reggel', 'délben', 'éjfélkor'], 'Este nyugaton nyugszik le a Nap.'],
  [1, 'Mi a térkép?', 'a táj kicsinyített, felülről nézett rajza', ['egy fénykép oldalról', 'egy festmény', 'egy útleírás'], 'A térkép jeleit a jelmagyarázat magyarázza meg.'],
  [2, 'Merre esik délben az árnyékunk?', 'észak felé', ['dél felé', 'kelet felé', 'nyugat felé'], 'Délben a Nap délen van, ezért az árnyék az ellenkező irányba, észak felé esik.'],
  [2, 'Melyik mellékvilágtáj van észak és kelet között?', 'északkelet', ['délkelet', 'északnyugat', 'délnyugat'], 'Mellékvilágtájak: északkelet, délkelet, délnyugat, északnyugat.'],
  [2, 'Melyik mellékvilágtáj van dél és nyugat között?', 'délnyugat', ['délkelet', 'északnyugat', 'északkelet'], 'Mellékvilágtájak: északkelet, délkelet, délnyugat, északnyugat.'],
  [2, 'Hány mellékvilágtáj van?', '4', ['2', '6', '8'], 'Északkelet, délkelet, délnyugat, északnyugat.'],
  [2, 'Mi az északnyugat rövidítése?', 'ÉNy', ['ÉK', 'DNy', 'DK'], 'ÉK: északkelet, DK: délkelet, DNy: délnyugat, ÉNy: északnyugat.']
], .35);

/* Mérés */
addFacts('kornyezet-3', 'meres', [
  [1, 'Melyik a könnyebb?', 'egy toll', ['egy tégla', 'egy dinnye', 'egy vastag könyv'], 'A toll nagyon könnyű.'],
  [1, 'Melyik a nehezebb?', 'egy görögdinnye', ['egy szilva', 'egy dió', 'egy szem szőlő'], 'A görögdinnye több kilogramm is lehet.'],
  [1, 'Melyik a magasabb?', 'egy fa', ['egy virág', 'egy fűszál', 'egy gomba'], 'A fák sok méter magasra nőnek.'],
  [1, 'Melyik a hosszabb?', 'egy autóbusz', ['egy ceruza', 'egy kanál', 'egy cipő'], 'Egy autóbusz kb. 12 méter hosszú.'],
  [1, 'Melyikbe fér a legkevesebb víz?', 'egy kávéscsészébe', ['egy vödörbe', 'egy fürdőkádba', 'egy locsolókannába'], 'A kávéscsésze a legkisebb edény.'],
  [2, 'Körülbelül mennyi egy kenyér tömege?', 'kb. 1 kg', ['kb. 1 dkg', 'kb. 10 kg', 'kb. 100 kg'], 'A boltban 1 kg-os és fél kilós kenyeret is kapunk.'],
  [2, 'Körülbelül milyen hosszú egy új ceruza?', 'kb. 18 cm', ['kb. 2 cm', 'kb. 2 m', 'kb. 20 m'], 'Egy új grafitceruza kb. 17–19 cm hosszú.'],
  [2, 'Körülbelül milyen magas egy felnőtt ember?', 'kb. 170 cm', ['kb. 17 cm', 'kb. 70 cm', 'kb. 17 m'], '170 cm = 1 m 70 cm.'],
  [2, 'Körülbelül mennyi víz fér egy pohárba?', 'kb. 2 dl', ['kb. 2 l', 'kb. 20 l', 'kb. 200 l'], 'Egy pohárba 2–3 dl fér.'],
  [2, 'Körülbelül mennyi víz fér egy vödörbe?', 'kb. 10 l', ['kb. 1 dl', 'kb. 100 l', 'kb. 1000 l'], 'Egy vödör 10–12 literes.'],
  [2, 'Körülbelül milyen hosszú egy focipálya?', 'kb. 100 m', ['kb. 10 m', 'kb. 100 cm', 'kb. 10 km'], 'A nagy focipálya 100–110 méter hosszú.'],
  [2, 'Mennyi az egészséges ember testhőmérséklete?', 'kb. 36–37 °C', ['kb. 20 °C', 'kb. 50 °C', 'kb. 0 °C'], 'Ha a lázmérő 38 °C fölött mutat, lázas vagy.'],
  [2, 'Milyen idő van, ha a hőmérő 30 °C-ot mutat?', 'nagy meleg, nyári idő', ['fagy', 'hóesés', 'hűvös tavaszi reggel'], '30 °C-ban jólesik a fürdés.'],
  [2, 'Mit mutat a hőmérő, ha fagy van?', '0 °C-nál kevesebbet', ['30 °C-ot', '20 °C-ot', '100 °C-ot'], '0 °C alatt a víz megfagy.'],
  [2, 'Melyik mértékegységgel mérnéd két város távolságát?', 'kilométerrel', ['centiméterrel', 'literrel', 'kilogrammal'], 'Nagy távolságot kilométerben (km) mérünk.'],
  [2, 'Melyik mértékegységgel mérnéd egy hangya hosszát?', 'milliméterrel', ['kilométerrel', 'méterrel', 'literrel'], 'Az egészen kicsi hosszúságot milliméterben (mm) mérjük. 1 cm = 10 mm.'],
  [2, 'Melyik mértékegységgel mérnéd egy alma tömegét?', 'dekagrammal', ['tonnával', 'kilométerrel', 'literrel'], 'Egy alma kb. 15–20 dkg.'],
  [2, 'Melyik mértékegységgel mérik egy teherautó rakományát?', 'tonnával', ['dekagrammal', 'centiméterrel', 'deciliterrel'], '1 tonna = 1000 kg.']
], .4);
