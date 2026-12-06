# Loopform website

Static multi-page site plus an in-browser demo on sample data. No framework, no dependencies: Node 18+ for the build.

```
npm run build     # writes dist/ and runs QA checks (links, anchors, one h1 per page, no placeholder text)
npm run preview   # serves dist/ at http://localhost:4322 with clean URLs and the 404 page
```

## Where things live

| Path | What |
|---|---|
| `src/config.json` | **All company facts**: name, domain, email, founders, legal name, address, form endpoint. Blank fields are left off the site, never invented. |
| `src/pages/*.mjs` | One file per route. Published figures and their sources are in `src/pages/shared.mjs`. |
| `src/lib.mjs` | Layout (head, SEO, JSON-LD, header, footer), icons, logo and product visuals. |
| `src/assets/js/model.js` | Demo sample data: Pack Studio rules, sample products, pickups, hubs. Marketing-page visuals are computed from it, so they match the demo. |
| `src/assets/js/art.js` | Pack illustrations, shared by the build and the demo. |
| `src/assets/js/demo.js` | The `/demo` app: Pack Studio (`#/studio`), Loop Line (`#/loop`), EPR Ledger (`#/ledger`). State is in `localStorage`. |
| `src/assets/css/` | `site.css` (design system) and `demo.css`. |
| `infra/contact-form/` | Optional AWS Lambda + Amazon SES handler for the contact form. |
| `tools/og.html` | Source for `og-image.png` (1200×630). |

Routes: `/`, `/product/` (anchors `#pack-studio`, `#loop-line`, `#epr-ledger`), `/how-it-works/`, `/solutions/` (`#beverage`, `#fmcg`, `#pros`, `#agencies`, `#collectors`), `/technology/`, `/security/`, `/pricing/`, `/about/` (`#team`), `/demo/`, `/contact/` (`?plan=pilot|starter|growth|enterprise|hub`), `/privacy/`, `/terms/`, and `404.html`.

## Deploying

`dist/` is plain static files with directory URLs (`/product/` → `product/index.html`).

**Vercel**: `vercel.json` already sets the build command (`node build.mjs`) and output directory (`dist`). Import the repo; no other settings needed. Add **both** `www.<domain>` and `<domain>` under Project → Settings → Domains, and make sure both show a valid certificate before sharing the link. If DNS is on Cloudflare, keep the records **DNS only** (grey cloud).

**AWS Amplify Hosting**: build command `node build.mjs`, output directory `dist`, plus a 404 rewrite `/<*>` → `/404.html` (type 404).

**Amazon S3 + CloudFront**: upload `dist/`; use a CloudFront Function to append `index.html` to directory requests, and a custom error response 403/404 → `/404.html`.
