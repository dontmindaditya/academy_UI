# ScholarOak Academy — Image Sources & Licensing

This file documents the source, licensing, attribution, and processing details for every visual asset in `public/icons/` and `public/images/`.

All assets are stored locally in `public/` with no external image URLs or hotlinking.

---

## Summary

- **Total assets created:** 26
- **Downloaded & optimized (Unsplash License):** 4
- **Original AI-generated editorial photography:** 12
- **Original programmatic SVG / raster branding, icons, certificate & placeholders:** 10
- **Total size:** 1,549.5 KB (1.51 MB)
- **Color space:** sRGB (metadata / EXIF stripped on all WebP/PNG raster outputs)

---

## 1. Downloaded Photography (Unsplash License)

All downloaded photos are licensed under the [Unsplash License](https://unsplash.com/license), which permits free commercial and non-commercial use without required attribution.

| Local filename | Original source URL | Photographer / creator | License | Attribution required | Commercial use | Modifications performed |
| --- | --- | --- | --- | --- | --- | --- |
| `public/images/courses/course-03.webp` | https://images.unsplash.com/photo-1556761175-b413da4baf72 | Austin Distel (Unsplash) | [Unsplash License](https://unsplash.com/license) | No (appreciated) | Yes | Cropped/resized (`cover`, centre) to 1280×720, converted to sRGB WebP (q=82), stripped EXIF metadata |
| `public/images/courses/course-06.webp` | https://images.unsplash.com/photo-1587355760421-b9de3226a046 | UX Indonesia (Unsplash) | [Unsplash License](https://unsplash.com/license) | No (appreciated) | Yes | Cropped/resized (`cover`, centre) to 1280×720, converted to sRGB WebP (q=82), stripped EXIF metadata |
| `public/images/placeholders/course.webp` | https://images.unsplash.com/photo-1488998427799-e3362cec87c3 | Unsplash contributor (photo ID `photo-1488998427799-e3362cec87c3`) | [Unsplash License](https://unsplash.com/license) | No (appreciated) | Yes | Cropped/resized (`cover`, centre) to 1280×720, converted to sRGB WebP (q=82), stripped EXIF metadata |
| `public/images/placeholders/video.webp` | https://images.unsplash.com/photo-1752223638233-4c9545333f89 | Unsplash contributor (photo ID `photo-1752223638233-4c9545333f89`) | [Unsplash License](https://unsplash.com/license) | No (appreciated) | Yes | Cropped/resized (`cover`, bottom) to 1280×720, converted to sRGB WebP (q=82), stripped EXIF metadata |

> **Manual review notes:**
> - `public/images/courses/course-06.webp` contains a small orange business card stack on the desk reading "UX INDONESIA" (the photographer's studio) and printed sticky notes from a design sprint.
> - `public/images/courses/course-03.webp` shows two small beverage cans on the far left edge of the table.
> - `public/images/placeholders/course.webp` and `public/images/placeholders/video.webp` show generic unbranded laptops/notebooks; verify the photographer display names on the Unsplash photo pages if you wish to include optional credit.

---

## 2. Original AI-Generated Editorial Photography

Generated via the built-in `image-generator` subagent (Nano Banana), then resized/cropped to exact target dimensions, converted to sRGB WebP, and stripped of metadata using `sharp`.

| Local filename | Generation method | Dimensions | Size | Commercial use | Modifications performed |
| --- | --- | --- | --- | --- | --- |
| `public/images/academy/hero.webp` | Original AI-generated (Nano Banana) | 1600×1200 | 143.7 KB | Yes (original asset) | Resized (`cover`, centre) to 1600×1200, sRGB WebP (q=82), stripped metadata |
| `public/images/academy/about.webp` | Original AI-generated (Nano Banana) | 1200×900 | 102.7 KB | Yes (original asset) | Resized (`cover`, centre) to 1200×900, sRGB WebP (q=82), stripped metadata |
| `public/images/academy/featured-course.webp` | Original AI-generated (Nano Banana) | 1280×720 | 54.3 KB | Yes (original asset) | Resized (`cover`, centre) to 1280×720, sRGB WebP (q=82), stripped metadata |
| `public/images/academy/certificate.webp` | Original AI-generated (Nano Banana) | 1200×900 | 55.2 KB | Yes (original asset) | Resized (`cover`, attention) to 1200×900, sRGB WebP (q=82), stripped metadata |
| `public/images/academy/cta.webp` | Original AI-generated (Nano Banana) | 1600×800 | 144.7 KB | Yes (original asset) | Generated at 16:9 (tool max) and cropped (`cover`, centre) to 2:1 (1600×800), sRGB WebP (q=82), stripped metadata |
| `public/images/auth/auth-cover.webp` | Original AI-generated (Nano Banana) | 1200×1600 | 140.4 KB | Yes (original asset) | Resized (`cover`, centre) to 1200×1600, sRGB WebP (q=82), stripped metadata |
| `public/images/courses/course-01.webp` | Original AI-generated (Nano Banana) | 1280×720 | 70.2 KB | Yes (original asset) | Resized (`cover`, centre) to 1280×720, sRGB WebP (q=82), stripped metadata |
| `public/images/courses/course-02.webp` | Original AI-generated (Nano Banana) | 1280×720 | 75.4 KB | Yes (original asset) | Resized (`cover`, centre) to 1280×720, sRGB WebP (q=82), stripped metadata |
| `public/images/courses/course-04.webp` | Original AI-generated (Nano Banana) | 1280×720 | 67.7 KB | Yes (original asset) | Resized (`cover`, centre) to 1280×720, sRGB WebP (q=82), stripped metadata |
| `public/images/courses/course-05.webp` | Original AI-generated (Nano Banana) | 1280×720 | 68.4 KB | Yes (original asset) | Resized (`cover`, centre) to 1280×720, sRGB WebP (q=82), stripped metadata |
| `public/images/courses/default-cover.webp` | Original AI-generated (Nano Banana) | 1280×720 | 53.0 KB | Yes (original asset) | Resized (`cover`, centre) to 1280×720, sRGB WebP (q=82), stripped metadata |
| `public/images/placeholders/academy.webp` | Original AI-generated (Nano Banana) | 1200×900 | 115.9 KB | Yes (original asset) | Resized (`cover`, centre) to 1200×900, sRGB WebP (q=65 to meet 120 KB budget), stripped metadata |

---

## 3. Original Vector & Programmatically Rendered Assets

Created from scratch using original geometric SVG paths representing an oak crown emerging from an open book, rendered deterministically via `sharp` (and Pillow for multi-resolution `.ico`).

- Zero external references, zero embedded scripts, zero external fonts in `icon.svg`.
- Preserved alpha transparency on `logo.png`, `logo-white.png`, and `logo-icon.png`.

| Local filename | Generation method | Dimensions | Size | Commercial use |
| --- | --- | --- | --- | --- |
| `public/icons/icon.svg` | Original clean SVG vector | 64×64 viewBox | 1.2 KB | Yes (original asset) |
| `public/icons/favicon.ico` | Rendered from `icon.svg` via `sharp` + Pillow ICO (16, 32, 48 px) | 16/32/48 multi-res | 2.6 KB | Yes (original asset) |
| `public/icons/apple-touch-icon.png` | Rendered from `icon.svg` via `sharp` (solid `#347675` background, white mark) | 180×180 | 2.8 KB | Yes (original asset) |
| `public/images/branding/logo.png` | Original SVG rendered via `sharp` (transparent bg) | 600×160 | 9.7 KB | Yes (original asset) |
| `public/images/branding/logo-white.png` | Original SVG rendered via `sharp` (transparent bg, white variant) | 600×160 | 7.3 KB | Yes (original asset) |
| `public/images/branding/logo-icon.png` | Original SVG rendered via `sharp` (transparent bg, mark only) | 512×512 | 12.2 KB | Yes (original asset) |
| `public/images/branding/og-image.webp` | Composited via `sharp` from `logo.png`, `hero.webp`, and original SVG layout | 1200×630 | 59.7 KB | Yes (original asset) |
| `public/images/certificates/certificate-preview.webp` | Original SVG mockup rendered via `sharp` (marked SAMPLE, no real seal/code) | 1600×1131 | 50.5 KB | Yes (original asset) |
| `public/images/placeholders/avatar.webp` | Original SVG silhouette rendered via `sharp` | 512×512 | 3.6 KB | Yes (original asset) |
| `public/images/placeholders/document.webp` | Original SVG document mockup rendered via `sharp` | 900×1200 | 5.7 KB | Yes (original asset) |
