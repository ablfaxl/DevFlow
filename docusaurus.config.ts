import { themes as prismThemes } from "prism-react-renderer";
import type { Config } from "@docusaurus/types";
import type * as Preset from "@docusaurus/preset-classic";

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: "DevFlow",
  tagline:
    "Practical engineering tutorials on React, Next.js, TypeScript, Django, DevOps, Linux, and scalable architecture.",
  favicon: "img/favicon.ico",

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: "https://devflow.blog",
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: "/",

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: "devflow", // Usually your GitHub org/user name.
  projectName: "devflow", // Usually your repo name.

  onBrokenLinks: "throw",

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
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
          // Useful options to enforce blogging best practices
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
          "DevFlow is a modern software development blog covering React, Next.js, TypeScript, Django, system design, DevOps, Linux, and scalable architecture.",
      },
      {
        name: "keywords",
        content:
          "React, Next.js, TypeScript, Django, system design, DevOps, Linux, scalable architecture, software engineering, full-stack development",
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
          type: "docSidebar",
          sidebarId: "tutorialSidebar",
          position: "left",
          label: "Guides",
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
          title: "Explore",
          items: [
            {
              label: "Guides",
              to: "/docs/intro",
            },
            {
              label: "Latest Articles",
              to: "/blog",
            },
          ],
        },
        {
          title: "Topics",
          items: [
            {
              label: "Frontend Engineering",
              to: "/technologies/react",
            },
            {
              label: "Backend & Django",
              to: "/technologies/django",
            },
            {
              label: "DevOps & Linux",
              to: "/technologies/devops",
            },
          ],
        },
        {
          title: "More",
          items: [
            {
              label: "Blog",
              to: "/blog",
            },
            {
              label: "GitHub",
              href: "https://github.com/devflow/devflow",
            },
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
