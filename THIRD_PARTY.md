# Third-party material

- **three.js** (MIT) renders the 3D view and writes GLB files. It is bundled into `docs/app.js`; its licence text is kept at the end of that file.
- **Sample room photo** `public/sample-room.jpg` and `test/data/room2_2k.jpg`: "Small Empty Room 2" by Sergej Majboroda, from [Poly Haven](https://polyhaven.com/a/small_empty_room_2), CC0 (public domain). The photo was tone-mapped and resized. The room outline stored in `public/sample-room.json` was fitted to it by `tools/fit-walls.py`.
- **Fonts** Inter, Space Grotesk and IBM Plex Mono (SIL Open Font License 1.1), Latin subsets, shipped in `public/fonts/` with their licence texts (`public/fonts/LICENSES.txt`). `tools/fetch-fonts.py` downloads them.
- **Tesseract** (Apache-2.0), through **tesseract.js** and **tesseract.js-core** (Apache-2.0), reads the laser measure's display. Its worker and engine are copied to `docs/ocr/` by `build.mjs`, with the English model from **@tesseract.js-data/eng** (`eng.traineddata`, Apache-2.0, from the Tesseract project); the small loader is bundled into `docs/app.js`.
- **esbuild** (MIT) and **Playwright** (Apache-2.0) are used only to build and test.
- **AndroidX libraries** (Apache-2.0): `androidx.webkit` and what it depends on are packed into the Android app (`android/`). The Android Gradle plugin and the Android SDK are used only to build.
