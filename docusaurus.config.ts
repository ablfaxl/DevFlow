import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";
import { technologyEntries } from "./src/data/technologies";

const config: Config = {
  title: "DevFlow",
  tagline:
    "Comprehensive technology documentation — React, Next.js, TypeScript, Django, DevOps, Linux, and more.",
  favicon: "img/favicon.ico",

  future: {
    v4: true,
  },

  url: "https://devflow.blog",
  baseUrl: "/",

  organizationName: "devflow",
  projectName: "devflow",

  onBrokenLinks: "throw",

  i18n: {
    defaultLocale: "en",
    locales: ["en"],
  },

  presets: [
    [
      "classic",
      {
        docs: {
          sidebarPath: "./sidebars.ts",
          editUrl: "https://github.com/devflow/devflow/tree/main/",
        },
        blog: {
          showReadingTime: true,
          feedOptions: {
            type: ["rss", "atom"],
            xslt: true,
          },
          editUrl: "https://github.com/devflow/devflow/tree/main/",
          onInlineTags: "warn",
          onInlineAuthors: "warn",
          onUntruncatedBlogPosts: "warn",
        },
        theme: {
          customCss: "./src/css/custom.css",
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    image: "img/docusaurus-social-card.jpg",
    colorMode: {
      respectPrefersColorScheme: true,
    },
    metadata: [
      {
        name: "description",
        content:
          "DevFlow is a comprehensive technology documentation hub covering React, Next.js, TypeScript, Django, system design, DevOps, Linux, and scalable architecture.",
      },
      {
        name: "keywords",
        content:
          "React, Next.js, TypeScript, Django, system design, DevOps, Linux, documentation, API reference, software engineering",
      },
    ],
    navbar: {
      title: "DevFlow",
      logo: {
        alt: "DevFlow logo",
        src: "img/logo.svg",
      },
      items: [
        { to: "/technologies", label: "Technologies", position: "left" },
        {
          type: "dropdown",
          label: "Documentation",
          position: "left",
          items: [
            { to: "/docs/intro", label: "All Docs" },
            ...technologyEntries.map((entry) => ({
              to: entry.docsPath,
              label: entry.title,
            })),
          ],
        },
        { to: "/blog", label: "Articles", position: "left" },
        {
          href: "https://github.com/devflow/devflow",
          label: "GitHub",
          position: "right",
        },
      ],
    },
    footer: {
      style: "dark",
      links: [
        {
          title: "Documentation",
          items: [
            { label: "All Docs", to: "/docs/intro" },
            { label: "React", to: "/docs/react" },
            { label: "Next.js", to: "/docs/nextjs" },
            { label: "TypeScript", to: "/docs/typescript" },
            { label: "Django", to: "/docs/django" },
          ],
        },
        {
          title: "More Topics",
          items: [
            { label: "Django REST Framework", to: "/docs/django-rest-framework" },
            { label: "System Design", to: "/docs/system-design" },
            { label: "DevOps", to: "/docs/devops" },
            { label: "Linux", to: "/docs/linux" },
            { label: "Technologies Hub", to: "/technologies" },
          ],
        },
        {
          title: "Community",
          items: [
            { label: "Articles", to: "/blog" },
            { label: "GitHub", href: "https://github.com/devflow/devflow" },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} DevFlow. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
