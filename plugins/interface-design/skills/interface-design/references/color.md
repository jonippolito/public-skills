# Color

From Jon Ippolito's "Choosing colors" deck, relative-color exercise and stated preferences. A working starter is in `assets/palette_template.html`.

## Principles

- **Smallest effective difference.** "Make all visual distinctions as subtle as possible, but still clear and effective" (Edward Tufte). Keep backgrounds and borders quiet, so the few strong contrasts count.
- **Too many colors overwhelm.** Black and white and several colors together are too contrasty.
- **Subtle doesn't mean faint.** Text needs a contrast of at least 4.5:1.

## Pick one approach

1. **Variations on one hue, plus an accent.** The default. See the recipe below.
2. **Grayscale plus one color.** Good for a sober subject or a single strong image.
3. **Key the colors off a dominant image.** Take the main hue from the photo or artwork the page is built around.
4. **Tint the images to match the palette.** Good when the images are many and mismatched.
5. **Silhouettes.** One flat shape against one ground does most of the work.

Gradients and transparency are welcome within the palette. Glows and frosted glass are allowed when the design warrants them, but warn the user that they can make a page look AI-generated.

## Recipe for the default

```css
:root {
  --medium: teal;
  --lightest: oklch(from var(--medium) .96 .025 h);
  --lighter: oklch(from var(--medium) .88 .06 h);
  --darker: oklch(from var(--medium) .4 calc(c * .8) h);
  --darkest: oklch(from var(--medium) .25 .05 h);
  --accent: oklch(from var(--medium) .48 .15 calc(h + 210));
}
```

- Start from a named color that is neither very light nor very dark.
- Set the accent by turning the hue **150 or 210** degrees (split-opposite). Turning it 120 or 240 gives a triad, which is a different effect.
- Relative steps such as `calc(l + .15)` work too. If two shades look the same, one was probably clamped at the edge of what a screen can show.

**Proportions, 60-30-10**

| Share | Job |
|---|---|
| Surface, 60% | Page, section and card backgrounds. These can be slight variations of the base color |
| Brand, 30% | Key elements such as buttons |
| Accent, 10% | Highlights, emphasis and **links** |

## Black and white

Don't use pure black or white, which are jarring. Use `--darkest` and `--lightest`. The exceptions are silhouettes and grayscale-plus-one-color designs.

## Illustrations

The interface keeps to the palette above. Drawings may add a few hues: two at most is a good rule of thumb, each with its own lighter and darker shade. Build the rest of the drawing from the palette, so that it belongs to the page. The demos show this.

## Text contrast

Aim for at least 4.5:1. When the design calls for text over a picture, a gradient or a color that can't reach it, use a technique that restores legibility, and check it by eye, because contrast tools ignore shadows:

```css
.over-picture { color: var(--lightest); text-shadow: 0 0 .2em var(--darkest), 0 0 .5em var(--darkest); }
```

Other ways: a solid strip behind the text, a darkened part of the image, or a tint over the whole picture.

## Writing colors in code

See [code conventions](code_conventions.md): named colors for sketches, concise HSL for tuned palettes, `oklch()` for relative colors, and never hex without asking.
