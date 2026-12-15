# Launch cutover (Phase 5)

## Before deploy

1. Complete [pre-launch-seo-checklist.md](./pre-launch-seo-checklist.md).
2. Sign [redirects.md](./redirects.md) if enabling `/blog` → `/work` 301s.
3. Fill `src/data/business.ts` (phone, ABN, GBP URL as needed).

## Local URL smoke test

```bash
npm run build
npm run start
SITE_URL=http://localhost:3000 npm run check:urls
```

## Enable redirects

Uncomment `redirects()` in `next.config.ts` only after approval.

## After deploy

1. Submit sitemap in Google Search Console: `https://arian.cheddybytes.com/sitemap.xml`
2. Monitor Coverage and redirect reports for two weeks.
3. Sign-off:

- [ ] Owner confirms production cutover complete — date: __________