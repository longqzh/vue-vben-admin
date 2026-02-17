# Switching UI Libraries

`Vue Admin` supports your freedom to choose a component library. The current demo site uses `Ant Design Vue` as the default, consistent with older versions. The framework also has built-in versions for `Element Plus` and `Naive UI`, which you can choose based on your preference.

## Adding a New Component Library Application

If you want to use a different component library, follow these steps:

1. Create a new folder in `apps`, for example, `apps/web-xxx`.
2. Change the `name` field in `apps/web-xxx/package.json` to `web-xxx`.
3. Remove dependencies and code for other component libraries and replace the corresponding logic with your chosen library. There are not many places that need modification.
4. Adjust the language files in `locales`.
5. Adjust the components in `app.vue`.
6. Adapt the component library's theme to match `Vben Admin`.
7. Adjust the application name in `.env`.
8. Add a `dev:xxx` script in the monorepo root directory.
9. Run `pnpm install` to install dependencies.
