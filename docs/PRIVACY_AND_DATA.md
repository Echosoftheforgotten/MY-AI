# Privacy and data

## Browser-local persistence

The application stores its cognitive data in IndexedDB database `MY_AI_COGNITIVE_DATABASE`. It includes a localStorage fallback under the application storage key. Data is associated with the browser profile and origin used to open the page.

## User-controlled exports

The app's JSON export may contain memories, conversations, facts, training data, and other brain state. Treat it as private and store it securely. Do not attach real exports to public issues or pull requests.

## External code and services

The application includes example snippets for web and API requests. Those examples are not evidence that the app itself sends the user's brain data to those endpoints. Review any code before running it, and understand that external services have their own privacy and retention policies.

## Limits

Browser extensions, device backups, browser vendor services, and the hosting platform are outside the application's control. Clearing site data can permanently remove local records.
