# Petite Pelican Store

Sample e-commerce storefront for **Petite Pelican** junior golf apparel, built to look and feel like Shopify, using the Petite Pelican style guide as the design foundation.

This is a visual starting point: a polished homepage with navigation, hero, value props, and placeholder products. It is not a working store.

- Repository: [https://github.com/ospf2fullstack/petite-pelican-store](https://github.com/ospf2fullstack/petite-pelican-store)
- Live site: [https://petite-pelican-store.vercel.app](https://petite-pelican-store.vercel.app)

## Brand

Petite Pelican is positioned as junior **girls** golf apparel with South Louisiana / Cajun roots.

**Tagline:** Golf clothes that tell your story.

### Palette

| Token | Hex | Role |
| --- | --- | --- |
| Navy | `#0A2540` | Primary brand, solids, type |
| Hot Pink | `#E91E63` | Energy, accents, CTAs |
| Teal | `#00BCD4` | Contrast |
| Cream | `#FAF7F2` | Backgrounds |
| Yellow | `#FFC107` | Sparing highlight |

### Logo concept

The primary mark is a **P** monogram where a golf ball and tee form part of the letter, with a lotus beneath. The header pairs that mark with the secondary wordmark **PETITE PELICAN** in clean sans-serif, plus a **JUNIOR GIRLS** lockup.

Typography: elegant serif display headings (Playfair Display) and clean sans body (Source Sans 3).

## Tech stack

- [Next.js](https://nextjs.org/) 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4

No backend, CMS, or Shopify connection is included. Product data lives in a local array.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run lint
npm run build
npm start
```

## Project structure

```
app/                  App Router pages, layout, global styles, favicon
components/           Header, hero, product grid, footer, logo, cart
lib/products.ts       Placeholder catalog
public/               Static assets
```

## Deploy

The app is set up for zero-config Vercel deploys. Connect this repository to a Vercel project and it will build and deploy on push to `main`.

Production deploys from `main` to [https://petite-pelican-store.vercel.app](https://petite-pelican-store.vercel.app).

## Next steps

- Replace illustrated placeholders with real product photography
- Add collection, product, and cart pages
- Connect the Shopify Storefront API for a headless catalog, cart, and checkout
- Add real search, account, and wishlist flows
