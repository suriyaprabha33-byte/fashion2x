# VOGUE 3D — System Architecture

## High-Level Topology

- **Web Client (`web/`)**: React 18, Vite, Tailwind CSS, React Router, Framer Motion, Three.js, React Three Fiber, and Drei. The showroom loads as a separate bundle and currently renders generated garment meshes; optional product GLB/GLTF assets load when a `modelUrl` is supplied. Rigged avatar try-on and garment customization remain Phase 4 work.
- **Mobile Client (`mobile/`)**: React Native + Expo consuming the same REST API (`/api/v1`).
- **Backend API (`backend/`)**: Python + Django + Django REST Framework with SimpleJWT auth, role-based permissions (`customer`, `admin`), Cloudinary asset validation, and Razorpay server-side order/signature verification.
- **Database**: MySQL 8+ with normalized tables for Users, Customer Profiles, Categories, Products, Product Images, 3D Assets, Variants, Sizes, Colors, Inventory, Carts, Wishlists, Orders, Order Items, Payments, Addresses, Reviews, Coupons, and Custom Designs.

## Security Model

1. Secrets strictly in `.env` (never committed, never embedded in frontend bundles).
2. Backend-only Razorpay signature verification (`HMAC-SHA256`) and order total calculation.
3. Short-lived JWT access tokens + rotating refresh tokens.
4. Strict file extension, MIME, and size validation for image and `.glb`/`.gltf` uploads.
5. CORS allow-list and DRF rate throttling per user/IP.

## Frontend Route Plan

- `/` — Editorial luxury homepage
- `/collections` & `/collections/:category` — All 10 categories with filtering, search & sorting
- `/product/:slug` — Detailed garment view (size guide, color swatches, reviews, add to cart/wishlist)
- `/showroom?product=:slug` — Interactive 3D Product Showroom (generated meshes, orbit/zoom, viewpoints, and material colorways)
- `/try-on` — Virtual Try-On Studio (Phase 4)
- `/customizer` — Clothing Customizer (Phase 4)
- `/cart` — Bag & checkout preview (synced to backend in Phase 6)
- `/wishlist` — Saved pieces
