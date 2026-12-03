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
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Precache everything: app, every article chunk, the search index, fonts, icons.
        globPatterns: ['**/*.{js,css,html,svg,png,woff2,json,webmanifest}'],
        maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
        cacheId: `scil-v${pkg.version}`,
        cleanupOutdatedCaches: true,
        navigateFallback: 'index.html',
        // version.json must always come from the network, so the tally shows the live release.
        globIgnores: ['version.json'],
      },
      devOptions: { enabled: false },
    }),
  ],
});
