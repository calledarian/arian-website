# arian.cheddybytes.com

Minimal portfolio site (Next.js 15, Tailwind 4, Geist). Content in `src/app/data/*`; articles in `src/content/articles`.

## Setup

```bash
npm install
npm run dev
```

Optional: `NEXT_PUBLIC_GA_ID` for Google Analytics.

Contact is **email / Telegram / LinkedIn** only (see `/contact`). Business details: `src/data/business.ts`.

## Docs

SEO audit and launch notes live in [`docs/`](docs/).

## Scripts

```bash
npm run build
npm run start
SITE_URL=http://localhost:3000 npm run check:urls
```