# Mykonos Shore Excursions

World 2.0 editorial cruise planning site for **mykonosshoreexcursions.com** (plural).

## Positioning

Beyond the Whitewashed Lanes — town and island highlights, Ancient Delos, beaches and sailing, food and farms, or private Mykonos.

## Canonical domain

Always use `https://mykonosshoreexcursions.com` (plural). Never `mykonosshoreexcursion.com`.

## Destination identity

- Config: `src/data/destination-identity.ts`
- Component: `src/components/DestinationLogo.tsx`
- Active mark: `logoConcept: "windmill-m"`
- Strapline: Beyond the Whitewashed Lanes

## Signature Tour

Disabled at launch (`src/data/signature-tour.ts`, `enabled: false`).
See `FUTURE_SIGNATURE_TOUR.md` for internal research notes.

## Commands

```bash
npm install
npm run download:images
npm run generate:pages
npm run build
npm run check-links
npm run seo-qa
```

Do not deploy until build, link and SEO QA checks pass.

## Cloudflare Pages

```bash
npm run pages:deploy
```

Project name: `mykonos-shore-excursions`  
Output: `out/`  
Canonical host: mykonosshoreexcursions.com
