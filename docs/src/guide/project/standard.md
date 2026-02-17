# Standards

::: tip Contributing Code

- If you wish to contribute to the project, please ensure your code adheres to the project's coding standards.
- If you are using `VS Code`, please install the following extensions:
  - [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) - Script code linting
  - [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) - Code formatting
  - [Code Spell Checker](https://marketplace.visualstudio.com/items?itemName=streetsidesoftware.code-spell-checker) - Spelling and grammar checking
  - [Stylelint](https://marketplace.visualstudio.com/items?itemName=stylelint.vscode-stylelint) - CSS formatting and linting

:::

## Purpose

Maintaining high engineering standards requires attention to coding conventions. Code linting is a primary method for ensuring consistency across the codebase.

Adhering to these standards provides several benefits:

- Reduced bug density
- Improved development efficiency
- Enhanced code readability

## Tools

Project configuration files are located under `internal/lint-configs`, where you can modify various linting settings.

The project integrates the following code validation tools:

- [ESLint](https://eslint.org/) for JavaScript/TypeScript code checking
- [Stylelint](https://stylelint.io/) for CSS style validation
- [Prettier](https://prettier.io/) for code formatting
- [Commitlint](https://commitlint.js.org/) for verifying Git commit message standards
- [Publint](https://publint.dev/) for verifying npm package standards
- [Cspell](https://cspell.org/) for spell checking
- [Lefthook](https://github.com/evilmartians/lefthook) for managing Git hooks to automatically run validation and formatting before commits

## ESLint

ESLint is a tool for identifying and reporting on patterns found in ECMAScript/TypeScript code, helping ensure code quality and consistency.

### Command

```bash
pnpm eslint .
```

### Configuration

The ESLint configuration file is `eslint.config.mjs`. Core configurations are located in the `internal/lint-configs/eslint-config` directory and can be adjusted based on project requirements.

## Stylelint

Stylelint is used to validate the project's CSS styles. Combined with editor auto-fix capabilities, it ensures a consistent style for all CSS files.

### Command

```bash
pnpm stylelint "**/*.{vue,css,less,scss}"
```

### Configuration

The Stylelint configuration file is `stylelint.config.mjs`. Core configurations are located in the `internal/lint-configs/stylelint-config` directory.

## Prettier

Prettier is an opinionated code formatter that enforces a consistent style (indentation, quotes, trailing commas, etc.) across the entire project.

### Command

```bash
pnpm prettier .
```

### Configuration

The Prettier configuration file is `.prettier.mjs`. Core configurations are located in the `internal/lint-configs/prettier-config` directory.

## CommitLint

In a team environment, Git commit messages can vary significantly between contributors. Commitlint provides a mechanism to enforce a standardized format for commit messages.

### Configuration

The CommitLint configuration file is `.commitlintrc.mjs`. Core configurations are located in the `internal/lint-configs/commitlint-config` directory.

### Git Commit Convention

Based on the [Angular](https://github.com/conventional-changelog/conventional-changelog/tree/master/packages/conventional-changelog-angular) convention:

- `feat`: New feature
- `fix`: Bug fix
- `style`: Changes that do not affect the meaning of the code (white-space, formatting, etc.)
- `perf`: Code change that improves performance
- `refactor`: Code change that neither fixes a bug nor adds a feature
- `revert`: Revert a previous commit
- `test`: Adding missing tests or correcting existing tests
- `docs`: Documentation only changes
- `chore`: Changes to the build process or auxiliary tools and libraries
- `workflow`: Workflow improvements
- `ci`: Changes to CI configuration files and scripts
- `types`: Type definition modifications

### Disabling Git Commit Linting

If you need to bypass commit message validation, use one of the following methods:

::: code-group

```bash [Temporary Disable]
git commit -m 'feat: add home page' --no-verify
```

```bash [Permanent Disable]
# Comment out the following line in .husky/commit-msg (or relevant hook file)
pnpm exec commitlint --edit "$1" # [!code --]
```

:::

## Publint

Publint is a tool for verifying npm package standards, including version number compliance and ESM compatibility.

### Command

```bash
pnpm vsh publint
```

## Cspell

Cspell is a spell checker for code, helping avoid bugs and inconsistencies caused by typos.

### Command

```bash
pnpm cspell lint \"**/*.ts\"  \"**/README.md\" \".changeset/*.md\" --no-progress
```

### Configuration

The configuration is managed via `cspell.json`.

## Git Hooks

Git hooks are used to run linting scripts before code is committed. If validation fails, the commit is blocked, requiring the developer to fix the issues.

### Lefthook

To avoid validating the entire codebase for every commit, the project uses Lefthook to run linting only on staged files.

Hooks defined in `lefthook.yml`:

- `pre-commit`: Runs before committing, for formatting and checking.
  - `code-workspace`: Updates VS Code workspace settings.
  - `lint-md`: Formats Markdown files.
  - `lint-vue`: Formats and checks Vue files.
  - `lint-js`: Formats and checks JS/TS files.
  - `lint-style`: Formats and checks style files.
  - `lint-package`: Formats `package.json`.
  - `lint-json`: Formats other JSON files.

- `post-merge`: Runs after merging, for automatic dependency installation.
  - `install`: Runs `pnpm install` when dependencies change.

- `commit-msg`: Runs during commit, for message format checking.
  - `commitlint`: Uses Commitlint to verify the commit message.

#### Disabling Lefthook

::: code-group

```bash [Temporary Disable]
git commit -m 'feat: add home page' --no-verify
```

```bash [Permanent Disable]
# Remove the lefthook.yml file
rm lefthook.yml
```

:::

#### Modifying Lefthook Configuration

You can edit `lefthook.yml` to customize hooks. Example:

```yaml
pre-commit:
  parallel: true # Run tasks in parallel
  jobs:
    - name: lint-js
      run: pnpm prettier --cache --ignore-unknown --write {staged_files}
      glob: '*.{js,jsx,ts,tsx}'
```

Key options:

- `parallel`: Whether to run tasks concurrently.
- `jobs`: List of tasks to execute.
- `name`: Task name.
- `run`: Command to execute.
- `glob`: File patterns to match.
- `{staged_files}`: Variable representing the list of staged files.
