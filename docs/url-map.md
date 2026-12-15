# URL map (Phase 0 audit)

**Site:** https://arian.cheddybytes.com  
**Audit date:** 2026-12-15  
**Source:** `legacy/app-snapshot/` + `public/sitemap-0.xml`

## Summary

| Count | Detail |
|-------|--------|
| 7 | URLs in generated sitemap |
| 6 | Hash-only sections on `/` (not separate URLs) |
| 0 | `next.config` redirects |

---

## Indexed URLs

### `/`

| Field | Value |
|-------|--------|
| **Route** | `src/app/page.tsx` |
| **Title** | Arian Khademolghorani \| Full-stack developer for small businesses |
| **Meta description** | I build web apps, mobile apps, and automation for small businesses, from first brief to launch. |
| **H1** | Web apps, mobile apps, and automation for small businesses. |
| **Canonical** | `https://arian.cheddybytes.com/` (set in root layout; verify child pages override) |
| **Schema** | Person + ProfessionalService (`areaServed: Worldwide`) in `layout.tsx` |
| **Links in** | Footer, logo, external |
| **Links out** | `/#services`, `/#work`, `/#process`, `/#about`, `/#contact`, `/blog/*`, `/about`, footer |

### `/about`

| Field | Value |
|-------|--------|
| **Route** | `src/app/about/page.tsx` |
| **Title** | About \| Arian Khademolghorani |
| **Meta description** | About Arian Khademolghorani — full-stack engineer building web and mobile software for small businesses. |
| **H1** | About |
| **Canonical** | Not set on page (inheritance risk) |
| **Schema** | Global graph only |
| **Links in** | Nav (`/#about` on home), footer `/about` |
| **Links out** | Nav, footer, home |

### `/blog`

| Field | Value |
|-------|--------|
| **Route** | `src/app/blog/page.tsx` |
| **Title** | Work \| Arian Khademolghorani |
| **Meta description** | Case studies and selected work — {site.pitch} |
| **H1** | Selected work |
| **Canonical** | Not set on page |
| **Schema** | Global graph only |
| **Links in** | Nav (`/#work`), case study “← Work” |
| **Links out** | `/blog/cms-platform`, `/blog/tour-system`, `/blog/food-ordering-webapp`, `/blog/expo-audio-waveform` |

### `/blog/cms-platform`

| Field | Value |
|-------|--------|
| **Title** | CMS Platform for Educational Organization \| Arian Khademolghorani |
| **Meta description** | A full-stack CMS platform built to manage events, announcements, and content for an educational organization. |
| **H1** | CMS Platform for Educational Organization |
| **Canonical** | `/blog/cms-platform` |
| **Schema** | BlogPosting (CaseStudyView) |
| **Links in** | Home selected work, `/blog` |
| **Links out** | `/blog` |

### `/blog/tour-system`

| Field | Value |
|-------|--------|
| **Title** | Tour Booking System (Full-Stack Platform) \| … |
| **Meta description** | A full-stack travel booking system for managing tour packages, customer bookings, and admin operations. |
| **H1** | Tour Booking System (Full-Stack Platform) |
| **Canonical** | `/blog/tour-system` |
| **Schema** | BlogPosting |
| **Links in** | Home, `/blog` |
| **Links out** | `/blog` |

### `/blog/food-ordering-webapp`

| Field | Value |
|-------|--------|
| **Title** | Telegram Restaurant Mini App & Order Bot \| … |
| **Meta description** | A Telegram Mini App and NestJS backend for restaurant ordering, staff workflow automation, and order routing. |
| **H1** | Telegram Restaurant Mini App & Order Bot |
| **Canonical** | `/blog/food-ordering-webapp` |
| **Schema** | BlogPosting |
| **Links in** | Home, `/blog` |
| **Links out** | `/blog` |

### `/blog/expo-audio-waveform`

| Field | Value |
|-------|--------|
| **Title** | Building an Audio Waveform in Expo Audio: iOS & Android \| … |
| **Meta description** | Ditch the deprecated expo-av API. Build a live-metered audio recorder with a WhatsApp-style waveform using expo-audio. |
| **H1** | Building an Audio Waveform in Expo Audio: iOS & Android |
| **Canonical** | `/blog/expo-audio-waveform` |
| **Schema** | BlogPosting |
| **Links in** | Home, `/blog` |
| **Links out** | `/blog` |

---

## Hash sections (same document as `/`)

| Fragment | Section H2 | Purpose |
|----------|------------|---------|
| `#services` | What I build for businesses | Services list |
| `#work` | Selected work | Case study teasers |
| `#process` | How projects run | Process |
| `#pricing` | Pricing | Pricing table |
| `#about` | About | Bio (duplicate of `/about` content) |
| `#faq` | Questions | FAQ |
| `#contact` | Contact | Form + links |

---

## SEO assets to preserve

- All case study **slug** paths and **body copy** in `caseStudies.ts`
- Case study **title** and **description** fields used as metadata
- Sitemap URL: `https://arian.cheddybytes.com/sitemap.xml`

## Weaknesses flagged for rebuild

- Root layout canonical `/` may leak to children
- `openGraph.locale` is `en_US`
- `lang="en-KH"` (English, Cambodia)
- No `app/sitemap.ts` / `app/robots.ts`
- `ProfessionalService.areaServed` Phnom Penh / Cambodia