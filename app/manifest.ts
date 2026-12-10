import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Resolute Elevator',
    short_name: 'Resolute',
    description: 'Factory-built modular elevator systems, modernization and service from Burlington, NC.',
    start_url: '/',
    display: 'standalone',
    background_color: '#F3F1EC',
    theme_color: '#F3F1EC',
    icons: [
      { src: '/icon.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/apple-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  };
}
