# Siara Store

A static e-commerce storefront for **Siara Store** built with React, Vite, Tailwind CSS, and React Router (`HashRouter`). Designed for zero-backend hosting on **GitHub Pages** with `localStorage` persistence for the shopping bag and wishlist, and WhatsApp-based checkout.

## Features

- **Home**: Editorial hero banner, category showcase (Women, Men, Kids), featured & new arrivals toggle, and brand promise strip.
- **Shop**: Search, category/size/price filters, sorting (Featured, Newest, Price Low–High, Price High–Low), and mobile filter drawer.
- **Product Detail**: Image gallery with thumbnail selector, colour & size selection, size guide modal, quantity stepper, Add to Bag, Wishlist toggle, and related items.
- **Wishlist & Cart**: Persistent via `localStorage`, live quantity controls, item removal, complimentary shipping progress indicator, and totals in `₹`.
- **WhatsApp Checkout**: Collects delivery details and creates a pre-filled WhatsApp order message using the store number in `src/config/store.ts` (no online payments).
- **About, Contact & 404**: Brand story, boutique contact page with WhatsApp message composer, and friendly 404 page.

## Folder Structure

```text
├── .github/workflows/deploy.yml   # Automated GitHub Pages deployment
├── index.html                     # Entry HTML with Playfair Display & Inter fonts
├── vite.config.ts                 # Vite config with base: '/siara-store/'
├── package.json
└── src/
    ├── config/store.ts            # WhatsApp number, address, shipping threshold
    ├── data/products.json         # 12 sample products (edit here)
    ├── types/store.ts             # TypeScript types
    ├── utils/
    │   ├── assets.ts              # BASE_URL-aware asset path helper
    │   └── format.ts              # INR formatter & WhatsApp URL builders
    ├── context/StoreContext.tsx   # Cart, wishlist & toast state (localStorage)
    ├── components/                # Header, Footer, Layout, ProductCard, GarmentVisual
    ├── pages/                     # Home, Shop, Product, Wishlist, Cart, Checkout, About, Contact, 404
    ├── assets/images/             # Store editorial photography
    ├── App.tsx                    # HashRouter routes
    ├── main.tsx
    └── index.css                  # Tailwind v4 theme palette & typography
```

## Run Locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (with `/siara-store/` base path, e.g. `http://localhost:3000/siara-store/`).

To verify a production build locally:

```bash
npm run build
npm run preview
```

## Publish to GitHub Pages

1. Create a new public repository named **`siara-store`** on GitHub.
   *(If you use a different repository name, update `base: '/your-repo-name/'` in `vite.config.ts`.)*
2. Initialize git, commit your files, and push to `main`:

```bash
git init
git add .
git commit -m "Initial Siara Store release"
git branch -M main
git remote add origin https://github.com/<YOUR-USERNAME>/siara-store.git
git push -u origin main
```

3. Enable GitHub Pages in your repository:
   - Open **Settings → Pages**
   - Under **Build and deployment → Source**, select **GitHub Actions**
4. Wait ~1 minute for the **Deploy Siara Store to GitHub Pages** workflow in the **Actions** tab to finish. Your live site will be available at:
   `https://<YOUR-USERNAME>.github.io/siara-store/`

## Editing Products & Store Settings

### Update WhatsApp number and contact info
Edit `src/config/store.ts`:
- `whatsappNumber`: digits only in international format (for India, prefix `91`, e.g. `'919876543210'`).
- `freeShippingThreshold`, `shippingFee`, `address`, `hours`, `email`, and `phoneDisplay`.

### Add or edit products
Edit `src/data/products.json`. Each product supports:
- `id`, `slug`, `name`, `category` (`"Women" | "Men" | "Kids"`)
- `price` (in INR), optional `compareAtPrice`
- `shortDescription`, `description`, `fabric`, `care`, `fit`, `origin`
- `sizes`: array of size labels (e.g. `["S", "M", "L", "XL"]`)
- `colors`: array of `{ "name": "...", "hex": "#..." }`
- `featured`, `newArrival`, `inStock`, `addedAt` (`YYYY-MM-DD`)
- `images`: array of photo items (`kind: "photo"`, `src: "src/assets/images/your-file.jpg"`) or atelier SVG garment plates (`kind: "illustration"`, `artType`, `swatchHex`).

After editing `src/data/products.json` or `src/config/store.ts`, push to `main` and GitHub Actions will automatically rebuild and redeploy your site.
