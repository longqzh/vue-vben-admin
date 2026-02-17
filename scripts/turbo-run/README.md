# @vben/turbo-run

`turbo-run` is a command-line utility that enables parallel command execution across multiple packages. it provides an interactive interface to select the target packages for a given command.

## Features

- 🚀 Interactive package selection
- 📦 Built-in support for monorepo structures
- 🔍 Automatic detection of available scripts
- 🎯 Precise package filtering

## Installation

```bash
pnpm add -D @vben/turbo-run
```

## Usage

Basic syntax:

```bash
turbo-run [script]
```

Example: To run the `dev` command:

```bash
turbo-run dev
```

The tool automatically identifies which packages contain the `dev` script and provides an interactive interface for selection.

## Example

Suppose your monorepo contains the following packages:

- `@vben/app`
- `@vben/admin`
- `@vben/website`

When you execute:

```bash
turbo-run dev
```

The tool will:

1. Identify packages containing the `dev` script.
2. Display an interactive selection interface.
3. Prompt you to select the packages to run.
4. Execute the command using `pnpm --filter` on the selected packages.

## Notes

- Ensure the project uses `pnpm` as the package manager.
- Target packages must have the corresponding script defined in their `package.json`.
- This tool must be executed from the root of the monorepo.
