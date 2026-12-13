# ROYAL CUT — Project Notes (read this first)

Single source of truth for the barber website. Update this file whenever something changes,
so future work only needs to read this file + the specific file being edited.

## Brand
- Name: **ROYAL CUT** (barber shop)
- Mood: premium, vintage barber, gold on charcoal + cream
- Logo: straight-razor "R" — `assets/logo.png` (transparent, cream colored, cut from original `logo.png`)

## Design tokens (defined in `css/style.css` `:root`)
| Token | Value | Use |
|---|---|---|
| `--ink` | #0f0e0c | page background (charcoal) |
| `--ink-2` | #1a1814 | raised surfaces |
| `--cream` | #ece4d2 | main text / video bg color |
| `--cream-dim` | #b9b09c | secondary text |
| `--gold` | #c29a4b | accent, buttons, highlights |
| `--gold-2` | #e0bd72 | accent hover |
- Fonts (Google Fonts): **Cinzel** (headings / wordmark, matches the video's "ROYAL CUT"), **Manrope** (body)
- Radius: `--radius` 28px for the video card

## File structure
```
index.html          markup (nav + hero so far)
css/style.css       all styles, sections marked with /* === NAME === */
js/main.js          nav toggle + scroll-driven hero video
assets/logo.png     transparent logo
assets/hero.mp4     hero video (from `hero section 2.mp4`), re-encoded with blacks crushed to pure #000 (colorlevels imin=0.075, source bg is #0e0e0c) so the screen blend stays invisible: 1280w, all-keyframe (-g 1), no audio → smooth scrubbing
assets/hero-poster.jpg  first frame of video (poster)
PROJECT_NOTES.md    this file
```
Original uploads (untouched, source material): `logo.png`, `hero section.mp4` (old cream video), `hero section 1.mp4` (old), `hero section 2.mp4` (CURRENT),
`collection/` (12 haircut photos), `interior/` (6 shop photos + waiting area), `look/` (8 photos).

## Sections — status
### Navbar — DONE
- Fixed top. Left: logo + "ROYAL CUT" wordmark. Center/right: Home, Services, Gallery, Interior, Contact, "Book Now" gold button.
- Gets dark blurred background after scrolling (`.nav.scrolled`).
- Mobile (<860px): hamburger → full-screen menu (`.nav.open`).

### Hero — DONE
- Video source: `hero section 2.mp4` (dark: near-black #0e0e0c bg → crushed to #000 on encode, white beard, gold scissors → ends on "— ROYAL CUT —" text). 10s, 1920x1080. Older `hero section.mp4` (cream) and `hero section 1.mp4` not used.
- SEAMLESS: user wants ONLY the person visible, no video box. `.hero-card-wrap` has `mix-blend-mode: screen` → video's black bg disappears into the page. No border/shadow/radius/shine on the card. Perspective is inside the card transform in JS (`perspective(1400px) ...`) because blend mode flattens preserve-3d. The stage's soft gold radial glow shows through behind the person.
- End CTA: btn-gold + light btn-outline.
- Behaviour: section is 400vh tall with a sticky 100vh stage.
  - Start: video is a small card tilted back in 3D (rotateX ~32deg, scale ~0.6) with intro headline above it.
  - Scrolling: person rotates flat + grows to full size (first ~35% of scroll).
  - Video `currentTime` is scrubbed by scroll position (whole section = whole 10s), smoothed with lerp in rAF.
  - Intro text fades/lifts out; end CTA ("Book your chair") fades in for the last ~15%.
  - Scroll hint at bottom fades out on scroll.
  - Layering: intro text z1 (behind), video card z2, CTA/hint/progress z3. CTA sits at bottom 3.5vh so it doesn't cover the video's own "ROYAL CUT" text.
  - Mobile (<700px): start scale 0.7 instead of 0.58; hero is 320vh instead of 400vh.
- `prefers-reduced-motion`: no 3D tilt, card shows flat full-size; video still scrubs.
- Tunables at top of `js/main.js`: `EXPAND_END`, `CTA_START`, `START_SCALE`, `START_TILT`, `SMOOTH`.

### Upcoming (not built yet)
- Services / price list
- Gallery (use `collection/` + `look/`)
- Interior (use `interior/`)
- Testimonials, Booking, Footer

## Changelog
- 2026-12-12: Created notes, navbar, logo, scroll-driven 3D hero.
- 2026-12-12: Switched hero video to dark `hero section 1.mp4`; card/CTA/progress restyled for dark.
- 2026-12-12: Removed video box look — screen blend so only the person shows (no border/glow/edges).
- 2026-12-12: Switched hero video to `hero section 2.mp4` (bg crushed to pure black for seamless blend).
