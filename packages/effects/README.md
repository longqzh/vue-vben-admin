## Effects Directory

The `effects` directory is specifically designed for code and logic that involve side effects or moderate coupling. If your package has the following characteristics, it is recommended to place it in the `effects` directory:

- **State Management**: Uses the `pinia` framework and includes side-effect logic (e.g., asynchronous operations, API calls).
- **User Preferences**: Uses `@vben-core/preferences` for user settings involving local storage or browser caching logic (e.g., `localStorage`).
- **Navigation and Routing**: Handles navigation, page transitions, and route change logic.
- **Component Library Dependencies**: Contains code tightly coupled with specific UI libraries or dependent on large-scale repositories.

Categorizing related code into the `effects` directory ensures a cleaner project structure, making it easier to maintain and scale.
