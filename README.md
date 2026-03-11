# Nebula Cósmica — Sitio Web / Website

> Spiritual healing, ceremonies & retreats · Monroe, WA · Bilingual ES/EN

---

## What This Is

Website for Nebula Cósmica — a spiritual healing practice offering sacred ceremonies, energy healing, and immersive retreats in Monroe, Washington.

**Live contact:** 425-343-9538 · [@nebulacosmica0](https://tiktok.com/@nebulacosmica0)

---

## Project Structure

This project follows the **Interpreted Context Methodology** — a routing architecture for AI agents where each workspace contains exactly the context needed for its task, and nothing else.

```
nebula-cosmica/
├── CLAUDE.md          ← AI agent quick reference (always loaded)
├── CONTEXT.md         ← Task routing table
├── README.md          ← You are here
│
├── brand-vault/       ← Brand identity & voice (READ-ONLY)
├── content/           ← All bilingual copy (ES/EN)
├── site/              ← Website code (HTML/CSS/JS)
└── docs/              ← Setup & customization guides
```

→ See [SYSTEM-ARCHITECTURE.md](docs/architecture.md) for a deep dive on the routing system.

---

## Quick Start (VSCode)

**Prerequisites:** [VSCode](https://code.visualstudio.com) + [Live Server extension](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer)

```bash
# 1. Clone the repo
git clone https://github.com/YOUR-USERNAME/nebula-cosmica.git

# 2. Open in VSCode
code nebula-cosmica

# 3. Right-click index.html → "Open with Live Server"
```

The site opens at `http://127.0.0.1:5500`

---

## Customization

| What to change | Where |
|----------------|-------|
| Text / copy | `content/[section].md` |
| Colors & fonts | `brand-vault/visual-identity.md` → `site/css/style.css` |
| Services | `content/services.md` → `site/index.html` |
| Events | `content/events.md` → `site/index.html` |
| Photos | `site/images/` |
| Contact form | `docs/formspree.md` |

---

## Deploy to the Web (Free)

**Option A — Netlify (recommended, drag & drop)**
1. Go to [netlify.com](https://netlify.com)
2. Drag the `site/` folder onto the deploy zone
3. Done — you get a free URL instantly

**Option B — GitHub Pages**
1. Push this repo to GitHub
2. Settings → Pages → Source: `main` branch → `/site` folder
3. Free URL: `https://your-username.github.io/nebula-cosmica`

---

## Services Offered

| ID | Service | Price |
|----|---------|-------|
| S-01 | Ceremonia de Sanación de Aborto | $53 |
| S-02 | Renacer Cuántico (Retreat) | $333 early bird / $433 regular |
| S-03 | Sanación Energética / Reiki | By consultation |
| S-04 | Meditación y Canto Sanador | By consultation |
| S-05 | Alineación de Chakras | By consultation |
| S-06 | Orientación del Alma | By consultation |

---

## Tech Stack

- Pure HTML / CSS / JavaScript — no framework, no build step
- Google Fonts: Cormorant Garamond · Cinzel · Raleway
- Canvas API for animated sacred geometry mandala
- CSS custom properties for theming
- IntersectionObserver for scroll reveals

---

*Built with the [Interpreted Context Methodology](https://github.com/RinDig/Interpreted-Context-Methdology)*
