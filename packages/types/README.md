# @vben/types

A collection of utility types shared across multiple applications, inheriting all capabilities from `@vben-core/typings`. Common type definitions for business logic should be placed here.

## Usage

### Adding Dependency

```bash
# Enter the target application directory, e.g., apps/xxxx-app
# cd apps/xxxx-app
pnpm add @vben/types
```

### Usage Example

```ts
// It is recommended to use the 'type' keyword for imports
import type { SelectOption } from '@vben/types';
```
