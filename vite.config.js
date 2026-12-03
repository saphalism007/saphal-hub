import { defineConfig } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';
import fs from 'node:fs';
import contentPlugin from './scripts/content-plugin.js';

const pkg = JSON.parse(fs.readFileSync('./package.json', 'utf8'));

export default defineConfig({
  // Relative base so the same build works on GitHub Pages under /saphal-hub/
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
  },
  server: { host: true, port: 5173 },
  preview: { host: true, port: 4173 },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900,
  },
  plugins: [
    contentPlugin(),
    VitePWA({
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png', 'icons/*.png', 'icons/*.svg', 'logo.svg'],
      manifest: {
        id: './',
        name: 'Saphal Hub',
        short_name: 'Saphal Hub',
        description: 'The practice library and toolkit for a Chartered Accountant in Nepal, by Saphal & Associates, Chartered Accountants.',
        start_url: './',
        scope: './',
        display: 'standalone',
        orientation: 'any',
        background_color: '#fdfbf6',
        theme_color: '#16273c',
        categories: ['business', 'finance', 'productivity', 'education'],
        // Long press the app icon on Android (and right click on desktop) for these.
        shortcuts: [
          { name: 'Calculator', short_name: 'Calculator', url: './#/tools/calc?tab=calc', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
          { name: 'Date converter', short_name: 'Dates', url: './#/tools/date', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
          { name: 'Nepali calendar', short_name: 'Calendar', url: './#/tools/calendar', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
          { name: 'Work', short_name: 'Work', url: './#/work', icons: [{ src: 'icons/icon-192.png', sizes: '192x192' }] },
        ],
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache only the app itself (screens, tools, styles, icons), so installing a new version is
        // quick and small. Safari on the Mac could stall on the old 390 file install and never update.
        // Articles, the search index and maths fonts are cached the first time they load, and the app
        // fetches every article quietly after it opens (warmArticles in src/lib/content.js), so the whole
        // library still works offline.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,json,webmanifest}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        cacheId: `scil-v${pkg.version}`,
        cleanupOutdatedCaches: true,
        navigateFallback: 'index.html',
        // version.json must always come from the network, so the tally shows the live release.
        globIgnores: ['version.json', 'assets/[0-9][0-9]-*.js', 'assets/_virtual_search-index-*.js', 'assets/KaTeX_*'],
        runtimeCaching: [{
          urlPattern: ({ url }) => url.pathname.includes('/assets/'),
          handler: 'CacheFirst',
          options: { cacheName: 'scil-assets', expiration: { maxEntries: 900, purgeOnQuotaError: true } },
        }],
      },
      devOptions: { enabled: false },
    }),
  ],
});
