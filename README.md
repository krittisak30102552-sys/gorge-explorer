# Gorge Explorer 3D

A browser-based first-person 3D exploration prototype built with Three.js.

## Run it
Open this repository with GitHub Pages, or run a local static web server from the repository folder. The app uses ES modules and cannot be opened reliably with a direct `file://` URL.

## Controls
- Desktop: WASD to move, mouse to look, F to toggle flight, Space to rise, Shift to descend, Esc to release the mouse.
- Mobile: left virtual joystick to move, drag the right side to look, ▲ / ▼ to rise and descend, บิน to toggle flight.
- Settings: choose desktop/mobile controls and adjust camera sensitivity and movement speeds.

## Gorge Reborn map asset
The repository includes the original `cp_gorge_reborn_rc3c.bsp` source map. Browsers do not render Source Engine BSP files directly. The game is prepared to load a converted glTF binary at:

`assets/gorge-reborn.glb`

Until that conversion is supplied, the game displays a clearly temporary Gorge-inspired test environment. That test environment is not the authentic Gorge Reborn map. When the GLB is added at the path above, the loader replaces the temporary environment with the real map.

## Tech
Three.js 0.160.0, GLTFLoader, vanilla JavaScript and CSS.
