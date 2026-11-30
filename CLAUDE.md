# Zitouna: project rules for Claude Code

A one-page website for Zitouna, an imaginary premium Tunisian olive oil brand. It's a practice project: the goal is a site that looks and feels exceptionally polished.

## Stack
- Next.js 16 (App Router) + React 19 + TypeScript
- Tailwind CSS v4 + shadcn/ui (Base UI, Nova preset)
- Motion (`motion/react`) for animation
- Sonner for toasts, Vaul for the mobile order drawer
- lucide-react for icons
- Windows machine, project at `C:\dev\zitouna`. Use commands that work in Windows CMD.

## Sources of truth, in order
1. **Figma frames** the user shares (or exported PNG/SVG in `/design`). If a skill's rule disagrees with Figma, Figma wins.
2. **DESIGN.md**: colours, type, spacing, radius, motion. Never invent new colours or fonts.
3. **PRODUCT.md**: brand, audience, voice, page content.

## Which skill does what
- **Impeccable** owns visual design: layout, typography, colour, hierarchy, spacing. Use `/impeccable critique`, `/impeccable audit` and `/impeccable polish` after each section (installed with `npx impeccable install`).
- **Emil Kowalski's skills** own motion and interaction: `/animate`, `/choreograph`, `/gestures`, `ask-sonner`, `/review-animations`, `/animation-performance`, `/mobile-native`, `/break-ui`.
- Don't take motion rules from Impeccable or visual rules from Emil's skills, so the two never conflict.
- At the end of each session, run `/learn-taste` to save my corrections into DESIGN.md.

## How to work
- Build one section at a time: header → hero → story → products → order drawer → newsletter → footer. Stop after each one so I can review it in the browser.
- Before writing a component, check whether shadcn/ui already has it.
- Mobile first. Every section must work at 390px wide.
- Keep components small, in `src/components/`, one per file.
- Use `next/image` for images and `next/font/google` for fonts (Cormorant Garamond, Instrument Sans).
- Placeholders like `[PRICE]` stay as they are until I give real values. Never invent prices, numbers or facts.
- Respect `prefers-reduced-motion`: fades only, no movement.

## Git
- Commit after each finished section with a short, clear message, then push to `origin main`.
- Never commit `.env` files or secrets.

## Next.js 16
@AGENTS.md

## Where the project stands (Nov 30, 2026)
Built in a claude.ai chat, now continued here in Claude Code.

**Done**
- Full one-page site in `src/`: announcement bar, header (scroll-spy, basket count, mobile menu), hero, story, olive-branch divider, oils (3 product cards), order drawer (Vaul), newsletter (Server Action in `app/actions.ts`, logs only), footer.
- Welcome screen (`components/intro.tsx`, ~4.5 s, once per session, skippable, reduced-motion safe). The hero replays its choreography when the curtain lifts.
- All 9 motion touches: drop lands + ripples, oil-stroke underline, rotating harvest seal, branch grows, drifting leaves, Tunisian star parallax, drop into basket + count pop, bottle fills on hover, sunrise behind the bottle.
- Type scale is `type-*` utilities in `globals.css` (not `text-*`, so tailwind-merge doesn't drop them). Colours are Tailwind theme tokens (`bg-olive-700`, `text-gold-700`…).
- Logo SVGs in `public/brand/`, motion SVGs in `public/motion/`, favicon `src/app/icon.svg`.
- The site does not use shadcn components (the shadcn init failed on Windows); `lib/utils.ts` has `cn()`.
- Three languages (EN/FR/AR, Arabic is RTL): all copy lives in `lib/i18n.ts`, provider in `components/language-provider.tsx`. Never hard-code visible text in components.
- Shop: prices per oil and size in `lib/oils.ts` (`PRICES`, delivery 8 TND, free from 120 TND). Basket → details → review → confirmation in `components/basket-drawer.tsx`; `placeOrder` in `app/actions.ts` recomputes totals on the server and only logs the order (TODO: save it somewhere real). Payment is cash on delivery.

**To do next**
1. Run `npm run build` and fix any type or lint errors.
2. Impeccable: `/impeccable critique`, then `/impeccable audit` and `/impeccable polish`, section by section. Keep the DESIGN.md colours and fonts.
3. Emil's skills: `/review-animations`, `/mobile-native`, `/animation-performance`, `/break-ui`.
4. Replace placeholders when the user gives them: `[N]` trees, `[EMAIL]`, real product photos.
5. Connect the newsletter to a real list (the TODO in `app/actions.ts`).
6. Deploy on Vercel.

**References**
- Figma (source of truth): https://www.figma.com/design/aUSt3Ain9hLRdjG8AnfdeO — pages Design system, Logo, Homepage, Motions. Free Starter plan: very few MCP reads per month, so prefer DESIGN.md and exported screenshots.
- GitHub: https://github.com/ACHREFGHO/Zitouna
