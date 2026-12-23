# Roomwalk

Turn a 360° photo of a room into a 3D room you can look around in, walk through and export.

Capture a room with your phone's camera (or import a 360° photo), mark where the walls meet the floor and the ceiling (a few taps), and Roomwalk builds real 3D walls, floor and ceiling textured from your photo. Everything runs in the browser. Nothing is uploaded.

## What you get

- **Capture with the camera.** Stand in the middle of the room and turn the phone toward the amber dot. When you are aimed and still, it takes the shot by itself, then asks for the next one. The app keeps a map of what the shots really cover and keeps asking, wherever something is still missing, until the whole room is covered (about 50 to 60 shots). The shots are stitched into one panorama on the phone. This needs a phone with motion sensors and camera access, so it works in the hosted or installed app, not inside the Claude page.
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

The 1.1.0 key was lost with the machine that made it, so 1.1.1 and later (in `docs/downloads/`) are signed with a new key: going from 1.1.0 needs it uninstalled first, while 1.2.0 installs over 1.1.1. It was made by putting the rebuilt `docs/app.js` and the new version number into the 1.1.0 APK and signing it again (APK Signature Scheme v2), because there was no Android SDK where it was made; the next Gradle build should use the same new key.

`android/` is a small Gradle project. One activity shows a full-screen WebView on the web app, which is copied from `docs/` into the APK and served from there under `https://appassets.androidplatform.net/` (that address exists only inside the app, so the camera and motion sensors are allowed). A few lines of Java allow the camera, open the photo picker, save files into Downloads (names are cleaned, and only ZIP, JPEG, PNG, SVG and text files are accepted), keep the screen on while capturing, and make Back step out of menus and screens before it leaves the app. `build.gradle` takes `docs/` as it is, so rebuild the site first (`npm run build:android` does).

## Tests

```
npx playwright install chromium   # once
npm test
```

