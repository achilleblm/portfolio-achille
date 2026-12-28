<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portfolio — achillebalme.dev

Repo : achilleblm/portfolio-achille. Note vault : `10 Projets/Portfolio.md`.

## Stack
Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Vercel (+ Web Analytics anonyme).
Version Mac : Vite + React + Zustand + Motion, dans `mac/`, construite dans `public/mac/` au build.
Tests : Playwright (`e2e/`), CI GitHub Actions (`.github/workflows/`).

## Commandes
`npm run dev` · `npm run build` · `npm run lint` · `npm run test:e2e`

## Structure
- `content/projects.ts` : projets (lus par le site **et** le Mac, un seul endroit à modifier)
- `data/` : textes du site, parcours, compétences, confidentialité (`legal.ts`)
- `app/` pages FR (`(fr)/`) et EN (`en/`), `app/api/music/search` (recherche de titres pour le Mac)
- `components/` · `public/` · `mac/` (bureau macOS servi sous `/mac/`)

## Décisions
- Site FR/EN, palette Cobalt, mode clair/sombre.
- Pas de section « fait avec l'IA ».
- Ne jamais mentionner les cours de répétition militaires.
- Objectif : sortir en premier sur une recherche « Achille Balme » (soigner SEO et metadata).
- Sécurité : CSP stricte sur le site et sur `/mac` (`next.config.ts`) ; toute nouvelle source externe doit y être ajoutée et décrite dans `data/legal.ts`.
- Musique du Mac : morceaux complets du catalogue libre Audius, titres connus en extraits de 30 s (recherche iTunes via `/api/music/search`). Pas de lecture complète de titres sous licence.
- Accessibilité : contraste AA, zones de clic ≥ 24 px (exception assumée : feux des fenêtres du Mac, fidèles à macOS).

## Règles communes (Achille)
- Réponds en français. Code, noms de variables et messages de commit en anglais.
- Avant de finir une tâche : `npm run build` doit passer (et `npm run lint` s'il existe).
- Ne touche pas aux fichiers `.env*` et ne mets jamais de secret dans le code.
- Ne pousse pas sur `main` sans qu'Achille le demande. Petits commits, message clair.
- Contexte et décisions du projet : `~/Documents/Vault/10 Projets/` (note indiquée plus haut).
- En fin de session, résume en 3 lignes ce qui a changé, pour qu'Achille le note dans le vault.
