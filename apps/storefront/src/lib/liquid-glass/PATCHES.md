# Patches to liquid-glass-js

Source: https://github.com/dashersw/liquid-glass-js commit `78cb6ccb0b9987bb60a88b14ccbd13a9e6e8ab2a` (2025-06-11). MIT, Armagan Amcalar. Files kept: `container.js`, `button.js`, `LICENSE`. The demo, controls UI, and styles were not copied.

1. **Per-instance uniforms.** Upstream reads `window.glassControls` inside both shaders, so every surface shares one set of values. Both files now read `this.controls`, set from the constructor options. Button and card presets can differ on the same page.

2. **Cream sample, no page screenshot.** `capturePageSnapshot` fills an 8×8 `#F4ECDD` canvas. `manageSnapshot: false` lets the page session own that plate and call `initWebGL` / `refreshSnapshot`. `initWebGL` uploads the canvas with `texImage2D`.

3. **Host element.** `options.host` paints the canvas into an existing element. The canvas is `aria-hidden`, `pointer-events: none`, and sits behind the real control. The library no longer has to invent the button.

4. **destroy().** Removes the scroll listener, cancels the nested button frame loop, drops the instance from `Container.instances`, loses the WebGL context, and removes the canvas.

5. **No page capture.** The cream plate replaces the old ignore list. The pack canvas, the Story fog, and video are never sampled.

6. **Module exports.** Both files are ES modules. `button.js` imports `Container` from `container.js`.
