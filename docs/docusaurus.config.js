// @ts-check
// The weConect API docs site. `npm run gen` builds the reference pages from the
// public spec (../openapi/weconect-public.yaml) into content/reference/, and
// copies the spec to static/ so the site serves it for download. `npm start`
// and `npm run build` run it first, so the pages always match the spec.

import { createInfoPageMD } from 'docusaurus-plugin-openapi-docs/lib/markdown/index.js';

const repo = 'https://github.com/Tammibriggs/weconect-docs-lab';

/** @type {import('@docusaurus/types').Config} */
export default {
  title: 'weConect API',
  tagline: 'Profiles, follows, posts, and timelines for the weConect social app',
  // Netlify sets URL to the site's address during a build
  url: process.env.URL || 'http://localhost:3000',
  baseUrl: '/',
  // Build quickstart.html, which Netlify serves at /quickstart. The default builds
  // quickstart/index.html, and Netlify redirects /quickstart to /quickstart/, so
  // every canonical address and every address in the sitemap would redirect.
  trailingSlash: false,
  // The app's own icon (web/public/). static/favicon.ico is for anything that asks
  // for /favicon.ico, where Netlify would otherwise serve an icon of its own.
  favicon: 'favicon.png',
  onBrokenLinks: 'throw',
  // The sidebar links to headings on the overview, so a renamed heading fails the build
  onBrokenAnchors: 'throw',
  markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          // Pages live in content/, not docs/, because this folder is already docs/
          path: 'content',
          routeBasePath: '/',
          sidebarPath: './sidebars.js',
          // Renders the generated reference pages, and plain pages as usual
          docItemComponent: '@theme/ApiItem',
        },
        blog: false,
        // The root redirects to the overview, so leave it out of the sitemap
        sitemap: { ignorePatterns: ['/'] },
        theme: { customCss: './src/css/custom.css' },
      }),
    ],
  ],

  plugins: [
    [
      'docusaurus-plugin-openapi-docs',
      {
        id: 'openapi',
        docsPluginId: 'classic',
        config: {
          weconect: {
            specPath: '../openapi/weconect-public.yaml',
            outputDir: 'content/reference',
            downloadUrl: '/weconect-public.yaml',
            // The API isn't deployed, so there's nothing for "Send API Request" to
            // reach. Turn it back on when the sandbox exists.
            hideSendButton: true,
            sidebarOptions: { groupPathsBy: 'tag', categoryLinkSource: 'tag' },
            // The overview has its own Authentication section. Without this, the
            // plugin adds a second one, built from the spec's security scheme, under
            // a heading with the same id. The import above isn't a documented path:
            // if an upgrade moves it, the build fails.
            markdownGenerators: {
              createInfoPageMD: (page) =>
                createInfoPageMD({ ...page, securitySchemes: undefined }),
            },
          },
        },
      },
    ],
  ],
  themes: ['docusaurus-theme-openapi-docs'],

  themeConfig: {
    navbar: {
      title: 'weConect API',
      items: [{ href: repo, label: 'GitHub', position: 'right' }],
    },
    colorMode: { respectPrefersColorScheme: true },
    // Code samples on each endpoint page, in this order; curl opens first
    languageTabs: [
      { highlight: 'bash', language: 'curl', logoClass: 'curl' },
      { highlight: 'python', language: 'python', logoClass: 'python', variant: 'Requests' },
      { highlight: 'javascript', language: 'javascript', logoClass: 'javascript', variant: 'Fetch' },
    ],
    prism: { additionalLanguages: ['bash', 'json', 'http'] },
  },
};
