# Troubleshooting

## The page is blank or controls do not respond
Reload the page in a current browser and inspect the console for JavaScript errors.

## The app says IndexedDB is unavailable
Check whether browser storage is blocked by private-browsing mode, browser policy, or device restrictions. The app has a localStorage fallback, but browser storage may still be unavailable or full.

## Brain data is missing
Use the same browser profile and origin where the data was created. Different origins and profiles have separate browser databases.

## Export or import fails
Try a smaller backup file and confirm it is valid JSON created by the app. Keep the original export unchanged while troubleshooting.

## Factory reset removed data
Factory reset is destructive. Restore only from a backup you trust; the application cannot recover a deleted local database by itself.
