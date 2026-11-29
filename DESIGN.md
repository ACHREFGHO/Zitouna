# Zitouna: design

Matches the Zitouna design system made in Claude. Use these exact values.

## Colours
| Token | Hex | Use |
|---|---|---|
| cream-50 | #f7f2e7 | Page background |
| cream-200 | #ece3cf | Cards, drawer, newsletter band |
| ink | #22261a | Headlines and body text; dark footer |
| muted | #5d5f4c | Secondary text, captions |
| olive-700 | #4a5a2a | Brand colour: primary buttons, links, story band |
| leaf-300 | #a9b57d | Decoration only (olive shapes, dividers). Never text on cream |
| gold-500 | #b8892f | Large decorative fields and illustrations. Never text on cream |
| gold-700 | #7d5a1c | Gold when it must be readable text: eyebrows, prices |
| clay-600 | #9c4128 | Errors only |

Proportion: about 70% cream, 20% olive and ink, 10% gold.
All text pairs pass WCAG AA (4.5:1). Keep it that way.

## Type
- **Display:** Cormorant Garamond 500, for headlines only, never under 32px.
- **Text:** Instrument Sans 400 / 600, for everything else.

| Style | Size / line height | Notes |
|---|---|---|
| display-xl | 88px / 0.95 | Hero headline only; scale down to 56px on mobile |
| display-lg | 56px / 1 | Section titles (40px on mobile) |
| heading | 32px / 1.15 | Product names, drawer title |
| eyebrow | 12px / 16px, 600, uppercase, letter-spacing 0.16em | In gold-700 or olive-700 |
| body-lg | 18px / 28px | Hero subtitle, story text |
| body | 16px / 26px | Default |
| label | 15px / 20px, 600 | Buttons, input labels |
| caption | 13px / 20px | Sizes, notes, footer, in muted |

## Spacing
8 · 16 · 24 · 32 · 64 · 128 px.
Section padding: 128px desktop, 64px mobile. Page gutter: 64px desktop, 32px mobile. Max content width 1200px.

## Radius
- 4px: inputs, chips
- 12px: cards, images, drawer top corners
- 9999px: buttons (pills) and olive shapes

## Depth
Flat by default. One shadow, `0 12px 32px -12px rgba(34,38,26,0.25)`, only on a product card on hover and on the open drawer.

## Shapes and icons
- The olive (a pill turned on its side) is the brand's one decorative shape.
- Icons: lucide-react, 1.5px stroke, in ink or olive-700. Use few.
- No gradients, no emoji, no coloured left borders on cards.

## Motion
Calm and natural, like oil pouring. Never bouncy or flashy.
- Entrances: fade in and rise 12–16px, 400–600ms, ease-out; stagger siblings by 60–80ms.
- Hover and press: 150–200ms; buttons scale to 0.97 when pressed.
- Card hover: rise 4px and show the shadow, 300ms.
- Drawer: Vaul, slides up from the bottom, follows the finger.
- Toast: Sonner, bottom-centre, ink background with cream-50 text.
- `prefers-reduced-motion`: fades only, no movement.

## Images
Warm natural light: groves, hands, bottles on wood or stone. No stock models. Product photos sit on cream-200.
