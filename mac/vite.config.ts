import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// `vite build --mode single` produit un seul fichier HTML autonome (pour l'aperçu).
// `vite build` produit le build classique, à déployer sur Vercel.
export default defineConfig(({ mode }) => ({
  base: mode === 'mac' ? '/mac/' : '/',
  plugins: [react(), tailwindcss(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  // Shared content lives one level up (../content), read by the main site too.
  server: { fs: { allow: ['..'] } },
  // Icons as separate cached files instead of base64 in the JS bundle (only the icons on screen are downloaded).
  build: mode === 'single' ? undefined : { assetsInlineLimit: 0, chunkSizeWarningLimit: 700 },
}))
