# Tailwind CSS

[Tailwind CSS](https://tailwindcss.com/) is a utility-first CSS framework for rapidly building custom designs.

## Configuration

The project's configuration files are located under `internal/tailwind-config`. You can modify the Tailwind CSS configuration there.

::: tip Restrictions on using Tailwind CSS in packages

Tailwind CSS compilation is only enabled for packages that contain a `tailwind.config.mjs` file. If your package is a pure SDK that does not require Tailwind CSS, you do not need to create this file.

:::

## Note

Tailwind CSS has reached version v4.x. Usage patterns differ from `tailwindcss: ^3.4.17`, and v4.0 is not backward compatible with v3.x. Please verify the `tailwindcss` version in your `package.json` before starting development.
