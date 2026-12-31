# UI Redesign Brief

Working notes for the site-wide UI refresh. The visual designs live in Figma; this file records the audit, the agreed constraints and the design direction so work can resume in a new session.

Figma file: https://www.figma.com/design/t9gHflMrU3hU2I7Yo9m5s7 ("GreenlandZone — UI Redesign", pages: Style Guide & Components, Page Designs, Assets — currently empty)

## Constraints (from the owner)

- Keep every piece of existing copy verbatim. No shortening or rewording.
- Keep the current color scheme.
- Cover every page down to small interactions (product cards, detail modal, FAQ, team photos).
- Review designs in Figma before any frontend changes.

## Pages in scope

Linked from the nav: Home `/`, About `/about`, Team `/team`, Contact `/contact`, Products `/products`, Mechanization `/products/mechanization`, Cow Comfort `/products/cowcomfort`, Feed Additives `/products/feed`, Footprint `/footprint`.

The seven older routes (`/products/dairy`, `/parts`, `/forage`, `/milking`, `/hygiene`, `/teat`, `/monitoring`) are not linked anywhere; their content already lives on the three consolidated product pages.

Content inventory: 12 Mechanization products, 20 Cow Comfort products, 18 Feed Additive products, 15 team gallery items, 4 footprint regions, 3 FAQs, 2 leadership messages.

## Existing palette (kept)

| Token | Hex | Use today |
|---|---|---|
| green/600 | `#16A34A` | Primary brand green (most used color) |
| green/700 / 800 | `#15803D` / `#166534` | Hover, pressed |
| green/500 / 400 | `#22C55E` / `#4ADE80` | Accents, stats on dark |
| green/100 | `#DCFCE7` | Chips, tints |
| slate/800 / 700 / 600 | `#213543` / `#2A4555` / `#355364` | Dark heroes, modal close bar |
| forest/800 | `#1C2B1E` | Footer, dark green heroes |
| cream | `#F7F4EF` | Warm section backgrounds |
| surface | `#F8FAFC` | Cool section backgrounds |
| ink / 600 / 500 | `#1A1A1A` / `#4B5563` / `#6B7280` | Text |

Off-palette colors to remove: blue/orange gradient orbs (Home "Our Approach"), teal and purple region colors (Footprint).

## Audit: inconsistencies and bugs found

1. **Three type systems.** Home, Contact and Footer use Cormorant Garamond + DM Sans; About, Team, Products and Footprint use Inter; the global `index.css` is still the Vite default. Proposal: Cormorant Garamond for display headings, DM Sans for everything else; drop Inter.
2. **Three different hero treatments.** Home uses a photo, Products/Team/Footprint use slate gradients, and the product pages use dark green. Proposal: one hero pattern with a photo plus a dark overlay, an eyebrow chip, headline and stats.
3. **Product detail modal.** The image sits on white inside a fixed-height column, leaving a large empty block. Long feature lists are cut off behind the full-width "CLOSE" bar. The navbar shows through above the overlay. There is no call to action.
4. **No category filtering** on product pages, despite 12–20 products and 6–14 categories each.
5. **Emoji icons** on Home "Our Solutions" (🔧 🌾 🐄) and Contact info cards; the rest of the site uses lucide icons.
6. **Team page: two broken images.** `src/assets/gc1.png` and `gc2.png` are HEIC files with a `.png` extension, which browsers cannot display ("Annual Sales Training 2026", "Annual Awards & Recognition Ceremony"). Re-export them as JPEG.
7. **Contact map renders blank** in the captured screenshot.
8. **Leadership page has no navbar contrast.** Nav links are invisible on the dark header.
9. **The nav has no primary CTA.** Comparable B2B equipment sites put "Request a quote" or "Contact a rep" in the header.

## Design direction

- **Navigation:** sticky, with a solid white state once scrolled and a green "Get a Quote" button. Product categories appear as a dropdown under Products.
- **Product listing:** category filter chips with counts, then a 3-column card grid. Images use a 4:3 crop on a neutral background so cut-out product shots sit cleanly. Each card shows the category and tag, the name, `shortDesc`, the first three features and a "View details" link. Cards lift on hover.
- **Product detail:** a large right-side drawer, or a centered modal capped at 90vh. The image panel sits on a cream background. The header shows a sticky title with an × close button. Body text is `fullDesc`. Features appear in a two-column check list, with every feature visible through internal scrolling. The footer holds two CTAs: "Enquire about this product" (pre-fills the contact form) and WhatsApp.
- **Trust elements:** reuse the existing stats as one stat-strip component. Partner and brand logos, if available, would be a good addition.
- **Contact:** the existing split layout stays as the pattern. Use icon tiles in place of emoji, a working map embed and a WhatsApp button.
- **Footer:** keep the current structure. Raise the low-contrast text (the copyright line and tagline) to meet WCAG AA.

