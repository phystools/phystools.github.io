import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://phystools.github.io',
  integrations: [
    starlight({
      title: 'phystools',
      description: 'Hardware-roofline GPU rigid, soft-body, cloth & Render2Sim2Real physics simulators, bare-metal pure-compute ML/ISA engines, and zero-copy embodied-AI toolchains.',
      logo: {
        light: './src/assets/phystools-lockup-light.svg',
        dark: './src/assets/phystools-lockup-dark.svg',
        replacesTitle: true,
        alt: 'phystools',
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
            href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Roboto+Mono:wght@400;500;700&display=swap',
          },
        },
        { tag: 'meta', attrs: { property: 'og:image', content: 'https://phystools.github.io/og-image.png' } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { property: 'og:image:alt', content: 'phystools — Hardware-roofline GPU physics & embodied-AI tools' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: 'https://phystools.github.io/og-image.png' } },
        { tag: 'script', attrs: { type: 'module', src: '/enhance.js' } },
      ],
      sidebar: [
        {
          label: 'Organization',
          collapsed: false,
          items: [
            { label: 'Home', link: '/' },
            { label: 'Projects Directory', link: '/projects/' },
            { label: 'License (MITNC-1.0)', link: '/license/' },
          ],
        },
        {
          label: 'ChronoLogic Docs',
          collapsed: false,
          items: [
            { label: 'ChronoLogic Overview (v4.3.0) ↗', link: 'https://phystools.github.io/ChronoLogic/' },
            { label: 'ChronoLogic Engine (v0.2.0) ↗', link: 'https://github.com/phystools/ChronoLogicEngine' },
            { label: "Beginner's Guide & Conversion ↗", link: 'https://phystools.github.io/ChronoLogic/guides/beginner/' },
            { label: 'V4.1 Render2Sim2Real & Model Zoo ↗', link: 'https://phystools.github.io/ChronoLogic/guides/v4-render2sim2real/' },
            { label: '9-Silicon Architecture Audit ↗', link: 'https://phystools.github.io/ChronoLogic/guides/architecture-audit/' },
            { label: 'V3 Soft Bodies & Cloth ↗', link: 'https://phystools.github.io/ChronoLogic/guides/v3-soft-body-and-cloth/' },
            { label: 'Accurate Physics & 237 Proofs ↗', link: 'https://phystools.github.io/ChronoLogic/guides/v2-physics-and-verification/' },
            { label: 'Porting (PhysX / Newton / Brax) ↗', link: 'https://phystools.github.io/ChronoLogic/guides/advanced/' },
            { label: 'Benchmarks & Leaderboard ↗', link: 'https://phystools.github.io/ChronoLogic/leaderboard/' },
            { label: 'ChronoLogic Studio ↗', link: 'https://phystools.github.io/ChronoLogic/guides/studio/' },
          ],
        },
      ],
    }),
  ],
});
