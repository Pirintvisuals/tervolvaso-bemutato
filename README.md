# Tervolvasó: önműködő bemutató

Másfél percnél rövidebb (1:11), magától lejátszódó bemutató a Tervolvasóról, hat jelenettel:
tervlapok → mennyiségek forrással → ellenőrizd (kimaradt kandalló, homok/kavics ellentmondás) →
árazatlan költségvetés → összevetés a tervezői költségvetéssel → záró kép (küldjenek egy tervcsomagot).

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

## Helyben megnézni

`py -m http.server 8790` ebben a mappában, majd http://localhost:8790/?c=minta

Állókép egy jelenetről: `?shot=1&s=3&t=9000` (3. jelenet, 9. másodperc).
