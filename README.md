<div align="center">

<h1>achillebalme.dev</h1>

<p>Mon portfolio, en français et en anglais, avec un bureau macOS jouable dans le navigateur.</p>

<p><img alt="Next.js 16" src="https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs&logoColor=white"> <img alt="React 19" src="https://img.shields.io/badge/React-19-149ECA?logo=react&logoColor=white"> <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white"> <img alt="Tailwind CSS 4" src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white"> <img alt="Vite 8" src="https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white"> <img alt="Playwright" src="https://img.shields.io/badge/Tests-Playwright-2EAD33"></p>

<p><a href="https://achillebalme.dev"><strong>Voir le site</strong></a> · <a href="https://achillebalme.dev/mac/"><strong>Ouvrir le Mac</strong></a> · <a href="https://github.com/im4R3S/portfolio-achille/actions/workflows/ci.yml"><strong>CI</strong></a></p>

<img src="docs/preview.webp" alt="Accueil du portfolio, sur ordinateur et mobile" width="880">

</div>

## Ce qu’il y a dedans

- Une page par projet : contexte, rôle, réalisation, résultat et captures.
- Un mode clair et un mode sombre, cinq palettes, et une palette de commandes avec <kbd>⌘</kbd> <kbd>K</kbd>.
- Une version Mac avec Finder, Musique, Terminal, Safari et une interface mobile.
- Une mesure d’audience sans cookie.

## Démarrer

Il faut Node 24 (`nvm use` lit `.nvmrc`). Aucune variable d’environnement n’est nécessaire.

```sh
npm ci
npm run dev      # http://localhost:3000, construit aussi le Mac au premier lancement
```

| Commande | Rôle |
| --- | --- |
| `npm run build` | Construit le Mac puis le site |
| `npm run build:mac` | Reconstruit seulement le Mac |
| `npm run lint` | Vérifie le code |
| `npm run test:e2e` | Lance les tests Playwright sur ordinateur et mobile, après un build |
| `npm run screenshots` | Refait les captures des projets depuis leurs sites |

Pour travailler sur le Mac seul : `cd mac && npm ci && npm run dev`.

## Comment ça marche

```mermaid
flowchart LR
  C["content/projects.ts<br>source unique des projets"] --> S["Site Next.js<br>app/"]
  C --> M["Mac Vite<br>mac/"] -->|build| P["public/mac/"]
  S --> V["achillebalme.dev"]
  P --> V
```

`public/mac/` est généré à chaque build et n’est pas suivi par Git.

## Où intervenir

| Je veux modifier… | Fichiers |
| --- | --- |
| Les projets, sur le site et le Mac | `content/projects.ts` |
| Les textes, le parcours, les compétences | `data/site.ts` |
| L’identité et les notes du Mac | `mac/src/content.ts` |
| La confidentialité | `data/legal.ts` |
| Les captures | `public/projets/*.webp` |
| Les en-têtes de sécurité et la CSP | `next.config.ts` |

## Qualité

À chaque push, la CI vérifie les dépendances, le lint, le build et les parcours de bout en bout : pages FR et EN, études de cas, 404, Mac, sitemap et en-têtes de sécurité. Un second workflow refait les captures des projets et ouvre une pull request si elles ont changé.

## Déploiement

Vercel publie `main` sur [achillebalme.dev](https://achillebalme.dev). Chaque autre branche reçoit une prévisualisation. Partir de `main`, créer une branche courte, puis ouvrir une pull request.
