# Patches to liquid-glass-js

Source: https://github.com/dashersw/liquid-glass-js commit `78cb6ccb0b9987bb60a88b14ccbd13a9e6e8ab2a` (2025-06-11). MIT, Armagan Amcalar. Files kept: `container.js`, `button.js`, `LICENSE`. The demo, controls UI, and styles were not copied.

1. **Per-instance uniforms.** Upstream reads `window.glassControls` inside both shaders, so every surface shares one set of values. Both files now read `this.controls`, set from the constructor options. Button and card presets can differ on the same page.

2. **External snapshot.** `manageSnapshot: false` skips `capturePageSnapshot`. The page session owns one html2canvas snapshot and calls `initWebGL` / `refreshSnapshot`. `initWebGL` uploads that canvas with `texImage2D` instead of making a `toDataURL` image per instance.

3. **Host element.** `options.host` paints the canvas into an existing element. The canvas is `aria-hidden`, `pointer-events: none`, and sits behind the real control. The library no longer has to invent the button.

4. **destroy().** Removes the scroll listener, cancels the nested button frame loop, drops the instance from `Container.instances`, loses the WebGL context, and removes the canvas.

5. **Snapshot ignore list.** `capturePageSnapshot` also skips `.glass-host`, `.glass-canvas`, `.pack-canvas`, `.story-fog-live`, every `canvas`, and every `video`, so the pack and the Story fog are not fed back into the refraction.

6. **Module exports.** Both files are ES modules. `button.js` imports `Container` from `container.js`.
