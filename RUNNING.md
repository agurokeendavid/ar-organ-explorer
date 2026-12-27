# Running this project

How to get AR Organ Explorer running on an Android emulator after a fresh
machine restart (or a clean checkout). This is a bare React Native CLI
project — there is no Expo Go shortcut.

## Prerequisites (one-time, already set up on this machine)

- Node.js >= 22.11 (`node -v`)
- Android SDK at `%LOCALAPPDATA%\Android\Sdk` with `platform-tools`, an
  emulator image, and **CMake 4.1.2** (SDK Manager → SDK Tools → CMake,
  tick "Show Package Details")
- A JDK. Android Studio's bundled JBR (JDK 25) at
  `C:\Program Files\Android\Android Studio\jbr` builds this project fine.
- An AVD already created (currently `Medium_Phone_API_37.0` — check with
  `emulator -list-avds`)
- **Windows long paths enabled** and `android/local.properties` pointing at
  the newer CMake — see "Windows long-path fix" below. Without both, the
  native build fails.

`JAVA_HOME` / `ANDROID_HOME` are not set globally on this machine. In Git
Bash, export them at the start of each session:

```bash
export JAVA_HOME="/c/Program Files/Android/Android Studio/jbr"
export ANDROID_HOME="$LOCALAPPDATA/Android/Sdk"
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$PATH"
```

## Windows long-path fix (one-time, already done on this machine)

`react-native-gesture-handler` v3 generates C++ object paths around 390
characters long, which is longer than Windows' default 260-character limit.
The build then fails with:

```
ninja: error: Stat(...RNGestureHandlerDetectorShadowNode.cpp.o): Filename longer than 260 characters
```

Moving the repo to a short path like `C:\ar` or a `subst` drive is **not**
enough (still ~295 chars). The fix has three parts:

1. Enable long paths (admin PowerShell, once per machine):
   ```powershell
   New-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem" -Name LongPathsEnabled -Value 1 -PropertyType DWORD -Force
   ```
2. Install a newer CMake from the SDK Manager. The default CMake 3.22.1
   ships ninja 1.10.2, which ignores long paths. CMake 4.1.2 ships ninja
   1.12.1, which handles them.
3. Point Gradle at it in `android/local.properties` (gitignored — recreate
   on a fresh clone):
   ```properties
   sdk.dir=C:/Users/Aguro/AppData/Local/Android/Sdk
   cmake.dir=C:/Users/Aguro/AppData/Local/Android/Sdk/cmake/4.1.2
   ```

After changing CMake, delete `android/app/.cxx` and `android/app/build`
once so no stale ninja state remains.

## Every-time steps

### 1. Start the emulator (if not already running)

```bash
emulator -avd Medium_Phone_API_37.0 -no-snapshot-load
adb devices          # confirm it shows up as "device", not "offline"
```

`-no-snapshot-load` forces a cold boot. Booting from the saved quick-boot
snapshot left the device stuck as `offline` in adb for 10+ minutes. A cold
boot takes about 1–2 minutes.

### 2. Install JS dependencies (skip if `node_modules/` is already populated)

```bash
npm install
```

If you ever see `Cannot find module '...react-native/cli.js'` when starting
Metro, it means `node_modules` is incomplete/corrupt — rerun `npm install`.

### 3. Start Metro

```bash
npm start
# equivalent to: npx react-native start --port 8081
```

Leave this running in its own terminal. **Do not `curl` or otherwise poke
`/index.bundle` manually while the app is also loading** — concurrent
requests to the same bundle endpoint fight over the same worker pool and
make everything look like it's hung/restarting. Let the app be the only
client.

### 4. Forward Metro's port to the emulator

Only needed if you build/install via Gradle directly instead of
`npm run android` (the RN CLI normally does this for you automatically):

```bash
adb reverse tcp:8081 tcp:8081
```

### 5. Build and install the debug APK

Preferred (does the port-forward and install for you):

```bash
npm run android
# equivalent to: react-native run-android
```

If that fails to resolve `gradlew.bat` on PATH (a known quirk on Windows
Git Bash), fall back to calling Gradle directly:

```bash
cd android
./gradlew.bat app:installDebug -PreactNativeArchitectures=x86_64 -PreactNativeDevServerPort=8081
cd ..
```

`-PreactNativeArchitectures=x86_64` builds only the emulator's CPU type
instead of all four, which makes the first native build much faster (~12 min
vs ~30 min). Leave it off when building an APK for a real phone (arm64).

### 6. Launch the app

`npm run android` launches it automatically. To relaunch without
rebuilding:

```bash
adb shell am start -n com.arorganexplorer/.MainActivity
```

Use `am start`, not `monkey`, to relaunch — `monkey` redelivers an intent
to an already-running (possibly broken) instance instead of giving you a
fresh JS context.

