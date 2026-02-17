---
outline: deep
---

# Lite Version

Starting from version `5.0`, we no longer provide a lite repository or branch. Our goal is to offer a more consistent development experience while reducing maintenance overhead. This guide will explain how to streamline your project by removing unnecessary features.

## Streamlining Applications

First, confirm which `UI` component library you need, and then delete the corresponding applications. For example, if you choose `Ant Design Vue`, you can delete the other applications. Simply remove the following two folders:

```bash
apps/web-ele
apps/web-naive

```

::: tip

If the project does not include a built-in `UI` component library that you need, you can directly delete all other applications and then create a new one from scratch.

:::

## Removing Demo Code

If you do not need the demo code, you can directly delete the `playground` folder.

## Removing Documentation

If you do not need the documentation, you can directly delete the `docs` folder.

## Removing Mock Services

If you do not need the `Mock` service, you can directly delete the `apps/backend-mock` folder. Also, remove the `VITE_NITRO_MOCK` variable from the `.env.development` file in your application.

```bash
# Enable or disable the Nitro Mock service (true to enable, false to disable)
VITE_NITRO_MOCK=false
```

## Installing Dependencies

At this point, you have completed the streamlining process. Next, you can install dependencies and start your project:

```bash
# Execute in the root directory
pnpm install

```

## Adjusting Scripts

After streamlining, you may need to adjust the scripts in the root `package.json` file to remove commands you no longer need.

```json
{
  "scripts": {
    "build:antd": "pnpm run build --filter=@vben/web-antd",
    "build:docs": "pnpm run build --filter=@vben/docs",
    "build:ele": "pnpm run build --filter=@vben/web-ele",
    "build:naive": "pnpm run build --filter=@vben/web-naive",
    "build:tdesign": "pnpm run build --filter=@vben/web-tdesign",
    "build:play": "pnpm run build --filter=@vben/playground",
    "dev:antd": "pnpm -F @vben/web-antd run dev",
    "dev:docs": "pnpm -F @vben/docs run dev",
    "dev:ele": "pnpm -F @vben/web-ele run dev",
    "dev:play": "pnpm -F @vben/playground run dev",
    "dev:naive": "pnpm -F @vben/web-naive run dev"
  }
}
```

## Other

If you want to streamline further, you can refer to the following files or folders to determine if you need them. If not, simply delete them:

- The `.changeset` folder is used for managing version changes.
- The `.github` folder is used for GitHub configuration files.
- The `.vscode` folder is used for VS Code configuration files; if you use another editor, you can delete it.
- The `./scripts/deploy` folder is used for deployment scripts; if you don't need Docker deployment, you can delete it.

## Application-Specific Streamlining

Once you have selected a specific application, you can further streamline it:

### Removing Unnecessary Routes and Pages

- In the application's `src/router/routes` file, you can delete unnecessary routes. In the `core` folder, if you only need login and forgot password functionality, you can delete other routes such as registration. After deleting the routes, you can delete the corresponding page files in the `src/views/_core` folder.

- In the application's `src/router/routes` file, you can delete unnecessary routes on demand, such as the `demos` and `vben` directories. After deleting the routes, you can delete the corresponding page files in the `src/views` folder.

### Removing Unnecessary Components

- In the application's `packages/effects/common-ui/src/ui` folder, you can delete unnecessary components, such as the `about` and `dashboard` directories. Before deleting, ensure that your routes do not reference these components.
