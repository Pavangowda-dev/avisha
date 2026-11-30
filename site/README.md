# avisha.work

A one-screen portfolio built as a polished-chrome 1960s portable television, standing in a dark studio and filling the browser window. All content plays on its screen, and only the screen scrolls.

The controls are on the set:

| Control | Channel | What's on screen |
|---|---|---|
| Nameplate (bottom strip) | **CH 01 · On Air** | The photo of you both, with your names in a "live" caption |
| Regulator 1 | **CH 02 · Spec Projects** | A sliding panel of project cards; opening one shows the full project |
| Regulator 2 | **CH 03 · Mock-ups** | A sliding gallery; opening one shows it large, with its caption |
| Regulator 3 | **CH 04 · Contact Us** | Email, LinkedIn, and a message form that opens the visitor's email app |
| Regulator 4 | **CH 05 · Play** | *Signal Hunt*, a small tuning game |
| Push-key 1 | **CH 06 · About Us** | The two of you, your profiles and contact links |
| Push-key 2 | **CH 07 · What We Do** | Your practice, in three parts |

Pressing a regulator turns it to ON, lights its pilot lamp and tunes the TV (with static). The rotary power switch, speaker toggle and pilot lamp work as you'd expect.

Every channel and every opened project has its own link, so they can be shared and the Back button works: `avisha.work/#spec-projects`, `avisha.work/#spec-projects/brand-two`, `avisha.work/#mock-ups/3`, `avisha.work/#play`.

Built with Vite, React, TypeScript, CSS Modules and Framer Motion. Fonts are self-hosted with Fontsource.

---

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck → build → prerender the set into dist/index.html
npm run preview    # serve the production build at http://localhost:4173
```

---

## Adding a spec project

Each spec project is one JSON file in `src/content/projects/`. The file name sets the order in the sliding panel, so start it with a number:

```
src/content/projects/
  01-project-one.json
  02-project-two.json
  03-project-three.json
  04-project-four.json
  05-your-new-project.json   ← add a file, and a card appears
```

Fill it in. Every field is shown on screen:

```json
{
  "slug": "your-brand",
  "name": "Your Brand",
  "title": "A relaunch idea for Your Brand",
  "logo": "/logos/your-brand.svg",
  "cover": { "src": "/photos/your-brand-cover.jpg", "alt": "What the cover shows", "label": "Shown while src is empty" },
  "type": "researched",
  "category": "D2C skincare",
  "year": 2025,
  "role": "Brand audit & positioning",
  "brief": "What question you were answering, and why it mattered.",
  "lookedAt": "What you studied.",
  "findings": ["Finding one.", "Finding two.", "Finding three."],
  "recommendation": "What you'd do (researched) / what you did (worked on).",
  "outcome": "A one-line pull quote.",
  "images": [
    { "src": "/photos/your-brand-1.jpg", "alt": "What the image shows", "label": "Shown while src is empty" }
  ]
}
```

- `name` is the **brand** (the big name on the card); `title` is the **project** (the line under it).
- `slug` becomes the project's link: `avisha.work/#spec-projects/your-brand`. Use lowercase letters and hyphens.
- `type` is `"researched"` or `"worked-on"`. It sets the tag and switches the heading between **What we'd do** and **What we did**.
- `cover` is the card image and the wide picture at the top of the project (16:9 works for both).
- `findings` can hold any number of items; three reads best. `images` can be empty (`[]`).
- Any picture with an empty `src` shows a labelled placeholder box at the same size, so the layout doesn't jump when the real photo arrives.

There's no limit to how many projects the panel holds: it slides through them all.

## Adding mock-ups

Mock-ups live in `src/content/mockups.json`: a one-line `headline`, then a list of `items`, each with a `title`, the `brand` it's for, the image (`src`, `alt`) and a one-line `caption`. Add or remove items freely; the gallery and the "Mock-up 03 / 06" counters update on their own.

## Contact, About Us, What We Do

Everything is in `src/content/about.json`:

