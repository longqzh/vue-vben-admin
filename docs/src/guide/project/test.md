# Unit Testing

The project integrates [Vitest](https://vitest.dev/) as the primary unit testing tool. Vitest is a Vite-based test runner that offers a straightforward API for writing test cases.

## Writing Test Cases

By convention, test files in this project should end with `.test.ts` or be placed within a `__tests__` directory. For example, if you have a file named `utils.ts`, you should create a corresponding `utils.test.ts` file in the same directory:

```ts
// utils.test.ts
import { expect, test } from 'vitest';
import { sum } from './sum';

test('adds 1 + 2 to equal 3', () => {
  expect(sum(1, 2)).toBe(3);
});
```

## Running Tests

To execute tests, run the following command from the monorepo root:

```bash
pnpm test:unit
```

## Existing Unit Tests

The project already contains several unit test cases. You can locate them by searching for files ending in `.test.ts`. When modifying related code, run these tests to ensure continued correctness. It is highly recommended to maintain high unit test coverage and integrate test execution into your CI/CD pipelines to verify all tests pass before deployment.

Current unit test status:

![](/guide/test.png)
