# Visual parity audit — 3D hero composition

## Result

The deployed recreation already matches the reference Farbe site in layout, canvas size, camera, model scale, model position, and responsive breakpoints. The visible difference is **animation phase**, not an aspect-ratio or sizing defect.

When both sites are measured at the same viewport, scroll position, camera, and 3D rotation, the full-page renders are **pixel-identical** at 1440×900, 1024×768, and at the Farbe 100 product section. No CSS, Three.js, camera, or model values were changed, because changing them would introduce a mismatch that does not exist in the geometry.

## Why the two sites look different

The reference implementation uses `Levioso` from `@tresjs/cientos`. Its source starts every instance at a random phase:

```js
const START_OFFSET = Math.random() * 10000
```

It then applies a continuous float to position and a continuous tilt on all three axes. Separately, the canister spins on its Y axis with a period of about 25 seconds:

```js
rotation.y = Math.PI / 4 - Math.sin(elapsed * 0.25) * Math.PI / 2
```

Two independent, time-based phases therefore control the pose:

- The random `Levioso` phase changes the tilt of the canister and packaging on every page load, on the reference site itself.
- The canister spin advances with the render clock, so a screenshot taken at 14 seconds after navigation depends on when that site's render loop started.

The reference site also produces a different pose on every reload. Comparing two arbitrary screenshots is comparing two valid animation states, not two different layouts.

## Measurements

At 1440×900, DPR 1, identical scroll positions, both sites report:

| Measurement | Reference | Replica |
| --- | --- | --- |
| `innerWidth` × `innerHeight` | 1440 × 900 | 1440 × 900 |
| Canvas CSS and buffer size | 1425 × 900 | 1425 × 900 |
| Document height | 16754 px | 16754 px |
| Camera | Perspective, FOV 45, position `[0, 0, 20]` | Same |
| Canister group position | `[1.5, 2.5, 0]` | Same |
| Packaging group position | `[-1.5, -2.5, 0]` | Same |
| Model scale | `1` | `1` |
| Absolute horizontal anchor | `-4.4597` world units | Same |

The same equality holds at 1366×768, 1280×800, 1024×768, and 390×844. At 1280 and above both sites use `x: 0.33` and `scale: 1`; below 1280 both use `x: 0.5`, the larger local offsets, and `scale: 0.75`.

## Before normalization

These are the two live sites at 1440×900, with each site's natural random animation phase:

| Replica | Reference |
| --- | --- |
| ![Replica before](before-replica-1440.png) | ![Reference before](before-original-1440.png) |

![Before side by side](before-side-by-side-1440.png)

Pixel difference: **201,789 pixels**, confined to the 3D objects (`x=161..816`, `y=187..830`). Text, images, and section layout are unchanged.

![Before difference](diff-before-1440.png)

## After normalizing animation state

Both sites were frozen at the same scroll position and the same canister rotation, and `Levioso`'s random offset was zeroed on both. The renders become identical:

| Replica | Reference |
| --- | --- |
| ![Replica after](after-replica-1440.png) | ![Reference after](after-original-1440.png) |

![After side by side](after-side-by-side-1440.png)

- 1440×900 hero: **0 differing pixels**.
- Farbe 100 product section at scroll 3276: **0 differing pixels**.
- 1024×768 hero: **0 differing pixels**.
- 390×844 mobile hero: **2 differing pixels**, from WebGL edge antialiasing (the page content is identical).

Product-section comparison:

| Replica | Reference |
| --- | --- |
| ![Replica product](after-replica-product-1440.png) | ![Reference product](after-original-product-1440.png) |

![Product difference](diff-after-product-1440.png)

## Correction applied

No visual code was changed. The 1280 breakpoint, canvas sizing, camera, model scale, and model positions are already correct. Adjusting them to chase a random pose would make the site diverge from the reference on the next load and would violate the requirement not to compensate for a non-existent dimension error.

This audit and its screenshots are the correction record. The deployed code remains the upstream geometry and animation implementation, with only the GitHub Pages path handling, static generation, and demo checkout adaptations.

## Reproduction method

For each site, in headless Chrome at the target viewport:

1. Load the page and wait for the 3D models to finish loading.
2. Scroll to the target section.
3. Read the Three.js scene through the TresJS context exposed on `TresCanvas`.
4. Stop the render loop, set the canister's animated Y rotation to zero, and zero the `Levioso` offset on both objects.
5. Call `renderer.render(scene, camera)` and capture the viewport.
6. Compare full-page PNGs pixel by pixel.

The reference and replica were measured with the same browser engine, device pixel ratio, viewport, scroll offsets, and normalized scene state.
