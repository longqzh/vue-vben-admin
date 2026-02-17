---
outline: deep
---

# CLI

The project provides several command-line tools for common operations, located in the `scripts` directory.

## vsh

Used for project operations such as cleaning and auditing.

### Usage

```bash
pnpm vsh [command] [options]
```

### vsh check-circular

Checks the entire project for circular dependencies. Any detected circular references will be output to the console.

#### Usage

```bash
pnpm vsh check-circular
```

#### Options

| Option     | Description                                                          |
| ---------- | -------------------------------------------------------------------- |
| `--staged` | Only check files in the Git staging area. Default: `false`. |

### vsh check-dep

Analyzes the project's dependencies and reports `unused dependencies` and `uninstalled dependencies`.

#### Usage

```bash
pnpm vsh check-dep
```

#### Options

| Option            | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| `-r, --recursive` | Recursively process the entire project. Default: `true`. |
| `--del-lock`      | Whether to delete the `pnpm-lock.yaml` file. Default: `true`. |

### vsh lint

Performs linting across the project to ensure code adheres to established standards.

#### Usage

```bash
pnpm vsh lint
```

#### Options

| Option     | Description                                        |
| ---------- | -------------------------------------------------- |
| `--format` | Checks and attempts to auto-fix errors. Default: `false`. |

### vsh publint

Performs package standard checks on Monorepo packages to ensure compliance.

#### Usage

```bash
pnpm vsh publint
```

#### Options

| Option    | Description                            |
| --------- | -------------------------------------- |
| `--check` | Execute check only. Default: `false`. |

### vsh code-workspace

Generates the `vben-admin.code-workspace` file. Currently, this is executed automatically during code commits and does not require manual invocation.

#### Usage

```bash
pnpm vsh code-workspace
```

#### Options

| Option          | Description                                             |
| --------------- | ------------------------------------------------------- |
| `--auto-commit` | Automatically commit changes during `git commit`. Default: `false`. |
| `--spaces`      | Indentation format. Default: `2`.                       |

## turbo-run

Used to quickly execute scripts within the monorepo via an interactive selection interface.

### Usage

```bash
pnpm turbo-run [command]
```

### turbo-run dev

Executes the `dev` command via an interactive selection menu.
