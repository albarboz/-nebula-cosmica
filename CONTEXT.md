# Nebula Cósmica — Task Routing

**CLAUDE.md** (always loaded) has the full folder map and ID systems.
This file routes tasks to the right workspace. Read the workspace CONTEXT.md for details.

---

## Task Routing Table

| Your Task | Go Here | You'll Also Need |
|-----------|---------|-----------------|
| **Update any site text** | `content/CONTEXT.md` | `brand-vault/voice-and-tone.md` |
| **Add or edit a service** | `content/services.md` | `site/CONTEXT.md` for where to paste |
| **Add or edit an event** | `content/events.md` | `site/CONTEXT.md` for where to paste |
| **Change colors / fonts** | `brand-vault/visual-identity.md` | `site/css/style.css` |
| **Edit HTML structure** | `site/CONTEXT.md` | `content/[section].md` for copy |
| **Add a photo** | `docs/customization.md` | `site/images/` |
| **Connect the form** | `docs/formspree.md` | `site/index.html` |
| **Deploy to web** | `docs/setup.md` | — |
| **Understand her brand** | `brand-vault/CONTEXT.md` | All brand-vault files |
| **Rebuild from scratch** | Start at `brand-vault/` → `content/` → `site/` | — |

---

## Workspace Purpose

| Workspace | Purpose |
|-----------|---------|
| `brand-vault/` | Identity, voice, visual rules. **READ-ONLY.** |
| `content/` | All bilingual copy (ES + EN) for every section. |
| `site/` | HTML, CSS, JS — the actual website. |
| `docs/` | Human-readable guides for setup, deploy, customization. |

Each workspace has its own CONTEXT.md with full details.
