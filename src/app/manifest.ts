import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'ZENTRYO - Industrial Engineering & Automation Solutions',
    short_name: 'ZENTRYO',
    description: 'Premier global supplier of industrial engineering components, automation systems, and OEM parts.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f2f1ec',
    theme_color: '#111316',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  };
}