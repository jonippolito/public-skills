# Self-sorting pile

Demo: `assets/demos/self_sorting_pile.html`

**What it feels like.** A messy desk sorts itself, and sorts itself again when you change your mind. The same objects move, so nothing seems swapped out or reloaded. A slight overshoot and staggered starts make them feel like paper.

**Use it for** a project index, or any collection that can be grouped in two or three honest ways.

**Avoid it when** there is only one sensible order, or more than about 20 items. The mess turns to noise.

## How it works

1. Each scrap has a position and a tilt stored as CSS variables: `--x`, `--y` and `--tilt`.
2. A button changes the numbers. One CSS transition does all the moving.
3. `--order` delays each scrap by 35 ms more than the last.
4. Dragging adds separate `--dragged-x` and `--dragged-y` offsets, which sorting resets to zero.

## Adapting it

- Edit `items`, `columnsFor` and `messyPlaces`. The demo assumes three columns of three. Other shapes need the column width and desk height in `layOutDesk()` changed.
- In a real site, write the cards in the HTML as links and let the script only position them. They then work before the script loads, and search engines can read them.
- If cards are both links and draggable, open the link only when the pointer has barely moved.
- Place the mess by hand, with every title showing.
- Keep a degree or so of tilt when sorted. Perfectly straight looks like a different page.

## Awkward cases

- **Dragging is off for touch**, because it fights with scrolling the page.
- **Tab order** stays the same after sorting. A hidden status message reads out the new grouping.

**Phone:** scraps shrink to 98px and still fit three across. Check titles that wrap to two lines.
**Reduced motion:** cards jump straight to their places.

**From** four WhichAI pages: Opus 5.6 [page 4](https://www.whichai.dev/without-design-skill/opus-5.6/4) and Sonnet 5.6 [page 4](https://www.whichai.dev/without-design-skill/sonnet-5.6/4) without the skill, and Opus 5.6 [page 1](https://www.whichai.dev/with-design-skill/opus-5.6/1) and Sonnet 5.6 [page 3](https://www.whichai.dev/with-design-skill/sonnet-5.6/3) with it.
