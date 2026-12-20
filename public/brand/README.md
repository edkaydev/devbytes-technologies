# OneShift Agency logo assets

This package contains web-ready exports derived from the supplied OneShift Agency raster reference sheet. The uploaded reference is the single source of truth. No logo design, symbol, colour system, proportion, or wordmark was invented.

## File inventory

- `svg/`: traced SVG exports for full-colour, light, dark, wordmark, and monogram use.
- `png/`: 1024px and 2048px logo exports, including transparent versions.
- `favicon/`: multi-size ICO, SVG, browser icons, Apple touch icon, Android icons, and maskable icon.
- `social/`: 1200×630 OG and Twitter/X images.
- `web/site.webmanifest`: site manifest with matching icon paths.

## Colour values

- Dark background: `#09090B`
- Light/paper: `#F5F4F2`
- Orange accent: `#FF6B35`

## Usage

Use the light logo on dark backgrounds. Use the dark logo on light or paper backgrounds. Use the full-colour logo where both the orange mark and dark wordmark are visible on a light background. Use the transparent PNGs when the page background is supplied by the site.

For a Next.js app, copy the contents of this package into `public/brand/` or copy `favicon/` into `public/`. Reference files with root-relative URLs such as `/brand/svg/oneshift-agency-logo-light.svg`, `/brand/social/oneshift-agency-og-image-1200x630.png`, and `/site.webmanifest`.

## Recommended minimum sizes

- Full logo in header: 160px wide.
- Full logo in footer or large lockup: 240px wide.
- Monogram: 24px wide minimum for UI, 32px preferred.
- Favicon: use the supplied platform-specific files.
- Social images: keep the supplied 1200×630 dimensions.

## Clear space

Keep clear space around the full logo equal to the height of the orange mark's internal diagonal gap on each side. Do not place type, UI controls, borders, or imagery inside this area. Do not stretch, crop, recolour, rotate, add effects, or redraw the mark.

## Source and export note

The provided reference was a raster logo sheet, so the SVGs are deterministic traced exports of the cleanest supplied logo panels. They are not a claim that an original vector master was provided.
