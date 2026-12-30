# Security policy

## Reporting a vulnerability

Do not publish exploit details, private brain exports, personal information, or credentials in a public issue. Use GitHub's private vulnerability reporting feature from the repository **Security** tab when available.

A useful report includes the affected browser, impact, and safe reproduction steps using synthetic data. Redact secrets and private content from logs or screenshots.

## Scope

Security reports may concern imported brain data, storage validation, script execution, unexpected network activity, or exposure of private chat and memory content.

## Safe use

Treat imported JSON files and user-supplied code as untrusted. Only test data and devices you own or have permission to assess. Do not run unfamiliar generated code against sensitive files or accounts.

## Data handling

Brain data is stored in browser-managed IndexedDB with a localStorage fallback. Exported files may contain private conversations, memories, and training material. Protect backups and do not publish them.
