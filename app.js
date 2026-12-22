(() => {
'use strict';

/* =====================================================================
   CÉGEK: ide kerül, akinek személyre szabott bemutatót küldünk.
   Link: https://<cím>/?c=kulcs   (kulcs nélkül az alap, Landscale-es változat fut)
     name:  a cég neve, ahogy a bemutatóban megjelenik
     logo:  a logo fájl útvonala a logos/ mappában (nem kötelező)
     color: a cég fő színe (nem kötelező), pl. '#0f766e': ez lesz az oldalsáv és a felső sáv színe
     color2: a cég második színe (nem kötelező): kiemelések, haladásjelző, a felső gomb
     line:  egy igaz mondat a cég saját weboldaláról, a nyitóképre (nem kötelező)
     v1:    true = a régi, visszafogott arculat (a 2026-12-01 előtt kiküldött linkek maradnak így)
     v2:    true = a 2026-12-01 és 12-04 között kiküldött arculat (ezek linkjei is kint vannak, ne vedd le)
     v3:    true = a 2026-12-05 és 12-22 között kiküldött arculat (ezek linkjei is kint vannak, ne vedd le)
     Új cégek (se v1, se v2, se v3) és a kulcs nélküli, általános link: a v4 sablon (végén kattintható tételek,
     mennyiségek Excelben, 15 perces hívás, Landscale-logó). Plusz mezők, csak ha a cég válaszából/weboldaláról tudjuk:
     contact: a megkeresett ember neve, pl. 'Kelemen Ferenc' (nyitókép, záró kép)
     note:    egy igaz, személyes mondat a záró képre, a válaszukból
   ===================================================================== */
const FIRMS = {
  // minta: így néz ki egy kitöltött sor (próba: ?c=minta). Új cégnél másold le, és írd át.
  'minta': { name: 'Minta Építő Kft.', logo: 'logos/minta.svg', color: '#0f766e', line: 'Családi házak kulcsrakészen' },
  'startepito': { name: 'Start Építő Kft.', logo: 'logos/startepito.png', color: '#F6B418', v1: true },
  'epiteszkoltsegvetes': { name: 'epiteszkoltsegvetes.hu', logo: 'logos/epiteszkoltsegvetes.png', color: '#0078C3', v1: true },
  'koltsegvetes-keszites': { name: 'koltsegvetes-keszites.hu', logo: 'logos/koltsegvetes-keszites.png', color: '#1774B7', v1: true },
  'siszibau': { name: 'Siszi Bau', logo: 'logos/siszibau.png', color: '#D92F09', v1: true },
  'newhome': { v2: true, name: 'New Home Hungary', logo: 'logos/newhome.png', color: '#3D1E03', color2: '#CDA274',
    line: 'Tégla és könnyűszerkezetes családi házak, Budapesttől Szegedig' },
  'hazaertunk': { v2: true, name: 'Hazaértünk', logo: 'logos/hazaertunk.png', color: '#E8401C', color2: '#1F1F1F',
    line: 'Családi házak generálkivitelezése Nyíregyházán, a kezdetektől az átadásig' },
  'hhep': { v2: true, name: 'H+H Ép Kft.', logo: 'logos/hhep.png', color: '#1A3B8D', color2: '#33C6F4',
    line: 'Generálkivitelezés és CLT házak, Hódmezővásárhelyen, Szegeden és környékén' },
  'jutonbau': { v2: true, name: 'Ju-Ton Bau Kft.', logo: 'logos/jutonbau.png', color: '#0B5F2E',
    line: 'Generálkivitelezés, felújítás és homlokzati hőszigetelés Sopronban és környékén, 2015 óta' },
  'deluxbau': { v2: true, name: 'Delux Bau Kft.', color: '#2F3A3A', color2: '#8EC44A',
    line: 'Családi házak, társasházak és ipari épületek Miskolcon és Borsodban, 1994 óta' },
  'molnarmasszivhaz': { v2: true, name: 'Molnár-Masszívház Kft.', logo: 'logos/molnarmasszivhaz.png', color: '#21B14C',
    line: 'Kőműves, szerkezetépítő, generálkivitelező és földmunka vállalkozás Sopronban és környékén' },
  'hazamlesz': { v3: true, name: 'HázamLesz', logo: 'logos/hazamlesz.png', color: '#4E8834', color2: '#92CF29',
    contact: 'Kelemen Ferenc',
    line: 'Könnyűszerkezetes SIP házak tervezése és kulcsrakész kivitelezése',
    note: 'Mivel a házaikat többnyire saját maguk tervezik, a teljes tervcsomag minden ajánlatnál már kéznél van.' },
  'generalkivitelezespro': { v3: true, name: 'Generálkivitelezés Pro', logo: 'logos/generalkivitelezespro.png', color: '#1F2D69',
    contact: 'Varga Richárd' },
  'gamovex': { v3: true, name: 'GAMOVEX', logo: 'logos/gamovex.png', color: '#273B46', color2: '#B23221',
    contact: 'Gazda Zoltán' },
  'hzepito': { v3: true, name: 'HZ Építő Kft.', logo: 'logos/hzepito.png', color: '#1E3459', color2: '#EF7F1A',
    contact: 'Nagy Enikő',
    line: 'Lakossági, közületi és ipari kivitelezés Tatabányáról, elsősorban Komárom-Esztergom vármegyében' },
  'equalit': { v3: true, name: 'Equalit Kft.', logo: 'logos/equalit.png', color: '#111111',
    contact: 'Weisz Endre',
    line: 'Házépítés problémák nélkül. Igényes, lendületes generálkivitelezés.',
    note: 'Ahogy írta, a pontosság egy saját projekten derül ki igazán: ott tételesen összevethetik a program számait a sajátjukkal.' },
  'borderbuilding': { v3: true, name: 'Border Building', logo: 'logos/borderbuilding.png', color: '#414141', color2: '#FBD555',
    line: 'Modern kulcsrakész házak' },
  'krattinger': { v3: true, name: 'Krattinger Kft.', logo: 'logos/krattinger.png', color: '#2C2C2C', color2: '#FF8004',
    contact: 'Krattinger András',
    line: 'Új családi házak és társasházak építése, az alapozástól a kulcsrakész átadásig' },
  'benkomuves': { v3: true, name: 'Benkőműves Építő Kft.', logo: 'logos/benkomuves.png', color: '#26426E', color2: '#C8E0F9',
    contact: 'Benkő Tamás',
    line: 'Családi és társasházak teljes körű generálkivitelezése az alapoktól a festésig, Budapesten és Pest megyében' },
  'mrkeszhaz': { v3: true, name: 'M-R Készház Kft.', logo: 'logos/mrkeszhaz.png', color: '#7A4A06', color2: '#DEB48D',
    contact: 'Máté Róbert',
    line: 'Könnyűszerkezetes és tégla házak, társasházak tervezése és kivitelezése, a tervezéstől a kulcsátadásig' },
  'scarbanbau': { v3: true, name: 'Scarban Bau Kft.', logo: 'logos/scarbanbau.png', color: '#181B19', color2: '#C8481F',
    contact: 'Tompa Gábor',
    line: 'Generálkivitelezés Sopronból, országos szinten: lakóépület, társasház, ipari, mezőgazdasági és középületi kivitelezés' },
  'hibatlanotthon': { v3: true, name: 'Hibátlan Otthon Kft.', logo: 'logos/hibatlanotthon.png', color: '#213250', color2: '#DD9626',
    contact: 'Varsányi Erik',
    line: 'Családi házak és ikerházak építése Veszprémben és a Balaton-felvidéken, a tervezéstől a beköltözésig',
    note: 'Ahogy írták, az irodai munkájuk már szinte teljesen automatizált, saját rendszereken: egy saját projekten kiderül, hogy a tervekből való felmérés hozzá tud-e még ehhez tenni.' },
  'tpgepito': { v3: true, name: 'TPG Építő Kft.', logo: 'logos/tpgepito.png', color: '#085A5E',
    contact: 'Helli Bence',
    line: 'Családi házak és társasházak generálkivitelezése Heves megyében, az első kapavágástól a kulcsrakész átadásig' },
  'dreamhome': { v3: true, name: 'Dream-Home', logo: 'logos/dreamhome.png', color: '#132235', color2: '#E1BF7C',
    contact: 'Lévay-Bordi Regina',
    line: 'Új családi házak és lakóparkok Kecskeméten és környékén, a telekválasztástól a kulcsrakész átadásig' },
  'ecohazepites': { v3: true, name: 'Ecoházépítés', logo: 'logos/ecohazepites.png', color: '#0B4F1A', color2: '#A8CF8A',
    line: 'Grafitos SIP panel családi házak Szegeden, akár 4 hónap alatt' },
  'redgeneral': { v3: true, name: 'Red-Generál Kft.', logo: 'logos/redgeneral.png', color: '#D42A29', color2: '#1F1F1F',
    contact: 'Gaálné Hédi',
    line: 'Társasházak és családi házak generálkivitelezése, acélcsarnok építés Győrben, 2002 óta' },
  'tomageneral': { v3: true, name: 'Toma General', logo: 'logos/tomageneral.png', color: '#120f0a', color2: '#c4a265',
    contact: 'Tomasovszky János',
    line: 'Teljes körű generálkivitelezés, felújítás és építés Budapesten' },
  'reconuno': { v3: true, name: 'Re-Con Uno Kft.', logo: 'logos/reconuno.png', color: '#AB0000',
    contact: 'Kemenczei Bettina',
    line: 'Generálkivitelezés Pécsen és Baranyában, az első tervektől a kész otthon átadásáig' },
  'jspepito': { v3: true, name: 'JSP Építő Kft.', logo: 'logos/jspepito.png', color: '#111111',
    contact: 'Johancsik Péter',
    line: 'Családi házak és társasházak generálkivitelezése Siófokon, mintegy 20 éves tapasztalattal' },
  'cgld': { v3: true, name: 'CGLD Projects', logo: 'logos/cgld.svg', color: '#144A7A', color2: '#E4DDD2',
    contact: 'Józsa Máté',
    line: 'Házépítés és felújítás Cegléden és környékén, tervtől a kulcsátadásig' },
  'expressbau': { v3: true, name: 'Expressbau Kft.', logo: 'logos/expressbau.png', color: '#D7141A', color2: '#1F1F1F',
    contact: 'Varga József',
    line: 'Könnyűszerkezetes épületek és lakóházak tervezése, engedélyeztetése és kivitelezése, országosan',
    note: 'Ahogy írta, egy saját terven derül ki igazán, mit tud a program. Feltölteni nem kell semmit: elég e-mailben elküldeni, és én futtatom le.' },
  'wrecker': { v3: true, name: 'Wrecker Kft.', logo: 'logos/wrecker.png', color: '#4E4953', color2: '#FFCE00',
    line: 'Épületbontás, gépi földmunka, betonvágás és anyagszállítás hazai közép- és nagyberuházásokon, országosan' },
  'axabau': { v3: true, name: 'Axabau Group', logo: 'logos/axabau.png', color: '#1B2030', color2: '#68BE5C',
    contact: 'Üveges Ádám',
    line: 'Generálkivitelezés és építészeti tervezés Budapesten és környékén, a tervezéstől a kulcsrakész átadásig' },
  'zbau': { v3: true, name: 'ZBAU Ingatlan Kft.', logo: 'logos/zbau.png', color: '#222222', color2: '#1FA300',
    contact: 'Pálfalvi Róbert',
    line: 'Könnyűszerkezetes családi házak SIP panelből, szerkezetkész és kulcsrakész állapotig',
    note: 'Ahogy írta, az számít, jobb-e annál, ahogy most dolgoznak: egy saját projekten tételesen összevethetik a program számait a sajátjukkal.' },
  'kulcsrakeszhaz': { v3: true, name: 'Kulcsrakészház Kft.', logo: 'logos/kulcsrakeszhaz.png', color: '#17232D', color2: '#FE4F14',
    contact: 'Nagy Antal',
    line: 'Tégla családi házak tervezése és generálkivitelezése, fix négyzetméteráron' },
  'mgeneralinvest': { v3: true, name: 'Mgeneral Invest', az: true, logo: 'logos/mgeneralinvest.svg', color: '#332F2F', color2: '#B71A1A',
    contact: 'Molnár-Leszkovich Erzsébet',
    line: 'Családi házak generálkivitelezése Mosonmagyaróvár, Győr és Rajka környékén, az alapozástól a kulcsrakész átadásig' },
  'kucko': { v3: true, name: 'KuckóGenerál', logo: 'logos/kucko.png', color: '#00A493',
    contact: 'Noskó Patrik',
    line: 'Komplex építőipari kivitelezés lakossági és üzleti projektekhez, Budapesten és Pest megyében',
    note: 'Saját mennyiségszámító rendszerük is van: egy valós tervcsomagon tételesen összevethetik a két eredményt.' },
  'orosz-general': { v3: true, name: 'OROSZ-GENERAL Kft.', az: true, logo: 'logos/orosz-general.png', color: '#153243',
    contact: 'Orosz Bálint',
    line: 'Családi házak építése és generálkivitelezés Pécsen és Baranyában, a kulcsrakész átadásig',
    note: 'Ahogy kérdezte, TERC-es költségvetéshez: a mennyiségeket a saját TERC-jükben árazhatják.' },
  'kohlberger': { v3: true, name: 'Kohlberger Bau Kft.', logo: 'logos/kohlberger.png', color: '#464646', color2: '#F5983B',
    line: 'Családi házak és társasházak építése, felújítása és generálkivitelezése Debrecen és Hajdúszoboszló térségében' },
};

/* =====================================================================
   Adatok: egy valós családi ház eredményei alapján, a számok módosítva.
   Cím, tervező, ügyfél nincs benne.
   ===================================================================== */
const params = new URLSearchParams(location.search);
const FIRM = FIRMS[(params.get('c') || '').toLowerCase()] || null;
const PROJ = 'Minta családi ház, földszint + emelet, zártsorú';
const V2 = !!(FIRM && !FIRM.v1);
const V3 = !!(V2 && !FIRM.v2);   // az új sablon: tömörebb, „hogyan csinálja?” kérdésekkel, személyes záró képpel
const V4 = !FIRM || (V3 && !FIRM.v3);   // 2026-12-22-től: kb. 1 perc, kattintható tételek, Excel, hívás; csak itt van mérés
const MINTA = V2 || V4 ? ' (minta)' : '';
const PROJ_META = `Tervcsomag: 26 tervlap · Tétellista: ${FIRM ? FIRM.name + ' saját listája' + MINTA : 'a kivitelező saját listája'}, 230 tétel`;

// tétellista: munkanem, megnevezés, mennyiség, egység, forrás, állapot (k: kiolvasva, m: mérve, s: szabállyal)
const LINES = [
  { mn: 'Földmunka', n: 'Humuszleszedés gépi erővel', q: '58,90', u: 'm³', src: 'É-06', st: 's' },
  { mn: 'Beton', n: 'Sávalap beton C16/20', q: '33,84', u: 'm³', src: 'S-01', st: 'k' },
  { mn: 'Beton', n: 'Betonacél B500B, Ø12', q: '1 284', u: 'kg', src: 'S-03', st: 'k', id: 'l-vas' },
  { mn: 'Falazás', n: 'Teherhordó falazat 30 cm', q: '281,6', u: 'm²', src: 'É-06', st: 'm' },
  { mn: 'Falazás', n: 'Nyílásáthidaló 1,00 m, válaszfalban', q: '7', u: 'db', src: 'É-05 + É-06', st: 'k' },
  { mn: 'Vakolás', n: 'Belső oldalfalvakolat, gépi', q: '742,8', u: 'm²', src: 'É-06 + É-09', st: 'm' },
  { mn: 'Tető', n: 'Hőtükrös tetőfólia a felső tetőn', q: '151,4', u: 'm²', src: 'É-02', st: 'm' },
  { mn: 'Tető', n: 'Függő ereszcsatorna', q: '61,20', u: 'm', src: 'É-13', st: 'm' },
  { mn: 'Tető', n: 'Hőszigetelt kémény, egy kürtő', q: '7,10', u: 'm', src: 'É-02', st: 'k' },
  { mn: 'Hőszigetelés', n: 'Homlokzati EPS 15 cm', q: '251,6', u: 'm²', src: 'É-13 + É-12', st: 's' },
];
const ST = { k: ['ok', 'Kiolvasva'], m: ['ok', 'Mérve'], s: ['warn', 'Ellenőrizd'] };

// összevetés egy tervezői költségvetéssel: az összesítő a valós eredmény, a sorok számai módosítva
const CMP = [
  { n: 'Nyílásáthidaló 1,00 m', u: 'db', d: '7', p: '7', e: '0%', ok: 1 },
  { n: 'Függő ereszcsatorna', u: 'm', d: '61,52', p: '61,20', e: '−0,5%', ok: 1 },
  { n: 'Hőtükrös tetőfólia', u: 'm²', d: '149,2', p: '151,4', e: '+1,5%', ok: 1 },
  { n: 'Kémény', u: 'm', d: '7,10', p: '7,10', e: '0%', ok: 1 },
  { n: 'Lábazatburkolat a garázsban', u: 'm', d: '25,50', p: '24,90', e: '−2,4%', ok: 1 },
  { n: 'Belső oldalfalvakolat', u: 'm²', d: '786,0', p: '742,8', e: '−5,5%', ok: 0, why: 'a nyílások levonása: mérési szabály kérdése' },
];

/* =====================================================================
   A tervlap: egy földszinti falazási alaprajz, egyszerűsítve.
   Minden cég ugyanezt látja. Méretek méterben, a lap koordinátái px-ben.
   ===================================================================== */
const MPX = 40, OX = 120, OY = 96;
const X = m => OX + m * MPX, Y = m => OY + m * MPX;
const ROOMS = [
  { id: 'nappali', x: 0, y: 4.7, w: 8.6, h: 5.3, t: 'Nappali–étkező', a: '45,58' },
  { id: 'konyha', x: 8.7, y: 5.7, w: 4.3, h: 4.3, t: 'Konyha', a: '18,49' },
  { id: 'garazs', x: 0, y: 0, w: 5.9, h: 4.6, t: 'Garázs', a: '27,14' },
  { id: 'szelfogo', x: 6.0, y: 0, w: 2.6, h: 2.4, t: 'Szélfogó', a: '6,24' },
  { id: 'kamra', x: 6.0, y: 2.5, w: 2.6, h: 2.1, t: 'Kamra', a: '5,46' },
  { id: 'kozl', x: 8.7, y: 0, w: 1.7, h: 5.6, t: 'Közl.', a: '9,52' },
  { id: 'furdo', x: 10.5, y: 0, w: 2.5, h: 2.4, t: 'Fürdő', a: '6,00' },
  { id: 'haztartasi', x: 10.5, y: 2.5, w: 2.5, h: 3.1, t: 'Háztartási', a: '7,75' },
];
const VB = {
  full: [0, 0, 900, 640],
  nappali: [40, 250, 450, 320],
  title: [668, 452, 228, 162],
  kandallo: [70, 400, 200, 142],
  garazs: [70, 50, 330, 235],
};
const fmt = v => v < 1 ? String(Math.round(v * 100)) : v.toFixed(2).replace('.', ',');

function planSVG(o = {}) {
  const p = o.id || 'pl';
  const vb = (VB[o.vb] || VB.full).join(' ');
  const wall = `url(#${p}-h)`;
  let s = `<svg class="pl" viewBox="${vb}" preserveAspectRatio="xMidYMid meet" role="img" aria-label="É-06 Földszinti falazási alaprajz">
  <defs><pattern id="${p}-h" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="5" height="5" fill="#fde6d2"/><line x1="0" y1="0" x2="0" y2="5" stroke="#e9762b" stroke-width="1.3"/></pattern></defs>
  <rect x="0" y="0" width="900" height="640" fill="#fff"/>
  <rect x="10" y="10" width="880" height="620" fill="none" stroke="#222" stroke-width="1.2"/>`;
  // falak: a teljes alaprajz sraffozva, rá a helyiségek fehéren
  s += `<rect x="${X(-.3)}" y="${Y(-.3)}" width="${13.6 * MPX}" height="${10.6 * MPX}" fill="${wall}" stroke="#c55a17" stroke-width="1"/>`;
  for (const r of ROOMS) s += `<rect x="${X(r.x)}" y="${Y(r.y)}" width="${r.w * MPX}" height="${r.h * MPX}" fill="#fff" stroke="#c55a17" stroke-width=".8"/>`;
  // kiemelések (helyiség-villanás)
  for (const r of ROOMS) s += `<rect class="rf" id="${p}-rf-${r.id}" x="${X(r.x)}" y="${Y(r.y)}" width="${r.w * MPX}" height="${r.h * MPX}"/>`;
  // ablakok (külső fal)
  const winH = (x1, x2, yw) => `<rect x="${X(x1)}" y="${Y(yw)}" width="${(x2 - x1) * MPX}" height="${.3 * MPX}" fill="#fff" stroke="#333" stroke-width=".7"/><line x1="${X(x1)}" y1="${Y(yw + .15)}" x2="${X(x2)}" y2="${Y(yw + .15)}" stroke="#333" stroke-width=".7"/>`;
  const winV = (xw, y1, y2) => `<rect x="${X(xw)}" y="${Y(y1)}" width="${.3 * MPX}" height="${(y2 - y1) * MPX}" fill="#fff" stroke="#333" stroke-width=".7"/><line x1="${X(xw + .15)}" y1="${Y(y1)}" x2="${X(xw + .15)}" y2="${Y(y2)}" stroke="#333" stroke-width=".7"/>`;
  s += winH(1.0, 4.0, 10) + winH(5.0, 7.6, 10) + winH(9.6, 11.6, 10) + winV(-.3, 6.0, 8.4) + winV(13, 6.6, 8.2) + winV(13, .8, 1.6) + winH(11.2, 12.4, -.3);
  // garázskapu (szaggatott)
  s += `<rect x="${X(.8)}" y="${Y(-.3)}" width="${4.2 * MPX}" height="${.3 * MPX}" fill="#fff"/><line x1="${X(.8)}" y1="${Y(-.15)}" x2="${X(5)}" y2="${Y(-.15)}" stroke="#333" stroke-width=".8" stroke-dasharray="5 3"/>`;
  // ajtók: nyílás + szárny + ív
  const doorV = (x1, x2, y1, y2, toRight) => {
    const w = (y2 - y1) * MPX, hx = toRight ? X(x2) : X(x1), dir = toRight ? 1 : -1;
    return `<rect x="${X(x1)}" y="${Y(y1)}" width="${(x2 - x1) * MPX}" height="${w}" fill="#fff"/><line x1="${hx}" y1="${Y(y1)}" x2="${hx + dir * w}" y2="${Y(y1)}" stroke="#333" stroke-width=".8"/><path d="M${hx + dir * w} ${Y(y1)} A${w} ${w} 0 0 ${toRight ? 1 : 0} ${hx} ${Y(y2)}" fill="none" stroke="#333" stroke-width=".6"/>`;
  };
  const doorH = (x1, x2, y1, y2, down) => {
    const w = (x2 - x1) * MPX, hy = down ? Y(y2) : Y(y1), dir = down ? 1 : -1;
    return `<rect x="${X(x1)}" y="${Y(y1)}" width="${w}" height="${(y2 - y1) * MPX}" fill="#fff"/><line x1="${X(x1)}" y1="${hy}" x2="${X(x1)}" y2="${hy + dir * w}" stroke="#333" stroke-width=".8"/><path d="M${X(x1)} ${hy + dir * w} A${w} ${w} 0 0 ${down ? 0 : 1} ${X(x2)} ${hy}" fill="none" stroke="#333" stroke-width=".6"/>`;
  };
  s += doorH(6.7, 7.7, -.3, 0, true);                                    // bejárat
  s += doorV(8.6, 8.7, .8, 1.7, true) + doorV(8.6, 8.7, 4.75, 5.55, false); // szélfogó→közl, közl→nappali
  s += doorV(10.4, 10.5, .7, 1.45, true) + doorV(10.4, 10.5, 3.4, 4.15, true);
  s += doorH(8.9, 9.8, 5.6, 5.7, true) + doorH(6.4, 7.15, 2.4, 2.5, true) + doorV(5.9, 6.0, 3.3, 4.2, false);
  // lépcső a közlekedőben
  for (let i = 0; i < 9; i++) s += `<line x1="${X(8.8)}" y1="${Y(2.2 + i * .28)}" x2="${X(10.3)}" y2="${Y(2.2 + i * .28)}" stroke="#666" stroke-width=".5"/>`;
  // kandalló a nappaliban
  s += `<rect x="${X(.35)}" y="${Y(8.85)}" width="${MPX}" height="${MPX}" fill="#e6e6e6" stroke="#333" stroke-width=".8"/><circle cx="${X(.85)}" cy="${Y(9.35)}" r="9" fill="none" stroke="#333" stroke-width=".8"/>`;
  s += `<circle class="ring" id="${p}-kand" cx="${X(.85)}" cy="${Y(9.35)}" r="34"/>`;
  // ajtójelek
  const tag = (x, y, t) => `<text x="${x}" y="${y}" class="pt-s" text-anchor="middle">${t}</text>`;
  s += tag(X(7.2), Y(.55), '100/210') + tag(X(8.15), Y(5.15), '90/210') + tag(X(9.35), Y(6.05), '90/210') + tag(X(2.5), Y(10.75), '300/150') + tag(X(6.3), Y(10.75), '260/150');
  // helyiségnevek
  for (const r of ROOMS) {
    const cx = X(r.x + r.w / 2), cy = Y(r.y + r.h / 2) + (r.id === 'kozl' ? -40 : 0);
    s += `<text x="${cx}" y="${cy - 2}" class="pt-r" text-anchor="middle">${r.t}</text><text x="${cx}" y="${cy + 11}" class="pt-a" text-anchor="middle">A= ${r.a} m²</text>`;
  }
  // méretláncok
  const tick = (x, y) => `<line x1="${x - 4}" y1="${y + 4}" x2="${x + 4}" y2="${y - 4}" stroke="#222" stroke-width="1"/>`;
  const chainH = (pts, y, ids = {}) => {
    let c = `<line x1="${X(pts[0]) - 6}" y1="${y}" x2="${X(pts[pts.length - 1]) + 6}" y2="${y}" stroke="#222" stroke-width=".6"/>`;
    pts.forEach((v, i) => {
      c += tick(X(v), y) + `<line x1="${X(v)}" y1="${y - 6}" x2="${X(v)}" y2="${y + 6}" stroke="#999" stroke-width=".4"/>`;
      if (i) { const m = (X(v) + X(pts[i - 1])) / 2, id = ids[i]; c += `${id ? `<rect class="dhl" id="${p}-${id}-b" x="${m - 19}" y="${y - 15}" width="38" height="13" rx="2"/>` : ''}<text x="${m}" y="${y - 4}" class="pt-d${id ? ' dv' : ''}"${id ? ` id="${p}-${id}"` : ''} text-anchor="middle">${fmt(v - pts[i - 1])}</text>`; }
    });
    return c;
  };
  const chainV = (pts, x, ids = {}) => {
    let c = `<line x1="${x}" y1="${Y(pts[0]) - 6}" x2="${x}" y2="${Y(pts[pts.length - 1]) + 6}" stroke="#222" stroke-width=".6"/>`;
    pts.forEach((v, i) => {
      c += tick(x, Y(v)) + `<line x1="${x - 6}" y1="${Y(v)}" x2="${x + 6}" y2="${Y(v)}" stroke="#999" stroke-width=".4"/>`;
      if (i) { const m = (Y(v) + Y(pts[i - 1])) / 2, id = ids[i]; c += `${id ? `<rect class="dhl" id="${p}-${id}-b" x="${x - 17}" y="${m - 19}" width="13" height="38" rx="2"/>` : ''}<text x="${x - 5}" y="${m}" class="pt-d${id ? ' dv' : ''}"${id ? ` id="${p}-${id}"` : ''} text-anchor="middle" transform="rotate(-90 ${x - 5} ${m})">${fmt(v - pts[i - 1])}</text>`; }
    });
    return c;
  };
  s += chainH([-.3, 0, 5.9, 6.0, 8.6, 8.7, 10.4, 10.5, 13.0, 13.3], Y(-.3) - 24) + chainH([-.3, 13.3], Y(-.3) - 46);
  s += chainH([-.3, 0, 8.6, 8.7, 13.0, 13.3], Y(10.3) + 28, { 2: 'd860' }) + chainH([-.3, 13.3], Y(10.3) + 50);
  s += chainV([-.3, 0, 4.6, 4.7, 10.0, 10.3], X(-.3) - 24, { 4: 'd530' }) + chainV([-.3, 10.3], X(-.3) - 46);
  // a nappali kiemelése
  s += `<rect class="hlr" id="${p}-hl-nappali" x="${X(0)}" y="${Y(4.7)}" width="${8.6 * MPX}" height="${5.3 * MPX}"/>`;
  // északjel
  s += `<g transform="translate(830 70)"><circle r="18" fill="none" stroke="#222" stroke-width=".8"/><path d="M0 -16 L6 8 L0 3 L-6 8z" fill="#222"/><text y="-22" class="pt-s" text-anchor="middle">É</text></g>`;
  // megjegyzés
  s += `<text x="690" y="150" class="pt-n">MEGJEGYZÉS:</text><text x="690" y="166" class="pt-s" text-anchor="start">- A falszerkezetek hőszigetelés nélkül</text><text x="690" y="178" class="pt-s" text-anchor="start">  vannak beméretezve.</text><text x="690" y="194" class="pt-s" text-anchor="start">- Belmagasság: 2,76 m (lásd É-09).</text>`;
  // szövegmező
  const tb = 'stroke="#222" stroke-width=".8"';
  s += `<g class="tb"><rect x="680" y="462" width="204" height="160" fill="#fff" ${tb}/>
    <text x="782" y="478" class="pt-s" text-anchor="middle">zártsorú, földszint + emeletes családi ház</text>
    <line x1="680" y1="486" x2="884" y2="486" ${tb}/><text x="686" y="498" class="pt-k">Építési hely:</text><rect x="740" y="491" width="136" height="9" fill="#d9d9d9"/>
    <line x1="680" y1="506" x2="884" y2="506" ${tb}/><text x="686" y="518" class="pt-k">Építész:</text><rect x="726" y="511" width="70" height="9" fill="#d9d9d9"/><text x="800" y="518" class="pt-k">Építtető:</text><rect x="838" y="511" width="40" height="9" fill="#d9d9d9"/>
    <line x1="680" y1="528" x2="884" y2="528" ${tb}/><text x="686" y="542" class="pt-k">Terv:</text><text x="716" y="542" class="pt-s" text-anchor="start">Minta családi ház</text>
    <line x1="680" y1="552" x2="884" y2="552" ${tb}/><line x1="830" y1="552" x2="830" y2="622" ${tb}/>
    <text x="755" y="578" class="pt-t" text-anchor="middle">Földszinti falazási</text><text x="755" y="593" class="pt-t" text-anchor="middle">alaprajz</text><text x="755" y="611" class="pt-s" text-anchor="middle">M1:100</text>
    <text x="857" y="594" class="pt-big" text-anchor="middle">É-06</text></g>
    <rect class="ring sq" id="${p}-tb" x="674" y="456" width="216" height="172" rx="6"/>`;
  return s + '</svg>';
}
function zoomTo(svg, name, ms = 1200) {
  if (!svg) return;
  const b = VB[name], vb = svg.viewBox.baseVal, a = [vb.x, vb.y, vb.width, vb.height];
  if (SHOT || ms === 0) { svg.setAttribute('viewBox', b.join(' ')); return; }
  const t0 = performance.now();
  const step = now => {
    let k = Math.min(1, (now - t0) / ms);
    k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
    svg.setAttribute('viewBox', a.map((v, i) => (v + (b[i] - v) * k).toFixed(1)).join(' '));
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/* =====================================================================
   Segédek
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const SHOT = params.has('shot');
if (SHOT) document.body.classList.add('shot');
if (V4) document.body.classList.add('v4');

// arculat
if (FIRM) {
  if (FIRM.color) document.documentElement.style.setProperty('--accent', FIRM.color);
  $('#bsub').textContent = FIRM.name;
  if (FIRM.logo) { const m = $('#bmark'); m.innerHTML = `<img src="${FIRM.logo}" alt="">`; m.classList.add('logo'); }
  document.title = `Tervolvasó: bemutató, ${FIRM.name}`;
}
// új arculat (v2): a cég színe uralja a keretet, nagy logó, nyitókép
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
function inkFor(hex) { // olvasható szövegszín egy háttérszínre
  const h = hex.replace('#', ''), n = h.length === 3 ? h.split('').map(c => c + c).join('') : h;
  const L = [0, 2, 4].map(i => parseInt(n.substr(i, 2), 16) / 255).map(v => v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4));
  return (0.2126 * L[0] + 0.7152 * L[1] + 0.0722 * L[2]) > 0.4 ? '#1d2130' : '#ffffff';
}
// időzítés tömörítése (v3): a jelenet eseményei arányosan gyorsabban jönnek
const tscale = (k, ev) => k === 1 ? ev : ev.map(([ms, f]) => [Math.round(ms * k), f]);
// számláló, ami felpörög a végértékig
function countUp(el, to, ms = 1500) {
  if (!el) return;
  const nf = v => v.toLocaleString('hu-HU');
  if (SHOT) { el.textContent = nf(to); return; }
  const t0 = performance.now();
  const step = now => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = nf(Math.round(to * e)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
const LOGO_TILE = (cls = '') => FIRM && FIRM.logo ? `<div class="ltile ${cls}"><img src="${FIRM.logo}" alt="${esc(FIRM.name)}"></div>` : '';
if (V2) {
  const root = document.documentElement.style, c1 = FIRM.color || '#2563eb';
  const c2 = FIRM.color2 || `color-mix(in srgb, ${c1} 55%, #fff)`;
  root.setProperty('--brand', c1); root.setProperty('--on-brand', inkFor(c1));
  root.setProperty('--brand2', c2); root.setProperty('--on-brand2', FIRM.color2 ? inkFor(FIRM.color2) : '#1d2130');
  document.body.classList.add('v2'); if (V3) document.body.classList.add('v3');
  const meta = document.querySelector('meta[name="theme-color"]'); if (meta) meta.content = c1;
  const sb = $('.side-brand');
  sb.innerHTML = `${LOGO_TILE() || `<div class="ltile ltxt">${esc(FIRM.name)}</div>`}<div class="sb-t"><b>${esc(FIRM.name)}</b><span>Tervolvasó · bemutató</span></div>`;
  let tl = $('#toplogo');
  if (!tl) { tl = document.createElement('div'); tl.className = 'top-logo'; tl.id = 'toplogo'; $('.topbar').prepend(tl); }
  tl.innerHTML = LOGO_TILE('sm');
  if (FIRM.logo) { const ic = document.createElement('link'); ic.rel = 'icon'; ic.href = FIRM.logo; document.querySelectorAll('link[rel="icon"]').forEach(l => l.remove()); document.head.appendChild(ic); }
}
// a/az + cégnév, vagy „az Önök”: mondat elején nagy kezdőbetűvel (az: true = mássalhangzóval írt, de magánhangzóval ejtett név, pl. Mgeneral)
const who = (cap = false) => FIRM
  ? (cap ? 'A' : 'a') + ((FIRM.az || /^[aáeéiíoóöőuúüű]/i.test(FIRM.name)) ? 'z ' : ' ') + FIRM.name
  : (cap ? 'Az Önök' : 'az Önök');

const content = $('#content'), sceneEl = $('#scene'), cursor = $('#cursor'), scroller = $('#scroller');

function cursorTo(elm, dx = .5, dy = .5, instant = false) {
  if (!elm || !elm.offsetParent) return;
  const cr = content.getBoundingClientRect(), r = elm.getBoundingClientRect();
  const x = r.left - cr.left + r.width * dx, y = r.top - cr.top + r.height * dy;
  if (instant) cursor.style.transition = 'none';
  cursor.style.opacity = 1;
  cursor.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  if (instant) { cursor.offsetHeight; cursor.style.transition = ''; }
}
function cursorHide() { cursor.style.opacity = 0; }
function cursorXY(x, y, instant = false) {
  if (instant) cursor.style.transition = 'none';
  cursor.style.opacity = 1;
  cursor.style.transform = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
  if (instant) { cursor.offsetHeight; cursor.style.transition = ''; }
}
function dzPoint() {
  const cr = content.getBoundingClientRect(), r = $('#dz').getBoundingClientRect();
  return { x: r.left - cr.left + 34, y: r.top - cr.top + 30 };
}
function press(fn) {
  cursor.classList.add('press');
  setTimeout(() => cursor.classList.remove('press'), 240);
  fn && fn();
}
function follow(elm) {
  if (!elm) return;
  const sr = scroller.getBoundingClientRect(), r = elm.getBoundingClientRect();
  if (r.top < sr.top + 12 || r.bottom > sr.bottom - 12) {
    scroller.scrollTop += r.top - sr.top - Math.max(12, (sr.height - r.height) / 2);
  }
}
const on = e => e && e.classList.add('on');
const off = e => e && e.classList.remove('on');
// reflektor: minden más elsötétül, a kiemelt rész látszik
function spot(elm) {
  $$('.spot').forEach(e => e.classList.remove('spot'));
  if (elm) { elm.classList.add('spot'); follow(elm); }
}
// nagy főcím a képernyő fölött
const headEl = $('#headline');
function say(title, sub = '') {
  $('#ht').textContent = title; $('#hs').textContent = sub;
  headEl.classList.remove('in'); headEl.offsetHeight; headEl.classList.add('in');
}

/* =====================================================================
   Jelenetek. Mindegyik: html() és events(): [[ms, fn], ...]
   ===================================================================== */
const NAV = [
  { t: 'Tervlapok', cnt: '26' },
  { t: 'Mennyiségek', cnt: '230' },
  { t: 'Ellenőrizd', cnt: '2', warn: 1 },
  { t: 'Összevetés', cnt: '86' },
];
const SC = [];

/* ---------- 1. Tervcsomag ---------- */
const FILES = [
  ['PDF', 'É-02 Helyszínrajz, tetőfelülnézet.pdf', '0,9 MB'], ['PDF', 'É-05 Földszinti alaprajz.pdf', '1,2 MB'],
  ['PDF', 'É-06 Földszinti falazási alaprajz.pdf', '1,1 MB'], ['PDF', 'É-07 Emeleti alaprajz.pdf', '1,0 MB'],
  ['PDF', 'É-09 Metszetek.pdf', '1,4 MB'], ['PDF', 'É-12 Rétegrendek.pdf', '0,6 MB'], ['PDF', 'É-13 Homlokzatok.pdf', '1,8 MB'],
  ['PDF', 'S-01 … S-06 Statika.pdf', '3,1 MB'], ['XLSX', 'Tétellista.xlsx', '64 KB'],
];
SC.push({
  name: 'Tervcsomag', nav: 0, dur: V3 ? 14500 : 10000,
  html: () => `
  <div class="grid g2">
    <div class="card sp" id="c-in"><div class="card-h"><h3>Tervcsomag</h3><span class="chip grey" id="fchip">Várakozik</span></div>
      <div class="card-b"><div class="dz" id="dz"><div class="dz-t">Húzza ide a tervcsomagot</div>
        <div class="folder" id="folder"><svg width="34" height="28" viewBox="0 0 34 28"><path d="M2 5a3 3 0 0 1 3-3h8l3 4h13a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z" fill="#e8b94c" stroke="#b78a1d" stroke-width="1.5"/></svg><span>Minta családi ház, tervek</span></div>
        <div class="files">${FILES.map(([k, n, s]) => `<div class="file"><span class="ficon ${k === 'PDF' ? 'fp' : 'fx'}">${k}</span>${n}<span class="fsize">${s}</span></div>`).join('')}</div>
      </div></div></div>
    <div class="card sp" id="c-rec"><div class="card-h"><h3>Felismert lapok</h3><span class="chip grey" id="rchip">Átnézés előtt</span></div>
      <div class="card-b">
        <div class="rec rv"><span class="chip">Építészet</span><div><b>14 tervlap</b><span class="d">alaprajzok, falazási tervek, metszetek, homlokzatok</span></div><div class="thumb">${planSVG({ id: 'th' })}</div></div>
        <div class="rec rv"><span class="chip">Rétegrendek</span><div><b>É-12</b><span class="d">fal-, padló- és tetőrétegrendek, vastagságokkal</span></div></div>
        <div class="rec rv"><span class="chip">Statika</span><div><b>6 tervlap</b><span class="d">alapozás, vasalási kimutatások</span></div></div>
        <div class="rec rv"><span class="chip">Tétellista</span><div><b>Tétellista.xlsx</b><span class="d">230 tétel, ${who()} saját bontásában${MINTA}</span></div></div>
        <div class="prog"><i id="prog"></i></div>
        ${V3 || V4 ? `<div class="race rv sp" id="race">
          <div><b data-to="26">0</b><span>tervlap átnézve</span></div>
          <div><b data-to="230">0</b><span>tétel a listájukon</span></div>
          <div class="ok"><b data-to="140">0</b><span>tételhez mennyiség, a tervekből</span></div>
          <div class="w"><b data-to="2">0</b><span>dolog, amire szól</span></div></div>` : ''}
      </div></div>
  </div>`,
  events: () => {
    const f = $$('.file'), r = $$('.rec');
    return [
      [0, () => { say('Behúzzák a teljes tervcsomagot', `A tervek PDF-ben, mellé ${who()} saját tétellistája Excelben.`); const d = dzPoint(); cursorXY(d.x + 220, d.y - 140, true); }],
      [500, () => { on($('#folder')); $('#dz').classList.add('has'); const d = dzPoint(); cursorXY(d.x, d.y); }],
      [1400, () => { $('#fchip').textContent = 'Feltöltve'; $('#fchip').className = 'chip ok'; }],
      [1600, () => cursorHide()],
      ...f.map((x, i) => [1700 + i * 170, () => on(x)]),
      [4000, () => { say('A program szétválogatja a lapokat', 'Tudja, melyik az alaprajz, a metszet, a statika, és mit lehet leolvasni róluk.'); spot($('#c-rec')); $('#rchip').textContent = 'Átnézi'; $('#rchip').className = 'chip warn'; $('#prog').style.width = '100%'; }],
      [4400, () => on(r[0])], [5300, () => on(r[1])], [6200, () => on(r[2])], [7100, () => on(r[3])],
      [8000, () => { $('#rchip').textContent = 'Felismerve'; $('#rchip').className = 'chip ok'; setProj(); }],
      ...(V3 ? [
        [8600, () => { say('Végigmegy a teljes tervcsomagon', 'Minden tételhez megkeresi a lapot, ahonnan a mennyiség kiolvasható.'); const r = $('#race'); on(r); spot(r); $$('#race b').forEach((b, i) => setTimeout(() => countUp(b, +b.dataset.to, 1400), SHOT ? 0 : i * 250)); }],
        [11300, () => say('140 tételhez saját mennyiség, a tervekből', 'De honnan tudja a számokat? Nézzük meg egyetlen soron.')],
      ] : []),
    ];
  },
});

/* ---------- 2. Egy tétel útja ---------- */
SC.push({
  name: 'Egy tétel útja', nav: 1, dur: V3 ? 21500 : 26000,
  html: () => `
  <div class="card irow sp" id="irow">
    <div class="irow-l"><span class="irow-k">${who(true)} tétellistája${MINTA} · Vakolás</span><b>Belső oldalfalvakolat, gépi</b></div>
    <div class="irow-q"><span class="qbox" id="iq">?</span><span class="u">m²</span></div>
    <div class="irow-s" id="isrc"><span class="muted">Forrás: még nincs</span></div>
  </div>
  <div class="g-tl">
    <div class="card sheet sp" id="sheet"><div class="card-h"><h3 id="sh-t">Tervlap</h3><span class="chip grey" id="sh-c">keresi</span></div><div class="planwrap" id="mplan">${planSVG({ id: 'mp' })}</div></div>
    <div class="card calc" id="calc"><div class="card-h"><h3>Így számolja</h3><span class="chip grey">kerület × belmagasság</span></div>
      <div class="crows">
        <div class="crow2 rv sp" id="cr1"><b>Nappali–étkező</b><span>(8,60 + 5,30) × 2 = 27,80 m</span><span>× 2,76 m</span><em>76,7 m²</em></div>
        <div class="crow2 rv" id="cr2"><b>Konyha</b><span>(4,30 + 4,30) × 2 = 17,20 m</span><span>× 2,76 m</span><em>47,5 m²</em></div>
        <div class="crow2 rv" id="cr3"><b>Garázs</b><span>(5,90 + 4,60) × 2 = 21,00 m</span><span>× 2,76 m</span><em>58,0 m²</em></div>
        <div class="crow2 rv more" id="cr4">… és még 19 helyiség, két szinten</div>
      </div>
      <div class="csum sp" id="csum">
        <div class="rv" id="cs1"><span>Falfelület összesen</span><b>844,2 m²</b></div>
        <div class="rv" id="cs2"><span>Ajtók, ablakok levonva</span><b>−101,4 m²</b></div>
        <div class="rv tot" id="cs3"><span>Belső oldalfalvakolat</span><b>742,8 m²</b></div>
      </div>
      <p class="rule rv" id="rule">Belmagasság: 2,76 m, az É-09 metszetről. A 0,5 m²-nél nagyobb nyílások levonva: ${who()} mérési szabálya szerint állítható.</p>
    </div>
  </div>`,
  events: () => {
    const svg = $('#mplan svg'), P = id => $('#mp-' + id);
    const order = ['konyha', 'garazs', 'szelfogo', 'kamra', 'kozl', 'furdo', 'haztartasi', 'nappali'];
    return tscale(V3 ? .82 : 1, [
      [0, () => { say('Vegyünk egy sort a tétellistájukból', 'Belső oldalfalvakolat. A mennyiség üres: ezt kell kiszámolni a tervekből.'); spot($('#irow')); }],
      [3800, () => { say('Megkeresi a tervlapot, ahol a falak méretezve vannak', 'É-06 Földszinti falazási alaprajz, a tervező szövegmezőjével.'); spot($('#sheet')); $('#sh-t').textContent = 'É-06 Földszinti falazási alaprajz'; $('#sh-c').textContent = 'megtalálta'; $('#sh-c').className = 'chip ok'; }],
      [5000, () => on(P('tb'))],
      [7600, () => { off(P('tb')); say('Leolvassa a helyiség méreteit a rajzról', 'Nappali–étkező: 8,60 m × 5,30 m, a méretláncokról.'); zoomTo(svg, 'nappali'); }],
      [8900, () => { on(P('hl-nappali')); }],
      [9600, () => { on(P('d860')); on(P('d860-b')); }],
      [10300, () => { on(P('d530')); on(P('d530-b')); }],
      [12000, () => { say('Kiszámolja a falfelületet', 'A fal hossza körben × belmagasság. A belmagasság az É-09 metszetről jön.'); on($('#cr1')); spot($('#cr1')); }],
      [15200, () => { say('Így végigmegy minden helyiségen', '22 helyiség, két szinten: ugyanaz a szabály, rajzról mérve.'); spot($('#calc')); zoomTo(svg, 'full'); off(P('hl-nappali')); [P('d860'), P('d860-b'), P('d530'), P('d530-b')].forEach(off); }],
      ...order.map((id, i) => [15800 + i * 260, () => { on(P('rf-' + id)); }]),
      [16300, () => on($('#cr2'))], [16900, () => on($('#cr3'))], [17500, () => on($('#cr4'))],
      [18200, () => order.forEach(id => off(P('rf-' + id)))],
      [18600, () => { say('Levonja az ajtókat és ablakokat', 'A cég saját mérési szabálya szerint.'); spot($('#csum')); on($('#cs1')); }],
      [19500, () => on($('#cs2'))], [20400, () => { on($('#cs3')); on($('#rule')); }],
      [22000, () => {
        say('A szám beíródik a sorba, a forrással együtt', '742,8 m², É-06 + É-09. Bármikor visszanézhető, honnan jött.');
        $('#iq').textContent = '742,8'; $('#iq').classList.add('set');
        $('#isrc').innerHTML = '<span class="src">É-06 falazási alaprajz</span><span class="src">É-09 metszet</span><span class="chip ok">Mérve</span>';
        spot($('#irow'));
      }],
    ]);
  },
});

/* ---------- 3. Mind a 230 tétel ---------- */
function lineRow(l, i) {
  const [c, t] = ST[l.st];
  return `<tr class="bl-r" id="${l.id || 'r' + i}"><td class="bl-n"><span class="mn">${l.mn}</span>${l.n}</td>
    <td class="bl-q"><span class="qv">${l.q}</span> <span class="u">${l.u}</span></td>
    <td class="bl-s"><span class="src">${l.src}</span></td>
    <td class="bl-c"><span class="chip ${c}">${t}</span></td></tr>`;
}
SC.push({
  name: 'Mind a 230 tétel', nav: 1, dur: 17000,
  html: () => `
  <div class="view-head"><div><h2>Mennyiségek</h2><p>${who(true)} tétellistáján, a saját sorrendjében.</p></div>
    <div class="vh-r"><span class="chip ok" id="cnt">0 / 230 tétel</span><button class="btn btn-primary sp" id="bxl2" tabindex="-1">Költségvetés letöltése (Excel)</button></div></div>
  <div class="g-list">
    <div class="card"><table class="bl"><thead><tr><th>Tétel</th><th class="r">Mennyiség</th><th>Forrás</th><th></th></tr></thead>
      <tbody>${LINES.map(lineRow).join('')}</tbody></table>
      <div class="bl-more muted">… és még 220 tétel</div></div>
    <div class="card det sp" id="det">
      <div class="det-empty" id="dempty">Kattintson egy sorra: itt látszik, honnan jön a szám.</div>
      <div class="det-b" id="detb">
        <div class="det-k"><span class="chip ok">Kiolvasva</span><span class="muted">Beton · S-03 vasalási kimutatás</span></div>
        <h3>Betonacél B500B, Ø12</h3>
        <div class="det-q"><span>Mennyiség a tervlapokból</span><b>1 284 kg</b><span>Ennyire biztos: <strong>98%</strong></span></div>
        <p class="det-w"><b>Honnan jön:</b> az S-03 lap vasalási kimutatásának összesítő sora, Ø12: 1 284 kg. Nem mérés: a statikus írta ki, a program leolvasta.</p>
        <div class="det-src"><span class="src">S-03 Vasalási kimutatás</span><span class="src">S-01 Alapozási terv</span></div>
        <div class="det-a"><button class="btn btn-primary" id="dok" tabindex="-1">Jóváhagyom (1 284)</button><button class="btn" tabindex="-1">Saját szám</button></div>
        <div class="det-st" id="dst">Még nincs jóváhagyva.</div>
      </div>
    </div>
  </div>
  <div class="toast" id="toast"><span class="ficon fx">XLSX</span><div><b>Árazatlan költségvetés.xlsx</b><span>230 tétel, ${who()} sorrendjében · az egységárak oszlopa üres</span></div></div>`,
  events: () => {
    const rows = $$('.bl-r'), N = [23, 46, 69, 92, 115, 138, 161, 184, 207, 230];
    return [
      [0, () => say('Ugyanígy végigmegy mind a 230 soron', `${who(true)} tétellistáján, a saját sorrendjükben, a saját megnevezéseikkel.`)],
      ...rows.map((r, i) => [500 + i * 260, () => { r.classList.add('on'); $('#cnt').textContent = N[i] + ' / 230 tétel'; }]),
      [4600, () => { say('Minden számnál ott, honnan jön', 'Melyik tervlapról, milyen képlettel, és mennyire biztos.'); cursorTo($('#l-vas .bl-n'), .4, .6); }],
      [5700, () => press(() => { $('#l-vas').classList.add('sel'); $('#dempty').style.display = 'none'; on($('#detb')); spot($('#det')); })],
      [9200, () => { say('A végső szó a kollégáé', 'Jóváhagyja a program számát, vagy beírja a sajátját.'); cursorTo($('#dok')); }],
      [10400, () => press(() => { $('#dok').classList.add('done'); $('#dok').textContent = '✓ Jóváhagyva'; $('#dst').textContent = 'Jóváhagyva: 1 284 kg.'; })],
      [12300, () => { say('Egy kattintás, és kész az árazatlan költségvetés', 'Excelben, a saját tételeikkel. Az egységárakat a kolléga írja be.'); spot($('#bxl2')); cursorTo($('#bxl2')); }],
      [13500, () => press(() => { spot(null); on($('#toast')); })],
      [15500, () => cursorHide()],
    ];
  },
});

/* ---------- 4. Ellenőrizd ---------- */
SC.push({
  name: 'Ellenőrizd', nav: 2, dur: 13000,
  html: () => `
  <div class="hcards">
    <div class="card hcard rv sp" id="h1"><div class="hc-top"><span class="pb">Kimaradt</span><h3>Kandalló: a tervekben szerepel, a tétellistában nincs sora</h3></div>
      <div class="hc-g"><div>
        <blockquote><span class="mono">É-06 Falazási alaprajz: kandalló a nappaliban</span><br><span class="mono">S-01 Alapozási terv: „Kandalló alap 1,20 × 1,95 m”</span><br><span class="mono">G-01 Szellőzés: égési levegő a kandallóhoz</span></blockquote>
        <div class="srcline">Forrás: É-06, S-01, G-01 · három lapon, egymástól függetlenül</div>
        <div class="hc-act"><button class="btn btn-sm" data-act="ok" tabindex="-1">Felveszem a tételt</button><button class="btn btn-sm" data-act="no" tabindex="-1">Nem kell</button></div>
      </div><div class="mini planwrap" id="kplan">${planSVG({ id: 'kp', vb: 'kandallo' })}</div></div></div>
    <div class="card hcard rv sp" id="h2"><div class="hc-top"><span class="pb m">Ellentmondás</span><h3>Padló alatti feltöltés: homok vagy kavics?</h3></div>
      <blockquote><span class="mono">É-12, lakás padlója: „15 cm tömörített kavicságy”</span><br><span class="mono">É-12, garázs padlója: „15 cm tömörített homokágy”</span><br><span class="mono">Statikai leírás: „bányahomok, homokos kavics kiegyenlítő réteg”</span></blockquote>
      <div class="srcline">A tömörítés összesen biztos: 41,2 m³. A homok és a kavics tétele nyitva marad, amíg el nem dől.</div>
      <div class="hc-act"><button class="btn btn-sm" data-act="ok" tabindex="-1">Kérdés a tervezőnek</button><button class="btn btn-sm" data-act="no" tabindex="-1">Kavics marad</button></div></div>
  </div>`,
  events: () => {
    const h1 = $('#h1'), h2 = $('#h2');
    return [
      [0, () => { V3 ? say('Amit fáradtan könnyű átnézni, arra szól', 'A kandalló három tervlapon szerepel. A tétellistában nincs sora.') : say('Szól, ha valami kimaradt', 'A kandalló három tervlapon szerepel, a tétellistában nincs sora.'); on(h1); spot(h1); }],
      [1200, () => on($('#kp-kand'))],
      [3800, () => cursorTo($('[data-act="ok"]', h1))],
      [4900, () => press(() => h1.classList.add('is-ok'))],
      [6400, () => { say('…és ha a tervlapok ellentmondanak egymásnak', 'Homok vagy kavics? Még az árazás előtt kiderül, nem a helyszínen.'); on(h2); spot(h2); }],
      [9300, () => cursorTo($('[data-act="ok"]', h2))],
      [10400, () => press(() => h2.classList.add('is-ok'))],
      [11600, () => cursorHide()],
    ];
  },
});

/* ---------- 5. Összevetés ---------- */
SC.push({
  name: 'Összevetés', nav: 3, dur: 12000,
  html: () => `
  <div class="grid g4 stats sp" id="stats">
    <div class="card stat rv" id="st1"><b>230</b><span>tétel a költségvetésben</span></div>
    <div class="card stat rv" id="st2"><b>140</b><span>tételhez saját mennyiség a tervekből</span></div>
    <div class="card stat rv ok" id="st3"><b>86</b><span>3%-on belül egyezik</span></div>
    <div class="card stat rv" id="st4"><b>114</b><span>10%-on belül</span></div>
  </div>
  <div class="card sp" id="cmpc"><table class="bl cmp"><thead><tr><th>Tétel</th><th class="r">Tervező</th><th class="r">Program</th><th class="r">Eltérés</th><th></th></tr></thead><tbody>
    ${CMP.map((c, i) => `<tr class="bl-r" id="c${i}"><td>${c.n}</td><td class="r">${c.d} ${c.u}</td><td class="r">${c.p} ${c.u}</td><td class="r">${c.e}</td>
      <td>${c.ok ? '<span class="chip ok">Egyezik</span>' : `<span class="chip warn">Eltér</span> <span class="why">${c.why}</span>`}</td></tr>`).join('')}
  </tbody></table></div>`,
  events: () => [
    [0, () => { say('Kipróbálva egy valós, épülő családi házon', 'A program csak a terveket látta, a tervező számait nem.'); spot($('#stats')); }],
    [400, () => on($('#st1'))], [1200, () => on($('#st2'))], [2000, () => on($('#st3'))], [2800, () => on($('#st4'))],
    [4600, () => { say('Tételesen összevetve a tervező költségvetésével', 'Ahol eltér, ott is látszik, miért.'); spot($('#cmpc')); }],
    ...CMP.map((_, i) => [5000 + i * 650, () => on($('#c' + i))]),
  ],
});

/* ---------- 6. Záró ---------- */
const ENDV3 = () => `
  <div class="card end end3 rv" id="end">${FIRM.logo ? LOGO_TILE('lg') : ''}
    <div class="end-for">Készült ${FIRM.contact ? esc(FIRM.contact) : esc(who())} részére</div>
    <h2>Próbálják ki a saját projektjükön. Ingyen.</h2>
    ${FIRM.note ? `<p class="end-note">${esc(FIRM.note)}</p>` : ''}
    <ol class="steps">
      <li class="rv"><i>1</i><div><b>Elküldik egy projekt anyagát</b><span>A tervlapokat PDF-ben, és ami még hozzá tartozik: műszaki leírás, szerződés, a saját tétellistájuk.</span></div></li>
      <li class="rv"><i>2</i><div><b>Lefuttatom a programon</b><span>A teljes csomagot, ugyanígy, ahogy a bemutatóban látták.</span></div></li>
      <li class="rv"><i>3</i><div><b>Megkapják Excelben</b><span>Az árazatlan költségvetést, a saját tétellistájuk sorrendjében, minden mennyiségnél a forrással.</span></div></li>
    </ol>
    <div class="end-cta"><a class="btn btn-primary" href="mailto:milan@landscale.net?subject=Tervolvasó: próba egy projekten">Küldök egy projektet</a><button class="btn" id="replay">Újranézem</button></div>
    <div class="contact">Landscale · Pirint Milán · <a href="mailto:milan@landscale.net">milan@landscale.net</a></div>
    <div class="more">
      <h4>Amit még tud</h4>
      <div class="more-g">
        <div class="mi rv"><b>A cég mérési szabályai</b><span>Nyíláslevonás, munkatér, csempemagasság: beállítás, nem kézi javítás.</span></div>
        <div class="mi rv"><b>DWG, ha van</b><span>Ha a tervező DWG-t is ad, abból is mér, és a kettőt összeveti.</span></div>
        <div class="mi rv"><b>Statika kilóra</b><span>A vasalási kimutatásokból átmérőnként, ellenőrzött összegekkel.</span></div>
        <div class="mi rv"><b>Minden szám visszakövethető</b><span>Lap, hely, képlet: a rajzon megmutatva.</span></div>
      </div>
    </div>
    <p class="fine">A program felmér és jelez, a kolléga ellenőriz és dönt. A bemutató adatai egy valós ház eredményei alapján, módosítva.</p></div>`;
SC.push({
  name: 'Záró kép', nav: -1, dur: 9000, last: true,
  html: () => V3 ? ENDV3() : `
  <div class="card end rv" id="end">${V2 && FIRM.logo ? LOGO_TILE('lg') : `<div class="mark">${FIRM && FIRM.logo ? `<img src="${FIRM.logo}" alt="">` : '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20V5h7.5a4.5 4.5 0 0 1 0 9H6"/></svg>'}</div>`}
    ${V2 ? `<div class="end-for">Készült ${esc(who())} részére</div>` : ''}
    <h2>Küldjenek egy tervcsomagot, lefuttatom.</h2>
    <p class="l">Egy már leárazott házukat érdemes: így tételesen összevethetik a program számait a sajátjukkal.</p>
    <div class="end-cta"><a class="btn btn-primary" href="mailto:milan@landscale.net?subject=Tervolvasó: próba egy tervcsomagon">Küldök egy tervcsomagot</a><button class="btn" id="replay">Újranézem</button></div>
    <div class="contact">Landscale · Pirint Milán · <a href="mailto:milan@landscale.net">milan@landscale.net</a></div>
    <div class="more">
      <h4>Amit még tud</h4>
      <div class="more-g">
        <div class="mi rv"><b>A cég mérési szabályai</b><span>Nyíláslevonás, munkatér, csempemagasság: beállítás, nem kézi javítás.</span></div>
        <div class="mi rv"><b>DWG, ha van</b><span>Ha a tervező DWG-t is ad, abból is mér, és a kettőt összeveti.</span></div>
        <div class="mi rv"><b>Statika kilóra</b><span>A vasalási kimutatásokból átmérőnként, ellenőrzött összegekkel.</span></div>
        <div class="mi rv"><b>Minden szám visszakövethető</b><span>Lap, hely, képlet: a rajzon megmutatva.</span></div>
      </div>
    </div>
    <p class="fine">A program felmér és jelez, a kolléga ellenőriz és dönt. A bemutató adatai egy valós ház eredményei alapján, módosítva.</p></div>`,
  events: () => {
    $('#replay').addEventListener('click', () => go(0));
    if (V3) return [[0, () => say('Próbálják ki a saját projektjükön', 'Ingyenes: elküldik az anyagot, lefuttatom, Excelben visszakapják.')], [300, () => on($('#end'))],
      ...$$('.steps li').map((m, i) => [900 + i * 600, () => on(m)]), [2900, () => { const h = $('.end3 h2'), sr = scroller.getBoundingClientRect(); scroller.scrollTop += h.getBoundingClientRect().top - sr.top - 12; }], ...$$('.mi').map((m, i) => [3000 + i * 300, () => on(m)])];
    return [[0, () => say('Próbálják ki a saját tervükön', 'Egy leárazott házuk tervcsomagja elég hozzá.')], [300, () => on($('#end'))], ...$$('.mi').map((m, i) => [1400 + i * 350, () => on(m)])];
  },
});

/* =====================================================================
   v4 sablon (új cégek és az általános link). A régi cégek jelenetei fent változatlanok.
   ===================================================================== */
// a kattintható tételek: minden szám a fenti tervrajzról kiszámolható (ROOMS, ajtók, ablakok), kivéve a vakolat összege
const TRY = [
  { n: 'Nyílásáthidaló 1,00 m, válaszfalban', q: '7', h: '7 db, mert 7 ajtónyílás van a rajzon', u: 'db', src: ['É-05', 'É-06'], vb: 'full',
    how: 'A válaszfalak ajtónyílásai a rajzon: 7 nyílás, mindegyikhez 1 áthidaló.',
    at: [[8.6, .8, .1, .9], [8.6, 4.75, .1, .8], [10.4, .7, .1, .75], [10.4, 3.4, .1, .75], [8.9, 5.6, .9, .1], [6.4, 2.4, .75, .1], [5.9, 3.3, .1, .9]], pad: .28 },
  { n: 'Padlóburkolat, nappali–étkező', q: '45,58', h: '45,58 m², mert ekkora a nappali–étkező', u: 'm²', src: ['É-06'], vb: 'nappali',
    how: '8,60 m × 5,30 m = 45,58 m², a méretláncokról.', at: [[0, 4.7, 8.6, 5.3]], dims: ['d860', 'd530'] },
  { n: 'Ablakpárkány, földszint', q: '13,60', h: '13,60 m, mert ennyi a 7 ablak együtt', u: 'm', src: ['É-06'], vb: 'full',
    how: 'A 7 ablak szélessége összeadva: 3,00 + 2,60 + 2,00 + 2,40 + 1,60 + 0,80 + 1,20 = 13,60 m.',
    at: [[1, 10, 3, .3], [5, 10, 2.6, .3], [9.6, 10, 2, .3], [-.3, 6, .3, 2.4], [13, 6.6, .3, 1.6], [13, .8, .3, .8], [11.2, -.3, 1.2, .3]], pad: .12 },
  { n: 'Ipari padló, garázs', q: '27,14', h: '27,14 m², mert ekkora a garázs', u: 'm²', src: ['É-06'], vb: 'garazs',
    how: '5,90 m × 4,60 m = 27,14 m².', at: [[0, 0, 5.9, 4.6]] },
  { n: 'Belső oldalfalvakolat, gépi', q: '742,8', h: '742,8 m², mert ennyi a falfelület nyílások nélkül', u: 'm²', src: ['É-06', 'É-09'], vb: 'full',
    how: '22 helyiség falfelülete 844,2 m², ebből 101,4 m² ajtó és ablak levonva. A rajzon a földszinti helyiségek.', at: ROOMS.map(r => [r.x, r.y, r.w, r.h]) },
];
const mail = (subject, body) => `mailto:milan@landscale.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

function tryPick(i, byUser) {
  const it = TRY[i], svg = $('#tplan svg');
  if (!it || !svg) return;
  $$('.try-r').forEach((r, k) => { r.classList.toggle('sel', k === i); r.setAttribute('aria-pressed', k === i); });
  $('#try-list').classList.add('used');
  const g = $('#try-hl'), pad = it.pad || 0;
  g.innerHTML = it.at.map(([x, y, w, h]) => `<rect x="${X(x - pad)}" y="${Y(y - pad)}" width="${(w + 2 * pad) * MPX}" height="${(h + 2 * pad) * MPX}" rx="${pad ? 5 : 0}"/>`).join('');
  ['d860', 'd530'].forEach(d => ['', '-b'].forEach(x => $(`#tp-${d}${x}`).classList.toggle('on', !!(it.dims && it.dims.includes(d)))));
  zoomTo(svg, it.vb, 600);
  $('#try-how').innerHTML = `<b>${it.n}: ${it.q} ${it.u}</b><span>${it.how}</span><div>${it.src.map(x => `<span class="src">${x}</span>`).join(' ')}</div>`;
  if (byUser) {
    playing = false; paintPlay();   // innentől a néző tempójában megy, a Tovább gombig
    $('#try-next').classList.add('on');
    say(it.h, 'Pirossal látja a rajzon. Kattintson egy másikra is, vagy menjen tovább.');
    track('demo_line_clicked', { line: it.n });
  }
  // telefonon a rajz a lista alatt van: odagörget, hogy a rajz és a magyarázat is látszódjon
  const pr = $('#try-plan').getBoundingClientRect(), sr = scroller.getBoundingClientRect();
  if (innerWidth <= 820) scroller.scrollTop += pr.top - sr.top - 8;
}

const LS_LOGO = 'logos/landscale.png';
const MAKER = `<div class="maker"><img src="${LS_LOGO}" alt="Landscale"><span>Készítette: <b>Pirint Milán</b><br>Landscale</span></div>`;

const ENDV4 = () => {
  const firm = FIRM ? FIRM.name : '', sign = [FIRM && FIRM.contact, firm].filter(Boolean).join('\n');
  const tag = firm ? `, ${firm}` : '';
  const call = mail(`Tervolvasó: 15 perces hívás${tag}`, `Üdvözlöm!\n\nÉrdekel a Tervolvasó, egy 15 perces hívás jó lenne.\n\nNekem ez az időpont jó: \nTelefonszámom: \n\n${sign}`);
  const proj = mail(`Tervolvasó: próba egy projekten${tag}`, `Üdvözlöm!\n\nMellékelem egy projektünk terveit a próbához.\n\n${sign}`);
  return `
  <div class="card end end3 end4 rv" id="end">${FIRM && FIRM.logo ? LOGO_TILE('lg') : ''}
    ${FIRM ? `<div class="end-for">Készült ${FIRM.contact ? esc(FIRM.contact) : esc(who())} részére</div>` : ''}
    <h2>Nézzük meg 15 percben, mit tudna az Önök házain.</h2>
    ${FIRM && FIRM.note ? `<p class="end-note">${esc(FIRM.note)}</p>` : ''}
    <div class="end-cta"><a class="btn btn-primary btn-xl" data-cta="call" href="${call}">15 perces hívást kérek</a><a class="btn" data-cta="project" href="${proj}">Küldök egy projektet</a></div>
    <div class="me"><img src="${LS_LOGO}" alt="Landscale"><div><b>Pirint Milán, Landscale</b><span>A Tervolvasót én készítem. Közvetlenül engem ér el:</span>
      <span class="me-l"><a data-cta="phone" href="tel:+36702501739">+36 70 250 1739</a> <a data-cta="email" href="mailto:milan@landscale.net">milan@landscale.net</a> <a data-cta="website" href="https://www.landscale.agency/hu" target="_blank" rel="noopener">landscale.agency</a></span></div></div>
    <ol class="steps">
      <li class="rv"><i>1</i><div><b>Beszélünk 15 percet</b><span>Hogyan számolnak most, és mire lenne szükségük.</span></div></li>
      <li class="rv"><i>2</i><div><b>Lefuttatom egy saját projektjüket, ingyen</b><span>Elég a tervcsomag PDF-ben és a saját tétellistájuk.</span></div></li>
      <li class="rv"><i>3</i><div><b>Átnézzük együtt, és megkapják Excelben</b><span>Minden mennyiségnél ott a forrás, így tételesen összevethetik a sajátjukkal.</span></div></li>
    </ol>
    <p class="first">Az első projekten tanulja meg a program az Önök tervezőinek rajzait és a cég mérési szabályait. Ezért elsőre több tétel maradhat nyitva, mint ebben a bemutatóban.</p>
    <button class="btn btn-sm" id="replay">Újranézem</button>
    <p class="fine">A program felmér és jelez, a kolléga ellenőriz és dönt. A bemutató adatai egy valós ház eredményei alapján, módosítva.</p></div>`;
};

if (V4) {
  $('#bxl').textContent = 'Mennyiségek letöltése (Excel)';
  $('.side-foot').innerHTML = MAKER + '<a href="mailto:milan@landscale.net">milan@landscale.net</a>';
  if (!FIRM) { const m = $('#bmark'); m.innerHTML = `<img src="${LS_LOGO}" alt="">`; m.classList.add('logo'); }
  const [s1, s2, s3, s4, s5] = SC;
  NAV[1].cnt = '140';
  NAV.push({ t: 'Próbálja ki', cnt: '5' }, { t: 'Excel', cnt: '230' });
  SC.length = 0;
  SC.push(
    { ...s1, dur: 8800, events: () => {
      const f = $$('.file'), r = $$('.rec');
      return [
        [0, () => { say('Behúzzák a teljes tervcsomagot', `A tervek PDF-ben, mellé ${who()} saját tétellistája Excelben.`); const d = dzPoint(); cursorXY(d.x + 220, d.y - 140, true); }],
        [300, () => { on($('#folder')); $('#dz').classList.add('has'); const d = dzPoint(); cursorXY(d.x, d.y); }],
        [1100, () => { $('#fchip').textContent = 'Feltöltve'; $('#fchip').className = 'chip ok'; cursorHide(); }],
        ...f.map((x, i) => [1200 + i * 110, () => on(x)]),
        [2700, () => { say('A program szétválogatja a lapokat', 'Tudja, melyik az alaprajz, a metszet és a statika.'); spot($('#c-rec')); $('#rchip').textContent = 'Átnézi'; $('#rchip').className = 'chip warn'; $('#prog').style.width = '100%'; }],
        ...r.map((x, i) => [2900 + i * 450, () => on(x)]),
        [5200, () => { $('#rchip').textContent = 'Felismerve'; $('#rchip').className = 'chip ok'; setProj(); say('140 tételhez kiszámolja a mennyiséget', 'De honnan tudja a számokat? Nézzük meg egyetlen soron.'); const e = $('#race'); on(e); spot(e); $$('#race b').forEach((b, i) => setTimeout(() => countUp(b, +b.dataset.to, 1100), SHOT ? 0 : i * 200)); }],
      ];
    } },
    { ...s2, dur: 15500, events: () => {
      const svg = $('#mplan svg'), P = id => $('#mp-' + id), order = ['konyha', 'garazs', 'szelfogo', 'kamra', 'kozl', 'furdo', 'haztartasi', 'nappali'];
      return [
        [0, () => { say('Vegyünk egy sort a tétellistájukból', 'Belső oldalfalvakolat. A mennyiség még üres.'); spot($('#irow')); }],
        [2400, () => { say('Megkeresi hozzá a megfelelő tervlapot', 'É-06 Földszinti falazási alaprajz.'); spot($('#sheet')); $('#sh-t').textContent = 'É-06 Földszinti falazási alaprajz'; $('#sh-c').textContent = 'megtalálta'; $('#sh-c').className = 'chip ok'; }],
        [2900, () => on(P('tb'))],
        [4700, () => { off(P('tb')); say('Leolvassa a méreteket a rajzról', 'Nappali–étkező: 8,60 m × 5,30 m.'); zoomTo(svg, 'nappali', 900); }],
        [5600, () => { on(P('hl-nappali')); on(P('d860')); on(P('d860-b')); }],
        [6100, () => { on(P('d530')); on(P('d530-b')); }],
        [7600, () => { say('Kiszámolja a falfelületet', 'A fal hossza körben × belmagasság.'); on($('#cr1')); spot($('#cr1')); }],
        [10000, () => { say('Végigmegy minden helyiségen, és levonja a nyílásokat', '22 helyiség, két szinten, a cég mérési szabálya szerint.'); spot($('#calc')); zoomTo(svg, 'full', 900); off(P('hl-nappali')); ['d860', 'd860-b', 'd530', 'd530-b'].forEach(d => off(P(d))); order.forEach(id => on(P('rf-' + id))); on($('#cr2')); }],
        [10400, () => on($('#cr3'))], [10800, () => { on($('#cr4')); on($('#cs1')); }], [11300, () => on($('#cs2'))], [11800, () => { on($('#cs3')); on($('#rule')); }],
        [12900, () => {
          say('A szám beíródik a sorba, a forrással együtt', '742,8 m². Bármikor visszanézhető, honnan jött.');
          $('#iq').textContent = '742,8'; $('#iq').classList.add('set');
          $('#isrc').innerHTML = '<span class="src">É-06 falazási alaprajz</span><span class="src">É-09 metszet</span><span class="chip ok">Mérve</span>';
          spot($('#irow'));
        }],
      ];
    } },
    { name: 'A teljes lista', nav: 1, dur: 6800, html: () => `
      <div class="view-head"><div><h2>Mennyiségek</h2><p>${who(true)} tétellistáján, a saját sorrendjében.</p></div>
        <div class="vh-r"><span class="chip ok" id="cnt">0 tételhez van mennyiség</span><span class="chip grey sp" id="left">90 a kollégára marad</span></div></div>
      <div class="card"><table class="bl"><thead><tr><th>Tétel</th><th class="r">Mennyiség</th><th>Forrás</th><th></th></tr></thead>
        <tbody>${LINES.map(lineRow).join('')}</tbody></table><div class="bl-more muted">… és még 220 tétel</div></div>`,
      events: () => [
        [0, () => say('Ugyanígy végigmegy a teljes listán', '230 tétel, az Önök sorrendjében, az Önök megnevezéseivel.')],
        ...$$('.bl-r').map((r, i) => [300 + i * 230, () => { r.classList.add('on'); $('#cnt').textContent = (i + 1) * 14 + ' tételhez van mennyiség'; }]),
        [3400, () => { say('140 kész, 90 a kollégára marad', 'Amit a tervekből nem tud kiszámolni, azt üresen hagyja.'); $('#left').className = 'chip warn sp'; }],
      ] },
    { ...s4, dur: 8600, events: () => {
      const h1 = $('#h1'), h2 = $('#h2');
      return [
        [0, () => { say('Szól, ha valami kimaradt', 'A kandalló három tervlapon szerepel, a tétellistában nincs sora.'); on(h1); spot(h1); }],
        [700, () => on($('#kp-kand'))], [2000, () => cursorTo($('[data-act="ok"]', h1))], [3000, () => press(() => h1.classList.add('is-ok'))],
        [4100, () => { say('…és ha a tervlapok ellentmondanak egymásnak', 'Homok vagy kavics? Még az árazás előtt kiderül, nem a helyszínen.'); on(h2); spot(h2); }],
        [6100, () => cursorTo($('[data-act="ok"]', h2))], [7100, () => press(() => h2.classList.add('is-ok'))], [8000, () => cursorHide()],
      ];
    } },
    { ...s5, dur: 9000, html: () => `
      <div class="grid g4 stats sp" id="stats">
        <div class="card stat rv" id="st1"><b>230</b><span>tétel a listában</span></div>
        <div class="card stat rv" id="st2"><b>140</b><span>tételhez adott mennyiséget a program</span></div>
        <div class="card stat rv ok" id="st3"><b>114</b><span>ebből 10%-on belül a tervezőéhez</span></div>
        <div class="card stat rv ok" id="st4"><b>86</b><span>ebből 3%-on belül</span></div>
      </div>
      <div class="card sp" id="cmpc"><table class="bl cmp"><thead><tr><th>Tétel</th><th class="r">Tervező</th><th class="r">Program</th><th class="r">Eltérés</th><th></th></tr></thead><tbody>
        ${CMP.map((c, i) => `<tr class="bl-r${c.ok ? '' : ' sp'}" id="c${i}"><td>${c.n}</td><td class="r">${c.d} ${c.u}</td><td class="r">${c.p} ${c.u}</td><td class="r">${c.e}</td>
          <td>${c.ok ? '<span class="chip ok">Egyezik</span>' : '<span class="chip warn">Eltér</span>'}</td></tr>`).join('')}
      </tbody></table><p class="cmp-why rv" id="cwhy"><b>Miért tér el a vakolat?</b> A nyílások levonása miatt: ezt nem minden cég számolja ugyanúgy. A program azzal a szabállyal mér, amit Önök megadnak.</p></div>`,
      events: () => [
        [0, () => { say('Kipróbálva egy valós, épülő családi házon', 'A program csak a terveket látta, a tervező számait nem.'); spot($('#stats')); }],
        ...[0, 1, 2, 3].map(i => [300 + i * 500, () => on($('#st' + (i + 1)))]),
        [3300, () => { say('Tételesen összevetve a tervező költségvetésével', 'Ahol eltér, ott is látszik, miért.'); spot($('#cmpc')); }],
        ...CMP.map((_, i) => [3500 + i * 250, () => on($('#c' + i))]),
        [5800, () => { say('Az előbbi vakolat 5,5%-kal kevesebb', 'A nyílások levonása a különbség: ez mérési szabály kérdése.'); on($('#cwhy')); follow($('#cwhy')); }],
      ] },
    { name: 'Próbálja ki', nav: 4, dur: 12500, html: () => `
      <div class="g-try">
        <div class="card" id="try-l"><div class="try-h"><span>Tétel</span><span>Mennyiség</span></div>
          <div class="try-list" id="try-list">${TRY.map((l, i) => `<button class="try-r" data-i="${i}" aria-pressed="false"><span>${l.n}</span><b>${l.q} <small>${l.u}</small></b></button>`).join('')}</div></div>
        <div class="card" id="try-plan"><div class="card-h"><h3>É-06 Földszinti falazási alaprajz</h3></div>
          <div class="planwrap" id="tplan">${planSVG({ id: 'tp' })}</div></div>
        <div class="card try-how" id="try-how" aria-live="polite"><span>Itt fog látszani a számítás.</span></div>
        <button class="btn btn-primary btn-xl try-next" id="try-next">Tovább: így kapják meg →</button>
      </div>`,
      events: () => {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g'); g.id = 'try-hl'; $('#tplan svg').appendChild(g);
        $$('.try-r').forEach((r, i) => r.addEventListener('click', () => tryPick(i, true)));
        $('#try-next').addEventListener('click', () => go(idx + 1));
        return [
          [0, () => say('Most Ön jön: kattintson egy tételre!', 'A rajzon pirossal megmutatja, honnan jött a mennyiség.')],
          [8000, () => { say(`Például: ${TRY[0].h}`, 'Pirossal látja a rajzon.'); tryPick(0, false); }],
        ];
      } },
    // az árazás szándékosan nincs itt: a program mennyiséget számol, árat nem ígérünk (Milán, 2026-12-22)
    { name: 'Excel', nav: 5, dur: 7500, html: () => `
      <div class="view-head"><div><h2>Mennyiségek.xlsx</h2><p>${who(true)} tétellistáján, a saját sorrendjében.</p></div></div>
      <div class="card"><table class="bl xls"><thead><tr><th>Tétel</th><th class="r">Mennyiség</th><th>Forrás</th><th class="r emp">Egységár</th></tr></thead><tbody>
        ${TRY.map((l, i) => `<tr id="xr${i}"><td>${l.n}</td><td class="r q"><b>${l.q}</b> ${l.u}</td><td class="fs">${l.src.join(' + ')}</td><td class="emp"></td></tr>`).join('')}
        </tbody></table><div class="bl-more muted">… és a többi tétel, az Önök sorrendjében</div></div>
      <div class="toast" id="toast"><span class="ficon fx">XLSX</span><div><b>Mennyiségek.xlsx</b><span>230 tétel, a mennyiségek mellett a forrással</span></div></div>`,
      events: () => [
        [0, () => say('Így kapják meg: Excelben, a saját listájukon', 'Minden mennyiség mellett ott van, melyik tervlapról jött.')],
        ...TRY.map((_, i) => [500 + i * 300, () => on($('#xr' + i))]),
        [2400, () => on($('#toast'))],
        [4000, () => say('Az árazás Önöknél marad', 'Az egységárakat a megszokott módon írják mellé.')],
      ] },
    { name: 'Hogyan tovább?', nav: -1, dur: 4000, last: true, html: ENDV4, events: () => {
      $('#replay').addEventListener('click', () => { track('demo_replayed'); go(0); });
      $$('[data-cta]').forEach(a => a.addEventListener('click', () => track('demo_cta_clicked', { cta: a.dataset.cta })));
      return [[0, () => { say('Nézzük meg az Önök házain', 'Egy 15 perces hívás elég az induláshoz.'); on($('#end')); }], ...$$('.steps li').map((m, i) => [500 + i * 400, () => on(m)])];
    } },
  );
}

/* Mérés, csak a v4 sablonnál: a cég kulcsa, meddig jutott, mire kattintott, telefon vagy gép.
   Nincs süti, nincs tárolás, nincs név. A saját megnyitásod kimarad, ha a link végére írod: &me=1 */
const TRACK = V4 && !SHOT && !params.has('me') && !navigator.webdriver && location.hostname === 'tervolvaso-bemutato.vercel.app';
const VISIT = 'demo-' + Math.random().toString(36).slice(2) + Date.now().toString(36);
const sent = new Set();
function track(event, props = {}) {
  const once = event + JSON.stringify(props);
  if (!TRACK || sent.has(once)) return;
  sent.add(once);
  try {
    fetch('https://eu.i.posthog.com/i/v0/e/', { method: 'POST', keepalive: true, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({
      api_key: 'phc_v8Kz9YKBCizrjV3vLzRxdiqvikGJpYy4FMET92Z8htpP', event, distinct_id: VISIT,
      properties: { client: 'tervolvaso-bemutato', firm: FIRM ? (params.get('c') || '').toLowerCase() : 'altalanos', device: matchMedia('(max-width: 820px)').matches ? 'telefon' : 'gép', ...props, $process_person_profile: false, $geoip_disable: true, $ip: '0.0.0.0' },
    }) }).catch(() => {});
  } catch (e) { /* a mérés soha nem akaszthatja meg a bemutatót */ }
}

/* =====================================================================
   Lejátszó
   ===================================================================== */
const navEl = $('#nav'), dotsEl = $('#dots');
navEl.innerHTML = NAV.map((n, i) => `<div class="nav-i" id="nv-${i}"><span class="n">${i + 1}</span>${n.t}<span class="cnt${n.warn ? ' warn' : ''}" id="nc-${i}">${n.cnt}</span></div>`).join('');
dotsEl.innerHTML = SC.map((s, i) => `<button class="dot" role="tab" aria-label="${i + 1}. jelenet: ${s.name}" title="${i + 1}. ${s.name}"><i><b></b></i><span>${i + 1}. ${s.name}</span></button>`).join('');
const dots = $$('.dot');

let idx = 0, t = 0, ptr = 0, events = [], playing = true, ended = false, last = null;
const ICON_PAUSE = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
const ICON_PLAY = '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.5v15l13-7.5z"/></svg>';

function setProj() { $('#ptitle').textContent = PROJ; $('#pmeta').textContent = PROJ_META; }
function chrome(i) {
  const s = SC[i];
  NAV.forEach((n, k) => {
    const e = $('#nv-' + k);
    e.classList.toggle('on', k === s.nav);
    e.classList.toggle('done', s.nav === -1 || k < s.nav);
    $('#nc-' + k).classList.toggle('show', s.nav === -1 || k < s.nav || (k === s.nav && k > 0));
  });
  if (i >= 1) setProj(); else { $('#ptitle').textContent = 'Nincs megnyitott tervcsomag'; $('#pmeta').textContent = 'Húzza ide a tervcsomagot'; }
  $('#hn').textContent = `${i + 1}/${SC.length}`;
  $('#mstep').textContent = `${i + 1}/${SC.length} ${s.name}`;
  dots.forEach((d, k) => { d.classList.toggle('cur', k === i); d.classList.toggle('done', k < i); d.setAttribute('aria-selected', k === i); d.querySelector('b').style.width = k < i ? '100%' : '0'; });
}
function mount(i) {
  idx = i; t = 0; ptr = 0; ended = false;
  scroller.scrollTop = 0;
  cursor.style.transition = 'none'; cursorHide(); cursor.style.transform = 'translate(60%,60%)'; cursor.offsetHeight; cursor.style.transition = '';
  sceneEl.innerHTML = SC[i].html();
  sceneEl.classList.toggle('enter', false); sceneEl.offsetHeight; sceneEl.classList.toggle('enter', true);
  events = SC[i].events().sort((a, b) => a[0] - b[0]);
  chrome(i);
  if (V4) track('demo_scene', { step: i + 1, of: SC.length, scene: SC[i].name });
  const cr = content.getBoundingClientRect();
  cursor.style.transition = 'none'; cursor.style.transform = `translate(${Math.round(cr.width * .8)}px,${Math.round(Math.min(cr.height, scroller.clientHeight) * .8)}px)`; cursor.offsetHeight; cursor.style.transition = '';
  paintPlay();
}
function runDue() { while (ptr < events.length && events[ptr][0] <= t) { try { events[ptr][1](); } catch (e) { console.error(e); } ptr++; } }
function go(i, keepPlaying = true) { mount(Math.max(0, Math.min(SC.length - 1, i))); playing = keepPlaying; last = null; runDue(); paintPlay(); }
function paintPlay() {
  $('#bplay').innerHTML = (playing && !ended) ? ICON_PAUSE : ICON_PLAY;
  $('#bplay').setAttribute('aria-label', (playing && !ended) ? 'Szünet' : (ended ? 'Újrajátszás' : 'Lejátszás'));
  document.body.classList.toggle('paused', !playing);
}
function toggle() {
  if (ended) { go(0); return; }
  playing = !playing; paintPlay();
}
function fmtT(ms) { const s = Math.floor(ms / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; }
const TOTAL_MS = SC.reduce((s, x) => s + x.dur, 0);
function frame(now) {
  if (last === null || document.hidden) { last = now; return; }
  const dt = Math.min(now - last, 250); last = now;
  if (playing && !ended) {
    t += dt; runDue();
    const s = SC[idx];
    if (t >= s.dur) { if (idx < SC.length - 1) go(idx + 1); else { ended = true; playing = false; paintPlay(); if (V4) track('demo_finished'); } }
  }
  const s = SC[idx], p = Math.min(1, t / s.dur);
  dots[idx].querySelector('b').style.width = (p * 100) + '%';
  const done = SC.slice(0, idx).reduce((a, x) => a + x.dur, 0) + Math.min(t, s.dur);
  $('#time').textContent = `${fmtT(done)} / ${fmtT(TOTAL_MS)}`;
}

$('#bplay').addEventListener('click', toggle);
$('#brestart').addEventListener('click', () => go(0));
dots.forEach((d, i) => d.addEventListener('click', () => go(i)));
document.addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('button, a') && (e.key === ' ' || e.key === 'Enter')) return;
  if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
  else if (e.key === 'ArrowRight') go(idx + 1);
  else if (e.key === 'ArrowLeft') go(idx - 1);
});

// ?shot=1&s=3&t=9000: állókép egy adott jelenet adott időpontjáról (képernyőképekhez)
// nyitókép (v2): a cég logója és neve, kb. 3 másodperc, kattintásra továbblép. Állókép: ?shot=1&s=0
function intro(still = false) {
  const el = document.createElement('div');
  el.className = 'intro';
  if (!V4) el.innerHTML = `<div class="intro-in">${LOGO_TILE('xl') || (V3 ? `<div class="ltile xl ltxt">${esc(FIRM.name)}</div>` : '')}
    <div class="intro-for">Bemutató ${V3 && FIRM.contact ? esc(FIRM.contact) : esc(who())} részére</div>
    ${V3 && FIRM.contact ? `<div class="intro-firm">${esc(FIRM.name)}</div>` : ''}
    ${FIRM.line ? `<div class="intro-line">${esc(FIRM.line)}</div>` : ''}
    <div class="intro-sub">Tervolvasó: árazatlan költségvetés a tervrajzokból</div></div>`;
  if (V4) {
    const c = FIRM && FIRM.contact;
    el.innerHTML = `<div class="intro-in">${FIRM ? LOGO_TILE('xl') || `<div class="ltile xl ltxt">${esc(FIRM.name)}</div>` : `<img class="intro-ls" src="${LS_LOGO}" alt="Landscale">`}
      <div class="intro-for">${FIRM ? `Bemutató ${c ? esc(c) : esc(who())} részére` : 'Tervolvasó'}</div>
      ${c ? `<div class="intro-firm">${esc(FIRM.name)}</div>` : ''}
      ${FIRM && FIRM.line ? `<div class="intro-line">${esc(FIRM.line)}</div>` : ''}
      <div class="intro-sub">${FIRM ? 'Tervolvasó: mennyiségek' : 'Mennyiségek'} a tervrajzokból</div>${MAKER}</div>`;
  }
  document.body.appendChild(el);
  if (still) return;
  playing = false; paintPlay();
  let gone = false;
  const done = () => { if (gone) return; gone = true; el.classList.add('out'); playing = true; last = null; paintPlay(); setTimeout(() => el.remove(), 600); };
  el.addEventListener('click', done);
  setTimeout(done, V4 ? 2800 : V3 ? 3800 : 3200);
}
if (SHOT) {
  const sp = parseInt(params.get('s') || '1', 10);
  const si = Math.max(0, sp - 1), tt = parseInt(params.get('t') || '99999', 10);
  mount(si); playing = false; t = tt; runDue(); paintPlay();
  if ((V2 || V4) && sp === 0) intro(true);
} else {
  if (V4) track('demo_opened');
  mount(0); runDue(); paintPlay();
  if (V2 || V4) intro();
}
setInterval(() => frame(performance.now()), 40);
})();
