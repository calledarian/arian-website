# Pre-launch SEO checklist

Run before swapping production traffic to the rebuild.

## 1. URL parity

- [ ] Crawl or run `npm run check:urls` (see `scripts/check-urls.mjs`)
- [ ] Every URL in [url-map.md](./url-map.md) returns **200** (or **301** to approved target in [redirects.md](./redirects.md))
- [ ] No unintended **404** on legacy `/blog/*` paths
- [ ] New routes (`/services`, `/contact`, `/privacy`, `/work/*`) return **200**

## 2. Metadata

- [ ] Each page has unique **title** and **meta description**
- [ ] Each page has correct **`alternates.canonical`** (absolute, matches sitemap)
- [ ] No page inherits homepage canonical `/` by mistake
- [ ] Open Graph + Twitter cards on key templates

## 3. Indexing

- [ ] No accidental `noindex` on marketing pages
- [ ] `robots.txt` allows crawling; sitemap URL unchanged: `https://arian.cheddybytes.com/sitemap.xml`
- [ ] `sitemap.ts` includes all public routes

## 4. Content

- [ ] Case study pages: body copy **not shortened** vs `legacy/app-snapshot/data/caseStudies.ts`
- [ ] Ranking URLs: title/H1 changes documented and approved in `url-map.md`

## 5. Schema

- [ ] ProfessionalService / LocalBusiness with Phnom Penh + Cambodia `areaServed`
- [ ] NAP consistent: header, footer, contact, JSON-LD
- [ ] BlogPosting / Article on case studies and MDX articles
- [ ] BreadcrumbList on inner pages

## 6. Technical

- [ ] Lighthouse: aim 95+ (mobile) on `/`, `/work/[slug]`, `/contact`
- [ ] LCP < 2.0s, CLS < 0.05 on key pages
- [ ] Images use `next/image` with alt text

## 7. Search Console

- [ ] Submit updated sitemap after deploy
- [ ] Monitor Coverage and **Page with redirect** after 301s enabled
- [ ] Validate rich results (schema)

## 8. Sign-off

- [ ] [redirects.md](./redirects.md) approved
- [ ] Owner sign-off for cutover date: __________