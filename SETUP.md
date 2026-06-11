# How to run this app

Step-by-step instructions for reviewers and interviewers. No prior knowledge of this codebase is required.

**Requirements:** Node.js 18+, npm, and a stable internet connection (the app fetches from JSONPlaceholder).

---

## Quick start (recommended)

Works on **physical phone** (easiest) or **simulator/emulator**.

```bash
git clone <your-repo-url>
cd deejungle-assignment   # or the folder name you cloned into
npm install
npm start
```

A QR code and menu appear in the terminal.

| Goal | What to do |
|------|------------|
| **iPhone (physical device)** | Install [Expo Go](https://expo.dev/go) from the App Store → scan the QR code with the Camera app or Expo Go |
| **Android (physical device)** | Install [Expo Go](https://expo.dev/go) from Play Store → tap **Scan QR code** in Expo Go |
| **iOS Simulator (Mac only)** | Press **`i`** in the terminal (requires Xcode installed) |
| **Android Emulator** | Press **`a`** in the terminal (requires Android Studio + a virtual device) |

> **SDK note:** This project uses **Expo SDK 54**. If Expo Go says the project is incompatible, update Expo Go from the store or run `npx expo start --go --clear`.

---

## Run on iOS

### Option A — Physical iPhone (no Mac/Xcode needed on reviewer side)

1. Install **Expo Go** from the App Store (latest version).
2. On your computer, clone the repo and run:
   ```bash
   npm install
   npm start
   ```
3. Connect **phone and computer to the same Wi‑Fi**.
4. Open Expo Go → scan the QR code from the terminal.
5. Wait for the bundle to load. You should see **DeeJungle Assignment** with **Fetch Data** and an animated counter.

**If the phone cannot connect** (different networks, corporate Wi‑Fi):

```bash
npx expo start --go --tunnel
```

Scan the new QR code. Tunnel mode is slower but works across networks.

### Option B — iOS Simulator (Mac + Xcode)

1. Install [Xcode](https://developer.apple.com/xcode/) from the Mac App Store.
2. Open Xcode once and accept the license; install iOS Simulator components if prompted.
3. Clone and install:
   ```bash
   npm install
   npm start
   ```
4. Press **`i`** in the terminal. The iOS Simulator opens and loads the app.

**Troubleshooting**

| Problem | Fix |
|---------|-----|
| `xcrun: error` / simulator not found | Open Xcode → Settings → Platforms → install an iOS simulator |
| Metro cache issues | `npx expo start --go --clear` |
| App stuck on loading | Quit Expo Go / Simulator and restart `npm start` |

---

## Run on Android

### Option A — Physical Android phone

1. Install **Expo Go** from the Google Play Store.
2. On your computer:
   ```bash
   npm install
   npm start
   ```
3. Same Wi‑Fi on phone and computer.
4. Open Expo Go → **Scan QR code** → point at the terminal QR code.

**Connection issues:** use tunnel mode:

```bash
npx expo start --go --tunnel
```

### Option B — Android Emulator

1. Install [Android Studio](https://developer.android.com/studio).
2. Open **Device Manager** → create a virtual device (e.g. Pixel 6, API 34).
3. Start the emulator.
4. In the project folder:
   ```bash
   npm install
   npm start
   ```
5. Press **`a`** in the terminal. Expo installs/opens the app in the emulator.

**Troubleshooting**

| Problem | Fix |
|---------|-----|
| `adb` not found | Add Android SDK `platform-tools` to your PATH (Android Studio → SDK Manager) |
| Emulator not detected | Start the emulator first, then press **`a`** again |
| Red error screen | Run `npx expo start --go --clear` |

---

## What to try in the app

1. Tap **Fetch Data** — counter animates (color, size, shape) and posts appear in the list.
2. Tap **Fetch Data** again — more posts are appended (pagination).
3. Tap **Clear All Data** — counter and list reset.
4. Force-quit the app and reopen — counter and posts should still be there (redux-persist + AsyncStorage).

---

## Commands reference

```bash
npm install          # install dependencies (run once after clone)
npm start            # start dev server (Expo Go mode)
npm run ios          # start + open iOS simulator
npm run android      # start + open Android emulator
npx expo start --go --clear   # clear Metro cache
npx expo start --go --tunnel  # use when phone can't reach your PC on LAN
```

---

## Optional: run without cloning (Android APK)

If the reviewer cannot run Node locally, you can share a **preview APK** built with [EAS Build](https://docs.expo.dev/build/introduction/) (Expo’s cloud build). They install the APK on any Android device — no Expo Go or dev tools needed.

Author setup (one-time):

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

Share the download link EAS provides. *(iOS requires TestFlight or a Mac; APK is the simplest “install and run” option for Android.)*
