import { defineConfig } from 'vite'
import { svelte } from '@sveltejs/vite-plugin-svelte'
import { VitePWA } from 'vite-plugin-pwa'

// Auf GitHub Pages liegt die App unter /ferienlernapp/.
// Fuer lokale Entwicklung ('npm run dev') soll die base '/' sein.
const base = process.env.NODE_ENV === 'production' ? '/ferienlernapp/' : '/'

// Build-Zeitpunkt (deutsche Zeit) als sichtbare Versionsnummer in der App.
const buildStamp = new Date().toLocaleString('de-DE', {
  timeZone: 'Europe/Berlin', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
})

export default defineConfig({
  base,
  define: { __APP_VERSION__: JSON.stringify(buildStamp) },
  plugins: [
    svelte(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.svg', 'icons/*.png'],
      manifest: {
        name: 'Startklar fuer die 3. Klasse',
        short_name: 'Lisa lernt',
        description: 'Bunte Weltraum-Lern-App fuer Mathe und Deutsch',
        lang: 'de',
        theme_color: '#5b3fd6',
        background_color: '#0b1026',
        display: 'standalone',
        orientation: 'any',
        start_url: '.',
        scope: '.',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,ico,woff2,mp3}'],
        // Neue Version sofort aktivieren (nicht erst nach Antippen des Hinweises),
        // damit Updates zuverlaessig auf dem Handy ankommen.
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true
      }
    })
  ]
})
