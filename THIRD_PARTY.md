# Third-party material

- **three.js** (MIT) renders the 3D view and writes GLB files. It is bundled into `docs/app.js`; its licence text is kept at the end of that file.
- **Sample room photo** `public/sample-room.jpg` and `test/data/room2_2k.jpg`: "Small Empty Room 2" by Sergej Majboroda, from [Poly Haven](https://polyhaven.com/a/small_empty_room_2), CC0 (public domain). The photo was tone-mapped and resized. The room outline stored in `public/sample-room.json` was fitted to it by `tools/fit-walls.py`.
- **Fonts** Inter, Space Grotesk and IBM Plex Mono (SIL Open Font License) are loaded from Google Fonts when online.
- **esbuild** (MIT) and **Playwright** (Apache-2.0) are used only to build and test.
