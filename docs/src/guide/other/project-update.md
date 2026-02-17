# Project Updates

## Why Can't I Update Like an NPM Package?

This project is a complete template, not a plugin or installable package. Unlike plugins, it cannot be updated via npm. After you start using the code, you will customize it based on business requirements, and updates will require manual merging.

## What Should I Do?

The project uses a `Monorepo` structure and has separated core code into specific directories such as `packages/@core` and `packages/effects`. As long as your business code doesn't modify these parts, you can pull the latest code and merge it into your branch, typically resolving only a few conflicts. Other folders undergo only minor adjustments and will not impact your business code.

::: tip Recommendation

It is advisable to stay updated with the repository and merge changes frequently. Avoid long intervals between updates, as this can lead to too many merge conflicts and increase the difficulty of integration.

:::

## Updating Code with Git

1. **Clone the repository**

```bash
git clone https://github.com/vbenjs/vue-vben-admin.git
```

2. **Add your company's Git remote**

```bash
# 'up' is the remote name; you can change it as needed
# gitUrl is the URL for the latest open-source code
git remote add up gitUrl;
```

3. **Push code to your company Git**

```bash
# Push code to your company remote
# 'main' is the branch name; modify as needed
git push up main

# Pull updates from your company remote
git pull up main
```

4. **Sync with the latest open-source code**

```bash
git pull origin main
```

::: tip Note

Conflicts may occur during synchronization. Simply resolve them to complete the merge.

:::
