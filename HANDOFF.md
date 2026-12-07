# Loopform website: handoff

Built from *Loopform: Business Concept and Strategy* (6 Dec 2026). These items need a real fact, a decision or a check before the site goes live or before you apply to AWS Activate.

## 1. Must confirm before publishing (`src/config.json`, then `node build.mjs`)

| Item | Current value | Why it matters |
|---|---|---|
| **Domain** | `loopform.site` | Taken from the concept doc, where it is only an *example*. It must be a domain you own and must match your AWS application email. |
| **Business email** | `damilola@loopform.top` | Must be a working mailbox. It appears on every page and in the structured data. |
| **Founder** | Damilola Taiwo, Founder & CEO | Shown on `/about/#team`, on the home page and in the structured data. Still missing: a **LinkedIn URL** and a **photo** (put it in `src/assets/img/team/`). Until then the card shows initials. |
| **Company LinkedIn page** | `https://www.linkedin.com/company/loopform` | Shown as the company page near the founder on Home and About, in Company facts, Contact sidebar, footer, and structured data. |
| **Legal entity and country** | none | Shown when provided. Without a country, the Terms have no governing-law clause. |
| **Address / HQ** | none | Optional. |

## 2. Decisions and checks

- **Contact form.** With no `formEndpoint` set, the form opens the visitor's email app pre-filled. For direct delivery, deploy `infra/contact-form` (Lambda + SES) and set `formEndpoint`.
- **AWS status.** The Technology page lists the doc's eight services as *Proposed*, with nothing deployed or configured. Keep this in step with your AWS Activate application, and update it as services go live. Hosting the site on Amplify or CloudFront would be a true *deployed* claim.
- **Legal review.** Privacy and Terms describe what the site does today (contact form, no cookies or analytics, Google Fonts, the demo in local storage) and reference the Nigeria Data Protection Act 2023. Have a lawyer review them.
- **Pricing** is shown as *proposed, not confirmed*, as in the doc. The doc doesn't say whether Starter includes exports, so the site says "not specified".
- **Vercel domains.** Add both `www.loopform.site` and `loopform.site` in Vercel and confirm both certificates are issued, to avoid the "connection is not private" warning.

## 3. Content choices made for accuracy

- **Figures**, each linked to a page checked on 6 Dec 2026:
  - Nigeria's recycled-PET minimum, 25% from 2028 and 50% from 2030, plus the EPR duties (Food Packaging Forum, Nov 2026).
  - 2.5M tonnes of plastic waste a year in Nigeria (ThisDay, Sep 2026).
  - EU PPWR grades A/B/C required by 2030, with grade C out from 2038 (Berlin Packaging, Aug 2025).
  - WhatsApp on 95% of smartphones *surveyed* in Nigeria (BrandSpur, Sep 2026). This is worded as in the study: installs among phones surveyed, not active users.
- **Left out:** the WhatsApp message-cost figures (they need checking against Meta's current rate card), the UNEP and Packaging Gateway claims, and competitor names (Winnow, RecyClass, BanQu, Scrapays, EcoBarter). The comparison table compares ways of working.
- **Recyclability scores** are labelled as estimates everywhere. The demo's rules are simplified illustrations, not RecyClass or an accredited method.
- **Stages:** Pack Studio, Loop Line and the EPR Ledger are *in development*. Collector payouts and accredited score checks are *roadmap*. Only the website and the demo are *available now*.

## 4. Cross-page consistency

Every page and the metadata read from `config.json`: Loopform · www.loopform.site · damilola@loopform.top · founded 2026 · Damilola Taiwo, Founder & CEO · building initial product · first market Nigeria (pilots in Lagos) · AWS proposed only · pricing proposed. The build fails on broken internal links, missing anchors, more than one `<h1>`, or placeholder text.
