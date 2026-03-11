# Images

Place your photos here.

## Naming Convention

| File | Used In | Recommended Size |
|------|---------|-----------------|
| `foto-principal.jpg` | About section | 600×800px minimum |
| `event-aborto.jpg` | E-01 event card (optional) | 800×500px |
| `event-renacer.jpg` | E-02 event card (optional) | 800×500px |
| `hero-bg.jpg` | Hero background (optional) | 1920×1080px |

## How to Add Your Photo (About Section)

Open `site/index.html` and find:
```html
<!-- INSTRUCCIÓN: Reemplaza esta imagen con la tuya -->
```

Replace the `<svg>` block with:
```html
<img src="images/foto-principal.jpg" alt="Tu nombre aquí"
     style="width:100%;height:100%;object-fit:cover;object-position:center top">
```

## Tips
- Use JPG for photos (smaller file size)
- Use PNG if you need transparency
- Compress images at https://squoosh.app before uploading
