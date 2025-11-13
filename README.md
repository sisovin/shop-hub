# Shop Hub — Modern E‑Commerce Product Listing UI

A polished, conversion-focused product listing experience inspired by premium brands (think Nike / high-end Shopify themes). Built with TypeScript and a component-first design system to deliver a fast, accessible, and delightful shopping surface — mobile-first, responsive, and animation-rich.

This repository contains a first-version implementation featuring a responsive navbar, searchable product grid, category chips, price filters, product cards with hover micro-interactions, and a slide-out cart backed by a small client-side store.

Table of contents
- Project overview
- Demo (local)
- First‑version features
- Design vision & system
- Tokens & Tailwind hints
- Architecture & major components
- State management (Cart API)
- Installation & development
- Production build & preview
- Contributing
- Roadmap / Next steps
- License & contact

Project overview
Shop Hub focuses on an elegant, high-conversion product listing page:
- Clean, airy layouts with generous whitespace and subtle elevation
- Premium color palette (emerald/teal primary, warm coral accent)
- Smooth scale/opacity micro‑interactions and a mobile‑first responsive grid
- Solid accessibility baseline (keyboard focus, semantic HTML)

Demo (local)
1. Clone the repo
   - git clone https://github.com/sisovin/shop-hub.git
2. Install
   - npm install
   - or yarn / pnpm install
3. Run dev server
   - npm run dev
4. Open http://localhost:3000 (or the port your dev server shows)

First‑version features (implemented)
- Responsive navbar with search input and cart button with badge
- Mobile‑first product grid with breakpoints: 4 → 2 → 1 columns
- Category filter chips (All + categories)
- Price filter panel (range)
- Product cards: image, category, rating, price, hover scale + CTA
- Add to cart functionality with persistent-ish client state
- Slide-out cart modal with quantity controls and animated transitions
- Design system expressed as semantic tokens (HSL values) and Tailwind-friendly classes
- Example product dataset (8 products) to showcase the UI

Design vision
- Primary: sophisticated emerald / teal to convey trust and premium quality
- Accent: warm coral for CTAs and urgency (Add to cart, promos)
- Generous white space, subtle shadows, rounded corners
- Smooth scale & fade micro-interactions on hover and focus
- Mobile-first responsive layout and accessible interactions

Design tokens (recommended values)
Use these as CSS variables or Tailwind theme tokens.

Colors (HSL)
- --color-primary: hsl(168, 60%, 35%);          /* emerald / teal */
- --color-primary-foreground: hsl(0, 0%, 100%); /* white text on primary */
- --color-accent: hsl(14, 95%, 58%);            /* warm coral */
- --color-background: hsl(0, 0%, 98%);          /* page background */
- --color-surface: hsl(0, 0%, 100%);            /* cards, surfaces */
- --color-border: hsl(0, 0%, 90%);
- --color-muted: hsl(210, 16%, 65%);

Typography
- Base font: Inter / system stack
- Sizes: 14 (base) → 16 (body), 20 (h3), 28 (h2), 36 (h1)
- Line-height: 1.4–1.6 for body copy
- Font weight: 400 body, 600 headings, 700 CTAs

Spacing & radii
- Spacing scale: 4, 8, 12, 16, 24, 32, 40...
- Border radius: 8px for cards, 9999px for pills / chips

Shadows & elevation
- Shadow-1 (subtle): 0 1px 2px rgba(13, 17, 23, 0.04)
- Shadow-2 (card): 0 8px 24px rgba(13, 17, 23, 0.08)

Motion
- Easing: cubic-bezier(0.2, 0.9, 0.2, 1)
- Duration short: 120ms; medium: 240ms; long: 400ms
- Animations: scale (0.98 → 1), translateY (4px → 0), opacity fade

Tailwind config snippet (example)
```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: 'hsl(168 60% 35%)',
        'primary-foreground': '#ffffff',
        accent: 'hsl(14 95% 58%)',
        background: 'hsl(0 0% 98%)',
        surface: '#ffffff',
        border: 'hsl(0 0% 90%)',
        muted: 'hsl(210 16% 65%)',
      },
      boxShadow: {
        sm: '0 1px 2px rgba(13,17,23,0.04)',
        md: '0 8px 24px rgba(13,17,23,0.08)',
      },
      transitionTimingFunction: {
        'premium': 'cubic-bezier(0.2, 0.9, 0.2, 1)'
      }
    }
  }
};
```

Architecture & major components
- /src
  - /components
    - Navbar.tsx — responsive header with search and cart toggle
    - CategoryList.tsx — category chips and "All" chip
    - FilterPanel.tsx — price slider and active filters
    - ProductCard.tsx — image, category, ratings, price, add-to-cart button
    - ProductGrid.tsx — responsive grid and empty state
    - CartDrawer.tsx — slide-out modal with item list and qty controls
  - /hooks
    - useCartStore.ts — Zustand store for cart state and helpers
  - /types
    - product.ts — product & cart item types
  - /styles
    - design-tokens.css (or variables)
    - tailwind.css
  - /data
    - products.ts — example products used for demo

State management (Cart API)
A small cart store exposes these actions (example API — TypeScript flavored):

- items: CartItem[]
- isOpen: boolean
- addItem(item: { id: string; name: string; price: number; image?: string; }): void
- removeItem(id: string): void
- updateQuantity(id: string, quantity: number): void
- clearCart(): void
- toggleCart(): void
- getTotalItems(): number
- getTotalPrice(): number

Example usage
- Add item from ProductCard:
```ts
const { addItem } = useCartStore();
addItem({ id: product.id, name: product.name, price: product.price, image: product.image });
```

- Toggle the cart:
```ts
const { toggleCart } = useCartStore();
toggleCart();
```

Accessibility notes
- All interactive elements (chips, buttons) use semantic controls and keyboard focus styles.
- Provide accessible labels on the cart button and cart items.
- Ensure sufficient color contrast for text over colored backgrounds.

Installation & development
Prerequisites
- Node.js 18+ recommended
- npm / pnpm / yarn

Quick start
1. Install deps
   - npm install
2. Start dev server
   - npm run dev
3. Lint and format
   - npm run lint
   - npm run format
4. Run tests (if included)
   - npm test

Build & preview
- npm run build
- npm run preview

Common scripts (typical package.json)
```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext .ts,.tsx",
    "format": "prettier --write .",
    "test": "vitest"
  }
}
```

Deployment
- The built app is a static site by default (Vite). Deploy to Netlify, Vercel, or any static host.
- If using Next.js or another SSR framework, adapt scripts accordingly.

Contributing
- Open issues for bugs or feature requests.
- Submit PRs against main (or your preferred branching model).
- Keep changes focused and include a short description + screenshots for UI changes.
- Follow the project's code style (Prettier / ESLint) and add tests where appropriate.

Roadmap / Next steps
Planned or recommended improvements:
- Product detail pages: image gallery, variants (size/color), and product meta
- Authentication and user profiles (orders, addresses)
- Wishlist feature with persisted favorites
- Full checkout flow (shipping, payment integration)
- Product reviews with photos & verified purchase badges
- Improve persistence for cart (localStorage / backend)
- Performance auditing & Lighthouse improvements

Credits & inspiration
- Design inspired by modern brand stores (Nike, premium Shopify themes)
- Built with a component-first mindset to be adaptable into multiple frameworks

License
- MIT — Feel free to adapt. Add desired license file.

Contact
- Issues & PRs: https://github.com/sisovin/shop-hub
- Maintainer: @sisovin
