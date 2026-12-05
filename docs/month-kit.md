# 30 day kit (month-long resilience)

Added 5 December 2026. An optional list for households that want to stay safe,
warm, fed and able to cook for a month if power, water, payments or shops are
disrupted. The government's advice is still 3 days, and the site says so on
every page that mentions the month.

## What was built

- `/30-day-kit`: the guide. Safety band first, then nine parts with amounts
  taken from the engine for 2 adults, then what a small power station can and
  cannot run.
- `30-days` list in `src/data/lists.ts` (fixed 30 days). "2 weeks to a month"
  now runs 7 to 29 days, so typing 30 lands on the new list.
- `src/data/month-kit.ts`: the quantity rules, as `buildMonthKit()`. Called by
  `buildKit()` the way the grab bag is.
- `/safety`: the four rules, numbers (999, 111, gas 0800 111 999, 105), signs
  of carbon monoxide poisoning. Linked from the planner, the guide and the
  footer. Content in `src/data/safety.ts`, shared with the offline guide.
- `/neighbour-plan`: a one-page printable template. Collects nothing, so
  `/privacy` is unchanged. Content in `src/data/neighbour-plan.ts`.
- `/guides/heat-one-room`: the "heat one room" guide.
- Offline guide: new sections for safety and the neighbour plan, and a
  "A month at home" category in `checklist.ts`.

## The figures (all planning figures, rounded up)

| Part | Rule | Basis |
| --- | --- | --- |
| Drinking water | 3 L per person per day, 2 L a baby. First 14 days stored, the rest by filter and tablets | WHO figure quoted by gov.uk |
| Washing and cooking water | One 10 L container per person, at least 2 | gov.uk: up to 10 L a day in all |
| Tablets | 1 tablet per litre, sized to the whole month | Pack says 50 tablets treats 50 L |
| Calories | 2,000 kcal an adult, 1,500 for ages 3 to 17 | NHS figure for the average woman. Child figure is ours |
| Grains | 180 g a day per adult | Ours, adds up to about 1,950 kcal with the lines below |
| Oats, pulses, oil, milk, tins | 60 g, 70 g, 25 ml, 0.25 L, 1 tin | Ours |
| Gas canisters | 6 for 1 to 2 people, 8 for 3 to 4, 10 for 5 or more | Spec of 6 to 10. Rate is our estimate |
| Cash | £300, plus £50 for each other person | Ours |
| Prescriptions | Up to 28 days | Prescriber decides |

## Unsure, to check by hand

- Gas canister storage: the page says "only a few indoors" and gives no number.
  Check insurer and landlord rules, and local fire service advice.
- Bucket toilet waste: the copy says to ask the water company or council.
  Check what most UK councils say and name it if there is a clear rule.
- Generator back-feeding: no named source yet. Add an HSE or Energy Networks
  Association page once opened.
- NHS calories page URL, and every source on the new pages: open each, then
  set `verified` in `guides.ts` and update the `checked` dates.
- Basket totals on `/checklist` count only lines that have an Amazon product,
  so the 30 day total understates the kit until the new lines get products.

## Products to verify before publishing

New lines have an Amazon search and a rough price band, and no ASIN. Pick and
open a listing for each, then add it to `products.ts` with `verified: false`
until checked by hand (docs/product-policy.md):

2-burner stove, single burner stove, screw-thread (EN 417) gas canisters, pan
with lid, stove-top kettle, lighters and matches, 4-season sleeping bags,
blankets, thermal base layers, hats and gloves, BS 1970 hot water bottles,
vacuum flasks, folding solar panel (20 to 40 W), portable power station,
squeeze or gravity water filter (Sawyer or LifeStraw type), carbon monoxide
alarm (EN 50291), smoke alarm, fire blanket (BS EN 1869), small extinguisher,
bucket toilet kit, wet wipes.

Already in `products.ts` and reused here, all `verified: false`: power bank
B0D4MDHB21, radio B0F59RL588, lantern B0B6KVSDB4, water container B09F9S3GN9,
purification tablets B0098O9CUS, tin opener B087MSWH65, batteries B00NTCH52W,
water B0FFN6DQXM, tins (B0DV9ZQP1R, B09L1H978W, B0CB1SHQPG), milk B0D81K6RMS,
toilet roll B0FH76MH6Y, hand gel B08QNFN7VP. Verified on 25 September 2026 and
reused: head torch B07Y8S3YVM, first aid kit B008XI72FC, oats B0G595H3WB.

## Domains

`stayprepared.com` is not on the Vercel project. It serves a registrar parking
page that sends visitors to `/lander`, so it does not redirect to
`stayprepared.co.uk`. `next.config.ts` now redirects both `stayprepared.com`
and `www.stayprepared.com` to `https://stayprepared.co.uk`, but only once the
domains are added to the Vercel project and their DNS points at Vercel.
Steps: confirm who owns the .com, add both hosts under the project's Domains
(redirect to stayprepared.co.uk, 308), then set the DNS records Vercel shows.
