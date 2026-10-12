# 🧶 Shrestha Crochet

**Handmade with Love, One Stitch at a Time**

A responsive e-commerce website for Shrestha Crochet, a handmade crochet business. Customers can explore crochet products, view product details, check availability, and contact the business to place orders through WhatsApp. An authenticated admin dashboard manages the product catalog.

🌐 **Live Website:** [https://shrestha-crochet.vercel.app/](https://shrestha-crochet.vercel.app/)

💻 **GitHub Repository:** [https://github.com/edsonstha/Crochet-Project](https://github.com/edsonstha/Crochet-Project)

---

## ✨ Features

### 🛍️ Customer Experience

- Responsive homepage with a hero section and featured products.
- Product catalog connected to Firebase Firestore.
- Product search, category filters, stock filters, price filtering, and sorting.
- Product detail pages with image galleries, thumbnails, zoom, and stock status.
- Related product recommendations.
- WhatsApp ordering with pre-filled product information.
- About page showcasing the brand story.
- Social page with links to the business's social channels.
- Responsive navigation for mobile, tablet, and desktop.
- Custom typography and a warm, handcrafted visual design.

### 🔐 Admin Dashboard

- Firebase Authentication for administrator sign-in.
- Admin-only access protected by Firebase custom claims.
- Product creation, editing, and deletion.
- Product image uploads through Cloudinary.
- Image validation for supported formats and a maximum file size of 5 MB.
- Upload progress and image previews.
- Product availability and stock management.
- Category management.
- Dashboard statistics for total, in-stock, and out-of-stock products.
- Import of sample products into Firestore without duplicating existing products.

### 🛡️ Security

- Firestore Security Rules protect product and category write operations.
- Administrator privileges are verified using Firebase Authentication custom claims.
- Public visitors can browse the product catalog without signing in.
- Sensitive Firebase service-account credentials must remain outside the frontend.

---

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | User interface |
| TypeScript | Type safety |
| Vite | Development server and production builds |
| Tailwind CSS 4 | Styling and responsive layouts |
| React Router 7 | Client-side routing |
| Firebase Authentication | Administrator authentication |
| Cloud Firestore | Product and category data |
| Cloudinary | Product image uploads |
| Oxlint | Code linting |
| Vercel | Website deployment |

---

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- A Firebase project with Authentication and Cloud Firestore enabled
- A Cloudinary account for product image uploads

### 1. Clone the repository

```bash
git clone https://github.com/edsonstha/Crochet-Project.git
cd Crochet-Project
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root and add your own configuration:

```env
VITE_FIREBASE_API_KEY=your-firebase-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-firebase-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-storage-bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-firebase-app-id

VITE_CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
VITE_CLOUDINARY_UPLOAD_PRESET=your-upload-preset
```

Replace the example values with the configuration from your own Firebase and Cloudinary projects.

**Important:** Never commit `.env.local`, Firebase service-account JSON files, or private credentials to GitHub. Frontend Firebase configuration values are not a replacement for proper security rules.

### 4. Configure Firebase

1. Enable Email/Password sign-in in Firebase Authentication.
2. Create a Firestore database.
3. Deploy the repository's `firestore.rules` file.
4. Create the administrator account in Firebase Authentication.
5. Grant the account the required `admin` custom claim using the provided Admin SDK script.

The administrator setup script is:

```bash
node scripts/setAdminClaim.mjs --email you@example.com
```

Replace the email with the administrator's Firebase Authentication email.

The script requires a trusted service-account credential. Keep that credential private and never include it in browser code or a public repository.

### 5. Configure Cloudinary

Configure an unsigned upload preset in Cloudinary and set the corresponding cloud name and preset in `.env.local`.

Product images are uploaded to Cloudinary, and their URLs and associated image identifiers are stored with product records in Firestore.

### 6. Start the development server

```bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

---

## 🗂️ Main Project Areas

```text
src/
├── component/       # Shared UI components and product cards
├── contexts/        # Authentication context
├── hooks/           # Reusable React hooks
├── Page/            # Application pages and admin dashboard
├── services/        # Firestore and Cloudinary services
├── data/            # Product types and sample data
└── ...
```

Other important files:

- `src/firebase.ts` — Firebase initialization.
- `src/services/productService.ts` — Product database operations.
- `src/services/cloudinaryService.ts` — Image validation and uploads.
- `src/contexts/AuthContext.tsx` — Authentication and admin claim handling.
- `firestore.rules` — Firestore access control.
- `scripts/setAdminClaim.mjs` — Administrator claim management.
- `vite.config.ts` — Vite and Tailwind CSS configuration.

---

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the development server |
| `npm run build` | Run TypeScript checks and build the app |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run Oxlint |

Before deploying changes, verify that the production build succeeds:

```bash
npm run build
```

---

## 🧪 Testing Checklist

### Customer pages

- [ ] Homepage loads featured products from Firestore.
- [ ] Product search, filters, and sorting work correctly.
- [ ] Product detail pages display images, prices, availability, and related products.
- [ ] WhatsApp ordering opens with the correct product information.
- [ ] Navigation works across mobile and desktop layouts.
- [ ] Missing products and database errors display appropriate messages.

### Admin dashboard

- [ ] Visitors without administrator privileges cannot access `/admin`.
- [ ] Valid administrator credentials allow access.
- [ ] Unauthorized users cannot create, edit, or delete products through Firestore.
- [ ] Product creation and editing save the correct data.
- [ ] Image uploads validate file types and file size.
- [ ] Category management works as expected.
- [ ] Dashboard statistics match the product catalog.

---

## 🚀 Deployment

The application is deployed on Vercel.

When configuring a deployment, add the required Firebase and Cloudinary environment variables to the Vercel project's environment settings. Deploy the Firestore Security Rules separately through the Firebase CLI.

Never expose service-account credentials in frontend environment variables.

---

## 👨‍💻 Author

**Edison Shrestha**

GitHub: [@edsonstha](https://github.com/edsonstha)

---

## 📄 License

Add a license file if you intend to distribute this project under a specific open-source license. Otherwise, do not claim that the project is released under a license that has not been selected.