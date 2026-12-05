# Tervolvasó bemutató: what to do when Milan gives you a new client

This folder is the **self-playing Tervolvasó demo** (about 1:27 plus a ~4 s opening card, six scenes that follow one item from plan to budget, plain HTML/JS/CSS, no build).
It is separate from the Tervolvasó program itself (`Ügyfél projektek\tervolvaso`). Do not copy code
or data from there.

There is **one** job here: when Milan says *"new client: X"* (or gives a company name, a website or a
logo), make a version of the demo branded for that company and give him its link. The demo content
stays the same for everyone. Only the name, logo and colour change.

## Steps for a new client

1. **Collect three things.** If one is missing, ask Milan. Never invent any of them.
   - **Company name** exactly as it should appear, e.g. `Stonerose Kft.`
   - **Logo**: a png or svg file from Milan, or downloaded from the company's own website once Milan
     has said to. Optional: without it the default mark is shown.
   - **Main colour** as a hex code, e.g. `#1f4e79`, taken from the logo or the website. Optional.
2. **Choose a key**: short, lowercase, ASCII only, no spaces or accents (`stonerose`, `kovacs-epito`).
   It goes in the link, so it must be easy to type.
3. **Logo** → save it as `logos/<key>.png` or `logos/<key>.svg`.
4. **Add one line** to the `FIRMS` list at the top of `app.js`, under the `minta` line:
   ```js
   'stonerose': { name: 'Stonerose Kft.', logo: 'logos/stonerose.png', color: '#1f4e79' },
   ```
   Leave out `logo` or `color` if you don't have them. The code adds the Hungarian article
   (a/az) itself. New firms get the **v3 template** (since 2026-12-04): their colour on the
   sidebar and top bar, a big logo, a ~4 s opening card, a counter strip in scene 1 ("honnan
   tudja?"), a tighter scene 2, and a personal closing card (free Excel of their own project,
   three steps, no time frame). Fill in, from the firm's own website **and from their reply
   message** (Milan pastes it): `color2` (second colour, for highlights; it must read well on
   `color`, otherwise leave it out), `line` (one TRUE sentence about what they build, opening
   card), `contact` (the person who replied, e.g. `'Kelemen Ferenc'`) and `note` (one TRUE,
   personal sentence for the closing card, drawn from what they wrote). Use what the message
   gives; skip what it doesn't. Never invent any of these. Milan sees them in the still frames
   before anything is pushed.
   Older firms carry `v1: true` (4 firms) or `v2: true` (6 firms, sent 12-01..12-04) and keep
   their look: never remove those flags, and don't spend effort upgrading them (Milan's decision).
   Still frame of the opening card: `?c=<key>&shot=1&s=0`; closing card: `&s=6&t=99999`.
   After changing `app.js` or `style.css`, bump the `?v=` number on both in `index.html`.
5. **Check it locally**: run `py -m http.server 8790` in this folder, then open
   `http://localhost:8790/?c=<key>`. Take still frames with `?c=<key>&shot=1&s=1&t=3000`
   (scene 1) and `&s=6&t=99999` (the closing card). Check that the name, the logo (it sits on a
   small white square, so a white logo will vanish: ask Milan for a dark version) and the colour look right.
6. **Publish straight away, without asking** (Milan's standing instruction, 2026-12-05): once the
   local check passes, commit (`Bemutató: <cég neve>`) and push to `main`
   (GitHub: `Pirintvisuals/tervolvaso-bemutato`). The live site deploys from that push; wait until
   it serves the new firm before handing over the link and message.
7. **Give Milan the link**: `https://tervolvaso-bemutato.vercel.app/?c=<key>` (Vercel, deploys from `main`).
   When he asks for "the message", write the reply in the shape below (see "Reply after they say yes").

## Reply after they say yes

The cold email always ends with *"Elküldhetem?"*; they answer something like *"igen, ránéznék"*.
Then Milan asks for the message. Write it in Hungarian, formal (Ön/Önök), short, signed
`Üdvözlettel: Pirint Milán`, containing:
- the link `https://tervolvaso-bemutato.vercel.app/?c=<key>`
- one or two lines on what they'll see (about 1 minute, plays by itself, a family house's plans →
  first version of the unpriced budget on their own item list, every quantity traceable to a sheet,
  missing items flagged; the data is modified)
- the offer: if they want to test it on their own real project, they send a full plan package
  (tervcsomag) and Milan runs it.

## Don't

- Don't change the scenes, texts or numbers for a client. The data is modified on purpose
  (no address, designer or client, and no real figure on any line). Only the comparison totals
  (230 / 140 / 86 / 114) are real.
- Don't remove the "Bemutató, egy valós ház alapján módosított adatokkal" strip.
- Don't delete other clients' lines or logos. Their links are already out.
- Don't put the link in a first cold message (see Milan's outreach rules). This link is sent
  only after the person has replied.

More detail (in Hungarian): `README.md`.
