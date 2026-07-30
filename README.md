# Builder Co-Op Network — Marketing Site

Static HTML/CSS/JS marketing and sales site for **BuilderCoOpNetwork.com**.
No framework. No build step. No npm. Just files.

---

## What's here

```
/
├── index.html                       # Home — audience routing + offer + counter
├── builders.html                    # Primary audience landing (counter present)
├── for-agents.html                  # Buyer-agent landing
├── for-partners.html                # Lender / title landing
├── how-it-works.html                # End-to-end flow
├── the-ai-osc.html                  # Ava deep-dive
├── co-op-certificate.html           # The certificate as proof artifact
├── pricing.html                     # 3 tiers + comparison + FAQ (counter present)
├── founding-member.html             # The offer page (counter present)
├── apply-founding-member.html       # Application form
├── book-demo.html                   # Demo booking (form + calendar embed slot)
├── what-happens-next.html           # 14-day onboarding arc for post-sale
├── case-studies.html                # Structured placeholders for first cohort
├── for-partners-comarketing.html    # Back-funnel partner kit
├── faq.html                         # Grouped by audience
├── about.html                       # Why now + team
├── contact.html                     # Contact form + direct lines
├── privacy.html                     # PLACEHOLDER — needs legal review
├── terms.html                       # PLACEHOLDER — needs legal review
├── thank-you.html                   # Post-form-submit landing
├── 404.html                         # Branded not-found
├── sitemap.xml                      # SEO
├── robots.txt                       # SEO
├── V2_CoOp_Registration_Certificate_SAMPLE.pdf  # Downloadable real cert sample
└── assets/
    ├── styles.css                   # All shared styles + brand tokens (CSS vars)
    └── site.js                      # Counter, mobile nav, accordions, form validation
```

---

## Preview locally

Double-click `index.html`. Done. The site uses relative paths everywhere so it works
straight from the filesystem in any modern browser.

For more accurate local testing (some browsers restrict `file://` requests), run a
one-liner static server from the folder:

```
# Python 3
python -m http.server 8080

# Node (npx, no install)
npx serve .
```

Then open `http://localhost:8080`.

---

## Deploy

Pick one. Every option below is free and works by uploading the folder as-is.

**Netlify** — go to https://app.netlify.com/drop and drag the folder. Live in 30 seconds.

**Vercel** — `vercel` CLI from this folder, or use the Vercel dashboard's drag-to-deploy.

**Cloudflare Pages** — Create project, "Upload assets," drag the folder.

**GitHub Pages** — push the folder contents to a repo, enable Pages on the main branch.

After deploy, point `BuilderCoOpNetwork.com` DNS at whichever host you picked. Each host
has a one-click custom domain setup.

---

## The four things you'll change most often

### 1. Connect forms to a real backend

Every form in this site posts to a clearly-marked placeholder action:

```html
action="https://FORM-ENDPOINT-TO-REPLACE.example.com"
```

Search the codebase for `FORM-ENDPOINT-TO-REPLACE` to find every one. Three easy options:

- **GoHighLevel** — replace the `action=""` with your GHL form action URL. The hidden
  `_redirect` field already targets `thank-you.html`.
- **Netlify Forms** — add `netlify` and `name="form-name"` attributes on each `<form>`
  and remove the `action=""`. Netlify auto-detects forms at build/deploy.
- **Formspree** — set `action="https://formspree.io/f/YOUR_ID"`. Done.

Forms have client-side validation built in. If you switch to a backend that handles
its own server-side validation and redirect, comment out the `e.preventDefault()` call
inside `wireForms()` in `site.js` so the form does a real POST.

### 2. Add your analytics

Open any HTML file. In the `<head>` you'll find:

```html
<!-- ANALYTICS PLACEHOLDER — swap this block for your GA4 / Plausible / Fathom snippet -->
```

Paste your GA4 / Plausible / Fathom / Mixpanel snippet there. Repeat across every page
(there are about 20). One find-and-replace operation in your editor handles it.

### 3. Update the founding-member counter

