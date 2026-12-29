# SEO implementation and maintenance

The public site uses shared route metadata in `src/seo/metadata.ts`. The client build is followed by a server rendering pass of every public route, a noindex 404 and a sitemap with actual known editorial dates rather than build timestamps.

## Checks
- `npm ci`
- `npm run build`
- `npm run test:seo`: all sitemap URLs, unique titles/descriptions, single H1/canonical/schema, local links and assets, 404 directives.
- `npm install --no-save --package-lock=false playwright`, `npx playwright install chromium`, then `node scripts/test-browser.mjs`: desktop route navigation, mobile samples and basic interactive checks.
- GitHub Actions executes these checks on main and pull requests.

Responsive variants are checked into the repository. `bash scripts/optimize-images.sh` can regenerate missing variants using cwebp; original image files are retained for provenance and existing links.

## Editorial process
Preserve the original publication date. Change the modified date only after substantive updates. Cite primary sources for time-sensitive reports, distinguish announcements from current availability, remove unsupported numerical claims, and identify opinion clearly. Use relevant internal links without keyword stuffing. Older articles not yet individually reviewed remain an editorial backlog, not verified reporting.

## Owner-dependent next steps
- Verify official business name, office address and phone consistently across Google Business Profile and public directories. Do not invent ratings, opening hours or testimonials.
- In Google Search Console, verify the production property and submit the sitemap. Monitor indexing, queries and Core Web Vitals over time. Search performance cannot be guaranteed.
- Configure a real contact API using `VITE_CONTACT_ENDPOINT` for direct submissions. Until then the form opens the visitor’s email draft and identifies that handoff.
- Verify the production domain before switching canonical URLs. Monitor real-user metrics after deployment.
