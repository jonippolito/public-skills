# Code conventions

Jon Ippolito's conventions, based on version 2.0 and later answers. If the person you are working for has their own conventions, theirs win.

## Files

- **One HTML file** holding its own CSS and JavaScript, unless circumstances warrant otherwise. A site of several pages is such a case.
- **Names are lower case with no spaces.** Join words with underscores in filenames, hyphens in HTML ids and CSS selectors, and camelCase in JavaScript. (A skill's own folder needs hyphens. That is a rule of Claude's.)
- Consider view transitions to improve moving around single-page and multi-page documents.

## Modern HTML, CSS and JavaScript

- Prefer newer standards, such as `<strong>` over `<b>`, and flex or grid over `position: relative`.
- **Try CSS before JavaScript**, for example for scroll-driven animation.
- **Vanilla first.** Avoid React, Tailwind and the like. If a library gives enough bang for the buck, choose the easiest and most stable one for the job: P5.js before Three.js before regl.

## New browser features

A feature is safe to use once the current versions of Firefox, Chrome, Safari and Edge all have it. Even then, give it a working fallback and **warn the user** if it is recent. If one of the four lacks it, say so and ask first.

Checked in December 2026. Look it up again if this is more than a few months old, or if a feature isn't listed.

| Feature | In all four since | Warn? |
|---|---|---|
| Relative colors, `oklch(from ...)` | September 2024 | Mention once |
| View transitions within a page | October 2025 | Yes |
| View transition types | January 2026 | Yes |
| Scroll-driven animation | October 2026 | Yes |
| View transitions between pages | December 2026 | Yes |

Source: [Web features explorer](https://web-platform-dx.github.io/web-features-explorer/). For relative colors, the demos carry plain HSL copies inside `@supports not`.

## Phones

Every page must be legible and work on a phone. Get there with flexible layouts such as `repeat(auto-fit, minmax(250px, 1fr))` where possible, not brittle media queries.

## Colors

- **Named CSS colors** when possible, especially for sketches and mockups.
- **Concise HSL** for tuned palettes: `hsl(180 40% 30% / .5)`.
- **`oklch()`** for relative colors: `--lighter: oklch(from var(--medium) calc(l + .15) c h);`
- **Never hex**, unless the user clears it first.

## Easy to adjust by hand

- Put the JavaScript values someone is likely to tweak in a column of `const` declarations at the top of the script.
- Put the CSS values someone is likely to tweak in a column of custom properties under `:root` at the top of the stylesheet.

## Verbose names

Names should be readable without decoding: `result` and `question`, not `res` and `q`. Don't drop vowels: `shuffle-button` in HTML and CSS and `shuffleButton` in JavaScript, not `shuffleBtn`. Loop counters too: `dotsDrawn`, not `i`.

## Spacing

- Each paragraph of HTML text goes on one line, however long.
- No empty lines in HTML, CSS or JavaScript.
