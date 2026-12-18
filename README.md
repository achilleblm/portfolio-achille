# Achille Balme — Portfolio

Portfolio bilingue (FR `/`, EN `/en`) construit avec **Next.js 16**, **TypeScript**, **Tailwind CSS 4** et **Framer Motion**, déployé sur Vercel (`achillebalme.dev`).

- Direction visuelle : Bricolage Grotesque + Geist, mode clair/sombre, 5 palettes de couleurs au choix (cobalt, ultraviolet, émeraude, corail, graphite), carte « profile.ts » animée dans l'en-tête.
- Tout le contenu est dans `data/site.ts` (FR et EN côte à côte).
- **Version Mac** : le portfolio macOS interactif (`im4R3S/mon-mac`, Vite + React) est servi en statique sous `/mac/` (dossier `public/mac`). La page d'accueil en montre un aperçu vivant (`/mac/?embed`).

## Développer

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Mettre à jour la version Mac

Dans le dépôt `mon-mac` :

```bash
npm run build:mac          # génère dist/ avec la base /mac/
```

Puis copier le contenu de `dist/` dans `public/mac/` (sans `CV_Achille_Balme.pdf`, qui vit à la racine de `public/`).