## Status

- Done: audit, screenshots of every page, verbatim text extraction, compressed images (121 MB → 4.7 MB), Figma file created.
- Blocked: image uploads to Figma failed because the session network blocked `mcp.figma.com`. A personal environment named `greenlandzone` now allows that host (plus delaval.com, lely.com, gea.com and alltech.com for competitor research). Start the next session on that environment, with the Figma connector connected.
- Next: build the style guide and components in Figma, then the nine page designs, then review with the owner.

## Figma progress (2026-11-26)

**Status: complete for review.** File: https://www.figma.com/design/t9gHflMrU3hU2I7Yo9m5s7

**Style Guide & Components page:**
- 01 Foundations:
  - 18 color variables, plus spacing and radius variables.
  - 18 text styles in Cormorant Garamond and DM Sans.
  - 4 elevation styles.
- 02 Icons: 31 lucide icons plus the cow glyph.
- 03 Components, 25 in total:
  - Button, Eyebrow, Filter chip, Stat, Stat strip, Form field (4 states × input/textarea).
  - Section header, Feature card, Product card (default/hover), FAQ item (open/closed), Contact info card.
  - Team gallery tile (default/hover), Leadership card, Timeline item, Location pin, Footprint region card, Category card.
  - Nav link, Nav (transparent/solid), Products dropdown, Footer.
  - Page hero, Feature item, Product detail modal.

**Page Designs page.** One Section per page, each with a 1440px design and a "what changed" notes card:
1. Home
2. About Us
3. Our Team, plus the gallery lightbox open state
4. Contact Us, plus form states
5. Products, plus the nav dropdown open state
6. Mechanization, plus the product modal open state
7. Cow Comfort & Udder Health, plus the modal state
8. Feed Additives, plus the modal state with brochure
9. Geographic Footprint

**Assets page.** 68 compressed photos in a labelled grid, plus placeholders for the gc1/gc2 HEIC files.

**QA:**
- No text overflows its clipping container.
- Only Cormorant Garamond and DM Sans are used.
- All page copy was checked against the JSX. Strings that are not in the JSX are only the new UI labels listed below and design annotations.

**Rendering note.** Translucent colours (white at 6–85%) are stored as raw paints, not variable bindings. Bound paints with opacity rendered as solid in Figma.

**Owner decisions (2026-11-26):**
- New labels approved: "Get a Quote", "Enquire about this product", "WhatsApp", "All", "View", and the slide/lightbox counters.
- "Geographic Footprint" added to the footer Quick Links (links to `/footprint`).
- "cSenseTM"/"eSenseTM" corrected to "cSense™"/"eSense™". Apply the same fix in `src/pages/CowComfort.jsx` when implementing.
- No enquiry-type selector on the contact form for now.
- The owner will re-export `gc1`/`gc2` as JPEG. Placeholders stay until then.

**Competitor research.** Lely and GEA were readable. DeLaval and Alltech pages render client-side and returned no content.
- Header "Contact" plus "Get a quote" CTA, and the "Find Dealer" CTA repeated after each feature block: https://www.gea.com/en/dairy-farming/, https://www.gea.com/en/products/milking-farming-barn/milking-solutions/automatic-milking/dairyrobot-r9500/
- Hero with one primary and one secondary CTA, icon + heading + short-text benefit blocks, and a brochure list with per-item Download buttons: https://www.lely.com/, https://www.lely.com/solutions/milking/
- Inquiry-type selector on the contact form: https://www.gea.com/en/contact/
- Dealer and location counts as trust signals: https://www.lely.com/about-lely/contact/

**Next.** Owner review in Figma, then implement in React. Node IDs are in `docs/figma/build-notes.md`.

## Implementation (branch `claude/ui-redesign-implementation`)

The Figma designs are coded on this branch, which has not been deployed. The owner verifies locally first with `npm install && npm run dev`.

**New files:**
- `src/styles/glz.css`: design tokens and every component, all classes prefixed `glz-`.
- `src/components/glz/`: shared React components (`ui.jsx`, `ProductRange.jsx`, `icons.jsx`, `useDialog.js`).
- `src/config/site.js`: the WhatsApp number and tel-link helper.

**Rewritten:**
- Nav and Footer.
- Home, About, Our Team, Contact, Products, Footprint.
- Mechanization, Cow Comfort and Feed Additives now render through one shared `ProductRangePage`. Their data arrays are unchanged, apart from the cSense™/eSense™ fix.

