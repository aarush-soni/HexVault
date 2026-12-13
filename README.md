# HexVault

Every app. Every version. One vault.

HexVault is a mobile-first web app (PWA) that signs in to GitHub, reads all your repositories
(including private ones) and keeps a clean record of each app: description, creation date,
first commit, every release with its changelog, downloads, languages, commits and more.

## Features

- Sign in with a GitHub token that can read private repos
- App vault with search, filters, sorting and two layouts
- Per-app page: journey (created, first commit, first version, latest version), versions with changelogs, APK downloads, README, recent commits
- Global timeline of every release and every app birth
- Stats: releases per month, languages, most versions, most downloads
- Stars, private notes, custom emoji icons, hide/unhide apps
- Export to JSON or a Markdown report, restore stars and notes from a JSON export
- Optional PIN app lock, themes (graphite, pure black, daylight), accent colours
- Works offline with the last synced data and installs to the home screen

## Run it

Serve the folder over HTTPS (GitHub Pages works) and open it on your phone.
Locally: `python -m http.server 8080` then open http://localhost:8080

## Privacy

Your token is stored in this browser only and is sent only to api.github.com. HexVault only reads.
