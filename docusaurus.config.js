// @ts-check
// Note: type annotations allow type checking and IDEs autocompletion

const lightCodeTheme = require('prism-react-renderer').themes.github;
const darkCodeTheme = require('prism-react-renderer').themes.dracula;
/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'TimposuLabs',
  tagline: 'Tempat Belajar Yang Asik dan Menyenangkan',
  url: 'https://timposulabs.com',
  baseUrl: '/',
  onBrokenLinks: 'throw',
  markdown: {
    mermaid: true,
    // @ts-ignore
    hooks: {
      onBrokenMarkdownLinks: 'warn', // or 'throw', 'ignore', or a custom function
    },
  },
  themes: ['@docusaurus/theme-mermaid'],
  favicon: 'img/timposulabs.png',
  organizationName: 'TimposuLabs', // Usually your GitHub org/user name.
  projectName: 'TimposuLabs.github.io', // Usually your repo name.
  trailingSlash: false, // custom Github Pages

  // Import custom script
  scripts: [
    // Google Ads
    {
      src: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4504493660273886',
      async: true,
      crossorigin: 'anonymous',
    }
  ],
  clientModules: ['./src/clientModules/gtag.js'],

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          // Please change this to your repo.
          editUrl: 'https://github.com/TimposuLabs/TimposuLabs.github.io/tree/main/',
        },
        blog: {
          showReadingTime: true,
          blogSidebarCount: 10,
          // Please change this to your repo.
          // editUrl: 'https://github.com/TimposuLabs/TimposuLabs.github.io/tree/main/',
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'),
        },
        gtag: {
          trackingID: 'G-5NK2V38RCW',
          anonymizeIP: true,
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      image: 'img/timposulabs-home.png',
      // // algolia search
      // algolia: {
      //   apiKey: "86bb44d643cacc23505267e5049716b9",
      //   indexName: "TimposuLabs",
      //   appId: "EA5OG72GYH",
      // },
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: false,
      },
      navbar: {
        title: 'TimposuLabs',
        logo: {
          alt: 'TimposuLabs Logo',
          src: 'img/logo-topekox.svg',
        },
        items: [
          // {
          //   position: 'left',
          //   to: 'https://udemy.com/',
          //   label: 'Kelas Online',
          // },
          // {
          //   position: 'left',
          //   label: 'Promo',
          //   items: [
          //       {
          //           to: 'https://udemy.com/',
          //           label: 'Promo Kelas Online',
          //       },
          //       {
          //           to: 'https://udemy.com/',
          //           label: 'Promo Kelas Online di Udemy',
          //       },               
          //   ]
          // },
          // {
          //   type: 'doc',
          //   docId: 'intro',
          //   position: 'left',
          //   label: 'Docs',
          // },
          {
            position: 'left',
            label: 'Programming',
            items: [
              {
                to: '/java/',
                label: 'Java',
              },
              {
                to: '/python/',
                label: 'Python',
              },
              {
                to: '/kotlin/',
                label: 'Kotlin',
              },
              {
                to: '/nodejs/',
                label: 'Node.js',
              },
            ],
          },
          {
            position: 'left',
            label: 'Java',
            items: [
              {
                to: '/java/',
                label: 'Java',
              },
              {
                to: '/spring/',
                label: 'Spring',
              },
            ],
          },
          {
            position: 'left',
            label: 'Javascript',
            items: [
              {
                to: '/nodejs/',
                label: 'Node.js',
              },
              {
                to: '/nodejs/express',
                label: 'Express.js',
              },
              {
                to: '/react/',
                label: 'React',
              },
            ],
          },
          {
            position: 'left',
            label: 'DevOps',
            items: [
              {
                to: '/docker/',
                label: 'Docker',
              },
            ],
          },
          {
            position: 'left',
            label: 'Machine Learning',
            items: [
              {
                to: '/machine-learning/',
                label: 'Machine Learning',
              },
              {
                to: '/python/',
                label: 'Python',
              },
              {
                to: '/pandas/',
                label: 'Pandas',
              },
              {
                to: '/numpy/',
                label: 'NumPy',
              },
              {
                to: '/matplotlib/',
                label: 'Matplotlib',
              },
              {
                to: '/scikit-learn/',
                label: 'Scikit-learn',
              },
              {
                to: '/supervised/',
                label: 'Supervised Learning',
              },
              {
                to: '/deeplearning/',
                label: 'Deep Learning',
              },
            ],
          },
          {to: '/blog', label: 'Blog', position: 'left'},
          {
            href: 'https://saweria.co/TimposuLabs',
            label: 'Donasi',
            position: 'right',
          },               
          {
            href: 'https://www.youtube.com/@TimposuLabs',
            label: 'Youtube',
            position: 'right',
          },
          {
            href: 'https://github.com/TimposuLabs',
            label: 'Github',
            position: 'right',
          },     
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Pages',
            items: [
              {
                label: 'About',
                to: '/about',
              },
              {
                label: 'Contact',
                to: '/contact',
              },
              {
                label: 'Blog Archive',
                to: '/blog/archive',
              },
              {
                label: 'Terms & Conditions',
                to: '/terms-conditions',
              },
              {
                label: 'Privacy Policy',
                to: '/privacy-policy',
              },
            ],
          },
          {
            title: 'Social Media',
            items: [
              {
                label: 'Youtube',
                href: 'https://www.youtube.com/@TimposuLabs',
              },    
              {
                label: 'Facebook',
                href: 'https://www.facebook.com/TimposuLabs',
              },
              {
                label: 'Instagram',
                href: 'https://www.instagram.com/timposulabs',
              },             
            ],
          },
          {
            title: 'Link',
            items: [
              {
                label: 'Donasi',
                href: 'https://saweria.co/TimposuLabs',
              },
              {
                label: 'GitHub',
                href: 'https://github.com/TimposuLabs',
              },
              {
                label: 'Diskusi',
                href: 'https://github.com/TimposuLabs/forum/discussions/categories/tanya-jawab',
              },
            ],
          },
        ],
        copyright: `🐒 ${new Date().getFullYear()} &bull; TimposuLabs &bull; Build with Love 🚀`,
      },
      prism: {
        theme: lightCodeTheme,
        darkTheme: darkCodeTheme,
        additionalLanguages: ['java', 'properties', 'ruby', 'python', 'kotlin', 'javascript', 'typescript', 'bash', 'docker', 'yaml', 'json', 'ini'],
      },
    }),

  plugins: [
    async function myPlugin() {
      return {
        name: 'tailwind-plugin',
        configurePostCss(opts) {
          opts.plugins.push(require('tailwindcss'));
          opts.plugins.push(require('autoprefixer'));
          return opts;
        },
      };
    },
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'java',
          path: 'tutorial/java/',
          routeBasePath: 'java',
          sidebarPath: require.resolve('./sidebars.js'),
          // editUrl: 'https://github.com/TimposuLabs/TimposuLabs.github.io/tree/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'kotlin',
          path: 'tutorial/kotlin/',
          routeBasePath: 'kotlin',
          sidebarPath: require.resolve('./sidebars.js'),
          // editUrl: 'https://github.com/TimposuLabs/TimposuLabs.github.io/tree/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'nodejs',
          path: 'tutorial/nodejs/',
          routeBasePath: 'nodejs',
          sidebarPath: require.resolve('./sidebars.js'),
          // editUrl: 'https://github.com/TimposuLabs/TimposuLabs.github.io/tree/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'htmx',
          path: 'tutorial/htmx/',
          routeBasePath: 'htmx',
          sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'spring',
          path: 'tutorial/spring/',
          routeBasePath: 'spring',
          sidebarPath: require.resolve('./sidebars.js'),
      },
    ],   
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'docker',
          path: 'tutorial/docker/',
          routeBasePath: 'docker',
          sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'react',
          path: 'tutorial/react/',
          routeBasePath: 'react',
          sidebarPath: require.resolve('./sidebars.js'),
      },
    ],   
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'python',
          path: 'tutorial/python',
          routeBasePath: 'python',
          sidebarPath: require.resolve('./sidebars.js'),
          // editUrl: 'https://github.com/TimposuLabs/TimposuLabs.github.io/tree/main/',
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'machine-learning',
          path: 'tutorial/machine-learning',
          routeBasePath: 'machine-learning',
          sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'pandas',
          path: 'tutorial/pandas',
          routeBasePath: 'pandas',
          sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'numpy',
          path: 'tutorial/numpy',
          routeBasePath: 'numpy',
          sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'matplotlib',
          path: 'tutorial/matplotlib',
          routeBasePath: 'matplotlib',
          sidebarPath: require.resolve('./sidebars.js'),
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'scikit-learn',
          path: 'tutorial/scikit-learn',
          routeBasePath: 'scikit-learn',
          sidebarPath: require.resolve('./sidebars.js'),
          remarkPlugins: [require('remark-math').default],
          rehypePlugins: [require('rehype-katex').default],
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'supervised',
          path: 'tutorial/supervised',
          routeBasePath: 'supervised',
          sidebarPath: require.resolve('./sidebars.js'),
          remarkPlugins: [require('remark-math').default],
          rehypePlugins: [require('rehype-katex').default],
      },
    ],
    [
      '@docusaurus/plugin-content-docs',
      {
          id: 'deeplearning',
          path: 'tutorial/deeplearning',
          routeBasePath: 'deeplearning',
          sidebarPath: require.resolve('./sidebars.js'),
          remarkPlugins: [require('remark-math').default],
          rehypePlugins: [require('rehype-katex').default],
      },
    ],
    // search local plugin
    // https://github.com/easyops-cn/docusaurus-search-local
    [
      require.resolve("@easyops-cn/docusaurus-search-local"),
       ({
         hashed: true,
         docsRouteBasePath: '/',
         searchResultLimits: 10,
      }),
    ],
  ],
};

module.exports = config;
