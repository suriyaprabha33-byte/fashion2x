# VOGUE 3D

> **Wear the Future. Define Your Style.**

Luxury futuristic men's fashion e-commerce platform designed for desktop web, mobile web, and Android/iOS mobile devices.

## Current Build Status

This project is being built incrementally by phase. Only completed and verified phases are marked complete.

| Phase | Scope | Status |
| :--- | :--- | :--- |
| **Phase 1** | Project structure, tooling, documentation, environment templates | Complete |
| **Phase 2** | Luxury design system, responsive web storefront, catalog browsing, product details, cart & wishlist UI | Complete |
| **Phase 3** | Interactive Three.js showroom, generated garment meshes, orbit/zoom, viewpoints, colorways, optional GLB/GLTF loader | In progress |
| **Phase 4** | Virtual Try-On Studio & 3D Clothing Customizer | Planned |
| **Phase 5** | Django + DRF backend & normalized MySQL schema | Planned |
| **Phase 6** | JWT auth, server-side cart/wishlist/orders | Planned |
| **Phase 7** | Razorpay payment integration & webhook verification | Planned |
| **Phase 8** | React Native (Expo) mobile application | Planned |
| **Phase 9** | Admin Dashboard & analytics | Planned |
| **Phase 10** | Testing, optimization, deployment | Planned |

## Repository Structure

```text
fashion 2X/
├── web/            # React + Vite + Tailwind CSS + Framer Motion + React Router
├── backend/        # Django + DRF + MySQL (Phase 5)
├── mobile/         # React Native + Expo (Phase 8)
├── docs/           # Architecture & roadmap documentation
├── .env.example    # Environment variable reference
└── README.md
```

## Quick Start (Web Frontend — Phases 1–3)

```bash
cd web
npm install
npm run dev
```

On Windows PowerShell where script execution policy restricts `npm.ps1`, use `npm.cmd`:

```powershell
cd web
npm.cmd install
npm.cmd run dev
```

Open the URL reported by Vite (typically `http://localhost:5173`).

The showroom at `/showroom` uses generated three-dimensional garment meshes because no GLB clothing assets are included yet. It supports drag/touch rotation, zoom, camera presets, automatic rotation, product variants, and color changes. Products can load a GLB/GLTF asset through a `modelUrl` field when licensed assets are added; failed or unavailable assets fall back to the generated model. Virtual avatar try-on, garment physics, payments, backend persistence, and mobile apps remain later phases.

### Production Build

```bash
cd web
npm.cmd run build
npm.cmd run preview
```

## Design System

- **Primary Background:** `#080808` (Obsidian)
- **Secondary Background:** `#151515` (Carbon)
- **Luxury Gold:** `#D4AF37`
- **Silver:** `#C0C0C0`
- **Primary Text:** `#FFFFFF`
- **Secondary Text:** `#A0A0A0`
- **Typography:** Cormorant Garamond (editorial display), Syne / Space Grotesk (futuristic accent), Inter (body & UI)
