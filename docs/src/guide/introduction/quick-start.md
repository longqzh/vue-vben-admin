---
outline: deep
---

# Quick Start {#quick-start}

## Prerequisites

::: info Environment Requirements

Before starting the project, ensure your environment meets the following requirements:

- [Node.js](https://nodejs.org/en) 20.15.0 or later. It is recommended to use [fnm](https://github.com/Schniz/fnm), [nvm](https://github.com/nvm-sh/nvm), or [pnpm](https://pnpm.io/cli/env) directly for version management.
- [Git](https://git-scm.com/) (any version).

To verify your environment, run the following commands:

```bash
# Verify Node.js version (should be an LTS version)
node -v
# Verify Git version
git -v
```

:::

## Starting the Project

### Obtain Source Code

::: code-group

```sh [GitHub]
# Clone repository
git clone https://github.com/vbenjs/vue-vben-admin.git
```

```sh [Gitee]
# Clone repository
# Note: Gitee code may not be the most up-to-date
git clone https://gitee.com/annsion/vue-vben-admin.git
```

:::

::: danger Important

Ensure that the project directory and all parent directories do not contain Chinese, Korean, Japanese characters, or spaces. Otherwise, dependency installation and project startup may fail.

:::

### Install Dependencies

Open a terminal in the project directory and execute the following commands:

```bash
# Enter project directory
cd vue-vben-admin

# Install corepack to manage pnpm version
npm i -g corepack

# Install dependencies
pnpm install
```

::: tip Note

- This project only supports `pnpm` for dependency management. `corepack` is used by default to install the specified `pnpm` version.
- If your network cannot access the npm registry, set the environment variable `COREPACK_NPM_REGISTRY=https://registry.npmmirror.com` before running `pnpm install`.
- If you prefer not to use `corepack`, disable it and use your own `pnpm` installation.

:::

### Run the Project

#### Select a Project

Run the following command to start the project:

```bash
# Start project
pnpm dev
```

You will see an interactive prompt similar to this. Select the app you wish to run:

```bash
│
◆  Select the app you need to run [dev]:
│  ● @vben/web-antd
│  ○ @vben/web-antdv-next
│  ○ @vben/web-ele
│  ○ @vben/web-naive
│  ○ @vben/docs
│  ● @vben/playground
│  └
```

Once started, access the project in your browser at `http://localhost:5555`.

#### Run a Specific Project

If you prefer to bypass the selection prompt, run one of the following commands:

```bash
pnpm run dev:antd
pnpm run dev:ele
pnpm run dev:naive
pnpm run dev:docs
pnpm run dev:play
```
