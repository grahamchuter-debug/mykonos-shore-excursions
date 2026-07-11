# Mykonos Shore Excursions — Agent Notes

World 2.0 destination site. Quality benchmark: Málaga. Personality: luminous, elegant, windswept Cycladic — do not clone Málaga visually.

## Domain

Canonical: **https://mykonosshoreexcursions.com** (plural only).

## Key paths

- Homepage: `src/app/page.tsx`
- Identity: `src/data/destination-identity.ts`
- Excursions: `src/data/excursions.ts` → `/excursions/[slug]`
- Guides: `src/data/guides.ts`
- Comparisons: `src/data/comparisons.ts`
- Signature Tour (disabled): `src/data/signature-tour.ts`
- Analytics event names: `src/lib/analytics.ts`
- Internal research: `FUTURE_SIGNATURE_TOUR.md`

## Rules

- No Signature Tour badge on live products
- No fake ratings, reviews or availability
- No invented berths, taxi fares, shuttle prices or walking times — use “confirm your ship’s arrangements”
- Delos: boat required; weather, shade, uneven terrain and admission/guide inclusions vary by product
- No Milos, Santorini, Málaga, Messina, Marseille, Marmaris, Malta remnants
- Keep the site lean — town & island, Delos, beaches & sailing, food & farms, private
- Not a nightlife directory
