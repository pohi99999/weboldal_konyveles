import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Pohánka és Társa Kft. - Könyvelés és Adótanácsadás',
    short_name: 'Pohánka Könyvelés',
    description: 'Professzionális könyvelési szolgáltatások, bérszámfejtés és adótanácsadás KKV-k számára Pohánka Józsefné szakmai vezetésével.',
    start_url: '/',
    display: 'standalone',
    background_color: '#f8fafc',
    theme_color: '#0f172a',
    lang: 'hu',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  }
}
