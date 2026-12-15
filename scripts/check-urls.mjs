#!/usr/bin/env node
/**
 * Smoke-check public routes after `npm run build && npm run start`.
 * Usage: SITE_URL=http://localhost:3000 node scripts/check-urls.mjs
 */
const base = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

const paths = [
  "/",
  "/about",
  "/blog",
  "/blog/cms-platform",
  "/blog/tour-system",
  "/blog/food-ordering-webapp",
  "/work",
  "/work/cms-platform",
  "/services",
  "/services/software-consultation",
  "/contact",
  "/privacy",
  "/articles",
  "/articles/small-business-software-phnom-penh",
];

const redirectChecks = [
  ["/articles/small-business-software-adelaide", "/articles/small-business-software-phnom-penh"],
];

let failed = 0;

for (const path of paths) {
  const url = `${base}${path}`;
  try {
    const res = await fetch(url, { redirect: "manual" });
    const ok = res.status >= 200 && res.status < 400;
    console.log(`${ok ? "OK" : "FAIL"} ${res.status} ${path}`);
    if (!ok) failed += 1;
  } catch (err) {
    console.log(`FAIL ${path} (${err.message})`);
    failed += 1;
  }
}

for (const [from, to] of redirectChecks) {
  const url = `${base}${from}`;
  try {
    const res = await fetch(url, { redirect: "manual" });
    const location = res.headers.get("location") ?? "";
    const ok =
      (res.status === 301 || res.status === 308) &&
      (location === to || location === `${base}${to}`);
    console.log(`${ok ? "OK" : "FAIL"} ${res.status} ${from} → ${to}`);
    if (!ok) failed += 1;
  } catch (err) {
    console.log(`FAIL ${from} (${err.message})`);
    failed += 1;
  }
}

if (failed > 0) {
  console.error(`\n${failed} URL(s) failed.`);
  process.exit(1);
}

console.log("\nAll checked URLs responded OK.");