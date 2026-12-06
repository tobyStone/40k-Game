# SCOUT PERIMETER — 40k Retro Top-Down Shooter

A lightweight retro pixelated top-down shooter built with **Node.js**, **vanilla JavaScript (ES modules)**, **HTML5 Canvas**, and **CSS3** — deployed as a zero-build static web app on **Vercel**.

## Run Locally

Requires Node.js 18+.

```powershell
npm run dev
```

Then open `http://127.0.0.1:3000` in your browser.

## Controls

- **Move:** `W` `A` `S` `D` or Arrow Keys
- **Aim & Fire Bolter:** Mouse + Left Click
- **Combat Dash:** `Space` or `Shift`
- **Reload:** `R`
- **Pause:** `P` or `Esc`
- **Mute SFX:** `M`

## Project Structure

- `server.js` — Zero-dependency Node.js local static dev server
- `vercel.json` — Tells Vercel to deploy the `public/` directory directly
- `public/index.html` & `public/css/style.css` — Retro cogitator frame, HUD, and overlays
- `public/js/sprites.js` — Procedural pixel-art sprite matrices cached to offscreen canvases
- `public/js/renderer.js` — Crisp `320×180` virtual-resolution HTML5 2D Canvas renderer
- `public/js/game.js` — Core Space Marine Scout vs. Tyranids wave logic and collisions
- `public/js/audio.js` — Lightweight Web Audio API retro sound effects
- `public/js/main.js` — Entry point, input bindings, HUD sync, and `requestAnimationFrame` loop
