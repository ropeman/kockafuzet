/* ===== Magyar: more words and sentences for the topics that had few different questions ===== */

/* j vagy ly? Each word has exactly one j or ly. Grade 2 gets the simpler words, grades 3–4 all of them. */
const JLY_EASY = [['gally', 'ly'], ['gulyás', 'ly'], ['tavaly', 'ly'], ['olyan', 'ly'], ['milyen', 'ly'], ['ilyen', 'ly'], ['súly', 'ly'], ['folyosó', 'ly'], ['folyik', 'ly'],
  ['sirály', 'ly'], ['lyukas', 'ly'], ['melyik', 'ly'], ['bivaly', 'ly'], ['erkély', 'ly'], ['kályha', 'ly'], ['osztály', 'ly'], ['szabály', 'ly'],
  ['papagáj', 'j'], ['muszáj', 'j'], ['hajnal', 'j'], ['baj', 'j'], ['zaj', 'j'], ['száj', 'j'], ['ajándék', 'j'], ['pajta', 'j'], ['bója', 'j'], ['kajak', 'j'],
  ['jelmez', 'j'], ['jegy', 'j'], ['máj', 'j'], ['bújócska', 'j'], ['bajnok', 'j']];
const JLY_MORE = [['karvaly', 'ly'], ['boglya', 'ly'], ['pehely', 'ly'], ['mosolyog', 'ly'], ['harkály', 'ly'], ['gerely', 'ly'], ['vályú', 'ly'],
  ['apály', 'ly'], ['dagály', 'ly'], ['akadály', 'ly'], ['keselyű', 'ly'], ['esély', 'ly'], ['gólya', 'ly'], ['folyó', 'ly'], ['pálya', 'ly'],
  ['tolvaj', 'j'], ['karaj', 'j'], ['fürj', 'j'], ['rejtvény', 'j'], ['pajzs', 'j'], ['szója', 'j'], ['gyújt', 'j'], ['ajak', 'j'], ['olaj', 'j'], ['tojás', 'j'], ['vaj', 'j'], ['fejsze', 'j']];
const jlyHas = (list, w) => list.some(x => x[0] === w);
JLY2.push(...JLY_EASY.filter(x => !jlyHas(JLY2, x[0])));
JLY.push(...[...JLY_EASY, ...JLY_MORE].filter(x => !jlyHas(JLY, x[0])));

/* Mondatfajták (grades 3–4) */
SENT['kijelentő'].push('A Nap keleten kel fel.', 'Nagyapa a kertben dolgozik.', 'Ma matekóra is lesz.', 'A macska a kanapén alszik.', 'Péter a kerékpárját javítja.',
  'Ősszel lehullanak a levelek.', 'A vonat nyolc órakor indul.', 'Lili szereti a csokoládét.', 'A Balaton vize nyáron meleg.', 'Este mesét olvasunk.');
SENT['kérdő'].push('Hol van a táskám?', 'Mit eszünk vacsorára?', 'Eljössz velem a parkba?', 'Melyik a kedvenc színed?', 'Miért sír a kisbaba?',
  'Hány testvéred van?', 'Ki hozta ezt a virágot?', 'Kész a házi feladatod?', 'Mikor kezdődik a szünet?', 'Honnan jöttél?');
SENT['felkiáltó'].push('Jaj, de fáj a fogam!', 'Milyen gyönyörű a naplemente!', 'Hű, de gyors ez az autó!', 'De jó, hogy itt vagy!', 'Micsoda gól volt!',
  'Ó, de aranyos kiscica!', 'Milyen finom ez a leves!', 'Juj, de hideg a víz!', 'Hurrá, itt a nyári szünet!', 'De nagyot nőttél!');
SENT['felszólító'].push('Csukd be az ajtót!', 'Moss kezet evés előtt!', 'Ülj le a helyedre!', 'Add ide a ceruzát, kérlek!', 'Figyeljetek rám!',
  'Ne kiabálj!', 'Vedd fel a kabátodat!', 'Írd le a házi feladatot!', 'Kapcsold le a villanyt!', 'Siess, mert elkésünk!');
