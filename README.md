# Route Wishlist — React Native CLI

A complete React Native CLI project for the Route Wishlist assignment. No Expo or separate starter project is needed.

- React Native **0.80.1**, React **19.1.0**, TypeScript, Hermes
- Android application ID: `com.routewishlist`
- Existing Clean Architecture, Redux Toolkit, Route API, product catalog, wishlist, cart and login

## Android prerequisites

Install the following once:

1. **Node.js 20 or 22 LTS** and npm.
2. **JDK 17**. Set `JAVA_HOME` to your JDK 17 installation.
3. **Android Studio**, with Android SDK Platform **35** (Android 15), SDK Build-Tools **35.0.0**, Android SDK Platform-Tools and Android Emulator. In SDK Manager > SDK Tools > Show Package Details, install NDK (Side by side) **27.1.12297006**. Android Studio/Gradle can install other required components on first build.
4. Create and start an Android virtual device in Android Studio > Device Manager, preferably API 35. Or enable USB debugging on a physical Android device (Android 7.0 / API 24 or newer) and connect it.

Set `ANDROID_HOME` to the SDK path shown in Android Studio > SDK Manager, then add its platform-tools to PATH.

macOS (example for zsh, adjust paths if needed):
```sh
export JAVA_HOME=$(/usr/libexec/java_home -v 17)
export ANDROID_HOME="$HOME/Library/Android/sdk"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
```

Linux (adjust JDK/SDK paths to your installation):
```sh
export JAVA_HOME=/path/to/jdk-17
export ANDROID_HOME="$HOME/Android/Sdk"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
```

Windows: use Environment Variables to set `JAVA_HOME` to the JDK 17 directory and `ANDROID_HOME` to your SDK directory (typically `%LOCALAPPDATA%\Android\Sdk`). Add `%ANDROID_HOME%\platform-tools` and `%ANDROID_HOME%\emulator` to PATH, then open a new terminal.

Verify:
```sh
node --version
java -version
adb devices
```

## Run the application

Extract this ZIP and open the project root (where package.json and android/ are located) in your terminal or VS Code.

```sh
npm ci
npm run doctor
```

If the doctor reports missing Android components, install them before proceeding. If Gradle cannot locate the SDK, create `android/local.properties` containing the SDK path (use forward slashes on Windows, e.g. `sdk.dir=C:/Users/YourName/AppData/Local/Android/Sdk`). Do not commit that machine-specific file.

Start a device/emulator and run Metro in terminal 1:

```sh
npm start
```

Open terminal 2 in the same project directory:

```sh
npm run android
```

The first native build may take several minutes while Gradle downloads dependencies. Keep Metro running for the debug app. For a physical USB device that cannot connect to Metro, run `adb reverse tcp:8081 tcp:8081` and reload.

## Build an APK manually

macOS/Linux:
```sh
cd android
./gradlew assembleDebug
```

Windows (PowerShell):
```powershell
cd android
.\gradlew.bat assembleDebug
```

Debug APK: `android/app/build/outputs/apk/debug/app-debug.apk`. Install it with `adb install -r android/app/build/outputs/apk/debug/app-debug.apk` from the root. The debug app requires Metro.

For a standalone test APK with an embedded JS bundle, use `assembleRelease` instead of `assembleDebug`; the output is `android/app/build/outputs/apk/release/app-release.apk`. The scaffold signs the release variant with its standard development debug key **only for local testing**. Configure your own secure production signing before publishing.

## Validation commands

```sh
npm run typecheck
npm test -- --runInBand
npx react-native config
```

## Route API

Base URL: `https://ecommerce.routemisr.com/api/v1`. Sign in with your existing Route API account and an internet connection; no credentials are embedded.

- POST `/auth/signin`
- GET `/products`
- GET / POST `/wishlist`; DELETE `/wishlist/:id`
- GET / POST `/cart`; PUT / DELETE `/cart/:id`
- The request interceptor attaches the persisted JWT to the Route `token` header.

The data, domain and presentation layers remain in `src/features/`; Redux is under `src/store/`, shared components under `src/shared/`, and Axios setup under `src/core/network/`.

For the assignment recording: sign in, browse products, tap a heart, open Wishlist, remove an item, and demonstrate loading/error states. Do not include credentials in your video.

## Troubleshooting

- **No connected devices**: run `adb devices` and start an emulator or authorize USB debugging.
- **SDK location not found**: set `ANDROID_HOME` or create `android/local.properties`.
- **Metro connection refused**: start `npm start` and run `adb reverse tcp:8081 tcp:8081`.
- **Stale Metro cache**: `npm start -- --reset-cache`.
- **Gradle cache/build issues**: run `./gradlew clean` (Windows: `gradlew.bat clean`) from android/ and retry.
- **Authentication or API errors**: confirm that the Route API is reachable and that your credentials are valid.

## Verification performed when packaging

- Fresh npm dependency installation and full dependency tree validation passed.
- TypeScript type checking passed.
- All three Jest mapping tests passed.
- React Native CLI detected the Android app and autolinked AsyncStorage, Safe Area Context and Screens.
- Metro successfully produced the production Android JavaScript bundle.

A native APK build, emulator/device launch and live Route API login were not performed: the packaging environment did not have an Android SDK, emulator, or Route credentials. The included Android project is configured for the prerequisites listed above.

The iOS scaffold is also included for future use, but Android is the target of this submission.
