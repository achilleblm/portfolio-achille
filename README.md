# Achille Balme — Portfolio

[![CI](https://github.com/im4R3S/portfolio-achille/actions/workflows/ci.yml/badge.svg)](https://github.com/im4R3S/portfolio-achille/actions/workflows/ci.yml)

Portfolio bilingue (FR `/`, EN `/en`) construit avec **Next.js 16**, **TypeScript** et **Tailwind CSS 4**, déployé sur Vercel (`achillebalme.dev`).

- Mode clair/sombre, 5 palettes (cobalt par défaut), carte « profile.ts » dans l’en-tête.
- Une page par projet : `/projets/<id>` et `/en/projects/<id>` (contexte, rôle, réalisation, résultat, captures).
- **Version Mac** (`mac/`, Vite + React) : un bureau macOS interactif servi sous `/mac/`.
- Mesure d’audience anonyme avec Vercel Web Analytics (sans cookie).

## Où modifier le contenu

| Contenu | Fichier |
| --- | --- |
| Projets (site **et** Mac) | `content/projects.ts` |
| Textes du site, parcours, compétences | `data/site.ts` |
| Identité, CV et notes du Mac | `mac/src/content.ts` |
| Confidentialité | `data/legal.ts` |
| Captures des projets | `public/projets/*.webp` (1440×900 ordinateur, 390×844 @2x mobile) |

Les projets n’existent qu’à un seul endroit : `content/projects.ts`. Le site et le Mac le lisent tous les deux, donc une mise à jour apparaît partout.

## Développer

```bash
npm install
npm run dev        # construit le Mac une fois si besoin, puis http://localhost:3000
npm run build      # construit le Mac (mac/ → public/mac/) puis le site
npm run build:mac  # reconstruit seulement le Mac
npm run lint
npm run test:e2e     # tests Playwright (desktop + mobile) sur le build de production
npm run screenshots  # refait les captures des projets depuis leurs sites
```

## Qualité

- **CI** (`.github/workflows/ci.yml`) : à chaque push, lint, build et tests de bout en bout (pages FR/EN, études de cas, 404, ⌘K, Mac, sitemap, en-têtes de sécurité).
- **Captures** (`.github/workflows/screenshots.yml`) : chaque lundi, les captures sont refaites depuis les sites (`shotUrl` dans `content/projects.ts`) et une pull request est ouverte si elles ont changé.
- **Transitions** : View Transitions entre l’accueil et les études de cas (désactivées si « réduire les animations » est actif).
- **Impression** : ⌘P ou la commande « Imprimer » de ⌘K donne une version claire, façon CV.

`public/mac/` est généré à chaque build (il n’est plus versionné). Pour travailler sur le Mac seul : `cd mac && npm run dev`.

## Historique

Le Mac vivait dans le dépôt `im4R3S/mon-mac`, qu’il fallait construire puis copier à la main dans `public/mac`. Son code est maintenant dans `mac/` : un seul dépôt, un seul déploiement.
