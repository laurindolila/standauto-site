// @ts-check
// Configuração do site StandAuto (Docusaurus)
// Documentação: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'StandAuto',
  tagline: 'Gestão simples do seu stand de automóveis, diretamente na consola',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  // Endereço final do site no GitHub Pages
  url: 'https://laurindolila.github.io',
  baseUrl: '/standauto-site/',

  // Configuração para publicar no GitHub Pages
  organizationName: 'laurindolila', // utilizador do GitHub
  projectName: 'standauto-site', // nome do repositório
  deploymentBranch: 'gh-pages', // ramo onde o site é publicado
  trailingSlash: false, // recomendado para o GitHub Pages

  onBrokenLinks: 'throw',

  // Site em português de Portugal
  i18n: {
    defaultLocale: 'pt-PT',
    locales: ['pt-PT'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/laurindolila/standauto-site/tree/develop/',
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ['rss', 'atom'],
            xslt: true,
          },
          editUrl: 'https://github.com/laurindolila/standauto-site/tree/develop/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/docusaurus-social-card.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'StandAuto',
        logo: {
          alt: 'Logótipo StandAuto',
          src: 'img/logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'tutorialSidebar',
            position: 'left',
            label: 'Manual',
          },
          {to: '/blog', label: 'Blog', position: 'left'},
          {to: '/equipa', label: 'Equipa', position: 'left'},
          {
            href: 'https://github.com/laurindolila/standauto',
            label: 'Código da aplicação',
            position: 'right',
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Documentação',
            items: [
              {label: 'Manual do utilizador', to: '/docs/intro'},
            ],
          },
          {
            title: 'Projeto',
            items: [
              {label: 'Aplicação (GitHub)', href: 'https://github.com/laurindolila/standauto'},
              {label: 'Wiki', href: 'https://github.com/laurindolila/standauto/wiki'},
            ],
          },
          {
            title: 'Mais',
            items: [
              {label: 'Blog', to: '/blog'},
              {label: 'Código do site', href: 'https://github.com/laurindolila/standauto-site'},
            ],
          },
        ],
        copyright: `© ${new Date().getFullYear()} StandAuto — Marcio Galamba, David Silva e Laurindo Lila. Feito com Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['python', 'bash'],
      },
    }),
};

export default config;