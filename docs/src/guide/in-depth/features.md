# Common Features

A collection of commonly used features.

## Login Authentication Expiration

When an interface returns a `401` status code, the framework considers the login authentication to have expired. Login timeout will redirect to the login page or open a login modal. You can configure this in the `preferences.ts` file under the application directory:

### Redirect to Login Page

Login timeout will redirect to the login page.

```ts
import { defineOverridesPreferences } from '@vben/preferences';

export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    loginExpiredMode: 'page',
  },
});
```

### Open Login Modal

Login timeout will open a login modal.

![](/guide/login-expired.png)

Configuration:

```ts
import { defineOverridesPreferences } from '@vben/preferences';

export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    loginExpiredMode: 'modal',
  },
});
```

## Dynamic Title

- Default value: `true`

After enabling, the page title will change with the route's `title`. You can enable or disable this in the `preferences.ts` file under the application directory.

```ts
export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    dynamicTitle: true,
  },
});
```

## Page Watermark

- Default value: `false`

After enabling, a watermark will be displayed on the webpage. You can enable or disable this in the `preferences.ts` file under the application directory.

```ts
export const overridesPreferences = defineOverridesPreferences({
  // overrides
  app: {
    watermark: true,
  },
});
```

If you want to update the watermark content, you can do so as follows. For parameters, refer to [watermark-js-plus](https://zhensherlock.github.io/watermark-js-plus/):

```ts
import { useWatermark } from '@vben/hooks';

const { destroyWatermark, updateWatermark } = useWatermark();

await updateWatermark({
  // Watermark content
  content: 'hello my watermark',
});
```
