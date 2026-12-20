> Ce dossier fait partie du dépôt `portfolio-achille` : il est construit automatiquement sous `/mac/` par `npm run build` à la racine. Les projets viennent de `../content/projects.ts`.

# Mon Mac — portfolio façon macOS

Stack : Vite + React 19 + TypeScript + Tailwind v4 + Zustand + motion.

## Démarrer
    npm install
    npm run dev                    # développement
    npm run build                  # production -> dist/
    npx vite build --mode single   # un seul fichier HTML (aperçu)

## Personnaliser
- Tout le contenu (nom, bio, projets, CV, e-mail, LinkedIn, GitHub, ville pour la météo) : `src/content.ts`.
- Ton CV en PDF : `public/CV_Achille_Balme.pdf` (chemin dans `cvUrl`).
- Icônes du Dock : `src/assets/icons/*.webp` (remplace le fichier du même nom).

## Déployer sur Vercel
Importer le dépôt GitHub dans Vercel : preset « Vite », build `npm run build`, sortie `dist`.

## Notes
- La météo utilise Open-Meteo (sans clé).
- Vérifie la licence des icônes que tu ajoutes (les icônes Apple restent la propriété d'Apple).
