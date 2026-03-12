# site/ — Website Code (React + Vite)

React 18 · Vite 5 · TypeScript · Framer Motion 11

**Dev:** `cd site && npm run dev` → http://localhost:5173
**Build:** `npm run build` → output in `site/dist/`

---

## File Map

| Path | Contains | Edit When |
|------|----------|-----------|
| `src/data/content.ts` | All bilingual copy (ES + EN) — single source of truth | Changing any text, prices, dates |
| `src/styles/globals.css` | CSS variables, resets, utility classes, keyframes | Changing colors, spacing, animations |
| `src/context/LanguageContext.tsx` | ES/EN toggle state | Changing language logic |
| `src/components/sections/` | One file per section | Editing layout of a section |
| `src/components/ui/` | Mandala, particles, cursor, divider | Editing visual effects |
| `src/components/layout/` | Nav, Footer | Editing nav links, footer |
| `public/images/` | Drop photos here | Adding/swapping photos |

---

## Section Components

| File | Section ID | Notes |
|------|-----------|-------|
| `sections/Hero.tsx` | `#hero` | Mandala + particles + stagger entrance |
| `sections/About.tsx` | `#about` | Rotating rings, scroll-triggered |
| `sections/Services.tsx` | `#services` | 6 cards, stagger on scroll |
| `sections/Events.tsx` | `#events` | Slide-in from opposite sides |
| `sections/Contact.tsx` | `#contact` | Form CTA |

---

## Bilingual System

All text lives in `src/data/content.ts`, typed and organized by section.

**To change any text:**
1. Edit the `es` and `en` entries in `content.ts` for the relevant section
2. The `useLang()` hook and `LanguageContext` handle the rest at runtime

**To add a new service (S-07):**
1. Add entry to `content/services.md` (canonical source)
2. Add `ServiceItem` object to `services.es.items` and `services.en.items` in `content.ts`
3. The `Services.tsx` grid renders it automatically — no HTML to touch

**To add a new event:**
1. Add entry to `content/events.md` (canonical source)
2. Add `EventItem` object to `events.es.items` and `events.en.items` in `content.ts`
3. The `Events.tsx` grid renders it automatically

---

## Adding a Photo

Drop image into `public/images/`. Reference in a component as `/images/filename.jpg`.
For the About section hero image, edit `sections/About.tsx` and replace the decorative rings div.

---

## Colors — Quick Reference

All brand tokens live in `src/styles/globals.css` `:root {}`.
See `brand-vault/visual-identity.md` for the canonical hex palette.

## Form — Making it Send Real Emails

In `sections/Contact.tsx`, find `handleSubmit` and:
1. Remove `e.preventDefault()`
2. Set `action="https://formspree.io/f/YOUR_ID"` and `method="POST"` on the `<form>`

See `docs/formspree.md` for step-by-step Formspree setup.
