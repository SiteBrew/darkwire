# DarkWire Media website

The daily wire for AI & tech. Next.js on Vercel.

- **Stories** come from the Signal Tower's public feed (`DW_FEED_URL`), only posts already live on Instagram, refreshed every 5 minutes.
- **Guides** are Markdown files in `content/guides`.
- **Shop** products live in `lib/products.ts`. Set `status: "live"`, a `price` and a `checkout` link to sell one.
- **Newsletter** sign-ups go to the Signal Tower (`DW_SUBSCRIBE_URL`) until an email platform is connected.

- **Merch** lives in `lib/merch.ts` (names, prices, shipping). It shows on previews, and on the live site once `NEXT_PUBLIC_MERCH=1`.
  - Checkout: `/api/checkout` opens Stripe with the cart. Prices always come from `lib/merch.ts`, never the browser.
  - Orders: Stripe calls `/api/stripe-webhook` when a checkout is paid, which makes a **draft** order in Printful.
  - Server-only keys, set in Vercel and never in this public repo: `STRIPE_MERCH_KEY` (restricted key, Checkout Sessions: write), `STRIPE_WEBHOOK_SECRET`, `PRINTFUL_TOKEN`. `PRINTFUL_AUTO_CONFIRM=1` sends live orders straight to print.

Optional environment variables: `NEXT_PUBLIC_SITE_URL` (the custom domain), `NEXT_PUBLIC_TIKTOK_URL`, `NEXT_PUBLIC_INSTAGRAM_URL`, `NEXT_PUBLIC_YOUTUBE_URL`, `NEXT_PUBLIC_BLUESKY_URL`.