SENT['óhajtó'].push('Bárcsak kapnék egy kiskutyát!', 'Bárcsak tudnék repülni!', 'Bárcsak sokáig tartana a szünet!', 'Bárcsak esne a hó karácsonyra!', 'Bárcsak megnyernénk a meccset!',
  'Bárcsak itt lenne a barátom!', 'Bár megjönne már a postás!', 'Bárcsak sikerülne a dolgozat!', 'Bárcsak láthatnám a tengert!', 'Bárcsak mindig nyár lenne!');

/* Mit fejez ki a szó? (grade 4) — only uninflected words in bold */
KIND.push(
  ['A <b>nyuszi</b> füvet rágcsál.', 'név'], ['A nyuszi füvet <b>rágcsál</b>.', 'cs'], ['A <b>fehér</b> nyuszi ugrál.', 'tul'], ['<b>Öt</b> nyuszi ugrál a réten.', 'menny'],
  ['A <b>csillag</b> fényesen ragyog.', 'név'], ['A csillag fényesen <b>ragyog</b>.', 'cs'], ['A <b>fényes</b> csillag ragyog.', 'tul'], ['Az <b>okos</b> bagoly huhog.', 'tul'],
  ['A bagoly <b>huhog</b>.', 'cs'], ['<b>Sok</b> madár ül a fán.', 'menny'], ['Dóri <b>énekel</b> a kórusban.', 'cs'], ['<b>Kevés</b> tej maradt a pohárban.', 'menny'],
  ['A <b>gyors</b> futó nyert.', 'tul'], ['A <b>futó</b> célba ért.', 'név'], ['Apa <b>két</b> jegyet vett.', 'menny'], ['A <b>hideg</b> víz frissít.', 'tul'],
  ['A gyerekek a parkban <b>szaladgálnak</b>.', 'cs'], ['A <b>hóember</b> megolvadt.', 'név'], ['<b>Négy</b> évszak van.', 'menny'], ['A <b>szorgalmas</b> méhek dolgoznak.', 'tul'],
  ['A méhek szorgalmasan <b>dolgoznak</b>.', 'cs'], ['A <b>torta</b> finom.', 'név'], ['A torta <b>finom</b>.', 'tul'], ['<b>Húsz</b> gyerek jár az osztályba.', 'menny']
);

/* Szótő és toldalék (grade 4): stems that do not change when the ending is added */
ROOTS1.push(['virágot', 'virág', 'ot'], ['autóban', 'autó', 'ban'], ['ágyon', 'ágy', 'on'], ['pohárban', 'pohár', 'ban'], ['erdőben', 'erdő', 'ben'], ['kapun', 'kapu', 'n'],
  ['folyón', 'folyó', 'n'], ['hajóra', 'hajó', 'ra'], ['tükörben', 'tükör', 'ben'], ['buszon', 'busz', 'on'], ['padon', 'pad', 'on'], ['ajtót', 'ajtó', 't'],
  ['szekrényben', 'szekrény', 'ben'], ['parkban', 'park', 'ban'], ['boltba', 'bolt', 'ba'], ['könyvtárban', 'könyvtár', 'ban'], ['testvérem', 'testvér', 'em'],
  ['füzetbe', 'füzet', 'be'], ['villamoson', 'villamos', 'on'], ['fiúk', 'fiú', 'k'], ['gyerekek', 'gyerek', 'ek'], ['székek', 'szék', 'ek']);
ROOTS2.push(['székeken', 'szék', 'ek', 'en'], ['buszokon', 'busz', 'ok', 'on'], ['boltokban', 'bolt', 'ok', 'ban'], ['játékokat', 'játék', 'ok', 'at'], ['parkokban', 'park', 'ok', 'ban'],
  ['füzetekbe', 'füzet', 'ek', 'be'], ['fiúkkal', 'fiú', 'k', 'kal'], ['kapukon', 'kapu', 'k', 'on'], ['folyókban', 'folyó', 'k', 'ban']);

