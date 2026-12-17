# Asma — the Arabic names of the stars

An atlas of 78 bright stars and the Arabic names they still carry: what each name means,
which figure the star belongs to, and when it is above the horizon over Cairo.

## Stack

Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind v4 with tokens in
`app/globals.css`, GSAP with `@gsap/react`, Lenis for smooth scroll, Three.js for the
star sphere on the home page. No other packages.

## Structure

```
app/
  layout.tsx              fonts (Geist, Geist Mono), metadata, JSON-LD, globals.css
  globals.css             @theme tokens, fluid type, @utility helpers
  robots.ts  sitemap.ts   built from the same data module as the pages
  icon.svg
  (site)/
    layout.tsx            Lenis, Navbar, Footer
    page.tsx              Hero, Statement, Figures, Featured, TonightTeaser
    _components/          one component per section, "use client" only where needed
    data/                 stars.js, constellations.js, background.js
    actions/              sky-for-night.ts — server action, returns { success, message, sky }
    about/  stars/  stars/[slug]/  tonight/
lib/sky.ts                sidereal time, alt/az, formatters
```

## Data

`app/(site)/data/stars.js` holds 78 stars: slug, Latin name, Arabic name, transliteration,
meaning, constellation, Bayer letter, magnitude, RA/Dec (J2000), distance, spectral type and
a one-line note. Positions and magnitudes come from the HYG catalogue v4.1.
`constellations.js` holds 9 figures as slug pairs; the SVG drawings are projected from the
same coordinates at render time, so a figure can never drift from the chart.

## Sky computation

`lib/sky.ts` computes Greenwich mean sidereal time from the Julian date, adds the longitude
to get local sidereal time, subtracts right ascension for the hour angle, and converts with
declination and latitude into altitude and azimuth. Used in the browser (home, star pages,
tonight) and on the server (the `skyForNight` action). No refraction, no precession from
J2000, no planets.

## Run

```bash
npm install
npm run dev
```

`SITE_URL` is optional and only sets `metadataBase`, the sitemap and robots host.

## Data license

The star positions, magnitudes, distances and spectral types in `app/(site)/data/stars.js`
are derived from the **HYG Database v4.1** by the astronexus project
(https://codeberg.org/astronexus/hyg, mirrored at https://github.com/astronexus/HYG-Database),
used under the **Creative Commons Attribution-ShareAlike 4.0 International license**
(CC BY-SA 4.0, https://creativecommons.org/licenses/by-sa/4.0/).

Changes made: a subset of 78 stars with proper names was selected from the full catalogue, the
columns `proper`, `con`, `bayer`, `mag`, `ra`, `dec`, `dist` and `spect` were kept, values were
rounded, and the rows were reformatted into a JavaScript module. Arabic names, transliterations,
meanings and notes were written for this project and are not from HYG. The derived data in
`app/(site)/data/stars.js` stays under CC BY-SA 4.0; the application code is not affected by
that license.

License texts shipped in this repository: `LICENSE-HYG.txt` (the upstream license file) and
`LICENSE-CC-BY-SA-4.0.txt` (the full legal code).
