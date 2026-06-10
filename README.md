# DeeJungle Assignment

A React Native demo app built with Expo and TypeScript. It fetches posts from a mock API, displays them in a list, tracks how many times you have pressed **Fetch Data**, and animates the counter as it grows. Counter and fetched data persist across app restarts.

## Features

- **Fetch Data** button loads posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com)
- **Animated counter** — color, size, and shape transition smoothly on each press
- **Redux Toolkit + RTK Query** for state and API calls
- **Persistence** via redux-persist and AsyncStorage

## Prerequisites

- Node.js 18+
- npm or yarn
- One of:
  - [Expo Go](https://expo.dev/go) on a physical device, or
  - Xcode (iOS Simulator), or
  - Android Studio (Android emulator)

## Getting started

```bash
git clone <repo-url>
cd deejungle-assignment
npm install
npx expo start
```

Then:

- Press **i** for iOS Simulator
- Press **a** for Android emulator
- Scan the QR code with Expo Go on your phone

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the Expo dev server |
| `npm run ios` | Open on iOS simulator |
| `npm run android` | Open on Android emulator |
| `npm run web` | Open in the browser |

## Project structure

```
src/
├── app/
│   ├── store.ts       # Redux store, persist config, RTK Query middleware
│   ├── hooks.ts       # Typed useAppDispatch / useAppSelector
│   └── provider.tsx   # Redux Provider + PersistGate
└── features/
    └── home/
        ├── api/           # RTK Query endpoints (postsApi)
        ├── slice/         # Client state (pressCount, lastPosts)
        ├── components/    # AnimatedCounter, FetchButton, ItemList
        ├── screens/       # HomeScreen
        └── types/         # Post interface
```

## Architecture

### Data flow

```
Fetch Data tap
  → incrementPressCount (homeSlice)
  → lazy getPosts query (RTK Query)
  → on success: lastPosts updated via matchFulfilled
  → redux-persist writes home slice to AsyncStorage
  → UI re-renders (counter + FlatList)
```

### Why RTK Query?

Server state — fetching, loading, errors, and cache — lives in `postsApi`. Components use generated hooks (`useLazyGetPostsQuery`) instead of hand-written fetch logic.

### Why homeSlice?

Client state (press counter and last-known post list) is separate from the API layer. The counter increments on every button press, even when a fetch fails.

### Why persist only `home`?

redux-persist whitelists the `home` reducer. RTK Query’s normalized cache is left ephemeral to avoid serializing complex internal state to AsyncStorage.

### Why feature folders?

Each feature owns its API, slice, UI, and types. Adding a new screen means adding `src/features/<name>/` without touching unrelated code.

### Tech stack

- Expo, React Native, TypeScript
- Redux Toolkit, RTK Query, redux-persist
- react-native-reanimated, AsyncStorage

## Verifying persistence

1. Tap **Fetch Data** several times and confirm posts appear.
2. Force-quit the app.
3. Reopen — the counter and post list should be restored.

## Git workflow (manual Gitflow)

No git-flow CLI is required. Branches are created with plain git:

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready releases |
| `develop` | Integration branch |
| `feature/*` | New functionality |
| `bugfix/*` | Non-urgent fixes off `develop` |
| `hotfix/*` | Urgent fixes off `main` |
| `release/*` | Release preparation |

### Example: start a feature

```bash
git checkout develop
git checkout -b feature/my-feature
# ... work and commit ...
git checkout develop
git merge feature/my-feature
```

### Example: release

```bash
git checkout develop
git checkout -b release/1.0.0
# ... final fixes ...
git checkout main
git merge release/1.0.0
git tag v1.0.0
git checkout develop
git merge release/1.0.0
```