Open `assets/site.js`. The top of the file has two constants:

```js
const FOUNDING_TOTAL = 25;
const FOUNDING_TAKEN = 4;
```

Change `FOUNDING_TAKEN` as builders commit. The counter renders on **home, builders,
pricing, and founding-member** automatically (every `data-counter-remaining`,
`data-counter-total`, and `data-counter-taken` span on the site).

### 4. Fill in the placeholders

Search the codebase for `PLACEHOLDER` (case-sensitive). Each one is wrapped in a visible
amber tag in the rendered page so you can find them visually too. Categories:

- **PLACEHOLDER** — proof points, ROI figures, hosting / security specifics, addresses,
  phone numbers, dates.
- **TESTIMONIAL PLACEHOLDER** — on `index.html` and `case-studies.html`. Replace after
  the first 3 founding members report results.
- **CASE STUDY PLACEHOLDER** — on `case-studies.html`. Replace per cohort builder.
- **LOGO STRIP PLACEHOLDER** — on `index.html` and `case-studies.html`. Replace once
  founding members give written permission.
- **FOUNDER BIO PLACEHOLDER** — on `about.html`.
- **LEGAL REVIEW REQUIRED** banners on `privacy.html` and `terms.html` — these are
  structural drafts only. Hand to privacy / general counsel before launch.

The sample certificate PDF (`V2_CoOp_Registration_Certificate_SAMPLE.pdf`) is downloaded
from two places: the hero CTA and the final CTA on `co-op-certificate.html`. If you
rename the file, update both `<a href="V2_CoOp_Registration_Certificate_SAMPLE.pdf">`
references on that page. The home and for-agents heroes render the same certificate
in HTML — when the real cert layout changes, update the HTML versions there too.

---

## Brand system

All brand tokens live as CSS variables in `:root` at the top of `assets/styles.css`:

| Token              | Value     | Use                                     |
|--------------------|-----------|-----------------------------------------|
| `--navy`           | `#1F3A5F` | Primary brand color, headings           |
| `--slate`          | `#2E5C8A` | Secondary, links                        |
| `--amber`          | `#F59E0B` | Primary CTAs, accent                    |
| `--ice`            | `#CADCFC` | Light section backgrounds               |
| `--success`        | `#10B981` | Confirmation, check marks               |
| `--body`           | `#1F2937` | Body text                               |
| `--muted`          | `#6B7280` | Secondary text                          |

Change a value once in `styles.css` and the whole site updates.

Font: **Inter** loaded from Google Fonts (one URL in each page's `<head>`).
Replace with any sans you prefer — change the `<link>` tag and the `--font-sans`
variable.

---

## Accessibility, performance, SEO

- WCAG 2.1 AA: semantic landmarks, visible focus styles, skip-link, 4.5:1 contrast,
  keyboard-navigable nav, labeled inputs, ARIA on accordions and live regions.
- Performance: total page weight ~50KB per page; lazy-loaded font; no JS framework.
- SEO: unique `<title>` + meta description per page, Open Graph tags, `sitemap.xml`,
  `robots.txt`. Update `<meta property="og:image">` to your real OG image when ready
  (suggest 1200x630 PNG saved at `assets/og-default.png`).
- Responsive breakpoints: mobile-first; tested layouts at 375px, 768px, 1280px.

---

## Customizing further

- **Logo:** add your logo file to `assets/logo.svg` and swap the `<span class="brand-mark">BC</span>`
  block in each page header for `<img src="assets/logo.svg" alt="Builder Co-Op Network" width="160">`.
- **Calendar embed (book-demo.html):** find the `CALENDAR EMBED PLACEHOLDER` comment
  and paste in your Calendly / GHL / SavvyCal embed snippet.
- **Adding pages:** copy any page (e.g., `about.html`) as your template. The shared
  header and footer markup is duplicated in each file because there's no build step —
  if you change the nav links, change them in all pages (find-and-replace in your editor).

---

## Questions about this codebase

There's no live support channel for the repo. If you want a developer to extend it,
hand them this README — it explains everything they need to know.
