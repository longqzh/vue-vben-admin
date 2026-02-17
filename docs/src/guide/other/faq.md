# Frequently Asked Questions (FAQ) #{faq}

::: tip Common Issues

If you encounter a problem, check here first. If you can't find a solution, search or submit an issue on [GitHub Issues](https://github.com/vbenjs/vue-vben-admin/issues). For discussions, please use [GitHub Discussions](https://github.com/vbenjs/vue-vben-admin/discussions).

:::

## Troubleshooting

When encountering a problem, try the following steps:

1. Search for related issues in the [GitHub Issues](https://github.com/vbenjs/vue-vben-admin/issues).
2. Search on [Google](https://www.google.com).
3. Search on [Baidu](https://www.baidu.com).
4. If you can't find a solution, submit a question in the [issues](https://github.com/vbenjs/vue-vben-admin/issues).
5. For general discussions or questions, use [discussions](https://github.com/vbenjs/vue-vben-admin/discussions).

## Dependency Issues

In a `Monorepo` project, it is a good habit to run `pnpm install` every time you `git pull`, as new dependencies are frequently added. The project is configured to auto-run `pnpm install` via `lefthook.yml`, but if this fails, it is recommended to run it manually.

## Cache Update Issues

By default, the project caches data in `localStorage`. Therefore, after a version update, some settings may not change.

The solution is to modify the `version` number in `package.json` with each update. Since the `localStorage` key is based on the version number, updating the version will invalidate the previous configuration. Simply log out and log back in.

## Config File Modification Issues

When modifying environment files (`.env`) or `vite.config.ts`, Vite will automatically restart the service.

Automatic restarts can sometimes fail. If you encounter issues, simply restart the project manually.

## Local Development Errors

Since Vite does not transpile code in local development and the project uses relatively new syntax like optional chaining, you must use a modern browser (`Chrome 90+`) for local development.

## Blank Page After Route Transition

This is caused by enabling page transition animations when the page component has multiple root nodes. To fix it, wrap the content in a single `<div></div>` at the top level of the page.

**Incorrect Example:**

```vue
<template>
  <!-- Comments also count as a node -->
  <h1>text h1</h1>
  <h2>text h2</h2>
</template>
```

**Correct Example:**

```vue
<template>
  <div>
    <h1>text h1</h1>
    <h2>text h2</h2>
  </div>
</template>
```

::: tip Note

- To use multiple root tags, you must disable route transition animations.
- Root comment nodes under `template` also count as a node.

:::

## Code Works Locally But Fails After Build

Common reasons for this include the following. Please check if any apply, and feel free to add more if you find them.

- **Using `ctx`:** The `ctx` property is not exposed on the instance type, and the Vue team advises against using it. It is intended for internal use only.

```ts
import { getCurrentInstance } from 'vue';
getCurrentInstance().ctx.xxxx;
```

## Dependency Installation Problems

- If dependencies fail to install or the project fails to start, try running `pnpm run reinstall`.
- If installation still fails, try using your mobile phone's hotspot.
- As a last resort, configure a domestic mirror registry.
- You can also create an `.npmrc` file in the project root with the following content:

```bash
# .npmrc
registry = https://registry.npmmirror.com/
```

## Large Bundle Size

- The full version bundles many libraries, resulting in a large size. You can use the lite version for development.
- It is highly recommended to enable `gzip` compression on your server. With `gzip`, the bundle size can be reduced to about 1/3 of the original. If the server handles `gzip` directly, the frontend does not need to generate `.gz` files. If the frontend generates `.gz` files, you must enable `gzip_static: on` in your `nginx` configuration.
- You can also enable `brotli` compression alongside `gzip` for better results.

**Note:**

- The `gzip_static` module is not included in the default Nginx installation and requires a separate installation.
- The `brotli` module also requires a separate installation.

## Runtime Errors

If you see an error similar to the following, check that the full project path (including all parent directories) does not contain Chinese, Japanese, or Korean characters. Otherwise, you may encounter 404 errors.

```ts
[vite] Failed to resolve module import "ant-design-vue/dist/antd.css-vben-adminode_modulesant-design-vuedistantd.css". (imported by /@/setup/ant-design-vue/index.ts)
```

## Console Route Warnings

If you see the following warning in the console but the page **loads normally**, you can ignore it. Future versions of `vue-router` may provide an option to disable these warnings.

```ts
[Vue Router warn]: No match found for location with path "xxxx"
```

## Startup Errors

If you encounter the following error, please check if your Node.js version meets the requirements.

```bash
TypeError: str.matchAll is not a function
at Object.extractor (vue-vben-admin-main\node_modules@purge-icons\core\dist\index.js:146:27)
at Extract (vue-vben-admin-main\node_modules@purge-icons\core\dist\index.js:173:54)
```

## Nginx Deployment

After deploying to `nginx`, you might encounter the following error:

```bash
Failed to load module script: Expected a JavaScript module script but the server responded with a MIME type of "application/octet-stream". Strict MIME type checking is enforced for module scripts per HTML spec.
```

**Solution 1:**

```bash
http {
    # Comment out this line if it exists
    #include       mime.types;

    types {
      application/javascript js mjs;
    }
}
```

**Solution 2:**

Locate the `mime.types` file in your `nginx` installation and modify `application/javascript js;` to `application/javascript js mjs;`
