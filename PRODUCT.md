# Zitouna: product

<!-- impeccable:product-schema 1 -->

## Platform

web

## What it is
Zitouna ("olive tree" in Tunisian Arabic) is an imaginary premium olive oil brand from the region of Sfax, Tunisia. The site is a single landing page that tells the brand's story and lets people order one of three oils.

## Who it's for
People who cook with care and pay more for quality: food lovers, gift buyers, Tunisians abroad who miss home. They're on their phone more often than on a computer.

## Product Purpose
The page has to make a visitor trust the oil enough to order a bottle, or subscribe so they hear about the next harvest. It started as a practice project, but it should be built as a future real shop: the basket, the order flow and the newsletter will have to work for real one day. Avoid shortcuts that only hold up in a demo.

## Positioning
Three claims, in this order:
1. **One family grove.** Dry-farmed Chemlali trees near Sfax, owned by one family. Some trees are older than the country. You can trace every bottle back to the grove.
2. **Six hours from tree to press.** Picked by hand in November and pressed within six hours. That speed is how we prove freshness.
3. **A taste of home.** For Tunisians abroad, Zitouna is Sfax in a bottle, to order for yourself or send as a gift.

## Operating Context
- The yearly rhythm: one harvest, in November. The newsletter sends one email when the new oil is pressed.
- Visitors browse on their phone, add oils to a basket, choose a size (250 ml / 500 ml / 1 L) in the order drawer, and sign up for the newsletter.
- Gift buyers and the diaspora may order from outside Tunisia. Prices are in TND.

## The feeling
Calm, warm, handmade. Like a good bottle on a wooden table in late-afternoon light. Never a supermarket shelf, never a tech startup.

## Voice
- Quiet confidence. Short sentences and concrete details: the month of the harvest, the hours between picking and pressing.
- First person plural: "we pick", "our groves".
- No superlatives ("the best", "amazing", "premium quality").
- Headlines can be poetic; body text is plain and factual.
- Buttons are verbs, two words at most: "Order now", "Add to basket", "Subscribe".

## Page content
1. **Header:** wordmark "Zitouna", links (Our story, The oils, Newsletter), "Order now" button.
2. **Hero:** eyebrow "HARVEST 2026 · SFAX, TUNISIA"; headline "Liquid gold from old groves"; subtitle "Picked by hand in November, pressed within six hours. Three oils from one family's trees, some of them older than the country."; buttons "Discover the oils" and "Our story"; a bottle image.
3. **Our story** (olive green band): "Four generations, one grove". Text about Chemlali olives, dry-farmed near Sfax. Three facts: 6 h from tree to press · [N] trees in the grove · 1 harvest a year.
4. **The oils:** "Three oils, one harvest". Three cards:
   - Classic (Extra virgin): green, peppery and bright. For salads, bread and everything raw.
   - Organic Reserve (Organic): from our oldest trees. Rounder, with notes of almond and artichoke.
   - Lemon & Thyme (Infused): pressed with whole lemons and wild thyme. For fish and grilled vegetables.
   - Each card shows [PRICE] TND · 500 ml and an "Add to basket" button that shows a toast.
5. **Order drawer** (mobile, Vaul): product, size (250 ml / 500 ml / 1 L), quantity, "Add to basket · [PRICE] TND".
6. **Newsletter:** "Be first for the new harvest". "One email in November when the new oil is pressed. Nothing else." Email field and "Subscribe" button, saved with a Next.js Server Action.
7. **Footer** (dark): wordmark, tagline, Instagram, Contact, [EMAIL].

## Capabilities and Constraints
- Today: the basket lives on the client only, "Add to basket" shows a toast, and the newsletter Server Action (`src/app/actions.ts`) only logs the address. Before a real launch these need a real list, plus checkout or order handling.
- Placeholders stay as they are until the user gives real values: `[PRICE]`, `[N]`, `[EMAIL]`.

## Evidence on Hand
- Logo set: `public/brand/` (horizontal, stacked, symbol, mono, on-dark). Favicon: `src/app/icon.svg`.
- Motion illustrations: `public/motion/`.
- **Not available, so never invent:** prices, number of trees, contact email, product photos, testimonials, reviews, press, awards, lab results or acidity figures. Organic certification is also not confirmed: don't add a certifier name or a badge.

## Product Principles
1. **Proof over praise.** Concrete facts (the month, the hours, the grove) do the persuading, never adjectives.
2. **Grove first.** Lead with the single-family-grove story. Freshness and "a taste of home" support it; they don't replace it.
3. **Built to sell for real.** Every flow should be able to go live with real data, without being redesigned.
4. **Phone first, worldwide.** Plan for a visitor on a phone, possibly abroad, possibly buying a gift.

## Accessibility & Inclusion
- Target: WCAG 2.2 AA. That covers contrast, full keyboard access, visible focus states and screen-reader labels.
- Respect `prefers-reduced-motion`: fades only, no movement.
- Leave room for right-to-left Arabic later.

## Languages
English first. French and Arabic later, so leave room for right-to-left text.
