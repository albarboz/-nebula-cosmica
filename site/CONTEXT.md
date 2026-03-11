# site/ — Website Code

The actual website. Three files: `index.html` · `css/style.css` · `js/main.js`

---

## File Map

| File | Contains | Edit When |
|------|----------|-----------|
| `index.html` | All HTML structure + inline content | Adding sections, events, services |
| `css/style.css` | All styles, CSS variables, animations | Changing colors, layout, spacing |
| `js/main.js` | Canvas animation, language toggle, form, cursor | Changing bilingual text, adding JS behavior |
| `images/` | All photos | Adding/swapping photos |

---

## Key Locations in index.html

| Section | Find by | Notes |
|---------|---------|-------|
| Hero | `id="home"` | Title, tagline, CTAs |
| About | `id="about"` | Photo + bio text |
| Services | `id="services"` | 6 `.service-card` divs |
| Events | `id="events"` | `.event-card` divs |
| Contact | `id="contact"` | Form + channel info |

---

## Bilingual System

All user-facing text uses `data-lang="key"` attributes.
The actual text values live in `js/main.js` → `LANG.es` and `LANG.en` objects.

**To change any text:**
1. Find the `data-lang="key"` in `index.html`
2. Update `LANG.es[key]` and `LANG.en[key]` in `main.js`
3. The toggle button handles the rest automatically

---

## Adding a Photo (About Section)

Find in `index.html`:
```html
<!-- INSTRUCCIÓN: Reemplaza esta imagen con la tuya -->
```
Replace the `<svg>` block with:
```html
<img src="images/foto-principal.jpg" alt="Tu nombre" style="width:100%;height:100%;object-fit:cover">
```

## Adding a New Service Card

Copy an existing `.service-card` div in the `#services` section.
Update: badge number, SVG icon, `h3` title, `p` description, price, link text.
Add the copy to `content/services.md` first.

## Adding a New Event Card

Copy an existing `.event-card` div in the `#events` section.
Required fields: tag, title, tagline, date, location, phone, price block, includes list, CTA button.
Add the event data to `content/events.md` first.

---

## CSS Variables Quick Reference

All colors are in `css/style.css` `:root {}`.
See `brand-vault/visual-identity.md` for the full palette with hex values.

## Form — Making it Send Real Emails

See `docs/formspree.md` for step-by-step instructions.
Current behavior: shows success message only (no actual email sent).
