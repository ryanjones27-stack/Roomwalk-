# Roomwalk

Turn a 360° photo of a room into a 3D room you can look around in, walk through and export.

Capture a room with your phone's camera (or import a 360° photo), mark where the walls meet the floor and the ceiling (a few taps), and Roomwalk builds real 3D walls, floor and ceiling textured from your photo. Everything runs in the browser. Nothing is uploaded.

## What you get

- **Capture with the camera.** Stand in the middle of the room and turn the phone toward each dot on screen. When you are aimed and still, it takes the shot by itself (about 30 shots). The shots are stitched into one panorama on the phone. This needs a phone with motion sensors and camera access, so it works in the hosted or installed app, not inside the Claude page.
- **Walk through** the room: drag to look, a floating stick to walk, tap the floor to go there. Walls stop you.
- **Look around by moving your phone** (gyroscope), where the browser allows it.
- **Dollhouse view** of the whole room from above.
- **Export** one ZIP with a textured GLB, an OBJ and MTL with textures, a DXF (3D faces, footprint, wall letters A, B, C), an SVG floor plan and the panorama.
- **Install it** on a phone from the browser menu, or as a standalone Android app (see below). Either way it works offline.

## Taking the photo another way

If you would rather not use the in-app capture, use any 360° camera or camera app. Google's Street View app can capture a photo sphere with a phone (menus differ between versions). Stand near the middle of the room with the phone at chest height, turn slowly until the whole sphere is filled, and keep all the floor corners in view. Save the photo to the phone and import it in Roomwalk. Photos that cover only part of the sphere (a wide strip, or a Google panorama with GPano metadata) are placed correctly and the gaps are filled in.

## Run it yourself

```
npm install
npm run build        # writes docs/ (the website) and dist/ (a build for pages that cannot register a service worker)
```

Serve `docs/` with any static file server. Motion sensors and installation need https or `localhost`.

### Host it on GitHub Pages

Push this repository, then in the repository on GitHub: Settings, Pages, "Deploy from a branch", branch `main`, folder `/docs`. The site appears at `https://<you>.github.io/<repository>/`.

## Android app

There is also a standalone Android app (Android 10 or newer). It is the same Roomwalk packed inside the app, so it needs no connection at all. It asks for one permission, the camera, and it has no internet permission, so it cannot send anything anywhere. Files you save (the ZIP of 3D files, the panorama) go to the phone's `Download/Roomwalk` folder, and while you capture the screen stays on.

**Install it**

1. On the phone, open `roomwalk.apk`: from the hosted site at `https://<you>.github.io/<repository>/downloads/roomwalk.apk`, or from wherever it was sent to you.
2. Android asks whether this source (your browser or Files app) may install apps. Allow it, go back and tap Install. Play Protect may warn that the developer is unknown, because the app is not on Google Play and is signed with a key made for this project. Choose "Install anyway".
3. Open Roomwalk, tap the camera button and allow the camera.

**Build it yourself.** You need Node, JDK 17 or newer, and the Android SDK with platform 34 and build-tools 34.0.0 (`ANDROID_HOME` pointing at it).

```
# once: make a signing key. Keep the file and its password safe, and out of the repository.
keytool -genkeypair -keystore roomwalk-release.jks -alias roomwalk -keyalg RSA -keysize 4096 -validity 36500

export ROOMWALK_KEYSTORE=$PWD/roomwalk-release.jks ROOMWALK_KEYSTORE_PASSWORD=...
npm run build:android          # builds the site, runs the Android unit tests and lint, writes dist/roomwalk-release.apk
npm run build:android:debug    # quicker test build, signed with Android's debug key
```

An update installs over the old copy only if it is signed with the same key, so keep the key. If it is lost, uninstall the app before installing a build signed with a new key; the saved rooms go with the old app, so export what you want to keep first.

`android/` is a small Gradle project. One activity shows a full-screen WebView on the web app, which is copied from `docs/` into the APK and served from there under `https://appassets.androidplatform.net/` (that address exists only inside the app, so the camera and motion sensors are allowed). A few lines of Java allow the camera, open the photo picker, save files into Downloads (names are cleaned, and only ZIP, JPEG, PNG, SVG and text files are accepted), keep the screen on while capturing, and make Back step out of menus and screens before it leaves the app. `build.gradle` takes `docs/` as it is, so rebuild the site first (`npm run build:android` does).

## Tests

```
npx playwright install chromium   # once
npm test
```

`npm test` builds the app and runs: the room geometry maths, the phone-orientation maths (checked against both the W3C definition and three.js's own recipe), the stitcher (photos of a known room taken with an unknown camera, noisy and drifting sensors and hand-held parallax), the service worker, the viewer (renders compared with an analytic reference room, from the capture point and from other spots), the export package, import edge cases, the full app at phone size, motion look-around with synthetic sensor events, live capture end to end with a virtual phone (fake camera and sensors driven from a real panorama, compared with that panorama afterwards), the hosted site, and the page as the Android app runs it (a stand-in for the app's save, Back and keep-awake hooks; nothing may be fetched from outside; `node test/native.test.mjs --apk dist/roomwalk-release.apk` repeats this on the files unpacked from the APK, served at the app's own address). The Android side has JVM unit tests for the file-name rules (`cd android && ./gradlew testDebugUnitTest`) and is checked with Android lint. `python3 test/validate_export.py <zip> <folder>` checks the DXF, GLB, OBJ and SVG with `ezdxf` and `trimesh`.

## How it works

**Capture.** Each shot is stored with the phone's orientation. The orientation is good but drifts and wobbles by a degree or so, and the camera's field of view is not known, so the stitcher tries a range of focal lengths, then nudges every shot's rotation (coarse to fine) until overlapping pixels agree, evens out brightness, and blends everything onto an equirectangular canvas. Gaps (usually straight up or down) are filled in.

**Rooms.** The 360° photo is an equirectangular panorama. Each floor corner you mark is a direction from the camera. With the camera at a known height, that ray meets the floor at exactly one point, which gives the room outline. One aim at the ceiling edge above a corner gives the ceiling height. A single shader then paints the photo onto the walls, floor and ceiling by looking from the capture point to each surface point. Walls stay put as you walk, and from the capture point you see the original photo.

## Limits

- Furniture and decorations are painted onto the walls and floor, not modelled, so a room looks best near where the photo was taken.
- Scale is approximate: it comes from an assumed camera height of 1.5 m. Enter a known ceiling height in Room settings to correct it.
- Live capture is checked here against a virtual phone, not a real one. Turning in place matters: walking or holding the phone far from your body makes near objects shift between shots and shows up as ghosting at the seams.
- The Android app has been built, signed and checked (contents, permissions, and the page inside it), but it has not been run on a real phone: there was no phone or emulator where it was made. The camera, motion sensors and file saving in it rest on standard Android calls, not on a test with hardware.
- Corners are marked by hand. A single photo gives one viewpoint, so there is no hidden geometry behind objects.
- No licence has been chosen yet, so by default all rights are reserved. Add one that suits you.

Third-party material and credits: see [THIRD_PARTY.md](THIRD_PARTY.md).
