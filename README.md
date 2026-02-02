# Aerelia — Luxury Skincare Website (Next.js + Tailwind)

This is a premium, minimalist storefront build for **Aerelia** with:
- Home, About, Shop, Product pages, Ingredients, Ritual Builder, Testimonials, Journal (Blog), Contact, FAQ
- Working **cart** using localStorage
- Checkout page (demo-ready; connect Shopify/Stripe/Razorpay for real payments)
- Responsive, SEO-friendly structure + accessibility basics

## Run locally
1. Install Node.js (18+)
2. In this folder:
   - `npm install`
   - `npm run dev`
3. Open http://localhost:3000

## Deploy (fastest)
- Push to GitHub and import into Vercel.
- Set `SITE_URL` for sitemap in Vercel env vars.

## Connect real payments
Recommended:
- Shopify backend + Storefront API + Shopify hosted checkout

Alternatives:
- Stripe / Razorpay with custom server routes

## Replace content
Update:
- `/lib/products.ts` (products)
- `/lib/blog.ts` (posts)
- Footer social links in `/components/site-footer.tsx`
