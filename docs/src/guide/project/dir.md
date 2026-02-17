# Directory Structure

The project is managed as a Monorepo. The structure is as follows:

```bash
.
├── Dockerfile # Docker image build file
├── README.md # Project documentation
├── apps # Project applications
│   ├── backend-mock # Backend mock service
│   ├── web-antd # Frontend application based on Ant Design Vue
│   ├── web-ele # Frontend application based on Element Plus
│   └── web-naive # Frontend application based on Naive UI
├── build-local-docker-image.sh # Local Docker build script
├── cspell.json # CSpell configuration
├── docs # Project documentation
├── eslint.config.mjs # ESLint configuration
├── internal # Internal utilities and shared configurations
│   ├── lint-configs # Linting configurations
│   │   ├── commitlint-config # Commitlint config
│   │   ├── eslint-config # ESLint config
│   │   ├── prettier-config # Prettier config
│   │   └── stylelint-config # Stylelint config
│   ├── node-utils # Node.js utilities
│   ├── tailwind-config # Tailwind CSS config
│   ├── tsconfig # Shared TypeScript configurations
│   └── vite-config # Shared Vite configurations
├── package.json # Root dependencies and scripts
├── packages # Shared packages
│   ├── @core # Core packages
│   │   ├── base # Fundamental shared utilities
│   │   │   ├── design # Design tokens and themes
│   │   │   ├── icons # Shared icons
│   │   │   ├── shared # Shared logic
│   │   │   └── typings # Global type definitions
│   │   ├── composables # Shared Vue composables
│   │   ├── preferences # Preference management
│   │   └── ui-kit # Shared UI components
│   │       ├── layout-ui # Layout-related UI
│   │       ├── menu-ui # Menu-related UI
│   │       ├── shadcn-ui # Shadcn UI components
│   │       └── tabs-ui # Tab-related UI
│   ├── constants # Shared constants
│   ├── effects # Side-effect related packages
│   │   ├── access # Access control logic
│   │   ├── plugins # Large third-party dependency plugins
│   │   ├── common-ui # Common UI logic
│   │   ├── hooks # Application-level composables
│   │   ├── layouts # Shared layout logic
│   │   └── request # Request utility wrapper
│   ├── icons # Shared icons
│   ├── locales # Internationalization resources
│   ├── preferences # Shared preferences
│   ├── stores # Shared state management (Pinia)
│   ├── styles # Shared global styles
│   ├── types # Shared type definitions
│   └── utils # Shared utility functions
├── playground # Playground/demo application
├── pnpm-lock.yaml # pnpm lock file
├── pnpm-workspace.yaml # pnpm workspace configuration
├── scripts # Project-wide scripts
│   ├── turbo-run # Turbo execution scripts
│   └── vsh # Custom shell utilities
├── stylelint.config.mjs # Stylelint configuration
├── turbo.json # Turborepo configuration
├── vben-admin.code-workspace # VS Code workspace configuration
└── vitest.config.ts # Vitest configuration
```
