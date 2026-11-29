# Roomwalk

Turn a 360° photo of a room into a 3D room you can look around in, walk through and export.

Take a 360° photo from the middle of a room, mark where the walls meet the floor and the ceiling (a few taps), and Roomwalk builds real 3D walls, floor and ceiling textured from your photo. Everything runs in the browser. Nothing is uploaded.

## What you get

- **Walk through** the room: drag to look, a floating stick to walk, tap the floor to go there. Walls stop you.
- **Look around by moving your phone** (gyroscope), where the browser allows it.
- **Dollhouse view** of the whole room from above.
- **Export** one ZIP with a textured GLB, an OBJ and MTL with textures, a DXF (3D faces, footprint, wall letters A, B, C), an SVG floor plan and the panorama.
- **Install it** on a phone from the browser menu. It then works offline.

## Taking the photo

Use any 360° camera or camera app. Google's Street View app can capture a photo sphere with a phone (menus differ between versions). Stand near the middle of the room with the phone at chest height, turn slowly until the whole sphere is filled, and keep all the floor corners in view. Save the photo to the phone and import it in Roomwalk. Photos that cover only part of the sphere (a wide strip, or a Google panorama with GPano metadata) are placed correctly and the gaps are filled in.

## Run it yourself

```
npm install
npm run build        # writes docs/ (the website) and dist/ (a build for pages that cannot register a service worker)
```

Serve `docs/` with any static file server. Motion sensors and installation need https or `localhost`.

### Host it on GitHub Pages

Push this repository, then in the repository on GitHub: Settings, Pages, "Deploy from a branch", branch `main`, folder `/docs`. The site appears at `https://<you>.github.io/<repository>/`.

## Tests

```
npx playwright install chromium   # once
npm test
```

`npm test` builds the app and runs: the room geometry maths, the phone-orientation maths (checked against both the W3C definition and three.js's own recipe), the service worker, the viewer (renders compared with an analytic reference room, from the capture point and from other spots), the export package, import edge cases, the full app at phone size, motion look-around with synthetic sensor events, and the hosted site. `python3 test/validate_export.py <zip> <folder>` checks the DXF, GLB, OBJ and SVG with `ezdxf` and `trimesh`.

## How it works

The 360° photo is an equirectangular panorama. Each floor corner you mark is a direction from the camera. With the camera at a known height, that ray meets the floor at exactly one point, which gives the room outline. One aim at the ceiling edge above a corner gives the ceiling height. A single shader then paints the photo onto the walls, floor and ceiling by looking from the capture point to each surface point. Walls stay put as you walk, and from the capture point you see the original photo.

## Limits

- Furniture and decorations are painted onto the walls and floor, not modelled, so a room looks best near where the photo was taken.
- Scale is approximate: it comes from an assumed camera height of 1.5 m. Enter a known ceiling height in Room settings to correct it.
- Corners are marked by hand. A single photo gives one viewpoint, so there is no hidden geometry behind objects.
- No licence has been chosen yet, so by default all rights are reserved. Add one that suits you.

Third-party material and credits: see [THIRD_PARTY.md](THIRD_PARTY.md).
