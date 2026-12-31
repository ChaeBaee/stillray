# Stillray

A CPU ray tracer with recursive reflections and a Web Worker rendering pipeline.

[Open Stillray](https://chaebaee.github.io/stillray/) · [Test runs](https://github.com/ChaeBaee/stillray/actions)

Look at the small gold sphere. Inside it you can see the larger spheres, each carrying a reflection of its own. Push reflectivity toward zero to see how much of the scene comes from those secondary rays.

![Stillray in the browser](preview.png)

## Light a scene

Start with Glacier and sweep the sun from left to right. Notice how the highlights travel while the contact shadows change direction. Export writes the finished 960 × 720 frame as a PNG.

## From pixel to reflection

1. The worker casts a camera ray through each pixel. The engine solves a quadratic for each sphere and compares the nearest positive root with the floor intersection.
2. A ray toward the directional light checks for occlusion. A small offset along the surface normal avoids hitting the same surface again.
3. Diffuse light and a specular highlight mix with reflected radiance. Recursion ends after two bounces. A square-root transfer brightens the result for display.

Changing a control terminates the previous worker. That avoids stale frames overwriting a newer scene, though rapid slider movements discard work. The four spheres are cheap enough to test individually. One sample per pixel keeps rendering quick but leaves some jagged edges and hard shadows.

Tests cover intersections, misses behind the camera and output channel bounds.

## Run locally

With Node.js 22 or newer, run these commands from the repository root.

```sh
npm test
npx --yes serve .
```

Open the local URL printed by the server. The app uses native JavaScript modules and has no runtime dependencies. Changes stay in the current tab and disappear on refresh.

The math and tests live in `engine.js` and `engine.test.js`. Start with `app.js` for browser controls and canvas updates.

Inspired by [Build Your Own X](https://github.com/codecrafters-io/build-your-own-x).