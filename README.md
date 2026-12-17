# Sprouts and Lands — Official Promotional Website

> *Tiny sprouts hold big magic across vibrant, ever-growing lands.*

A cozy, interactive, frontend-only promotional website for **Sprouts and Lands**, a fictional indie pixel-art adventure by **Mosslight Studio**.

## Hosted Website

- **Live URL:** https://nishika701.github.io/sprouts-and-lands/ *(enable GitHub Pages from `main` / `/ (root)` in repository Settings → Pages)*

## Tech Stack

- **HTML5** — Semantic structure, accessible landmarks, ARIA attributes
- **CSS3** — Custom properties, responsive CSS Grid & Flexbox, `@font-face` (`Minecraft` & `DM Serif Text`), pixel-art sprite rendering, keyframe animations
- **Vanilla JavaScript (ES6+)** — Zero-dependency interactive logic:
  - Hero artwork carousel
  - Interactive Companion Stage (character selector, pose switcher, animated walk cycle, direction flip, click-to-cheer reactions)
  - Interactive Environment World Explorer
  - Gameplay Gallery with keyboard-accessible Lightbox
  - Simulated Pre-booking System with form validation, unique Booking Reference ID generation (`SAL-2027-XXXX`), `localStorage` persistence, and Booking ID lookup
  - Live release countdown timer to **24 February 2027, 3:30 PM IST**
- **Asset Optimization** — Artwork converted to WebP and character sprite sheets sliced into transparent-background PNGs for fast loading

## Running Locally

Because this is a pure frontend static website with no build step or backend required, you can run it locally using any static file server:

### Option 1: Using Python (built-in)
```bash
cd sprouts-and-lands
python -m http.server 8080
```
Then open `http://localhost:8080` in Google Chrome.

### Option 2: Using Node.js (`serve`)
```bash
cd sprouts-and-lands
npx serve .
```
Then open the URL printed in your terminal.

### Option 3: VS Code Live Server
Open the project folder in VS Code and click **Go Live** with the Live Server extension.

## Official Game Information

| Field | Details |
| --- | --- |
| **Game Title** | Sprouts and Lands |
| **Developer** | Mosslight Studio |
| **Genre** | Cozy Pixel-Art Adventure |
| **Release Date** | 24 February 2027 |
| **Release Time** | 3:30 PM IST |
| **Platforms** | Steam and Epic Games Store |
| **Price** | Free |
| **Game Mode** | Single Player |
