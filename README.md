# 3D Luxury Car Showroom

Interactive, single-page 3D showroom built with Three.js and modern CSS. Runs as a static site and deploys cleanly on Vercel.

## Features
- **3D hero model** powered by Three.js with animated rotation and lighting.
- **Interactive showcase** with OrbitControls and hotspots opening a modal with feature details.
- **Animated stats** counters and a speedometer needle.
- **Premium gallery** with hover overlays.
- **Feather icons** for testimonials and social links.

## Tech Stack
- **Three.js** via CDN (`three.min.js`, `OrbitControls`)
- **Feather Icons** via CDN
- **Vanilla JS** and **CSS**

## Project Structure
```
3D Luxury Car Showroom/
├─ index.html
├─ script.js
├─ styles.css
└─ README.md
```

## Local Use
- Static site; no build step required.
- Open `index.html` in any modern browser.
- Alternatively, serve with a simple static server to avoid cross-origin restrictions in some environments.

Example (Node.js installed):
```bash
npx serve .
```
Then open the printed URL.

## Deployment (Vercel via GitHub)
- Import the repository in Vercel.
- Framework preset: "Other" or "Static".
- Build command: none.
- Output directory: root (defaults to `/`).
- No environment variables required.

## Accessibility & Performance Notes
- Canvas-based scenes include resize handlers for proper aspect ratios.
- Counters display integers as whole numbers and decimals with one decimal.
- External images are loaded from Unsplash; ensure network access for full visual experience.

## Customization
- Colors, gradients, and glow effects live in `styles.css`.
- Scene lighting, camera, and geometry are configured in `script.js` (`initHeroCar()`, `initShowcaseCar()`).
- Hotspot feature data resides in `script.js` under `features` inside `initHotspots()`.

## Attribution
- Car photography: Unsplash image authors as referenced by their URLs.
- Three.js and Feather Icons loaded via public CDNs.

## License
- No license file included. Add a license if distribution requires one.