**Removed:** 10 stylesheets that are no longer imported. The legacy `/products/dairy|parts|forage|milking|hygiene|teat|monitoring` routes keep their own CSS.

**New since the Figma review:**
- 1920px JPEG copies of the 3–8 MB hero PNGs, in `src/assets/web/`.
- Google Fonts are now loaded in `index.html`. Before this, nothing loaded Cormorant Garamond or DM Sans except a CSS `@import` in `home.css`.
- The contact form pre-fills Subject from `?subject=` when a visitor clicks "Enquire about this product".

**Still open:**
- See "Needs the owner" below; the other items from this list were closed in the audit round.

## Click-through audit round

Every control was clicked at 1440, 1024, 768 and 390 px. Website wording was not changed.

**Fixed**
- The page itself now scrolls (not `body`), so the header turns solid on scroll and page changes open at the top at once.
- Product pop-ups, gallery and mobile menu share `useDialog`: Escape, focus kept inside and returned, no sideways jump.
- The open product is in the address (`?product=4`), so Back works and a product can be shared.
- Home and Contact share one form (`EnquiryForm`) and one EmailJS config (`src/config/email.js`).
- Web-sized images in `src/assets/web`; the originals are kept.
- Old product addresses redirect to the three ranges; unknown addresses show a 404 page.

**Look**
- Squarer corners, no pill buttons, one 4:3 photo area on every product card, tighter spacing, stronger text contrast, self-hosted fonts.

**Header (owner's choice, option B)**
- Floating see-through bar with blur. It reads `data-navbar-theme` on the section behind it: white text on `dark`, dark text on `light`. New sections need that attribute.
- Products opens a photo menu; phones get the same glass as a drop-down panel.

**Poultry range**
- `/products/poultry`: seven products, text copied from the owner's write-up. Details windows can now show titled sections (`details`, `usage`, `note`).
- Globafix Plus and Z-TOX use the bag photos from the Feed Additives page. CoccoShield, Enra, Linco and Tributyrin use 3D bag mockups (`bag-glz-*.webp`) made for the site from the brochures' wording and logos. Replace them if the printed bags look different. GutGuard Double uses the picture the owner sent; the wrong contact lines on its label are blurred, and its dose is not on the site because the write-up does not give one. The first bag pictures sent on 31 December had wrong strengths and were not used.

**Page transitions**
- `usePageTransition.js` cross-fades pages with the browser's View Transitions, loads the next banner photo when a link is pointed at, and restores the scroll position on Back. A new page with a banner needs a line in its `HEROES` list.
- Visitors who ask for reduced motion get no animation.
- On the dev server the tab title can lag after a page change (react-helmet-async, dev only). The production build is correct.

**Privacy policy**
- `/privacy`, linked from the footer. It lists what the site really collects and which services it uses. Update it, and its date, whenever a form field, tracking tool or outside service changes.

**Sales representative finder (Contact page)**
- `RepFinder.jsx`: type a district or town, see who covers it. People go in `src/config/reps.js`; districts and town names are in `src/config/districts.js`. An uncovered district shows the hotline. The section stays hidden while that list is empty.

**Chat assistant (Gilzy)**
- The name is `ASSISTANT_NAME` in `src/config/site.js`; its picture is the logo leaf, `src/assets/web/leaf.webp`.
- `ChatAssistant.jsx` (window), `functions/api/chat.js` (server), `server/assistant.js` (rules, knowledge, answer check). Open model Gemma 4 on Cloudflare Workers AI, free up to a daily allowance.
- It knows only the website: `scripts/build-knowledge.mjs` collects product text and FAQs into `server/knowledge.json` on every build, plus the people in `reps.js`.
- An answer with an amount that is not on the website for that product, a price, or an unknown phone number is not shown; the visitor gets the hotline instead.
- Setup: Cloudflare Pages project > Settings > Bindings > Workers AI, variable name `AI`. Preview and Production have separate settings, so add it to both, then redeploy: existing builds do not pick it up. `/api/chat` shows `{"ready":true}` when it works. Until then the button stays hidden, also on `npm run dev`.

**Needs the owner**
- Google Analytics is set up in `src/config/analytics.js`. Check it in Realtime after the first deploy.
- Logo: the GLZ mark (`src/assets/logo.webp`), without its "From Grass To Glass" line, in the header and footer. The tab icon is its leaf.
- Confirmed by the owner: legal name Green Land Zone PVT LTD, operating since 2016, 25+ districts in total, WhatsApp 0303 8847336, landline 042-36448267. Twitter icon removed at the owner's request.
- Own photos for Digital Milk Meter, Peracetic Acid and Bucket Milking System.
