import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://phystools.github.io',
  integrations: [
    starlight({
      title: 'phystools',
      description: 'Hardware-roofline GPU physics simulators, robotics & RL tools.',
      logo: {
        src: './src/assets/robot-logo.svg',
        alt: 'phystools pixel-art robot logo',
      },
      favicon: '/favicon.svg',
      social: [
        { icon: 'github', label: 'GitHub', href: 'https://github.com/phystools' },
      ],
      customCss: ['./src/styles/custom.css'],
      head: [
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        },
        {
          tag: 'link',
          attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;600;700&display=swap',
          },
        },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://phystools.github.io/og-image.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'phystools — Hardware-roofline GPU physics & RL tools' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://phystools.github.io/og-image.png' } },
      ],
      sidebar: [
        { label: 'Home', link: '/' },
        { label: 'Projects Directory', link: '/projects/' },
        {
          label: 'Projects',
          items: [
            { label: 'Chrono Documentation ↗', link: 'https://phystools.github.io/Chrono/' },
            { label: 'Chrono Benchmarks ↗', link: 'https://phystools.github.io/Chrono/benchmarks/' },
            { label: 'Chrono Studio ↗', link: 'https://phystools.github.io/Chrono/guides/studio/' },
          ],
        },
        { label: 'License (MITNC-1.0)', link: '/license/' },
      ],
    }),
  ],
});
