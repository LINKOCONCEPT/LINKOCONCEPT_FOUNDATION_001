# LINKOCONCEPT LTD — Corporate Office Production Candidate

## Baseline and scope
This upgrade is based on the sole supplied `LINKOCONCEPT_FOUNDATION_001` version. It preserves the existing Next.js App Router foundation and its established routes, navy/cream/gold design language, reusable product cards, and homepage structure.

## Included
- Approved master logo asset integrated into the site header and footer.
- Legal company identity: LINKOCONCEPT LTD, CAC RC 10040021.
- Corporate contact details on the footer and corporate information page.
- Product showroom expanded from 10 to 16 positions. Product 001 remains LUXECUTS SALON; the other 15 positions are explicitly marked reserved.
- New Experience Gallery with the eight approved collection themes, editorial insight cards, responsive image layouts, and accessible text descriptions.
- Corporate information route, SEO metadata, Open Graph metadata, and responsive gallery styling.
- Corporate payment instructions intentionally direct visitors to verify details through official contact channels; bank account details are not exposed on public pages.

## Install and build
Requirements: Node.js 18.17+ (Node.js 20 LTS recommended).
```bash
npm install
npm run build
npm start
```
A successful `npm run build` is required before deployment.

## Deployment gate — do not skip
This is a production candidate source package, not a claim that the live Vercel site has been deployed or remotely tested.
Before publishing:
1. Run `npm install` and `npm run build` in a clean environment.
2. Check all existing routes and the new `/experience-gallery` and `/corporate-information` routes.
3. Test mobile navigation, image loading, keyboard navigation, contrast, and 404 behaviour.
4. Confirm the official address is suitable for public display and matches the company's publication decision.
5. Review privacy policy and terms for legal accuracy.
6. Confirm Vercel project/repository target and deployment preview before production promotion.
7. Verify the live domain, sitemap/robots policy, metadata and all outbound links.

## Gallery content and media
The gallery currently uses externally hosted Unsplash image URLs as editorial visual placeholders, with lazy loading. Replace these with licensed, optimised, locally managed assets and reviewed editorial/video content before treating the gallery as a fully curated long-term media library. The external discovery links are exploratory searches, not endorsements or a substitute for original editorial features.

## Security and data
No payment credentials, secret keys, contact-form collection endpoints, analytics scripts, or privileged backend credentials have been added. Do not put secrets in client-side code. A secure server-side contact workflow can be integrated after selecting and testing the mail provider.

## Product and corporate truthfulness
Reserved showroom slots are not products. LUXECUTS SALON is the only featured product carried forward from the supplied baseline. CMS integration is intentionally out of scope for this Corporate Office-first stage.
