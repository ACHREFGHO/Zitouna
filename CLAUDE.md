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
- **Impeccable** owns visual design: layout, typography, colour, hierarchy, spacing. Use `/audit` and `/polish` after each section.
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
