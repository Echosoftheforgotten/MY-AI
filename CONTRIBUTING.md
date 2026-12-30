# Contributing

Thanks for helping improve MY AI.

## Before changing the app

1. Review existing issues for related work.
2. Keep changes focused and explain the user need.
3. Preserve compatibility with existing IndexedDB and localStorage data.
4. Treat imported brain files as untrusted input.
5. Avoid introducing new dependencies without a clear reason.

## Validation

Use Node.js 22 or later:

```bash
node --test tests/*.test.cjs
```

Then open `trainai.html` in a browser and test the affected workflow. For persistence changes, test fresh storage, existing stored data, export, import, and factory reset with synthetic data.

## Pull requests

Include a summary, reproduction or validation steps, and notes about storage compatibility, privacy, accessibility, and browser support. Never include a real brain export or private conversation.
