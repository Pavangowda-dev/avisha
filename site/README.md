# avisha.work

A one-screen portfolio built as a polished-chrome 1960s portable television, standing in a dark studio and filling the browser window. All content plays on its screen, and only the screen scrolls.

The controls are on the set:

- **Regulators (dials)**, in the black column on the right: one per brand. Pressing one turns it to ON, its pilot lamp lights, and the TV tunes to that brand.
- **Two horizontal push-keys** on the chrome strip: **About Us** (with a small photo of you both on the key) and **What We Do**.
- **Rotary power switch** with a pilot lamp, **speaker toggle**, and the **nameplate**. Pressing the nameplate returns to CH 01.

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

## Adding a brand (a new channel)

1. Create a JSON file in `src/content/brands/`. **The file name sets the channel order**, so start it with a number:

   ```
   src/content/brands/
     01-brand-one.json     → CH 02
     02-brand-two.json     → CH 03
     03-brand-three.json   → CH 04
     04-brand-four.json    → CH 05
     05-your-new-brand.json → CH 06   (About Us moves to CH 07 automatically)
   ```

   CH 01 is always the home picture. About Us and What We Do are always the last two channels. Channel numbers, dials, the URL and "Next channel" all update on their own.

2. Fill it in. Every field is shown on screen:

   ```json
   {
     "slug": "your-new-brand",
     "name": "Your New Brand",
     "logo": "/logos/your-new-brand.svg",
     "type": "researched",
     "category": "D2C skincare",
     "year": 2025,
     "role": "Brand audit & consumer research",
     "brief": "What question were you answering, and why it mattered.",
     "lookedAt": "What you studied.",
     "findings": ["Finding one.", "Finding two.", "Finding three."],
     "recommendation": "What you'd do (researched) / what you did (worked on).",
     "outcome": "A one-line pull quote.",
     "images": [
       { "src": "/photos/your-new-brand-1.jpg", "alt": "What the image shows", "label": "Shown while src is empty" }
     ]
   }
   ```

   - `slug` becomes the shareable link: `avisha.work/#your-new-brand`. Use lowercase letters and hyphens.
   - `type` is `"researched"` or `"worked-on"`. It sets the tag on screen and switches the heading between **What we'd do** and **What we did**.
   - `findings` can hold any number of items; three reads best.
   - `images` can be empty (`[]`). An image with an empty `src` shows a labelled placeholder box at the same size, so the layout doesn't jump when the real photo arrives.

3. Add the logo (see below).

**How many brands fit:** the set is designed around four dials. With five or six brands, the dials shrink automatically to fit (tested with six). Beyond six, they get too small to turn comfortably.

---

## Replacing the photos

Put image files in `public/photos/` and point to them with paths that start with `/photos/…`.

| What | Where it's set | Shape | Suggested size |
|---|---|---|---|
| Both of you (CH 01, home) | `about.json` → `homePhoto.src` | 4:3 | 1600×1200 or larger |
| Both of you together (About Us key + top of About Us) | `about.json` → `aboutPhoto.src` | 4:3 | 1200×900 |
| Portraits | `about.json` → `people[n].portrait.src` | 1:1 (square) | 800×800 |
| Case-study images | brand JSON → `images[n].src` | 4:3 | 1200×900 |

- Always fill in `alt`: it's what screen readers announce.
- Export as **WebP or JPEG at about 80% quality** and keep each file under about 250 KB. Case-study images lazy-load, so they don't slow the first paint.
- The screen applies a light warm "broadcast" grade to photos automatically. You don't need to edit them for that.

## Replacing the logos

Logos live in `public/logos/` as **SVG**. The four sample marks are placeholders.

- **One colour only, on a transparent background.** The site uses the SVG as a stencil (a CSS mask) and colours it itself: light grey under the dials, amber when that dial is on, cream on the screen. The colour in the file doesn't matter. Its shape does.
- Use a **square-ish `viewBox`** (e.g. `0 0 100 100`) with a little padding around the mark.
- A logo that only exists as a raster image (PNG) needs vectorising first. Figma, Illustrator or a free online tracer will do it, and the result needs to be a single shape or path.
- `avisha.svg` is the small monogram next to the name on CH 01.

## The brand name (agency font)

