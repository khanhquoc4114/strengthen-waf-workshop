import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// ---------------------------------------------------------------------------
// Workshop settings
// ---------------------------------------------------------------------------
const WORKSHOP_TITLE = 'Strengthen your web application defenses with AWS WAF';
const NAVBAR_TITLE = 'AWS WAF Workshop';
const TAGLINE = 'Protect a vulnerable web application with AWS WAF, then investigate its traffic with AWS WAF logs';
const GITHUB_USER = 'khanhquoc4114';
const REPO_NAME = 'strengthen-waf-workshop'; // Must match the GitHub repository name
// ---------------------------------------------------------------------------

const REPO_URL = `https://github.com/${GITHUB_USER}/${REPO_NAME}`;

const config: Config = {
  title: WORKSHOP_TITLE,
  tagline: TAGLINE,
  favicon: 'img/aws-logo.ico',

  future: {
    v4: true,
  },

  url: `https://${GITHUB_USER}.github.io`,
  baseUrl: `/${REPO_NAME}/`,

  organizationName: GITHUB_USER,
  projectName: REPO_NAME,

  // A broken link fails the build, so it is caught before it is deployed
  onBrokenLinks: 'throw',

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          editUrl: `${REPO_URL}/tree/main/docusaurus/`,
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: 'img/aws-logo.png',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: NAVBAR_TITLE,
      logo: {
        alt: 'AWS logo',
        src: 'img/aws-logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'tutorialSidebar',
          position: 'left',
          label: 'Modules',
        },
        {to: '/contributor', label: 'Contributors', position: 'left'},
        {href: REPO_URL, label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'dark',
      copyright: `Copyright © ${new Date().getFullYear()} ${WORKSHOP_TITLE}. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['bash', 'json'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
