# Scroll constellation

Demo: `assets/demos/scroll_constellation.html`

**What it feels like.** Loose bits of work drift in the dark. As you scroll they gather, lines join them, they get names, and morning comes. Your hand is on the clock: nothing plays by itself, and scrolling back undoes every step.

**Use it for** an opening scene, or for showing that varied work has a few common threads. Roughly 8 to 20 short labels in 3 to 5 groups.

**Avoid it when** people need the items quickly, when labels are long, or more than once on a site.

## How it works

It is all CSS. There is no script.

1. The section is 380vh tall and holds a sticky screen. `view-timeline: --night` makes the section's progress a clock.
2. Everything inside uses that clock through `animation-timeline: --night`.
3. `animation-range: contain 0% contain 100%` covers the time the section fills the screen. Each part gets its own piece: dots from 12% to 57%, lines from 62%, names from 72%, dawn from 84%.
4. Each dot carries a scattered start, a grouped end and a `--wait` in its `style`. The waits are shuffled, so neighbors don't set off together.
5. The finished picture is the ordinary design. The night, the pinning and the movement are added only where the browser and the visitor's settings allow them.

## Adapting it

- Edit the spans in the HTML. Place the starts by hand, because random positions clump and overlap.
- Lines are SVG with percentage positions that match the grouped ends. Move both together.
- Change the metaphor as well as the words: seeds into a garden, parts into a machine, notes into a tune.
- Leave a short pause at each end, so the first and last pictures can be taken in.

## Awkward cases

- **Text color flips** partway through dawn. A `text-shadow` halo in the opposite tone keeps it readable around the change. Check it by eye, because contrast tools ignore shadows.
- **All captions stay in the page** for screen readers even when they are faded out.
- **The items aren't links.** If you make them links, they need to be reachable without scrolling to the end.
- **Warn the user** that scroll-driven animation only reached Firefox in October 2026.

**Phone:** labels shrink a little. Keep starting positions under about 70% across, or long labels leave the screen.
**Reduced motion:** the finished picture at normal height, with every caption. Older browsers show the same thing.

**From:** [Opus 5.6 without the skill, page 2](https://www.whichai.dev/without-design-skill/opus-5.6/2) on WhichAI, notes becoming constellations overnight.
