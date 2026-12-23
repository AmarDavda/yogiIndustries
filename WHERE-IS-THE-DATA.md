# Yogi Industries website: where is the data? (what to change)

Everything you see on the website comes from JSON files and image files.
You never need to touch the Angular code to change content.

After editing: run `npm start` to check, then `ng deploy` (or your usual deploy) to publish.

---
## 1. `public/data/site.json`: business details, menus, messages
| Field | What it controls | Status |
|---|---|---|
| `name`, `since` | Company name, "years of experience" (computed from `since`) | real |
| `phone`, `phoneHref`, `whatsapp` | Navbar number, call links, all WhatsApp links | real (your number) |
| `address`, `mapQuery` | Footer + Contact address, Google map | real (Jasdan, Gujarat) |
| `email` | Footer, Contact page, mail buttons | **PLACEHOLDER** (`yogiindustries@gmail.com`): put your real email |
| `social` | Facebook / Instagram / YouTube icons in footer | **PLACEHOLDER** (generic links): put your page URLs |
| `logo`, `mark`, `aboutBriefImage`, `aboutGallery` | Image paths (files in `public/assets/images/`) | your logo is real |
| `nav`, `footerLinks` | Menu items | keep |
| `commitments`, `stats`, `aboutPoints`, `productBadges`, `policySections`, `contactQuick` | Home/About/Product/Policy/Contact blocks (they point to text keys in the language files) | keep |
| `heroIntervalMs` | Hero slider speed | adjust |
| `messages` | Predefined WhatsApp / mail message templates (always English) | adjust wording |

## 2. `public/data/catalog.json`: categories and products
| Field | Meaning | Status |
|---|---|---|
| `categories[]` (`id`, `image`) | Category cards | edit/add |
| `products[].price`, `mrp` | Selling price and crossed-out price (discount % is automatic) | **SAMPLE PRICES**: set real ones |
| `products[].hero` | `true` = shows in the home hero slider | choose |
| `products[].images` | 2-4 image paths | replace photos |
| `products[].specs`, `features` | Specification table / feature list | **SAMPLE SPECS**: verify |

Product names and descriptions are NOT here; they are in the language files (`p1.name`, `p1.short`, `p1.desc`, ...).

## 3. `public/data/i18n/*.json`: ALL visible text, 8 languages
`en` (default), `gu`, `hi`, `ml`, `te`, `ta`, `bn`, `as`.
Every file has the same keys. Edit `en.json` first, then the others.
**Translations are AI-written; have a native speaker review them.**
Useful keys: `p<id>.name/short/desc` (products), `cat.<id>.name/desc`, `faq.q1/a1...`, `pol.h1/t1...` (policy), `about.s1..s3`, `foot.*`, `hero.*`.

## 4. `public/assets/images/` (and `public/favicon.png`)
Logos (`logo1.png`, `logo2.png`), product photos (`sev*.png`), disc pictures (`disc1.svg`, `disc2.svg`: these are illustrations, replace with real photos). Keep the same file name, or change the path in the JSON.

## 5. Theme / design (new look): `src/styles.css`
The top `:root { ... }` block holds every colour, font, radius and shadow.
- Teal colours: `--lagoon-*`; saffron accent: `--saffron-*`; WhatsApp green: `--wa`.
- Fonts: Bricolage Grotesque (headings) + Public Sans (body), loaded in `src/index.html`.
- The saffron striped "awning" edge is the `.awning` class (hero bottom, page headers, footer top).
- Component-specific styles are next to each component (`src/app/pages/*`, `src/app/shared/*`).

## Not in JSON on purpose
Cart is stored in the visitor's browser (localStorage key `yogi_cart_v1`).
The contact form opens the visitor's mail app / WhatsApp with a prefilled message (no server).
