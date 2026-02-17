---
# https://vitepress.dev/reference/default-theme-home-page
layout: home
sidebar: false

hero:
  name: Vben Admin
  text: Enterprise-level Management System Framework
  tagline: Fully upgraded, out-of-the-box, simple and efficient
  image:
    src: https://unpkg.com/@vbenjs/static-source@0.1.7/source/logo-v1.webp
    alt: Vben Admin
  actions:
    - theme: brand
      text: Quick Start ->
      link: /guide/introduction/vben
    - theme: alt
      text: Online Preview
      link: https://www.vben.pro
    - theme: alt
      text: View on GitHub
      link: https://github.com/vbenjs/vue-vben-admin
    - theme: alt
      text: DeepWiki Docs
      link: https://deepwiki.com/vbenjs/vue-vben-admin

features:
  - icon: 🚀
    title: Modern Tech Stack
    details: Based on Vue3, Pinia, Vue Router, TypeScript, and other modern technologies.
    link: /guide/introduction/quick-start
    linkText: Quick Start
  - icon: 🦄
    title: Rich Configurations
    details: An enterprise-level backend solution providing extensive components, templates, and numerous preference combinations.
    link: /guide/essentials/settings
    linkText: Config Docs
  - icon: 🎨
    title: Theme Customization
    details: Easily switch between various themes through simple configurations to meet personalized needs.
    link: /guide/in-depth/theme
    linkText: Theme Docs
  - icon: 🌐
    title: Internationalization
    details: Built-in i18n solution supporting multi-language switching to meet global requirements.
    link: /guide/in-depth/locale
    linkText: i18n Docs
  - icon: 🔐
    title: Permission Management
    details: Built-in permission system supporting multiple access control methods to satisfy various security needs.
    link: /guide/in-depth/access
    linkText: Permission Docs
  - title: Vite
    icon:
      src: /logos/vite.svg
    details: A modern frontend build tool with fast cold starts and near-instant Hot Module Replacement (HMR).
    link: https://vitejs.dev/
    linkText: Official Site
  - title: Shadcn UI
    icon:
      src: /logos/shadcn-ui.svg
    details: Core based on Shadcn UI + Tailwind CSS, with support for any UI framework in business modules.
    link: https://www.shadcn-vue.com/
    linkText: Official Site
  - title: Turbo Repo
    icon:
      src: /logos/turborepo.svg
    details: A standardized monorepo architecture using pnpm, monorepo, and turbo for enterprise-grade project management.
    link: https://turbo.build/
    linkText: Official Site
  - title: Nitro Mock Server
    icon:
      src: /logos/nitro.svg
    details: Built-in Nitro Mock service to provide powerful and flexible API mocking capabilities.
    link: https://nitro.unjs.io/
    linkText: Official Site
---

<VbenContributors />
