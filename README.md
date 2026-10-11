# 🧶 Cozy Knots — Handmade Crochet Shop

A modern, responsive web store for a handmade crochet business. Built with
**React + TypeScript + Vite + Tailwind CSS**, featuring a product catalog,
product detail pages with image galleries, WhatsApp checkout, and an
about/social presence.

> Handmade with love by Shrestha — one stitch at a time.

---

## ✨ Features

- 🏠 **Home page** with hero, featured products, trust badges, and CTA
- 🛍️ **Products page** with responsive grid of all items
- 🔍 **Product detail page** with:
  - Image carousel (prev/next arrows + dot indicators + thumbnails)
  - Zoom on hover
  - Stock status badges (In Stock / Out of Stock)
  - Related product navigation
- 💬 **WhatsApp checkout** — "Order Now" pre-fills a message with product
  name, price, image URL, and product link
- 📖 **About page** with the brand story and values
- 🔗 **Social page** linking Instagram, Facebook, TikTok, WhatsApp, Email
- 📱 **Fully responsive** — mobile, tablet, desktop
- 🎨 **Custom warm palette** — cream beige, terracotta, deep brown
- 🔤 **Custom typography** — Lora, Quicksand, Nunito, Recoleta

---

## 🛠️ Tech Stack

| Layer       | Tool              |
| ----------- | ----------------- |
| Framework   | React 19          |
| Language    | TypeScript        |
| Build tool  | Vite              |
| Styling     | Tailwind CSS v4   |
| Routing     | React Router v7   |
| Icons       | Emoji + inline SVG|
| Linting     | Oxlint            |


## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or pnpm

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd crochet

# Install dependencies
npm install

# Copy the Firebase environment template and fill it in (see below)
cp .env.example .env.local

# Start dev server
npm run dev
```

---

## 🔥 Firebase Setup

The shop uses **Firestore** (products), **Firebase Auth** (admin login),
**Cloudinary** (product images) and **Firestore Security Rules** (authorization).

### 1. Environment variables

Copy `.env.example` to `.env.local` and fill in the values. Find them in the
Firebase console: **Project settings (gear icon) → General → Your apps → SDK
setup and configuration**.

| Variable                            | Where to find it                                     |
| ----------------------------------- | ---------------------------------------------------- |
| `VITE_FIREBASE_API_KEY`             | `apiKey` in the SDK snippet                          |
| `VITE_FIREBASE_AUTH_DOMAIN`         | `authDomain` (`<project-id>.firebaseapp.com`)        |
| `VITE_FIREBASE_PROJECT_ID`          | `projectId` (also in Project settings → General)     |
| `VITE_FIREBASE_STORAGE_BUCKET`      | `storageBucket` (`<project-id>.firebasestorage.app`) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID`| `messagingSenderId`                                  |
| `VITE_FIREBASE_APP_ID`              | `appId`                                              |
| `VITE_CLOUDINARY_CLOUD_NAME`        | Cloudinary dashboard → Product environment           |
| `VITE_CLOUDINARY_UPLOAD_PRESET`     | Cloudinary Settings → Upload → Upload presets         |

`.env.local` is git-ignored and must never be committed. These values are
public by design — they are **not** a substitute for Security Rules.

The app falls back to the config of the existing `crochet-project-6fee6`
project if the variables are missing, so a fresh checkout still boots.

### 2. Enable sign-in providers

**Authentication → Sign-in method → Email/Password → Enable.**

### 3. Create the first administrator

1. **Authentication → Users → Add user** with the admin email and a password.
2. Grant the admin custom claim:

```bash
# One-time, on your machine only (never in the browser or on Vercel)
# Save the private key from Project settings -> Service accounts as
# serviceAccountKey.json (git-ignored) or export GOOGLE_APPLICATION_CREDENTIALS
npm i -D firebase-admin
node scripts/setAdminClaim.mjs --email you@example.com

# Check who the admins are / take the claim away again
node scripts/setAdminClaim.mjs --list
node scripts/setAdminClaim.mjs --email you@example.com --revoke
```

Custom claims are the only secure way to mark an administrator: the rules below
check `request.auth.token.admin == true`, and custom claims can only be written
with the Admin SDK from a trusted environment. Never grant admin rights from a
role stored in `localStorage` or in a Firestore document a client can edit.
The user has to sign out/in (or reload) for a new claim to take effect.

### 4. Deploy the Security Rules

```bash
npm i -g firebase-tools   # once
firebase login
firebase use --add        # pick crochet-project-6fee6
firebase deploy --only firestore:rules
```

