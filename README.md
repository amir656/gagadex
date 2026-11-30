# Gagadex website

A static, single-page marketing site for Gagadex. Plain HTML, CSS and a few lines of JS. No build step, no frameworks, no CDNs, no cookies, no analytics, and the page makes no requests to other hosts.

## Preview

```sh
cd website
python3 -m http.server 8000
```

Then open <http://localhost:8000>. (Opening `index.html` directly also works, but some browsers treat `file://` fonts strictly, so the local server is more faithful.)

## Files

| Path | What it is |
| --- | --- |
| `index.html` | The page: hero, how it works, the dex and cards, share, languages, family & friends, words by age, privacy, FAQ, footer. |
| `styles.css` | All styles. Colors and shapes mirror `GagaDex/Design/DesignTokens.swift`, `WordKindColors.swift` and `docs/DESIGN.md`. |
| `script.js` | Language tabs on the banana example (keyboard accessible). Everything else works without JS. |
| `logo.svg` | Speech-bubble mark redrawn as SVG from the app icon; also the favicon. |
| `fonts/` | Baloo 2 and Nunito variable TTFs copied from `GagaDex/Resources/Fonts/`, with their SIL OFL texts. |
| `sprites/*.svg` | All 138 pixel sprites, pre-rendered from `GagaDex/Resources/sprites.json`. |

## Placeholders to fill in before going live

- **Call to action**: the "Coming soon to iPhone" button is disabled and the "Join the TestFlight beta: coming soon" line is plain text. Swap in a real TestFlight link when there is one. Don't use Apple's App Store badge without following Apple's marketing guidelines.
- **Contact email**: `hello@example.com` in the footer.
- **Domain**: none set. There are no absolute URLs, canonical link or social preview (Open Graph) image yet; add them once a domain exists.
- **Sample content**: "Elias", the dex numbers, the Words-by-age line, and the family names (Grandma Rose, Uncle Sam, Maya, Aunt Leila) are made-up examples. The reference markers in the chart use the figures in `GagaDex/Resources/milestones.json`.
- **Copyright line**: "© 2026 Gagadex" in the footer.

## Source

This repo is published from the `website/` folder of the (private) app repo. Edit it there and copy it over.
