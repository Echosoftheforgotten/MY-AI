# MY AI — Cognitive Training Lab

**Copyright (c) 2026 MY AI. All rights reserved.**

MY AI is a browser-based cognitive training and personal knowledge application. Its current single-page app combines a local cognitive engine with chat, training, knowledge and memory workflows.

## Run the application

The current project is distributed as the single file `trainai.html`.

1. Open `trainai.html` in a modern browser.
2. Start with the built-in chat and training areas.
3. Add or refine knowledge using the training controls.
4. Use the in-app export option to keep a separate backup before resetting browser data.

No npm install or build step is required to use the current page. Node.js 22 or later is only needed for the repository's automated tests.

## Data storage and backups

The cognitive data store uses IndexedDB (`MY_AI_COGNITIVE_DATABASE`) and includes a localStorage fallback for environments where the primary save path is unavailable. Chat, training material, memories, and related brain data can be private.

The browser profile and origin determine where local data is stored. It does not automatically synchronize between devices, profiles, or origins. Exported JSON can contain private memories and conversations; store it securely and do not attach real exports to public issues.

The application includes a factory-reset action. It is destructive: export a backup before using it.

## Project layout

- `trainai.html` — complete app shell, interface, local engine, and persistence code.
- `.github/ISSUE_TEMPLATE/` — bug and feature forms.
- `.github/workflows/ci.yml` — automated checks.
- `docs/` — user, privacy, architecture, and maintenance guidance.
- `tests/` — dependency-free Node.js regression checks.

## Tests

Run from the repository root with Node.js 22 or later:

```bash
node --test tests/*.test.cjs
```

GitHub Actions runs the same suite on Node.js 22 and 24. Automated tests parse the inline application scripts and check selected storage, document, accessibility, security, and documentation contracts. They do not replace real-browser testing.

## Policies and support

- [Accessibility](ACCESSIBILITY.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)
- [Contributing](CONTRIBUTING.md)
- [Security](SECURITY.md)
- [License and permissions](LICENSE)
- [Documentation index](docs/README.md)

Use public issues for general bugs and feature requests. Do not publish private brain exports, memories, conversations, passwords, or access tokens.
