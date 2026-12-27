# Black Gram BD — মাষকলাই

Offline bilingual (EN/বাংলা) field guide and sowing planner for black gram
(mashkalai / biulir dal / kalai, *Vigna mungo*) in Bangladesh — the bori
pulse of the northern chars and the winter courtyard.

**Live site:** https://fahad3235.github.io/black-gram-bd/
**Repo:** https://github.com/fahad3235/black-gram-bd
**Factory run:** #764 (2026-12-27, 15:00 Asia/Dhaka slot)

## Problem

Mashkalai facts are scattered across Banglapedia, BARI handbooks, variety
tables, trial papers and winter bori reporting — and the older national
average (714 kg/ha) is easily confused with released-variety yields
(1,250–1,600 kg/ha). This app puts the verified facts, the variety table,
a labelled sowing planner and the kumro bori ratio in one offline page, in
English and Bangla. Figures from different sources are labelled and never
averaged; prices are dated snapshots, not live prices.

## Features

1. **Guide** — 8 source-labelled fact cards (names, two sowing seasons,
   old national figures vs variety yields, BARI Mash-3 Hemanta, Kishoreganj
   haor no-till trial, kumro bori, diseases, USDA nutrition) + nutrition
   scaler.
2. **Varieties** — 8 searchable profiles (BARI Mash-1/2/3/4, Binamash-1/2,
   Munshiganj Local, northern char local) with yield and duration ranges;
   traditional/improved filter. Source disagreements (e.g. BARI Mash-2
   release year) are flagged, not hidden.
3. **Planner** — area (decimal/bigha/acre/hectare) + variety + sowing date
   → seed needed (35–40 kg/ha), expected yield (variety range),
   Banglapedia older national-average comparison (714 kg/ha), maturity
   window and season check (kharif-I late Feb–mid-Mar, kharif-II
   mid-Aug–mid-Sep). Plus a kumro bori calculator (5 kg ash gourd :
   2 kg black gram, Naogaon report).
4. **Harvest log** — localStorage entries with validation (future dates
   rejected), total, JSON export, strict import, typed-DELETE erase.
5. **Quiz** — 8 bilingual questions from the verified facts, best score
   persisted.
6. EN/বাংলা toggle persisted with Bengali digits; fully offline, zero
   network requests; responsive down to 390 px.

## Stack

Vanilla HTML/CSS/JS. `js/core.js` holds data + pure functions (no DOM),
`js/app.js` renders. No build step, no dependencies, no secrets.

## Prerequisites

Any modern browser. Node.js only for running the tests.

## Install / run

```sh
git clone https://github.com/fahad3235/black-gram-bd.git
cd black-gram-bd
# open index.html in a browser, or serve statically:
python3 -m http.server 8000
```

## Environment

None. No API keys, no env vars, no network calls.

## Testing

```sh
node tests/run-tests.js   # 50/50 unit tests (hand-verified values)
node tests/smoke.mjs      # 48/48 headless-Chromium checks @1280 + @390
```

See `TEST_RESULTS.md` for the recorded run.

## Deployment

GitHub Pages, `main` branch, root folder. Static files only.

## Sources (verified 2026-12-27)

- Banglapedia, "Black Gram" entry (names, 161,000 acres, ~50,000 t,
  714 kg/ha, 80–120 days, 23.4% protein, pests)
- BARI technology handbook + Kishoreganj on-farm report (Jan 2024) via
  Agro News Today (BARI Mash-3 parentage, protein, haor no-till trial,
  BBS crop calendar sowing window)
- GAU Digital Herbarium of Crop Plants, black gram variety table
  (BARI Mash-1/2/3/4, Binamash-1 release years and yields)
- Bangladesh J. Nuclear Agric. 37(2), 2023 (Binamash-2 four-location
  trial, 1.41–1.56 t/ha)
- Sher-e-Bangla Agricultural University spacing trial (BARI Mash-2
  1.82 t/ha at 30×30 cm; Munshiganj Local)
- USDA FoodData Central FDC 174259 (mungo beans, mature seeds, raw)
- Jagonews24 Narail kumro bori report via Agro News Today (Dec 2025
  prices Tk 250/300 per kg); Bangla Tribune Naogaon 2021 (5:2 ratio)

## Limitations

- Planner outputs are labelled estimates from published ranges, not field
  guarantees; local soil, water and sowing date change outcomes.
- Banglapedia national figures are older and kept separate from variety
  and trial yields on purpose.
- Bori prices are a December 2025 snapshot, not a live market price.
- No medical or health claims; nutrition is USDA raw-seed data only.

## Status

PUBLISHED_AND_VERIFIED — see the factory ledger for the recorded status
of run #764.
