# Nebula Cósmica — Quick Reference

**Read this first.** It maps the workspace so you know where to go for any task.

For deep context on any workspace, read its `CONTEXT.md`. This file is just the map.

---

## Folder Structure

```
nebula-cosmica/
├── CLAUDE.md                   ← You are here (quick reference, always loaded)
├── CONTEXT.md                  ← Task routing table
├── README.md                   ← Project overview for humans + GitHub
│
├── brand-vault/                ← Brand identity, voice, colors (READ-ONLY)
│   ├── CONTEXT.md
│   ├── identity.md             ← Who she is, what she does, mission
│   ├── voice-and-tone.md       ← Spanish/English voice rules
│   └── visual-identity.md      ← Colors, fonts, aesthetic direction
│
├── content/                    ← All site copy lives here
│   ├── CONTEXT.md
│   ├── hero.md                 ← Hero section copy (ES + EN)
│   ├── about.md                ← About section copy (ES + EN)
│   ├── services.md             ← All 6 service descriptions (ES + EN)
│   └── events.md               ← Ceremony + retreat details (ES + EN)
│
├── site/                       ← The actual website code
│   ├── CONTEXT.md
│   ├── index.html              ← Main HTML
│   ├── css/
│   │   └── style.css           ← All styles
│   ├── js/
│   │   └── main.js             ← Animations, language toggle, form
│   └── images/                 ← Drop photos here
│       └── README.md           ← Image naming guide
│
└── docs/                       ← Developer reference (never loaded by AI agents)
    ├── setup.md                ← How to run locally + deploy
    ├── customization.md        ← How to update content, colors, services
    └── formspree.md            ← How to connect the contact form
```

---

## Quick Navigation

**Want to...?** → **Read this:**

- **Update text/copy** → `content/CONTEXT.md`
- **Change colors or fonts** → `brand-vault/visual-identity.md`
- **Edit the website code** → `site/CONTEXT.md`
- **Add a new event** → `content/events.md` + `site/index.html`
- **Update her bio** → `content/about.md`
- **Understand her brand voice** → `brand-vault/voice-and-tone.md`
- **Deploy the site** → `docs/setup.md`
- **Connect the contact form** → `docs/formspree.md`

---

## The Workflow

```
brand-vault (identity + voice) → content (copy) → site (code)
    ↓
docs (deploy + maintain)
```

---

## ID Systems

- **Language:** `ES` (Spanish, primary) · `EN` (English, secondary)
- **Sections:** `hero` · `about` · `services` · `events` · `contact` · `footer`
- **Services:** `S-01` to `S-06`
- **Events:** `E-01` (Aborto Ceremony) · `E-02` (Renacer Cuántico)
- **Colors:** defined as CSS variables in `site/css/style.css` `:root {}`

---

## File Placement Rules

| File type | Lives in |
|-----------|----------|
| All copy / text | `content/[section].md` |
| Brand rules | `brand-vault/` (READ-ONLY) |
| HTML / CSS / JS | `site/` |
| Photos | `site/images/` |
| Guides for humans | `docs/` |

---

## Contact Info (Canonical)

> **Single source of truth — update here, then update `site/index.html`**

- **Phone / WhatsApp:** 425-343-9538
- **TikTok:** @nebulacosmica0
- **Location:** Monroe, Washington 98272
- **Languages:** Spanish (primary) · English (secondary)

---

## Token Management

- Editing copy? → Load `brand-vault/voice-and-tone.md` + `content/[section].md`
- Editing styles? → Load `brand-vault/visual-identity.md` + `site/css/style.css`
- Adding a service? → Load `content/services.md` + `site/CONTEXT.md`
- Full site rebuild? → Load `brand-vault/` + `content/` + `site/CONTEXT.md`

Each workspace is siloed. Don't load everything at once.