**`firestore.rules`**

```
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{productId} {
      allow read: if true;
      allow create, update, delete: if request.auth != null
        && request.auth.token.admin == true;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

### 5. Cloudinary setup

Create or verify an unsigned image upload preset named `shrestha_products` in
Cloudinary. Configure its folder as `shrestha-crochet/products`, then add the
Cloudinary values to `.env.local` and Vercel:

```text
VITE_CLOUDINARY_CLOUD_NAME=your-cloud-name
VITE_CLOUDINARY_UPLOAD_PRESET=shrestha_products
```

The browser only uses the unsigned preset. Never add a Cloudinary API secret to
frontend code. Image deletion is intentionally not performed from the browser
because it requires a signed server-side request.

### 6. First products

The shop reads products from the `products` Firestore collection. To seed it
with the products from `src/data/Products.ts`, sign in as an administrator and
press **Import Sample Products** on `/admin`. The import is repeat-safe: it
never duplicates or overwrites an existing product.

---

## 🧑‍💻 How the data flows

| Path                          | Source                                             |
| ----------------------------- | -------------------------------------------------- |
| `/` (featured products)       | Firestore `products` → `useProducts()`              |
| `/products` (filters, search) | Firestore `products` → `useProducts()` + `utils/productFilters.ts` |
| `/product/:id`                | Firestore `getProductById()` + `getRelatedProducts()` |
| `/admin`                      | Firestore CRUD + Cloudinary uploads (admin claim only) |

`src/data/Products.ts` now only holds the `Product` type and the seed data used
by the one-time import. Firestore is the single source of truth: when a read
fails the UI shows an error instead of silently falling back to the seed array.

### Image uploads

- `src/services/cloudinaryService.ts` validates the file (JPG/PNG/WEBP/GIF/AVIF,
  max 5 MB) and uploads it to `products/<productId>/<unique-name>` through
  through Cloudinary, returning a secure HTTPS URL and public ID.
- `src/component/ImageUploadField.tsx` renders the pick button, the local
  preview, the upload progress, the error message and the replace/remove
  actions. The blob preview URL is never written to Firestore.
- Saved products keep `src` (secure HTTPS URL) plus `imagePath`/`secImagePath`
  (Cloudinary public IDs). Existing image URLs are preserved unless replaced.
- If a save fails after the upload, the image stays attached to the form so it
  can be retried; pressing **Cancel** removes a file that was never saved.

### Authentication

- `src/contexts/AuthContext.tsx` subscribes to `onAuthStateChanged` and reads
  the ID token claims to compute `isAdmin`.
- `src/component/ProtectedRoute.tsx` blocks `/admin` for visitors without the
  claim, and `src/Page/Login.tsx` refuses accounts without it.
- Public sign-up is disabled: this shop has one administrator and a new account
  would have no admin claim. Re-enable it by creating the account with
  `createUserWithEmailAndPassword(auth, email, password)` in `src/Page/Signup.tsx`
  and sending the user to `/login`. Never grant the admin claim from the client.

---

## 📦 Available Scripts

| Command          | Description                              |
| ---------------- | ---------------------------------------- |
| `npm run dev`    | Start the Vite dev server                |
| `npm run build`  | Type-check (`tsc -b`) and build          |
| `npm run lint`   | Lint with oxlint                         |
| `npm run preview`| Preview the production build             |

---

## ✅ Manual test checklist

**Public browsing**
1. `/` shows five featured products and a loading state before they arrive.
2. `/products` search, category, “In Stock only”, max price and all four sort
   options still work; the category chips come from Firestore.
3. `/product/:id` shows the gallery, stock badge, related products and the
   WhatsApp button with the product name, price, link and image.
4. `/product/does-not-exist` shows “Product Not Found”.

**Admin**
5. `/admin` while signed out redirects to `/login`.
6. A wrong password shows a clear error; a correct one without the admin claim
   signs the user back out with an explanation.
7. Adding a product uploads a picture (progress bar), stores a download URL, and
   appears immediately on `/`, `/products` and its detail page.
8. Editing replaces the image, keeps the stock flag and the keywords.
9. Deleting asks for confirmation, removes the document and its uploaded image.
10. Counts for total / in stock / out of stock match the list.
11. Signing out returns to `/login` and blocks `/admin` again.

**Rules (anti-bypass)**
12. Signed out, a Firestore create/update/delete is rejected (test from a
    console with the public config).
13. A signed-in user without the claim is rejected the same way, and a Storage
    upload of a non-image or of a >5 MB file is rejected too.
