# FAQ

## Does MY AI require a server?
The current application is a self-contained browser page. Its core cognitive data persistence is local to the browser.

## Where is my brain data saved?
The app uses IndexedDB database `MY_AI_COGNITIVE_DATABASE` and includes a localStorage fallback. Browser profile and origin determine where the data lives.

## How do I make a backup?
Use the in-app Export action to create a JSON copy. The export can include private memories, knowledge, training material, and conversations, so store it securely.

## What happens during factory reset?
Factory reset replaces the current brain data with the starter state. Export first if you need to preserve anything.

## Can the app access external services?
The current page includes example code that may demonstrate API or web requests. Any code you intentionally execute should be reviewed first. Do not assume an external service is private or trustworthy.
