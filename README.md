# Tervolvasó: önműködő bemutató

Kb. egyperces (1:12), magától lejátszódó bemutató a Tervolvasóról, nyolc jelenettel (v4 sablon):
tervcsomag → egy tétel útja → a teljes lista → ellenőrizd → összevetés → próbálja ki (kattintható tételek)
→ mennyiségek Excelben → hogyan tovább (15 perces hívás). A régi cégek a saját, korábbi változatukat látják.

Sima HTML/JS/CSS, nincs build. Az adatok egy valós ház eredményei alapján, módosítva: nincs benne cím,
tervező, ügyfél, és egyetlen soron sem a valós szám. Az összevetés összesítője (230 / 140 / 86 / 114)
a program valós eredménye, ez semmit nem árul el a házról.

## Személyre szabás egy cégnek (5 perc)

1. A cég logóját tedd a `logos/` mappába (png vagy svg), pl. `logos/stonerose.png`.
2. Az `app.js` tetején a `FIRMS` listába írj egy sort, a `minta` mintájára:
   `'stonerose': { name: 'Stonerose Kft.', logo: 'logos/stonerose.png', color: '#1f4e79' },`
3. Feltöltés után a link: `https://<cím>/?c=stonerose`

A név a bal felső sarokba, a szövegekbe („A Stonerose Kft. tétellistáján”) és a záró képre kerül,
a szín a gombokra és a kiemelésekre, a logó a bal felső sarokba és a záró képre.
A „Bemutató, egy valós ház alapján módosított adatokkal” csík marad.

Új cégek (se `v1`, se `v2`, se `v3` jelző) a v4 sablont kapják. Ha a cég
válaszából tudjuk, töltsd ki: `contact` (a válaszoló neve) és `note` (egy igaz, személyes mondat
a záró képre), mellé `line` a weboldalukról. A `v1`/`v2`/`v3` jelzőt soha ne töröld: azok linkjei kint vannak.
Ha az `app.js` vagy a `style.css` változik, az `index.html`-ben növeld a `?v=` számot.

## Helyben megnézni

`py -m http.server 8790` ebben a mappában, majd http://localhost:8790/?c=minta

A saját megnyitásod ne számítson bele a mérésbe: tedd a link végére, hogy `&me=1`.

Állókép egy jelenetről: `?shot=1&s=3&t=9000` (3. jelenet, 9. másodperc).
