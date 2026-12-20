# CookOnStay Updated

Serving fresh homemade South Indian food in Madurai since 2022. Direct website orders are Takeaway Only (Online Pay &amp; Cash on Takeaway / COT).

## Website

Next.js App Router website for CookOnStay.

## Run locally

```bash
npm ci
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
```

## Public routes

- `/` — Home
- `/products` — Products
- `/story` — Our Story
- `/order` — Order

The `(public)` folder is a route group and does not appear in URLs. `app/(public)/layout.tsx` supplies the shared Header, main landmark, and Footer.

## Homepage components

- `components/home/HeroSection.tsx`
- `components/home/BrandIntro.tsx`
- `components/home/FeaturedProducts.tsx`
- `components/home/WhyCookOnStay.tsx`
- `components/home/OrderCTA.tsx`
- `components/common/SectionHeading.tsx`

Images are stored in `public/images/`. Replace business contact and social placeholders in `components/Footer.tsx` with verified details before launch.
