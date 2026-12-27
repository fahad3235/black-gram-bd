# Test results — black-gram-bd (run #764, 2026-12-27)

## Unit tests — `node tests/run-tests.js`
50/50 passed. Hand-verified values include:
- Nutrition (USDA FDC 174259): 100 g → 341 kcal, 25.2 g protein, 18.3 g
  fibre; 200 g → 682 kcal, 50.4 g protein; invalid grams rejected.
- Planner: 1 acre BARI Mash-3 sown 2026-08-20 → 0.4047 ha, seed
  14.2–16.2 kg (35–40 kg/ha), yield 607–647 kg, Banglapedia comparison
  289 kg, maturity 2026-11-02 to 2026-11-13, kharif-II.
- Planner: 10 bigha BARI Mash-1 sown 2026-02-25 → 1.3355 ha, seed
  46.7–53.4 kg, yield 1870–2003 kg, maturity 2026-05-05 to 2026-05-11.
- Bori ratio 5:2 — 2 kg dal → 5 kg ash gourd, 7 kg mix.
- Season edges, log validation (future date rejected), Bengali digits.

## Headless-Chromium smoke — `node tests/smoke.mjs`
48/48 passed (24 checks × 1280 px and 390 px): title, 5 tabs, mashkalai
visible, no-average warning, 8 fact cards, no horizontal overflow,
nutrition calc + invalid input, 8 varieties + traditional filter,
planner seed/yield/maturity/season, bori ratio, log empty/add/invalid,
quiz 24 options + scoring, Bangla toggle, zero network requests,
zero page errors.
