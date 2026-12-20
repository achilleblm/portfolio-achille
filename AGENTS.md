<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Portfolio — achillebalme.dev

Repo : im4R3S/portfolio-achille. Note vault : `10 Projets/Portfolio.md`.

## Stack
Next.js 16 · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion · Vercel.

## Commandes
`npm run dev` · `npm run build` · `npm run lint`

## Structure
`app/` pages · `components/` · `data/` contenu (projets, expérience) · `public/`.
Version macOS servie sous `/mac/` (vient du projet mon-mac).

## Décisions
- Site FR/EN, palette Cobalt, mode clair/sombre.
- Pas de section « fait avec l'IA ».
- Ne jamais mentionner les cours de répétition militaires.
- Objectif : sortir en premier sur une recherche « Achille Balme » (soigner SEO et metadata).

## Règles communes (Achille)
- Réponds en français. Code, noms de variables et messages de commit en anglais.
- Avant de finir une tâche : `npm run build` doit passer (et `npm run lint` s'il existe).
- Ne touche pas aux fichiers `.env*` et ne mets jamais de secret dans le code.
- Ne pousse pas sur `main` sans qu'Achille le demande. Petits commits, message clair.
- Contexte et décisions du projet : `~/Documents/Vault/10 Projets/` (note indiquée plus haut).
- En fin de session, résume en 3 lignes ce qui a changé, pour qu'Achille le note dans le vault.