The name "avisha" on the chrome nameplate and in the corner of CH 01 comes from one component, so you change it in one place. The current lettering is a **placeholder**.

- **To use a typeface:** put the font file in `public/fonts/`, add an `@font-face` rule for it to `src/styles/global.css`, then set `--font-brand` (and, if needed, `--brand-weight`, `--brand-tracking`, `--brand-case`) in `src/styles/tokens.css`.
- **To use a drawn logo:** save it as a one-colour SVG, for example `public/brand/wordmark.svg`, and set `"wordmark": "/brand/wordmark.svg"` in `about.json`. It replaces the text everywhere and takes on the chrome/amber colouring automatically.
- The name itself is `"brandName"` in `about.json`.

## Editing About Us, What We Do, names and contact details

Everything is in `src/content/about.json`: your names, the one-line description under them on CH 01, the About Us headline, intro and two profile cards, the **What We Do** headline (`whatWeDoHeadline`) and its three parts (`whatWeDo`), the email and both LinkedIn links.

In `headline`, wrap a word in asterisks (`*shelf*`) to set it in amber italics. Square brackets in the sample text, like `[Name One]`, mean "replace me". The email link removes the brackets automatically, so `[hello@avisha.work]` works as `hello@avisha.work` until you swap in the real address.

---

## How it's put together

```
src/
  components/
    Scene/          the dark studio and its key light
    Brand/          Wordmark (the one place the agency name is drawn)
    Television/     Television (chrome cabinet layout), Antenna, Screen
      controls/     Dial (brand regulators), PushKey (About Us / What We Do),
                    Power (rotary power switch, speaker toggle, nameplate)
    crt/            StaticCanvas, ChannelReadout, Scanlines, GlassOverlay
  screens/          HomeChannel, BrandChannel, AboutChannel, WhatWeDoChannel, Placeholder
  content/          brands/*.json, about.json, index.ts (loader + channel list)
  hooks/            useChannel (power / tuning / readout state + URL hash), useReducedMotion
  lib/              sound (synthesised, no audio files), timing (reads tokens.css)
  styles/           tokens.css (every colour, size and timing), global.css
scripts/
  bake-textures.mjs   regenerates the CRT grain texture
  prerender.mjs       build step: writes the switched-off set into dist/index.html
  shoot.mjs, check.mjs, hydrate-check.mjs   dev helpers (screenshots, behaviour checks)
```

- **Sizing.** The set is measured in `--u`, where 1u is 1% of the TV's width, so every part scales together. On laptops and desktops the set keeps fixed, near-square proportions (like a real portable TV, with a rounded 1.2:1 screen) and is as large as the window's height allows. On phones the set fills the window and the screen grows from 3:4 to a taller 3:5.2. Narrow and tall windows get the portrait set (screen on top, dials in a row, then the push-keys). The margins are `--stage-margin` and `--stage-margin-y` in `tokens.css`.
- **Screen layers**, bottom to top: content → static → readout → grain/scanlines → glass → vignette. All overlays ignore the pointer, so the content underneath scrolls normally.
- **Chrome.** The cabinet, bezel, knobs and antenna are drawn with CSS gradients, so there are no images to load. The chrome colours are the `--chrome-*` tokens in `tokens.css`. The CRT grain is the only texture image (`public/textures/grain.webp`, regenerated by `npm run bake-textures`).
- **Timings, colours, margins.** Change them in `src/styles/tokens.css`. The JavaScript reads the same values, so the static, readout and power animations stay in sync.
- **Sound** is off by default. The little toggle switch on the chrome strip turns it on, and the choice is remembered. The click, static and power-on sounds are synthesised in the browser, so there are no audio files.

### Accessibility

- Dials, push-keys, the nameplate, power and sound are real buttons with `aria-pressed` and labels such as "Channel 03: Brand Two".
- Tab reaches the controls first. The arrow keys, Home and End move between all the channel controls, and Enter or Space tunes. The focus ring is amber.
- The screen is a focusable, scrollable region that announces the channel ("Now showing: channel 03, Brand Two").
- With **reduce motion** turned on in the OS, the set skips the power-on, static, dial spin and antenna sway, and channels switch instantly.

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

`vercel.json` sets long-term caching for the hashed files in `/assets`. Channel links use the URL hash (`/#brand-one`), so no rewrite rules are needed.
