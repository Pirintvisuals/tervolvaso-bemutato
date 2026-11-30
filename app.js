(() => {
'use strict';

/* =====================================================================
   CÉGEK: ide kerül, akinek személyre szabott bemutatót küldünk.
   Link: https://<cím>/?c=kulcs   (kulcs nélkül az alap, Landscale-es változat fut)
     name:  a cég neve, ahogy a bemutatóban megjelenik
     logo:  a logo fájl útvonala a logos/ mappában (nem kötelező)
     color: a cég fő színe (nem kötelező), pl. '#0f766e'
   ===================================================================== */
const FIRMS = {
  // minta: így néz ki egy kitöltött sor (próba: ?c=minta). Új cégnél másold le, és írd át.
  'minta': { name: 'Minta Építő Kft.', logo: 'logos/minta.svg', color: '#0f766e' },
  'startepito': { name: 'Start Építő Kft.', logo: 'logos/startepito.png', color: '#F6B418' },
};

/* =====================================================================
   Adatok: egy valós családi ház eredményei alapján, a számok módosítva.
   Cím, tervező, ügyfél nincs benne.
   ===================================================================== */
const params = new URLSearchParams(location.search);
const FIRM = FIRMS[(params.get('c') || '').toLowerCase()] || null;
const PROJ = 'Minta családi ház, földszint + emelet, zártsorú';
const PROJ_META = `Tervcsomag: 26 tervlap · Tétellista: ${FIRM ? FIRM.name + ' saját listája' : 'a kivitelező saját listája'}, 230 tétel`;

// tétellista: munkanem, megnevezés, mennyiség, egység, forrás, állapot (k: kiolvasva, m: mérve, s: szabállyal, n: nincs szám)
const LINES = [
  { mn: 'Földmunka', n: 'Humuszleszedés gépi erővel', q: '58,90', u: 'm³', src: 'É-06 falazási alaprajz', st: 's', why: 'alapterület × 30 cm' },
  { mn: 'Beton', n: 'Sávalap beton C16/20', q: '33,84', u: 'm³', src: 'S-01 alapozási terv', st: 'k' },
  { mn: 'Beton', n: 'Betonacél B500B, Ø12', q: '1 284', u: 'kg', src: 'S-03 vasalási kimutatás', st: 'k' },
  { mn: 'Falazás', n: 'Teherhordó falazat 30 cm', q: '281,6', u: 'm²', src: 'É-06 falazási alaprajz', st: 'm' },
  { mn: 'Falazás', n: 'Nyílásáthidaló 1,00 m, válaszfalban', q: '7', u: 'db', src: 'É-05 + É-06', st: 'k', id: 'l-ath' },
  { mn: 'Vakolás', n: 'Belső oldalfalvakolat, gépi', q: '742,8', u: 'm²', src: 'É-06 + metszetek', st: 'm', id: 'l-vak' },
  { mn: 'Tető', n: 'Hőtükrös tetőfólia a felső tetőn', q: '151,4', u: 'm²', src: 'É-02 tetőfelülnézet', st: 'm' },
  { mn: 'Tető', n: 'Függő ereszcsatorna', q: '61,20', u: 'm', src: 'É-13 homlokzatok', st: 'm' },
  { mn: 'Tető', n: 'Hőszigetelt kémény, egy kürtő', q: '7,10', u: 'm', src: 'É-02: „K1 kémény m = 7,10 m”', st: 'k' },
  { mn: 'Burkolás', n: 'Lábazatburkolat a garázsban', q: '24,90', u: 'm', src: 'É-06 falazási alaprajz', st: 'm' },
  { mn: 'Hőszigetelés', n: 'Homlokzati EPS 15 cm', q: '251,6', u: 'm²', src: 'É-13 + É-12 rétegrendek', st: 's', why: 'ellenőrizd: oromfalak' },
  { mn: 'Térburkolat', n: 'Térkő burkolat, zúzalékágyazatra', q: '', u: 'm²', src: '', st: 'n', why: 'a helyszínrajzon nincs megrajzolva' },
];
const ST = { k: ['ok', 'Kiolvasva'], m: ['ok', 'Mérve'], s: ['warn', 'Ellenőrizd'], n: ['grey', 'Nincs szám'] };

// összevetés egy tervezői költségvetéssel: az összesítő a valós eredmény, a sorok számai módosítva
const CMP = [
  { n: 'Nyílásáthidaló 1,00 m', u: 'db', d: '7', p: '7', e: '0%', ok: 1 },
  { n: 'Függő ereszcsatorna', u: 'm', d: '61,52', p: '61,20', e: '−0,5%', ok: 1 },
  { n: 'Hőtükrös tetőfólia', u: 'm²', d: '149,2', p: '151,4', e: '+1,5%', ok: 1 },
  { n: 'Kémény', u: 'm', d: '7,10', p: '7,10', e: '0%', ok: 1 },
  { n: 'Lábazatburkolat a garázsban', u: 'm', d: '25,50', p: '24,90', e: '−2,4%', ok: 1 },
  { n: 'Belső oldalfalvakolat', u: 'm²', d: '786,0', p: '742,8', e: '−5,5%', ok: 0, why: 'a nyílások levonása: mérési szabály kérdése' },
];

/* rajz: egy földszinti alaprajz kivágása, egyszerűsítve */
const ROOMS = [
  { id: 'garazs', x: 20, y: 20, w: 210, h: 180, t: 'Garázs', a: '44,20 m²' },
  { id: 'szelfogo', x: 230, y: 20, w: 100, h: 90, t: 'Szélfogó', a: '4,60 m²' },
  { id: 'wc', x: 330, y: 20, w: 60, h: 90, t: 'WC', a: '1,62 m²' },
  { id: 'furdo', x: 390, y: 20, w: 90, h: 90, t: 'Fürdő', a: '4,20 m²' },
  { id: 'vendeg', x: 480, y: 20, w: 140, h: 180, t: 'Vendégszoba', a: '11,40 m²' },
  { id: 'kozl', x: 230, y: 110, w: 250, h: 90, t: 'Közlekedő', a: '8,10 m²' },
  { id: 'nappali', x: 20, y: 200, w: 330, h: 200, t: 'Nappali–étkező', a: '42,45 m²' },
  { id: 'konyha', x: 350, y: 200, w: 170, h: 200, t: 'Konyha', a: '16,84 m²' },
  { id: 'kamra', x: 520, y: 200, w: 100, h: 90, t: 'Kamra', a: '2,49 m²' },
  { id: 'haztartasi', x: 520, y: 290, w: 100, h: 110, t: 'Háztartási', a: '7,68 m²' },
];
function planSVG(ring = '') {
  let s = '<svg viewBox="0 0 640 420" role="img" aria-label="Földszinti alaprajz, kivágás">';
  s += '<rect x="6" y="6" width="628" height="408" fill="#fbfbfc"/>';
  for (const r of ROOMS) {
    s += `<rect x="${r.x}" y="${r.y}" width="${r.w}" height="${r.h}" fill="#fff" stroke="#2b2f3a" stroke-width="5"/>`;
    s += `<text x="${r.x + r.w / 2}" y="${r.y + r.h / 2 - 4}" text-anchor="middle" font-size="13" fill="#2b2f3a" font-family="system-ui">${r.t}</text>`;
    s += `<text x="${r.x + r.w / 2}" y="${r.y + r.h / 2 + 13}" text-anchor="middle" font-size="11" fill="#6b7280" font-family="system-ui">${r.a}</text>`;
  }
  s += '<rect x="16" y="16" width="608" height="388" fill="none" stroke="#2b2f3a" stroke-width="9"/>';
  // kandalló a nappaliban
  s += '<rect x="44" y="330" width="46" height="46" fill="#e5e7eb" stroke="#2b2f3a" stroke-width="2"/><text x="67" y="358" text-anchor="middle" font-size="11" fill="#2b2f3a" font-family="system-ui">K</text>';
  if (ring === 'nappali') {
    s += '<rect class="ring" x="12" y="192" width="346" height="216" rx="6" fill="none"/>';
    s += '<text class="ring ringt" x="185" y="186" text-anchor="middle" font-size="13" font-weight="600" fill="currentColor" font-family="system-ui">kerület 27,80 m × belmagasság 2,76 m</text>';
  }
  if (ring === 'kandallo') s += '<circle class="ring" cx="67" cy="353" r="40" fill="none"/>';
  return s + '</svg>';
}

/* =====================================================================
   Segédek
   ===================================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const SHOT = params.has('shot');
if (SHOT) document.body.classList.add('shot');

// arculat
if (FIRM) {
  if (FIRM.color) document.documentElement.style.setProperty('--accent', FIRM.color);
  $('#bsub').textContent = FIRM.name;
  if (FIRM.logo) { const m = $('#bmark'); m.innerHTML = `<img src="${FIRM.logo}" alt="">`; m.classList.add('logo'); }
  document.title = `Tervolvasó: bemutató, ${FIRM.name}`;
}
// a/az + cégnév, vagy „az Önök”: mondat elején nagy kezdőbetűvel
const who = (cap = false) => FIRM
  ? (cap ? 'A' : 'a') + (/^[aáeéiíoóöőuúüű]/i.test(FIRM.name) ? 'z ' : ' ') + FIRM.name
  : (cap ? 'Az Önök' : 'az Önök');

const content = $('#content'), sceneEl = $('#scene'), cursor = $('#cursor'), scroller = $('#scroller');

function cursorTo(elm, dx = .5, dy = .5, instant = false) {
  if (!elm) return;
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

/* =====================================================================
   Jelenetek. Mindegyik: html() és events(): [[ms, fn], ...]
   ===================================================================== */
const NAV = [
  { t: 'Tervlapok', cnt: '26' },
  { t: 'Mennyiségek', cnt: '140' },
  { t: 'Ellenőrizd', cnt: '2', warn: 1 },
  { t: 'Költségvetés', cnt: '230' },
  { t: 'Összevetés', cnt: '86' },
];
const SC = [];

/* ---------- 1. Tervlapok ---------- */
const FILES = [
  ['PDF', 'É-02 Helyszínrajz, tetőfelülnézet.pdf', '0,9 MB'], ['PDF', 'É-05 Földszinti alaprajz.pdf', '1,2 MB'],
  ['PDF', 'É-06 Földszinti falazási alaprajz.pdf', '1,1 MB'], ['PDF', 'É-07 Emeleti alaprajz.pdf', '1,0 MB'],
  ['PDF', 'É-09 Metszetek.pdf', '1,4 MB'], ['PDF', 'É-12 Rétegrendek.pdf', '0,6 MB'], ['PDF', 'É-13 Homlokzatok.pdf', '1,8 MB'],
  ['PDF', 'S-01 … S-06 Statika.pdf', '3,1 MB'], ['XLSX', 'Tétellista.xlsx', '64 KB'],
];
SC.push({
  name: 'Tervlapok', nav: 0, dur: 9000,
  cap: 'A tervcsomagot behúzzák a programba. Szétválogatja a lapokat: alaprajz, falazási terv, metszet, homlokzat, rétegrend, statika.',
  html: () => `
  <div class="view-head"><div><h2>Tervlapok</h2><p>A teljes tervcsomag egyben érkezik, PDF-ben. A program felismeri, melyik lap micsoda, és mit lehet róla leolvasni.</p></div></div>
  <div class="grid g2">
    <div class="card"><div class="card-h"><h3>Tervcsomag</h3><span class="chip grey" id="fchip">Várakozik</span></div>
      <div class="card-b"><div class="dz" id="dz"><div class="dz-t">Húzza ide a tervcsomagot</div>
        <div class="folder" id="folder"><svg width="34" height="28" viewBox="0 0 34 28"><path d="M2 5a3 3 0 0 1 3-3h8l3 4h13a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3z" fill="#e8b94c" stroke="#b78a1d" stroke-width="1.5"/></svg><span>Minta családi ház, tervek</span></div>
        <div class="files">${FILES.map(([k, n, s]) => `<div class="file"><span class="ficon ${k === 'PDF' ? 'fp' : 'fx'}">${k}</span>${n}<span class="fsize">${s}</span></div>`).join('')}</div>
      </div></div></div>
    <div class="card"><div class="card-h"><h3>Felismert lapok</h3><span class="chip grey" id="rchip">Átnézés előtt</span></div>
      <div class="card-b">
        <div class="rec rv"><span class="chip">Építészet</span><div><b>14 tervlap</b><span class="d">alaprajzok, falazási tervek, 6 metszet, 4 homlokzat, tetőfelülnézet</span></div><div class="thumb">${planSVG()}</div></div>
        <div class="rec rv"><span class="chip">Rétegrendek</span><div><b>É-12</b><span class="d">12 fal-, padló- és tetőrétegrend, vastagságokkal</span></div></div>
        <div class="rec rv"><span class="chip">Statika</span><div><b>6 tervlap</b><span class="d">alapozás, vasalási kimutatások: kilóra leolvasható</span></div></div>
        <div class="rec rv"><span class="chip">Tétellista</span><div><b>Tétellista.xlsx</b><span class="d">230 tétel, ${who()} saját bontásában</span></div></div>
        <div class="prog"><i id="prog"></i></div>
      </div></div>
  </div>`,
  events: () => {
    const f = $$('.file'), r = $$('.rec');
    return [
      [0, () => { const d = dzPoint(); cursorXY(d.x + 220, d.y - 140, true); }],
      [500, () => { on($('#folder')); $('#dz').classList.add('has'); const d = dzPoint(); cursorXY(d.x, d.y); }],
      [1400, () => { $('#fchip').textContent = 'Feltöltve'; $('#fchip').className = 'chip ok'; }],
      [1600, () => cursorHide()],
      ...f.map((x, i) => [1700 + i * 170, () => on(x)]),
      [3500, () => { $('#rchip').textContent = 'Átnézi'; $('#rchip').className = 'chip warn'; $('#prog').style.width = '100%'; }],
      [3900, () => on(r[0])], [4800, () => on(r[1])], [5700, () => on(r[2])], [6600, () => on(r[3])],
      [7500, () => { $('#rchip').textContent = 'Felismerve'; $('#rchip').className = 'chip ok'; setProj(); }],
    ];
  },
});

/* ---------- 2. Mennyiségek ---------- */
function lineRow(l, i) {
  const [c, t] = ST[l.st];
  return `<tr class="bl-r" id="${l.id || 'r' + i}"><td class="bl-n"><span class="mn">${l.mn}</span>${l.n}</td>
    <td class="bl-q"><span class="qv">${l.q || '–'}</span> <span class="u">${l.u}</span></td>
    <td class="bl-s">${l.src ? `<span class="src">${l.src}</span>` : `<span class="why">${l.why}</span>`}${l.src && l.why ? `<span class="why">${l.why}</span>` : ''}</td>
    <td class="bl-c"><span class="chip ${c}">${t}</span></td></tr>`;
}
function srcModal() {
  return `
  <div class="modal-bg" id="mbg"></div>
  <div class="modal" id="modal" role="dialog" aria-label="Forrás">
    <div class="modal-h"><b>Forrás: Belső oldalfalvakolat, 742,8 m²</b><button class="btn btn-sm" id="mclose">Bezár</button></div>
    <div class="src-grid">
      <div class="src-l">
        <div class="pane"><h4>Így számolta</h4>
          <table>
            <tr><th>Helyiség</th><th>Kerület</th><th>Belmagasság</th><th>Felület</th></tr>
            <tr id="vr1"><td>Nappali–étkező</td><td class="v">27,80 m</td><td>2,76 m</td><td class="v">76,7 m²</td></tr>
            <tr><td>Konyha</td><td class="v">17,20 m</td><td>2,76 m</td><td class="v">47,5 m²</td></tr>
            <tr><td>Garázs</td><td class="v">32,01 m</td><td>2,76 m</td><td class="v">88,3 m²</td></tr>
            <tr><td colspan="3" class="muted">… további 19 helyiség, két szinten</td><td></td></tr>
          </table></div>
        <div class="src-sum" id="ssum">
          <div class="cnt3 rv" id="s1">22 helyiség<b>285,4 m</b></div><div class="cnt3 rv" id="s2">Nyílások levonva<b>−101,4 m²</b></div>
          <span class="chip ok verdict" id="verdict">Mérve a falazási alaprajzon</span></div>
        <p class="rule rv" id="rule">Mérési szabály: a 0,5 m²-nél nagyobb nyílások levonva. ${who(true)} szabályára átállítható.</p>
      </div>
      <div class="pane"><h4>É-06 Földszinti falazási alaprajz · kivágás</h4><div class="planwrap" id="mplan">${planSVG('nappali')}</div></div>
    </div>
  </div>`;
}
SC.push({
  name: 'Mennyiségek', nav: 1, dur: 17000,
  cap: 'A tétellista sorai sorra megkapják a mennyiséget. Mindegyik mellett ott a forrás: melyik tervlapról, kiolvasva vagy lemérve. Egy kattintás, és a rajzon látszik, honnan jön.',
  html: () => `
  <div class="view-head"><div><h2>Mennyiségek</h2><p>${who(true)} tétellistáján, a saját sorrendjében. Ahol a terv nem ad számot, ott a sor üres marad, és megírja, miért.</p></div>
    <div class="tally"><span class="chip ok" id="t-done">0 kész</span><span class="chip warn" id="t-chk">0 ellenőrizd</span><span class="chip grey" id="t-no">0 nincs szám</span></div></div>
  <div class="card"><table class="bl"><thead><tr><th>Tétel</th><th class="r">Mennyiség</th><th>Forrás</th><th></th></tr></thead>
    <tbody>${LINES.map(lineRow).join('')}</tbody></table>
    <div class="bl-more muted">… további 218 tétel</div></div>
  ${srcModal()}`,
  events: () => {
    const rows = $$('.bl-r'), modal = $('#modal'), bg = $('#mbg'), vak = $('#l-vak');
    let k = 0, c = 0, n = 0;
    const fill = (r, i) => () => {
      r.classList.add('on');
      const st = LINES[i].st; if (st === 'n') n++; else if (st === 's') c++; else k++;
      $('#t-done').textContent = k + ' kész'; $('#t-chk').textContent = c + ' ellenőrizd'; $('#t-no').textContent = n + ' nincs szám';
    };
    return [
      ...rows.map((r, i) => [400 + i * 450, fill(r, i)]),
      [6200, () => { follow(vak); cursorTo($('.src', vak), .5, .6); }],
      [7100, () => press(() => { scroller.scrollTop = 0; on(bg); on(modal); })],
      [7800, () => { cursorTo($('#mplan'), .3, .55); on($('.ring', modal)); $$('#mplan .ring').forEach(on); }],
      [8900, () => { cursorTo($('#vr1 .v'), .4, .6); $('#vr1').classList.add('hl'); on($('#s1')); }],
      [10100, () => { on($('#s2')); }],
      [11000, () => { follow($('#ssum')); on($('#verdict')); }],
      [12100, () => { on($('#rule')); follow($('#rule')); }],
      [14400, () => cursorTo($('#mclose'))],
      [15300, () => press(() => { off(modal); off(bg); cursorHide(); })],
    ];
  },
});

/* ---------- 3. Ellenőrizd ---------- */
SC.push({
  name: 'Ellenőrizd', nav: 2, dur: 13000,
  cap: 'Amit a tervek mutatnak, de a tétellistából hiányzik, és ahol a tervlapok ellentmondanak egymásnak, azt külön jelzi, forrással. A döntés a kollégáé.',
  html: () => `
  <div class="view-head"><div><h2>Ellenőrizd</h2><p>Itt szokott pénz elfolyni: ami kimarad az ajánlatból, és ami a tervben kétféleképpen szerepel.</p></div>
    <div class="tally"><span class="chip warn" id="t-wait">2 vár</span></div></div>
  <div class="hcards">
    <div class="card hcard rv" id="h1"><div class="hc-top"><span class="pb">Kimaradt</span><h3>Kandalló: a tervekben szerepel, a tétellistában nincs sora</h3></div>
      <div class="hc-g"><div>
        <blockquote><span class="mono">É-05 Földszinti alaprajz: kandalló a nappaliban</span><br><span class="mono">S-01 Alapozási terv: „Kandalló alap 1,20 × 1,95 m”</span><br><span class="mono">G-01 Szellőzés: égési levegő a kandallóhoz</span></blockquote>
        <div class="srcline">Forrás: É-05, S-01, G-01 · három lapon, egymástól függetlenül</div>
        <div class="hc-act"><button class="btn btn-sm" data-act="ok" tabindex="-1">Felveszem a tételt</button><button class="btn btn-sm" data-act="no" tabindex="-1">Nem kell</button></div>
      </div><div class="mini planwrap" id="kplan">${planSVG('kandallo')}</div></div></div>
    <div class="card hcard rv" id="h2"><div class="hc-top"><span class="pb m">Ellentmondás</span><h3>Padló alatti feltöltés: homok vagy kavics?</h3></div>
      <blockquote><span class="mono">É-12, lakás padlója: „10 cm tömörített kavicságy, 15 cm tömörített kavicságy”</span><br><span class="mono">É-12, garázs padlója: „10 cm kavicságy, 15 cm tömörített homokágy”</span><br><span class="mono">Statikai leírás: „bányahomok, homokos kavics kiegyenlítő réteg”</span></blockquote>
      <div class="srcline">A tömörítés összesen biztos: 41,2 m³. A homok és a kavics tétele nyitva marad, amíg el nem dől.</div>
      <div class="hc-act"><button class="btn btn-sm" data-act="ok" tabindex="-1">Kérdés a tervezőnek</button><button class="btn btn-sm" data-act="no" tabindex="-1">Kavics marad</button></div></div>
  </div>`,
  events: () => {
    const h1 = $('#h1'), h2 = $('#h2');
    const wait = () => { const n = $$('.hcard').filter(e => !e.classList.contains('is-ok') && !e.classList.contains('is-no')).length; $('#t-wait').textContent = n ? n + ' vár' : 'Mind eldöntve'; $('#t-wait').className = 'chip ' + (n ? 'warn' : 'ok'); };
    return [
      [400, () => on(h1)], [1400, () => $$('#kplan .ring').forEach(on)],
      [2600, () => on(h2)],
      [4600, () => { follow($('[data-act="ok"]', h1)); cursorTo($('[data-act="ok"]', h1)); }],
      [5800, () => press(() => { h1.classList.add('is-ok'); wait(); })],
      [7400, () => { follow($('[data-act="ok"]', h2)); cursorTo($('[data-act="ok"]', h2)); }],
      [8600, () => press(() => { h2.classList.add('is-ok'); wait(); })],
      [10200, () => cursorHide()],
    ];
  },
});

/* ---------- 4. Költségvetés ---------- */
const GROUPS = [
  { t: 'Falazás és egyéb kőművesmunka', rows: [['Teherhordó falazat 30 cm', '281,6', 'm²'], ['Válaszfal 10 cm', '136,2', 'm²'], ['Nyílásáthidaló 1,00 m', '7', 'db'], ['Nyílásáthidaló 1,25 m', '5', 'db']] },
  { t: 'Tetőfedés és bádogozás', rows: [['Betoncserép fedés', '309,4', 'm²'], ['Függő ereszcsatorna', '61,20', 'm'], ['Ereszszegély', '61,20', 'm'], ['Hófogó', '462', 'db']] },
  { t: 'Kandalló (felvéve az Ellenőrizd lapról)', rows: [['Kandalló alap, vasbeton', '1,76', 'm³'], ['Hőszigetelt kémény, egy kürtő', '7,10', 'm']], flag: 1 },
];
SC.push({
  name: 'Költségvetés', nav: 3, dur: 11000,
  cap: 'Az árazatlan költségvetés a cég saját tétellistáján és bontásában készül el, Excelben. Az egységárakat a kolléga írja be, a táblázat számol.',
  html: () => `
  <div class="view-head"><div><h2>Árazatlan költségvetés</h2><p>${who(true)} bontásában: megnevezés, mennyiség, egység, anyag- és díjegységár. Az árakat a kolléga írja be.</p></div><span class="chip ok">230 tétel · Excel</span></div>
  <div class="g-price bud">${GROUPS.map((g, gi) => `
    <div class="card pgrp rv${g.flag ? ' flagged' : ''}" id="g${gi}"><div class="card-h"><h3>${g.t}</h3><span class="chip">${g.rows.length} tétel</span></div>
      <table><tr><th>Megnevezés</th><th class="num">Menny.</th><th>Egys.</th><th class="num">Anyag egységár</th><th class="num">Díj egységár</th></tr>
      ${g.rows.map(([n, q, u], ri) => `<tr><td class="nm">${n}</td><td class="num">${q}</td><td>${u}</td><td class="num"><span class="pc"${gi === 0 && ri === 0 ? ' id="pc1"' : ''}></span></td><td class="num"><span class="pc"></span></td></tr>`).join('')}</table></div>`).join('')}
  </div>`,
  events: () => {
    const g = GROUPS.map((_, i) => $('#g' + i));
    return [
      [300, () => on(g[0])], [1500, () => on(g[1])], [2700, () => { on(g[2]); follow(g[2]); }],
      [4300, () => { scroller.scrollTop = 0; cursorTo($('#pc1'), .5, .5); }],
      [5300, () => press(() => { $('#pc1').textContent = '14 900'; $('#pc1').classList.add('set'); })],
      [6600, () => cursorTo($('#bxl'), .5, .5)],
      [7600, () => press(() => $('#bxl').classList.add('hot'))],
      [9200, () => { cursorHide(); $('#bxl').classList.remove('hot'); }],
    ];
  },
});

/* ---------- 5. Összevetés ---------- */
SC.push({
  name: 'Összevetés', nav: 4, dur: 12000,
  cap: 'Egy valós családi ház tervezői költségvetésével tételesen összevetve. Az összesítő a valós eredmény, a sorok számai itt módosítva.',
  html: () => `
  <div class="view-head"><div><h2>Összevetés a tervezői költségvetéssel</h2><p>Egy valós, épülő családi ház, 230 építészeti tétel. A program a tervezői számokat nem látta, csak a terveket.</p></div></div>
  <div class="grid g4 stats">
    <div class="card stat rv" id="st1"><b>230</b><span>tétel a költségvetésben</span></div>
    <div class="card stat rv" id="st2"><b>140</b><span>tételhez saját mennyiség a tervekből</span></div>
    <div class="card stat rv ok" id="st3"><b>86</b><span>3%-on belül egyezik</span></div>
    <div class="card stat rv" id="st4"><b>114</b><span>10%-on belül</span></div>
  </div>
  <div class="card"><table class="bl cmp"><thead><tr><th>Tétel</th><th class="r">Tervező</th><th class="r">Program</th><th class="r">Eltérés</th><th></th></tr></thead><tbody>
    ${CMP.map((c, i) => `<tr class="bl-r" id="c${i}"><td>${c.n}</td><td class="r">${c.d} ${c.u}</td><td class="r">${c.p} ${c.u}</td><td class="r">${c.e}</td>
      <td>${c.ok ? '<span class="chip ok">Egyezik</span>' : `<span class="chip warn">Eltér</span> <span class="why">${c.why}</span>`}</td></tr>`).join('')}
  </tbody></table></div>`,
  events: () => [
    [400, () => on($('#st1'))], [1200, () => on($('#st2'))], [2000, () => on($('#st3'))], [2800, () => on($('#st4'))],
    ...CMP.map((_, i) => [3900 + i * 650, () => on($('#c' + i))]),
    [8500, () => follow($('#c5'))],
  ],
});

/* ---------- 6. Záró ---------- */
SC.push({
  name: 'Záró kép', nav: -1, dur: 9000, last: true,
  cap: 'A program felmér, forrást ad és jelez. A kolléga ellenőriz és dönt. Küldjenek egy tervcsomagot, és összevethetik a sajátjukkal.',
  html: () => `
  <div class="card end rv" id="end"><div class="mark">${FIRM && FIRM.logo ? `<img src="${FIRM.logo}" alt="">` : '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 20V5h7.5a4.5 4.5 0 0 1 0 9H6"/></svg>'}</div>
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
        <div class="mi rv"><b>Minden szám visszakövethető</b><span>Lap, hely, képlet: a rajzon bekarikázva.</span></div>
      </div>
    </div>
    <p class="fine">A program felmér és jelez, a kolléga ellenőriz és dönt. A bemutató adatai egy valós ház eredményei alapján, módosítva.</p></div>`,
  events: () => {
    $('#replay').addEventListener('click', () => go(0));
    return [[300, () => on($('#end'))], ...$$('.mi').map((m, i) => [1400 + i * 350, () => on(m)])];
  },
});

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
  $('#capno').textContent = `${i + 1}/${SC.length}`;
  $('#capt').textContent = s.name;
  $('#capx').textContent = s.cap;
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
    if (t >= s.dur) { if (idx < SC.length - 1) go(idx + 1); else { ended = true; playing = false; paintPlay(); } }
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
if (SHOT) {
  const si = Math.max(0, (parseInt(params.get('s') || '1', 10) - 1)), tt = parseInt(params.get('t') || '99999', 10);
  mount(si); playing = false; t = tt; runDue(); paintPlay();
} else {
  mount(0); runDue(); paintPlay();
}
setInterval(() => frame(performance.now()), 40);
})();