/* Tulajdonnév (grade 3): written in lower case in the question */
PROPER.push(['rába', 'folyó'], ['körös', 'folyó'], ['pécs', 'város'], ['győr', 'város'], ['sopron', 'város'], ['miskolc', 'város'], ['kecskemét', 'város'],
  ['bence', 'fiú'], ['lili', 'lány'], ['zsófi', 'lány'], ['dávid', 'fiú'], ['nóra', 'lány'], ['morzsi', 'kutya'], ['frakk', 'kutya'], ['ausztria', 'ország'],
  ['németország', 'ország'], ['európa', 'földrész'], ['afrika', 'földrész'], ['mecsek', 'hegység'], ['börzsöny', 'hegység'], ['margitsziget', 'sziget'], ['tihany', 'település']);

/* -val, -vel (grade 4) */
VAL.push(['kert', 'kerttel', 2], ['bot', 'bottal', 2], ['kalap', 'kalappal', 2], ['kosár', 'kosárral', 2], ['papír', 'papírral', 2], ['rajz', 'rajzzal', 2],
  ['virág', 'virággal', 2], ['kés', 'késsel', 2], ['tál', 'tállal', 2], ['pohár', 'pohárral', 2], ['gomb', 'gombbal', 2], ['szem', 'szemmel', 2],
  ['kulcs', 'kulccsal', 2], ['ecset', 'ecsettel', 2], ['radír', 'radírral', 2], ['roller', 'rollerrel', 2], ['könyv', 'könyvvel', 2], ['tükör', 'tükörrel', 2],
  ['vonalzó', 'vonalzóval', 1], ['olló', 'ollóval', 1], ['táska', 'táskával', 1], ['szánkó', 'szánkóval', 1], ['bicikli', 'biciklivel', 1], ['metró', 'metróval', 1], ['repülő', 'repülővel', 1]);

/* Igeidők (grades 3–4) */
TENSE.push(['Lili táncol.', 'Lili táncolt.', 'Lili táncolni fog.'], ['A baba sír.', 'A baba sírt.', 'A baba sírni fog.'], ['A szél fúj.', 'A szél fújt.', 'A szél fújni fog.'],
  ['Marci focizik.', 'Marci focizott.', 'Marci focizni fog.'], ['A ló vágtat.', 'A ló vágtatott.', 'A ló vágtatni fog.'], ['Emma ír.', 'Emma írt.', 'Emma írni fog.'],
  ['A béka ugrik.', 'A béka ugrott.', 'A béka ugrani fog.'], ['Anya telefonál.', 'Anya telefonált.', 'Anya telefonálni fog.'],
  ['A gyerekek énekelnek.', 'A gyerekek énekeltek.', 'A gyerekek énekelni fognak.'], ['Nagyapa horgászik.', 'Nagyapa horgászott.', 'Nagyapa horgászni fog.']);

/* Szavak jelentése: antonyms and synonyms whose words appear in no other pair, so no wrong option is secretly right */
OPP.push(['bátor', 'gyáva'], ['okos', 'buta'], ['tiszta', 'piszkos'], ['hangos', 'halk'], ['édes', 'keserű'], ['széles', 'keskeny'], ['mély', 'sekély'],
  ['gazdag', 'szegény'], ['fiatal', 'idős'], ['korán', 'későn'], ['közel', 'messze'], ['fent', 'lent'], ['eleje', 'vége'], 
  ['nevet', 'sír'], ['kinyit', 'becsuk'], ['jön', 'megy'], ['felmegy', 'lemegy'], ['egészséges', 'beteg'], ['szorgalmas', 'lusta'], ['éhes', 'jóllakott'], ['sima', 'érdes']);
SYN.push(['ló', 'paripa'], ['kutya', 'eb'], ['ragyog', 'csillog'], ['bolt', 'üzlet'], ['finom', 'ízletes'], ['ugrál', 'szökdécsel'],
  ['kiabál', 'ordít'], ['ruha', 'öltözék'], ['hibátlan', 'tökéletes'], ['gyakran', 'sokszor'], ['azonnal', 'rögtön']);
