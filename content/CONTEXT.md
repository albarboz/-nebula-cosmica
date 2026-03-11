# content/ — Site Copy

All bilingual (ES/EN) text for every section of the website.
Edit text here first, then paste into `site/index.html`.

---

## What Lives Here

| File | Section | Load When |
|------|---------|-----------|
| `hero.md` | Hero section | Updating headline or tagline |
| `about.md` | About section | Updating bio or quote |
| `services.md` | Services grid | Adding/editing any service |
| `events.md` | Events section | Adding/editing any event |

---

## How to Use

1. Edit the copy in the `.md` file
2. Open `site/index.html`
3. Find the matching `data-lang="key"` attribute
4. Update the JS object in `site/js/main.js` under `LANG.es` and `LANG.en`

### Example
```
content/hero.md defines:  heroSub (ES) + heroSub (EN)
main.js LANG.es.heroSub = "Un espacio sagrado..."
main.js LANG.en.heroSub = "A sacred healing sanctuary..."
index.html: <p data-lang="heroSub">
```

---

## Writing Rules

- Always write Spanish version first
- Load `brand-vault/voice-and-tone.md` before writing anything
- Keep service descriptions under 40 words
- Event details must include: date, time, location, price, what's included
