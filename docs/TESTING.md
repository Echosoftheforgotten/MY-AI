# Testing

## Automated checks

Install Node.js 22 or later and run:

```bash
node --test tests/*.test.cjs
```

The suite uses Node's built-in test runner. It checks the HTML shell, parses the inline scripts, verifies the IndexedDB/localStorage save and backup paths, checks basic accessibility structure, and validates documentation links.

GitHub Actions runs the same checks on Node.js 22 and 24.

## Manual checks

Open `trainai.html` in a browser. Use synthetic data to test chat, training, persistence, export, import, and reset. Do not use private brain exports in issue reports or CI.

Automated checks cannot establish the quality of every generated response or prove browser-level accessibility.
