# SCOUT PERIMETER — 16-Bit 40k Top-Down Shooter

A lightweight 16-bit pixelated top-down shooter (**Space Marine Scout vs. Hive Fleet Leviathan**) built with **Node.js**, **vanilla JavaScript (ES modules)**, **HTML5 Canvas (`384×216`)**, and **CSS3** — deployed as a zero-build static web app on **Vercel**.

## Run Locally

Requires Node.js 18+.

```powershell
npm run dev
```

Then open `http://127.0.0.1:3000` in your browser.

## Controls

- **Move:** `W` `A` `S` `D` or Arrow Keys
- **Aim & Fire:** Mouse + Left Click
- **Throw Frag Grenade:** Right Click or `G`
- **Switch Weapons:** `1` Bolter · `2` Astartes Shotgun · `3` Stalker Sniper · `Q` / Mouse Wheel
- **Combat Dash:** `Space` or `Shift`
- **Reload:** `R`
- **Music / Mute / Pause:** `B` (BGM) · `M` (Mute) · `P` / `Esc` (Pause)

## Features

- **16-Bit `384×216` Pixel Art & Lighting:** Multi-shade `24×24` Space Hulk tilemap, additive dynamic muzzle/explosion/reactor/bio-vent glow pass, persistent ichor splatters, shell casings, and scorch craters.
- **3-Weapon Scout Arsenal + Frags:** Full-auto **Mk-IV Bolter**, 5-pellet **Astartes Shotgun**, armor-piercing **Stalker Sniper** (with laser sight & multi-pierce), and parabolic **Frag Grenades**.
- **4 Tyranid Threats & Interactive Arena:** **Hormagaunts**, **Termagants**, flanking **Genestealers**, towering **Tyranid Warriors**, chain-reacting **Promethium Fuel Barrels**, and a `×1`–`×5` kill streak combo multiplier.
- **16-Bit Web Audio Synth:** Zero-asset layered synth SFX and toggleable multi-track industrial battle BGM.
