# Vite Config

The project provides an encapsulated Vite configuration layer and integrates several plugins to facilitate reuse across multiple packages and applications. Usage is as follows:

## Application

```ts
// vite.config.mts
import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    application: {},
    // Vite configuration, refer to official Vite documentation for overrides
    vite: {},
  };
});
```

## Library/Package

```ts
// vite.config.mts
import { defineConfig } from '@vben/vite-config';

export default defineConfig(async () => {
  return {
    library: {},
    // Vite configuration, refer to official Vite documentation for overrides
    vite: {},
  };
});
```
