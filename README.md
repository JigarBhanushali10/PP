# DeeJungle Assignment

A React Native demo app built with Expo and TypeScript. It fetches posts from a mock API, displays them in a list, tracks how many times you have pressed **Fetch Data**, and animates the counter as it grows. Counter and fetched data persist across app restarts.

## Features

- **Fetch Data** button loads posts from [JSONPlaceholder](https://jsonplaceholder.typicode.com)
- **Animated counter** — color, size, and shape transition smoothly on each press (Reanimated)
- **Redux Toolkit + RTK Query** for state and API calls
- **Persistence** via redux-persist and AsyncStorage
- **Clear All Data** resets counter, list, and pagination
- **Pagination** — each fetch appends the next page of posts

## For interviewers / reviewers

**Run the app:** see **[SETUP.md](./SETUP.md)** — step-by-step for iOS (phone + simulator) and Android (phone + emulator), troubleshooting, and what to demo.

**Review the code:** clone this repo; architecture and file layout are documented below.

## Prerequisites

- Node.js 18+
- npm
- [Expo Go](https://expo.dev/go) on a phone, or Xcode (iOS sim) / Android Studio (Android emu) on a computer

## Getting started

```bash
git clone <repo-url>
cd deejungle-assignment
npm install
npm start
```

Then scan the QR code with Expo Go, or press **i** (iOS sim) / **a** (Android emu). Full platform instructions: **[SETUP.md](./SETUP.md)**.

This project targets **Expo SDK 54**. If Expo Go reports incompatibility:

```bash
npx expo start --go --clear
```

## Scripts

| Command | Description |
|---------|-------------|
| `npm start` | Start the Expo dev server (Expo Go mode) |
| `npm run ios` | Open on iOS simulator |
| `npm run android` | Open on Android emulator |

## Project structure

```
src/
├── app/
│   ├── store.ts       # Redux store, persist config, typed hooks
│   └── provider.tsx   # Redux Provider + PersistGate
└── features/
    └── home/
        ├── api/postsApi.ts           # RTK Query endpoints
        ├── slice/homeSlice.ts        # pressCount, lastPosts, nextPage
        ├── components/
        │   ├── AnimatedCounter.tsx   # Reanimated counter
        │   └── ItemList.tsx          # FlatList of posts
        └── screens/HomeScreen.tsx    # Main screen
```

## Architecture

```
Fetch Data tap
  → incrementPressCount (homeSlice)
  → lazy getPosts query (RTK Query)
  → on success: lastPosts appended via matchFulfilled
  → redux-persist writes home slice to AsyncStorage
  → UI re-renders (counter + FlatList)
```

### Tech stack

- Expo SDK 54, React Native 0.81, TypeScript
- Redux Toolkit, RTK Query, redux-persist
- react-native-reanimated, AsyncStorage

## Verifying persistence

1. Tap **Fetch Data** several times and confirm posts appear.
2. Force-quit the app.
3. Reopen — the counter and post list should be restored.

## Git workflow (manual Gitflow)

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready releases |
| `develop` | Integration branch |
| `feature/*` | New functionality |
| `bugfix/*` | Non-urgent fixes off `develop` |
| `hotfix/*` | Urgent fixes off `main` |
| `release/*` | Release preparation |
