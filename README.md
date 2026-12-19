# Noontide Web

Official website for **[Noontide (昼汐)](https://github.com/Aaaaash/Noontide)** — featuring interactive Caffeine Half-Life (Bateman two-phase PK) and 14-Day Sleep Debt calculators rendered on a live WebGL Rothko oil-on-linen canvas.

- **English**: `https://aaaaash.github.io/noontide-web/`
- **简体中文**: `https://aaaaash.github.io/noontide-web/zh/`

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
# Default (GitHub Pages subpath /noontide-web)
npm run build

# Custom domain / Cloudflare Pages root
ASTRO_SITE=https://noontide.app ASTRO_BASE=/ npm run build
```
