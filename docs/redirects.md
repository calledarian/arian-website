# Redirect map (draft — launch approval required)

**Status:** DRAFT — do not enable in `next.config` until you check **Approved** and sign below.

## Recommended target IA (spec-first)

| New URL | Purpose |
|---------|---------|
| `/` | Home |
| `/about` | About |
| `/work` | Case studies index |
| `/work/[slug]` | Case study detail |
| `/services` | Services index |
| `/services/[slug]` | Service detail |
| `/contact` | Contact |
| `/articles` | MDX blog (insights) |
| `/articles/[slug]` | Article |
| `/privacy` | Privacy policy |

## Legacy URLs (currently indexed)

| Legacy | Proposed action | New target |
|--------|-----------------|------------|
| `/blog` | **301 at launch** | `/work` |
| `/blog/cms-platform` | **301** | `/work/cms-platform` |
| `/blog/tour-system` | **301** | `/work/tour-system` |
| `/blog/food-ordering-webapp` | **301** | `/work/food-ordering-webapp` |
| `/blog/expo-audio-waveform` | **301** | `/work/expo-audio-waveform` |
| `/articles/small-business-software-adelaide` | **301** (live) | `/articles/small-business-software-phnom-penh` |

## During rebuild (pre-launch)

- **Both** `/blog/*` and `/work/*` serve the same case studies (no 301 yet).
- Internal links prefer **`/work`** for new UI; old `/blog` URLs remain valid.

## `next.config` snippet (enable after approval)

```ts
async redirects() {
  return [
    { source: "/blog", destination: "/work", permanent: true },
    { source: "/blog/:slug", destination: "/work/:slug", permanent: true },
  ];
}
```

## Implementation default (rebuild branch)

Per plan: **`/work`** is canonical for new UI; **`/blog/*` stays live** until 301s enabled at Phase 5. **MDX** publishes under **`/articles`** (see `src/app/articles/`).

## Approval

- [ ] I approve the 301 map above for production cutover.
- [ ] I approve MDX blog at `/articles` (not `/blog`).

**Signed:** _________________ **Date:** _________