`npm test` builds the app and runs: the room geometry maths, the phone-orientation maths (checked against both the W3C definition and three.js's own recipe), the stitcher (photos of a known room taken with an unknown camera, noisy and drifting sensors, hand-held parallax, and a rough-hands case with exposure and white balance wandering, vignetting and sensor errors of several degrees), the service worker, the viewer (renders compared with an analytic reference room, from the capture point and from other spots), the export package, import edge cases, the full app at phone size, motion look-around with synthetic sensor events, measured room sizes (the bathroom capture stretched to its laser measurements, turned rooms, one side only), the laser-measure reader (four kinds of display photo, read with nothing fetched from outside), the shot planner against sloppy hands (many fields of view, shots landing up to 10 degrees from their dots, portrait and landscape), live capture end to end with a virtual phone (fake camera and sensors driven from a real panorama, with auto exposure that wanders, vignetting and a compass error that changes with direction, and a person who watches the reticle and nudges the phone onto each dot; the result is compared with that panorama afterwards), the hosted site, and the page as the Android app runs it (a stand-in for the app's save, Back and keep-awake hooks; nothing may be fetched from outside; `node test/native.test.mjs --apk dist/roomwalk-release.apk` repeats this on the files unpacked from the APK, served at the app's own address). The Android side has JVM unit tests for the file-name rules (`cd android && ./gradlew testDebugUnitTest`) and is checked with Android lint. `python3 test/validate_export.py <zip> <folder>` checks the DXF, GLB, OBJ and SVG with `ezdxf` and `trimesh`.

## How it works

**Capture.** A planner keeps a map of the sphere and marks what each shot covers (only the middle of each photo counts, so there is margin). It asks for the horizon ring first, then a ring above and a ring below placed just beyond what was really covered, then the ceiling and floor, then anything that is still missing. Where you stop a few degrees short of a dot, the next dot moves; the plan does not rely on every shot landing where it was meant to.

**Stitching.** Each shot is stored with the phone's orientation. The orientation is good but drifts, wobbles and can be several degrees off in places (a compass error that changes with the direction the phone points, for example), and the camera's field of view is not known. So the stitcher does not trust it:

1. For every pair of overlapping shots it searches a window of turns for the one that makes the pictures agree, using correlation on contrast-normalised pictures, so that sliding one picture onto a blank wall earns nothing. A small price on large turns, a check for a second equally good match (repeating wallpaper), and a robust solve for all the shots together keep one wrong match from bending the ring.
2. The focal length is the one for which those best matches agree best.
3. A fine alignment (coarse to fine) then nudges every shot's rotation and the shared focal length together.
4. Brightness and colour gains per shot are found from the overlaps, and the lens vignette (corners darker than the middle) is estimated from the same spot being seen at different distances from the centre of different shots.
5. The panorama is painted in two bands: light and colour blend gently across the whole overlap, so exposure differences fade away, while fine detail comes almost entirely from the one shot that sees that spot best. Washed-out (clipped) pixels give way to another shot where there is one. Gaps, if any, are filled in.

**Measured sizes.** Room settings takes the ceiling height and the longer and shorter sides, wall to wall, as a laser measure gives them; the camera button beside each box reads the number off the laser measure's display. The height sets the overall scale; the two sides then stretch the floor plan along the room's own directions (the direction most walls line up with), measured between the middles of the opposite walls so that a cut corner or a slightly skewed wall does not throw it off. The photo is still looked up where it was taken (the shader and the texture baking undo the stretch), so it stays on the walls. The display is read on the phone with no network: the picture is cropped to the frame the main reading was lined up in, turned to dark digits on light, and read both by Tesseract (ordinary lettering) and by a small reader for segment digits, which looks at the seven places a bar can be in each character after straightening the usual slant. The number always goes into the box for you to check before saving.

**Rooms.** The 360° photo is an equirectangular panorama. Each floor corner you mark is a direction from the camera. With the camera at a known height, that ray meets the floor at exactly one point, which gives the room outline. One aim at the ceiling edge above a corner gives the ceiling height. A single shader then paints the photo onto the walls, floor and ceiling by looking from the capture point to each surface point. Walls stay put as you walk, and from the capture point you see the original photo.

## Limits

- Furniture and decorations are painted onto the walls and floor, not modelled, so a room looks best near where the photo was taken.
- Without measurements the size is a guess from an assumed camera height of 1.5 m, and a capture in a small room can come out stretched (the bathroom test came out 3.09 m long against a measured 2.7 m). Enter the measured ceiling height and the two sides in Room settings to fix both.
- Live capture is checked here against a virtual phone, not a real one. The first capture on a real phone came out with gaps, hard-edged patches of different brightness and slightly misplaced seams, which is what this version's planner and stitcher were rebuilt to avoid; they have been checked against simulations of that kind of capture, not yet against the same phone. The second real capture (1.1.0, a kitchen) fixed the brightness patches but still had a few blurry strips from ceiling to floor with objects doubled across them: the planner let gaps of up to about 10 degrees pass as slivers that the photo edges would cover, and with a camera a little narrower than assumed and a heading a few degrees off they were not covered. Since 1.1.1 only gaps of 2 degrees or less are left to the edges and a shot counts only its middle 80%, which costs about 10 more shots. If a capture still looks wrong, the room menu has "Save the camera shots" (right after a capture): a ZIP of the photos and sensor readings that makes the problem reproducible. Turning in place matters: walking or holding the phone far from your body makes near objects shift between shots and shows up as ghosting at the seams.
- The Android app has been built, signed and checked (contents, permissions, and the page inside it), but it has not been run on a real phone: there was no phone or emulator where it was made. The camera, motion sensors and file saving in it rest on standard Android calls, not on a test with hardware.
- Corners are marked by hand. A single photo gives one viewpoint, so there is no hidden geometry behind objects.
- No licence has been chosen yet, so by default all rights are reserved. Add one that suits you.

Third-party material and credits: see [THIRD_PARTY.md](THIRD_PARTY.md).