- **Contact Us**: `contactHeadline`, plus `contact.email` and the two LinkedIn links (used on Contact Us, About Us and What We Do). The message form needs no server; it opens the visitor's email app with the message addressed to you and ready to send.
- **Spec Projects intro line**: `projectsHeadline`.
- **About Us**: `headline`, `intro`, the photo of you both (`aboutPhoto`) and the two profile cards (`people`).
- **What We Do**: `whatWeDoHeadline` and its three parts (`whatWeDo`).
- **CH 01**: your `names` and the one-line `tagline` under them.

In `headline`, wrap a word in asterisks (`*shelf*`) to set it in amber italics. Square brackets in the sample text, like `[Name One]`, mean "replace me". The email link removes the brackets automatically, so `[hello@avisha.work]` works as `hello@avisha.work` until you swap in the real address.

## The game (Play)

*Signal Hunt*: a picture is buried in static. Visitors turn the fine-tuning scale (drag it, scroll on it, or use the arrow keys) until it clears. The signal meter and the picture show how close they are, and holding the right spot locks the signal. There are three signals against the clock, then a "Contact us" button.

Its words are in `src/content/play.json`: the `intro`, one message per round in `rounds` (add a fourth line and there are four rounds), and the closing `cta`.

---

## Replacing the photos

Put image files in `public/photos/` and point to them with paths that start with `/photos/…`.

| What | Where it's set | Shape | Suggested size |
|---|---|---|---|
| Both of you (CH 01, home) | `about.json` → `homePhoto.src` | 4:3 | 1600×1200 or larger |
| Both of you together (About Us key + top of About Us) | `about.json` → `aboutPhoto.src` | 4:3 | 1200×900 |
| Portraits | `about.json` → `people[n].portrait.src` | 1:1 (square) | 800×800 |
| Spec project cover | project JSON → `cover.src` | 16:9 | 1600×900 |
| Spec project images | project JSON → `images[n].src` | 4:3 | 1200×900 |
| Mock-ups | `mockups.json` → `items[n].src` | 4:3 | 1600×1200 |

- Always fill in `alt`: it's what screen readers announce.
- Export as **WebP or JPEG at about 80% quality** and keep each file under about 250 KB. Images lazy-load, so they don't slow the first paint.
- The screen applies a light warm "broadcast" grade to photos automatically. You don't need to edit them for that.

## Replacing the logos

Logos live in `public/logos/` as **SVG**. The four brand marks (`brand-one.svg` …) are placeholders for your spec-project brands.

- **One colour only, on a transparent background.** The site uses the SVG as a stencil (a CSS mask) and colours it itself. The colour in the file doesn't matter. Its shape does.
- Use a **square-ish `viewBox`** (e.g. `0 0 100 100`) with a little padding around the mark.
- A logo that only exists as a raster image (PNG) needs vectorising first. Figma, Illustrator or a free online tracer will do it, and the result needs to be a single shape or path.
- `spec.svg`, `mockups.svg`, `contact.svg` and `play.svg` are the icons under the four regulators. `avisha.svg` is the small monogram next to the name on CH 01.

## The brand name (agency font)

The name "avisha" on the chrome nameplate and in the corner of CH 01 comes from one component, so you change it in one place. The current lettering is a **placeholder**.

- **To use a typeface:** put the font file in `public/fonts/`, add an `@font-face` rule for it to `src/styles/global.css`, then set `--font-brand` (and, if needed, `--brand-weight`, `--brand-tracking`, `--brand-case`) in `src/styles/tokens.css`.
- **To use a drawn logo:** save it as a one-colour SVG, for example `public/brand/wordmark.svg`, and set `"wordmark": "/brand/wordmark.svg"` in `about.json`. It replaces the text everywhere and takes on the chrome/amber colouring automatically.
- The name itself is `"brandName"` in `about.json`.

---

## How it's put together

