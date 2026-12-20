import path from 'path';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, '.', '');
    return {
      server: {
        port: 3000,
        host: '0.0.0.0',
        proxy: {
          '/api': {
            target: process.env.VITE_BACKEND_URL || 'http://localhost:3000',
            changeOrigin: true,
          },
          '/health': {
            target: process.env.VITE_BACKEND_URL || 'http://localhost:3000',
            changeOrigin: true,
          },
          '/status': {
            target: process.env.VITE_BACKEND_URL || 'http://localhost:3000',
            changeOrigin: true,
          },
        },
      },
      preview: {
        allowedHosts: ['www.dspng.tech', 'dspng.tech'],
      },
      plugins: [
        react(),
        tailwindcss(),
        VitePWA({
          registerType: 'autoUpdate',
          includeAssets: ['robots.txt', 'sitemap.xml', 'apple-touch-icon.png', 'favicon.ico', 'favicon-96x96.png'],
          manifest: {
            name: 'Deeps Systems',
            short_name: 'Deeps Systems',
            description: 'Born-in-the-Cloud (BITC) optimization for PNG SMEs, finance, and logistics. High-performance digital outcomes.',
            theme_color: '#047857',
            background_color: '#0a0a0a',
            display: 'standalone',
            start_url: '/',
            scope: '/',
            icons: [
              {
                src: 'pwa-192x192.png',
                sizes: '192x192',
                type: 'image/png'
              },
              {
                src: 'pwa-512x512.png',
                sizes: '512x512',
                type: 'image/png'
              },
              {
                src: 'apple-touch-icon.png',
                sizes: '180x180',
                type: 'image/png'
              },
              {
                src: 'maskable-512x512.png',
                sizes: '512x512',
                type: 'image/png',
                purpose: 'maskable'
              }
            ]
          },
          workbox: {
            globPatterns: ['**/*.{js,css,html,ico,png,svg,woff2}'],
            navigateFallback: '/index.html',
            navigateFallbackDenylist: [/^\/assets\//, /\/[^/?]+\.[^/?]+$/],
            clientsClaim: true,
            skipWaiting: true
          }
        })
      ],

      resolve: {
        alias: {
          '@': path.resolve(__dirname, '.'),
        }
      }
    };
});
