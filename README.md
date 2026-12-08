# Allan Martínez — Portfolio

Next.js (App Router) + TypeScript. Design: "Spec Sheet" (paper / ink / one signal-blue accent, Archivo + Inter + IBM Plex Mono, hairline rules, square corners).

## Edit content
Everything lives in `lib/content.ts`: profile, stats, case studies, experience, skills.
- Fill the `[ADD: …]` outcome lines with real numbers.
- Add diagrams to `public/` and set `image: "/your-file.png"` on a case.
- Replace the `#` LinkedIn / GitHub links in `profile`.

## Theme
Colors and fonts are CSS variables at the top of `app/globals.css`.

## Run
```bash
npm install
npm run dev
```

## Deploy
Import the GitHub repo in Vercel (framework preset: Next.js). Every push to `main` deploys.