```
src/
  components/
    Scene/          the dark studio and its key light
    Brand/          Wordmark (the one place the agency name is drawn)
    Television/     Television (chrome cabinet layout), Antenna, Screen
      controls/     Dial (the four regulators), PushKey (About Us / What We Do),
                    Power (rotary power switch, speaker toggle, nameplate)
    crt/            StaticCanvas, ChannelReadout, Scanlines, GlassOverlay
  screens/          HomeChannel, SpecProjectsChannel (+ ProjectDetail), MockupsChannel,
                    ContactChannel, PlayChannel (Signal Hunt), AboutChannel, WhatWeDoChannel,
                    Carousel (the sliding panel), Placeholder
  content/          projects/*.json, mockups.json, play.json, about.json,
                    index.ts (loader + the fixed channel list)
  hooks/            useChannel (power / tuning / readout state), useReducedMotion
  lib/              route (URL-hash router: channel + page inside it), sound, timing
  styles/           tokens.css (every colour, size and timing), global.css
scripts/
  bake-textures.mjs   regenerates the CRT grain texture
  prerender.mjs       build step: writes the switched-off set into dist/index.html
  shoot.mjs, check.mjs, hydrate-check.mjs, play-check.mjs   dev helpers (screenshots, behaviour checks)
```

- **Sizing.** The set is measured in `--u`, where 1u is 1% of the TV's width, so every part scales together. On laptops and desktops the set keeps fixed, near-square proportions (like a real portable TV, with a rounded 1.2:1 screen) and is as large as the window's height allows. On phones the set fills the window and the screen grows from 3:4 to a taller 3:5.2. Narrow and tall windows get the portrait set (screen on top, dials in a row, then the push-keys). The margins are `--stage-margin` and `--stage-margin-y` in `tokens.css`.
- **Screen layers**, bottom to top: content → static → readout → grain/scanlines → glass → vignette. All overlays ignore the pointer, so the content underneath scrolls normally.
- **Chrome.** The cabinet, bezel, knobs and antenna are drawn with CSS gradients, so there are no images to load. The chrome colours are the `--chrome-*` tokens in `tokens.css`. The CRT grain is the only texture image (`public/textures/grain.webp`, regenerated by `npm run bake-textures`).
- **Timings, colours, margins.** Change them in `src/styles/tokens.css`. The JavaScript reads the same values, so the static, readout and power animations stay in sync.
- **Sound** is off by default. The little toggle switch on the chrome strip turns it on, and the choice is remembered. The click, static and power-on sounds are synthesised in the browser, so there are no audio files.

### Accessibility

- Dials, push-keys, the nameplate, power and sound are real buttons with `aria-pressed` and labels such as "Channel 02: Spec Projects".
- Tab reaches the controls first. The arrow keys, Home and End move between all the channel controls, and Enter or Space tunes. The focus ring is amber.
- The screen is a focusable, scrollable region that announces the channel ("Now showing: channel 02, Spec Projects").
- With **reduce motion** turned on in the OS, the set skips the power-on, static, dial spin and antenna sway; channels switch instantly and the sliding panels hold still.
- The game's tuner is a real slider (arrow keys work), and its progress is announced to screen readers.

---

## Deploying to Vercel with avisha.work

1. **Put the project on GitHub.** The `site` folder is the project root.
2. **Import it in Vercel:** go to vercel.com, choose *Add New… → Project*, and pick the repository. Vercel detects Vite. Confirm these settings:
   - Framework preset: **Vite**
   - Root directory: **`site`** (only if the repository root is the parent folder)
   - Build command: **`npm run build`**
   - Output directory: **`dist`**

   Click **Deploy**. You'll get a `*.vercel.app` preview URL, so check it there first.
3. **Add the domain:** in the project, go to *Settings → Domains* and add `avisha.work`. When Vercel offers to, add `www.avisha.work` as well and redirect it to `avisha.work`.
4. **Point the domain's DNS at Vercel.** Do this at the registrar where you bought `avisha.work`. Vercel shows the exact records on the Domains page; use whatever it displays. Typically that's one of:
   - **A record:** host `@` → the IP address Vercel lists (for the apex `avisha.work`), plus a **CNAME** for `www` → the `…vercel-dns…` target Vercel lists, **or**
   - switching the domain's **nameservers** to the ones Vercel gives you, so Vercel manages DNS entirely.

   DNS can take a few minutes, and occasionally a few hours, to propagate. Vercel issues the HTTPS certificate automatically once the domain resolves.
5. **Publishing changes** after that: push to the main branch and Vercel rebuilds and redeploys automatically. Each pull request gets its own preview URL.

`vercel.json` sets long-term caching for the hashed files in `/assets`. Channel links use the URL hash (`/#spec-projects/brand-one`), so no rewrite rules are needed.
