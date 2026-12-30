# Architecture

MY AI is currently delivered as a single-page HTML application in `trainai.html`.

## Main parts

- **Interface:** browser UI for chat, training, data management, and settings.
- **Cognitive engine:** JavaScript logic for local retrieval, training records, and response composition.
- **Persistence:** IndexedDB database `MY_AI_COGNITIVE_DATABASE`, with a localStorage emergency fallback.
- **Import/export:** JSON backup and restore flows for the brain data.

There is no separate server or build pipeline in the current repository. The app's own brain persistence is browser-local. Code examples shown by the app may demonstrate external APIs; review any code before choosing to run it.

Changes to stored data structures should preserve old formats or include a validated migration and a backup path.
