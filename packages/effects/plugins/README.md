# @vben/plugins

This directory is used to store integrated third-party libraries and their associated plugins. Each plugin contains reusable logic, configurations, and components, facilitating unified management and invocation within the project.

## Note

All third-party plugins must be imported via `subpath`. For example:

Taking `echarts` as an example, the import configuration is as follows:

**package.json**

```json
"exports": {
    "./echarts": {
      "types": "./src/echarts/index.ts",
      "default": "./src/echarts/index.ts"
    }
  }
```

**Usage Example**

```ts
import { useEcharts } from '@vben/plugins/echarts';
```

The benefit of this approach is that applications can selectively use plugins. This prevents bundle size bloat caused by unnecessary imports and side effects, as only the required plugins are included.
