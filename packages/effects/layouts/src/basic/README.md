## Layout

### Header

- Supports N custom slots using the naming convention: `header-right-n`, `header-left-n`.
- `header-left-n` sort order: 0-19; breadcrumb: 21-x.
- `header-right-n` sort order:
  - 0-49: Custom
  - 50: `global-search`
  - 51-59: `theme-toggle`
  - 61-69: `language-toggle`
  - 71-79: `fullscreen`
  - 81-89: `notification`
  - 91-149: `user-dropdown`
  - 151-x: Custom
