# PWA Icons

To complete the PWA setup, you need to create two icon files:

1. **pwa-192x192.png** - 192x192 pixels
2. **pwa-512x512.png** - 512x512 pixels

## Creating Icons

You can create these icons using:

1. **Online Tools:**
   - [PWA Asset Generator](https://github.com/onderceylan/pwa-asset-generator)
   - [RealFaviconGenerator](https://realfavicongenerator.net/)
   - [Favicon.io](https://favicon.io/)

2. **Design Tools:**
   - Figma
   - Adobe Illustrator
   - Canva
   - Any image editor

## Icon Requirements

- **Format**: PNG
- **Sizes**: 192x192 and 512x512 pixels
- **Design**: Should represent AssistLink (care, support, accessibility)
- **Colors**: Use the brand colors (#2563EB primary, #059669 secondary)
- **Style**: Simple, recognizable, works at small sizes

## Quick Start

If you want to test the app without custom icons, you can:

1. Create simple colored squares as placeholders
2. Use the AssistLink logo if you have one
3. The app will work without these icons, but they improve the PWA experience

## Placement

Place the icon files in the `public/` directory:
- `public/pwa-192x192.png`
- `public/pwa-512x512.png`

The manifest.json is already configured to use these files.