## Online AI Tutor key (optional)

Without a key the tutor answers from saved answers only. To turn on ChatGPT answers
(docs/06-ai-tutor.md):

1. Copy `.env.example` to `.env` (gitignored) and set `OPENAI_API_KEY=` to a key from an OpenAI
   project made only for this app, on prepaid credits with auto-recharge off.
2. Restart Metro (`npm start -- --reset-cache` is safest). Metro writes the key into the gitignored
   `src/features/tutor/config.generated.ts`; release builds do the same when Gradle bundles.
3. The tutor's subtitle reads "AI answers on" when it worked.

Any APK built with a key **contains the key**; share pilot APKs only with testers. Remove the key
from `.env` (and restart Metro) to build a saved-answers-only APK.

## Release / pilot APK (no Metro)

Builds a self-contained APK with the JS bundle and models inside, for phones (arm64) and
the emulator (x86_64). AR (ViroReact) has ARM libraries only: the x86_64 part always shows the
3D-viewer fallback. For an ARCore device build `-PreactNativeArchitectures=arm64-v8a` and copy it
to `dist/ar-organ-explorer-<versionName>.apk` (when bumping `versionName`, also set `APP_VERSION` in
`src/app/appInfo.ts`; a test checks they match); install steps for testers are in
`docs/content-delivery/01-circulatory.md` → "Installing the AR pilot APK". It uses the debug signing config — fine for a pilot sideload, not for
store distribution (see `docs/08-content-update.md` → Android deployment readiness).

```bash
export CMAKE_VERSION=4.1.2   # react-native-nitro-sqlite otherwise pins CMake 3.22.1, whose
                             # ninja loops ("build.ninja still dirty") on long Windows paths
cd android
./gradlew.bat app:assembleRelease -PreactNativeArchitectures=arm64-v8a,x86_64
# → android/app/build/outputs/apk/release/app-release.apk
adb install -r app/build/outputs/apk/release/app-release.apk
```

If an earlier attempt failed without `CMAKE_VERSION`, delete
`node_modules/react-native-nitro-sqlite/android/.cxx/RelWithDebInfo` first.

## Known gotchas (hit these already, fixed for good — but if history repeats)

- **First bundle build is slow.** Metro has to crawl and transform the
  entire dependency graph from scratch with no cache. This project's
  `metro.config.js` already excludes `android/build`, `android/app/build`,
  `android/app/.cxx` and `android/.gradle` from Metro's watcher/crawler —
  without that exclusion, Metro re-stats tens of thousands of native build
  files on every request and effectively never finishes. Don't remove that
  `resolver.blockList` entry.
- **Stale absolute paths after moving/cloning the repo to a different
  drive letter or path.** If Gradle fails with something like
  `Configuring project ':x' without an existing directory ... 'D:\old\path\...'`,
  delete the generated caches and let Gradle regenerate them — they are
  build output, not source:
  ```bash
  rm -rf android/build android/app/build android/app/.cxx
  ```
- **A single corrupted incremental-build cache after an interrupted
  build** (killed daemon, disk full, etc.) can cascade into confusing
  unrelated errors (missing generated Kotlin classes, codegen rename
  failures). If a module's build starts failing with "cannot find symbol"
  or "unresolved reference" for something that should be generated code,
  clean just that module and retry:
  ```bash
  rm -rf node_modules/<package>/android/build
  ```
- **Gradle daemon getting killed between commands** shows up as `Gradle
  build daemon has been stopped: stop command received` or "daemon
  disappeared". Run `cd android && ./gradlew.bat --stop`, then retry. Add
  `--no-daemon` to the Gradle command if it keeps happening.
- **App shows a blank white screen** with `isMetroRunning(): Async result
  = true` in `adb logcat` but nothing after that: the emulator can't reach
  Metro. Run `adb reverse tcp:8081 tcp:8081` and relaunch the app.

## Everyday development loop

Once the app is installed once, you don't need to reinstall for JS-only
changes — Metro serves the updated bundle and Fast Refresh picks it up.
Only rerun `npm run android` when you change native code, add a native
dependency, or edit anything under `android/`.

After editing `babel.config.js` or `metro.config.js`, restart Metro with
`npx react-native start --reset-cache`, otherwise stale transforms are served.

`npm install` runs `scripts/patch-filament.mjs` (postinstall), which patches
react-native-filament for RN 0.87+. If you see `InteractionManager has been
removed from react-native core`, the patch didn't run — run
`node scripts/patch-filament.mjs` and reload. See `docs/decisions.md`.

To regenerate the placeholder organ models: `node scripts/make-placeholder-models.mjs`.

## Checks before committing

```bash
npx tsc --noEmit
npx eslint .
npx jest
```
