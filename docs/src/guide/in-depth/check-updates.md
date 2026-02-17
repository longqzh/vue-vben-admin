# Check for Updates

## Introduction

When a website is updated, you may need to check for updates. The framework provides this functionality. By periodically checking for updates, you can configure the `checkUpdatesInterval` and `enableCheckUpdates` fields in the application's preferences.ts file to enable and set the check interval (in minutes).

```ts
import { defineOverridesPreferences } from '@vben/preferences';

export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    // Whether to enable update checking
    enableCheckUpdates: true,
    // Check interval in minutes
    checkUpdatesInterval: 1,
  },
});
```

## Effect

When an update is detected, a prompt box will pop up asking the user whether to refresh the page:

![check-updates](/guide/update-notice.png)

## Replace with Other Update Checking Methods

If you need to check for updates in other ways, such as through an interface to more flexibly control the update logic (e.g., forced refresh, displaying update content, etc.), you can modify the `src/widgets/check-updates/check-updates.vue` file under `@vben/layouts`.

```ts
// You can replace this with your own update checking logic
async function getVersionTag() {
  try {
    const response = await fetch('/', {
      cache: 'no-cache',
      method: 'HEAD',
    });

    return (
      response.headers.get('etag') || response.headers.get('last-modified')
    );
  } catch {
    console.error('Failed to fetch version tag');
    return null;
  }
}
```

## Replace with Third-Party Library Update Checking

If you need to check for updates in other ways, such as using other version control methods (chunkHash, version.json), using a `Web Worker` to poll for updates in the background, or custom update checking timing (without polling), you can use the JS library `version-polling`.

```bash
pnpm add version-polling
```

Taking the `apps/web-antd` project as an example, add the following code to the project entry file `main.ts` or `app.vue`:

```ts
import { h } from 'vue';

import { Button, notification } from 'ant-design-vue';
import { createVersionPolling } from 'version-polling';

createVersionPolling({
  silent: import.meta.env.MODE === 'development', // Do not check in development environment
  onUpdate: (self) => {
    const key = `open${Date.now()}`;
    notification.info({
      message: 'Notification',
      description: 'An update has been detected for this webpage. Refresh to load the latest version?',
      btn: () =>
        h(
          Button,
          {
            type: 'primary',
            size: 'small',
            onClick: () => {
              notification.close(key);
              self.onRefresh();
            },
          },
          { default: () => 'Refresh' },
        ),
      key,
      duration: null,
      placement: 'bottomRight',
    });
  },
});
```
