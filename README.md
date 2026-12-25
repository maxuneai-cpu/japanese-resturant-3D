# 樱花寿司 — Interactive 3D Japanese Restaurant

An immersive, scroll-driven 3D web experience built with **React Three Fiber**, **Three.js**, and **GSAP ScrollTrigger**, showcasing a glowing nocturnal two-story Japanese corner Kaiten-Zushi (conveyor-belt sushi) restaurant modeled and baked from Blender.

## Features

- **Scroll-Driven Camera Journey (GSAP ScrollTrigger):** Smoothly glides from the nocturnal exterior diorama through the entrance, inside to Master Chef Kenji Sato, across all five circulating sushi dishes, past seated bar guests, and back outside.
- **Live Conveyor-Belt Showcase:** Five baked sushi dishes (`Sashimi Platter`, `Fugu Tesseki`, `Claypot Seafood Yosenabe`, `Binchotan Grilled Fish`, and `Signature Kaisendon`) glide cleanly into the left-half spotlight on the counter while preserving continuous conveyor motion and the waving Maneki-neko animation.
- **Seamless Right-Half Narrative Overlay:** Full-height translucent black gradient (`backdrop-filter: blur` + feathered `mask-image`) blends seamlessly over the 3D scene without floating cards or boxes.
- **Optimized WebGL Asset Pipeline:** Draco-compressed geometry + WebP textures (`public/models/restaurant.glb`, ~13.6 MB) paired with local Draco WASM decoders (`public/draco/`) for fast loading without external CDN dependencies.
- **Fixed Cinematic HUD:**
  - Top-left Chinese brand mark (`樱花寿司`)
  - Top-right blurred translucent 3-line menu drawer for chapter jumping and conveyor toggle
  - Bottom-left configurable social links (`Instagram` & `Twitter / X`)
  - Built-in progress loading screen and browser zoom prevention (`Ctrl/Cmd + wheel` and pinch-zoom disabled)

## Tech Stack

- **Framework:** React 19 + Vite 8
- **3D & Shaders:** Three.js (`0.187`), `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing` (`Bloom` + `ACESFilmic` tone mapping)
- **Scroll Choreography:** GSAP + `ScrollTrigger`
- **Linting:** `oxlint`

## Project Structure

```text
├── public/
│   ├── draco/                  # Local Draco WASM/JS mesh decoders
│   ├── models/
│   │   └── restaurant.glb      # Optimized Draco + WebP 3D restaurant & animations
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── LoadingScreen.jsx   # Progress-tracked loading overlay
│   │   ├── OverlayUI.jsx       # Fixed corner HUD & chapter menu drawer
│   │   ├── RestaurantScene.jsx # R3F scene, lighting, conveyor sync & scroll camera rig
│   │   └── ScrollStoryOverlay.jsx # Seamless right-half gradient & chapter content
│   ├── config/
│   │   └── siteConfig.js       # Brand copy, configurable social links & camera chapters
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── netlify.toml                # Netlify build, MIME headers & SPA routing
├── vercel.json                 # Vercel headers & SPA routing
├── vite.config.js
└── package.json
```

## Customization

Edit [`src/config/siteConfig.js`](src/config/siteConfig.js) to configure:
- **`SOCIAL_LINKS`** — update `instagram.href` and `twitter.href` for the bottom-left links.
- **`BRAND_CONFIG`** — customize the brand title and subtitle.
- **`STORY_SECTIONS`** — adjust chapter copy, descriptions, reviews, or camera keypoints.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint source files
npm run lint

# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

## Deployment

This project is pre-configured with [`vercel.json`](vercel.json) and [`netlify.toml`](netlify.toml) for proper `.glb` (`model/gltf-binary`) and `.wasm` (`application/wasm`) headers plus SPA fallback:

- **Vercel:** Connect the repository in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`) and deploy.
- **Netlify:** Connect the repository in Netlify (settings are auto-detected from `netlify.toml`) and deploy.
- **Any Static Host:** Run `npm run build` and serve the `dist/` directory. Ensure `.wasm` and `.glb` files are served cleanly.
