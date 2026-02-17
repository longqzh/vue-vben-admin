# Internationalization (i18n)

The project has integrated [Vue i18n](https://kazupon.github.io/vue-i18n/) and comes with Chinese and English language packs pre-configured.

## IDE Plugin

If you are using VS Code, it is recommended to install the [i18n Ally](https://marketplace.visualstudio.com/items?itemName=Lokalise.i18n-ally) plugin. It helps you manage internationalized content more conveniently. After installing the plugin, you can see the corresponding language content in real-time within your code:

![](/public/guide/locale.png)

## Configuring Default Language

Simply override the default preference settings. In the corresponding application, find the `src/preferences.ts` file and modify the `locale` value:

```ts {3}
export const overridesPreferences = defineOverridesPreferences({
  app: {
    locale: 'en-US',
  },
});
```

## Dynamic Language Switching

Switching languages consists of two parts:

- Updating preference settings
- Loading the corresponding language pack

```ts
import type { SupportedLanguagesType } from '@vben/locales';
import { loadLocaleMessages } from '@vben/locales';
import { updatePreferences } from '@vben/preferences';

async function updateLocale(value: string) {
  // 1. Update preference settings
  const locale = value as SupportedLanguagesType;
  updatePreferences({
    app: {
      locale,
    },
  });
  // 2. Load the corresponding language pack
  await loadLocaleMessages(locale);
}

updateLocale('en-US');
```

## Adding New Translation Text

::: warning Note

- Please do not place business translation text inside `@vben/locales`. This allows for better management of business-specific and general translation texts.
- When multiple language packs exist, you need to add corresponding text to all language packs when adding new translations.

:::

To add new translation text, simply locate `src/locales/langs/` in the corresponding application and add the corresponding text. Example:

**src/locales/langs/zh-CN/\*.json**

````ts
```json
{
  "about": {
    "desc": "Vben Admin is a modern management template."
  }
}
````

**src/locales/langs/en-US.ts**

````ts
```json
{
  "about": {
    "desc": "Vben Admin is a modern management template."
  }
}
````

## Using Translation Text

Via `@vben/locales`, you can easily use translation text:

### Usage in Code

```vue
<script setup lang="ts">
import { computed } from 'vue';
import { $t } from '@vben/locales';

const items = computed(() => [{ title: $t('about.desc') }]);
</script>
<template>
  <div>{{ $t('about.desc') }}</div>
  <template v-for="item in items.value">
    <div>{{ item.title }}</div>
  </template>
</template>
```

## Adding New Language Packs

If you need to add a new language pack, follow these steps:

- Add the corresponding language pack file under `packages/locales/langs`, e.g., `zh-TW.json`, and translate the corresponding text.
- In the corresponding application, find the `src/locales/langs` file and add the corresponding language pack `zh-TW.json`.
- Add the corresponding language in `packages/constants/src/core.ts`:

  ```ts
  export interface LanguageOption {
    label: string;
    value: 'en-US' | 'zh-CN'; // [!code --]
    value: 'en-US' | 'zh-CN' | 'zh-TW'; // [!code ++]
  }
  export const SUPPORT_LANGUAGES: LanguageOption[] = [
    {
      label: 'Simplified Chinese',
      value: 'zh-CN',
    },
    {
      label: 'English',
      value: 'en-US',
    },
    {
      label: 'Traditional Chinese', // [!code ++]
      value: 'zh-TW', // [!code ++]
    },
  ];
  ```

- Add the TypeScript type in `packages/locales/typing.ts`:

  ```ts
  export type SupportedLanguagesType = 'en-US' | 'zh-CN'; // [!code --]
  export type SupportedLanguagesType = 'en-US' | 'zh-CN' | 'zh-TW'; // [!code ++]
  ```

At this point, you can use the newly added language pack within the project.

## UI Language Toggle Feature

If you want to disable the language toggle button on the UI, find the `src/preferences.ts` file in the corresponding application and modify the `widget` settings:

```ts {3}
export const overridesPreferences = defineOverridesPreferences({
  widget: {
    languageToggle: false,
  },
});
```

## Remote Loading of Language Packs

::: tip Note

When making requests using the project's built-in `request` utility, the request header will include [Accept-Language](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Headers/Accept-Language) by default. The server can handle dynamic data internationalization based on this header.

:::

Each application has an independent language pack that can override general language configurations. You can obtain the corresponding language pack via remote loading. Simply find the `src/locales/index.ts` file in the corresponding application and modify the `loadMessages` method:

```ts {3-4}
async function loadMessages(lang: SupportedLanguagesType) {
  const [appLocaleMessages] = await Promise.all([
    // Modify this to load data from a remote API
    localesMap[lang](),
    loadThirdPartyMessage(lang),
  ]);
  return appLocaleMessages.default;
}
```

## Third-Party Language Packs

The internationalization methods for third-party component libraries or plugins used in different applications may vary, requiring differential treatment. If you need to import third-party language packs, you can find the `src/locales/index.ts` file in the corresponding application and modify the `loadThirdPartyMessage` method:

```ts
/**
 * Load Day.js locale
 * @param lang
 */
async function loadDayjsLocale(lang: SupportedLanguagesType) {
  let locale;
  switch (lang) {
    case 'zh-CN': {
      locale = await import('dayjs/locale/zh-cn');
      break;
    }
    case 'en-US': {
      locale = await import('dayjs/locale/en');
      break;
    }
    // Default to English
    default: {
      locale = await import('dayjs/locale/en');
    }
  }
  if (locale) {
    dayjs.locale(locale);
  } else {
    console.error(`Failed to load dayjs locale for ${lang}`);
  }
}
```

## Removing Internationalization

First, removing internationalization is not highly recommended, as it is a good development practice. However, if you really need to remove it, you can directly use Chinese text and keep the project's built-in language pack. The overall development experience will not be affected. Steps to remove internationalization are as follows:

- Hide the language toggle button on the UI: [UI Language Toggle Feature](#ui-language-toggle-feature)
- Modify the default language: [Configuring Default Language](#configuring-default-language)
- Disable `vue-i18n` warning prompts. In the `src/locales/index.ts` file, set `missingWarn` to `false`:

  ```ts
  async function setupI18n(app: App, options: LocaleSetupOptions = {}) {
    await coreSetup(app, {
      defaultLocale: preferences.app.locale,
      loadMessages,
      missingWarn: !import.meta.env.PROD, // [!code --]
      missingWarn: false, // [!code ++]
      ...options,
    });
  }
  ```
