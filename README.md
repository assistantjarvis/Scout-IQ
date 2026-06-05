# Scout IQ

Scout IQ is a local-first athlete discovery app built with Expo, React Native, and TypeScript for the ScoutIQ take-home assignment.

## Run Locally

```bash
npm install
npx expo start
```

Use Expo Go, a simulator, or a device to test the app on iOS and Android.

## What It Does

- Discovery feed with FlatList, sport filters, debounced name search, and empty states
- Athlete profile screen with a custom readiness progress bar and shortlist toggle
- Shortlist tab with AsyncStorage persistence, swipe-to-delete, counts, and average score
- Local mock data only, with 18 athletes across Football, Basketball, and Cricket

## Key Decisions

- Context API keeps shortlist state simple and shared across screens
- AsyncStorage is used directly so shortlist data survives restarts without a backend
- Custom reusable screen header keeps navigation styling consistent across the app
- Athlete scores are derived from the mock stat fields instead of being stored separately
- Search is debounced at 300ms to keep typing responsive while filtering locally

## AI Tools Used

- GitHub Copilot for implementation support and code review assistance

## Incomplete / Deferred

- No backend, auth, or sync layer was added because the assignment scope is strictly local data
- No advanced animations or analytics were added so the build stays focused and reliable
- No automated test suite was added in this repo; the shortlist persistence behavior is implemented in the app flow itself

## If I Had More Time

- Add a small regression test harness for storage and shortlist behavior
- Expand athlete detail content with scout notes and comparison mode
- Polish transition animations between feed and profile views

## Screenshots

Drop the app screenshots into `assets/screenshots/` using the filenames listed below and they will render here in the README.

- `assets/screenshots/discover.png` — Main discovery feed
- `assets/screenshots/discover-filtered.png` — Filtered feed (Basketball)
- `assets/screenshots/shortlist-empty.png` — Empty shortlist state
- `assets/screenshots/shortlist-filled.png` — Shortlist with items
- `assets/screenshots/profile.png` — Athlete profile screen

Example (rendered if image files exist):

![Discover](assets/screenshots/discover.png)

![Filtered](assets/screenshots/discover-filtered.png)

![Shortlist empty](assets/screenshots/shortlist-empty.png)

![Shortlist filled](assets/screenshots/shortlist-filled.png)

![Profile](assets/screenshots/profile.png)

If you'd like, I can also import the images you attached into this folder and commit them for you — tell me to "import screenshots" and I'll add them with the filenames above.
