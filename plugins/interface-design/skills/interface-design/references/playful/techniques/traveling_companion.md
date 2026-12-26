# Traveling companion

Demo: `assets/demos/traveling_companion/`, three separate pages. Uses a [view transition](../view_transitions.md) between pages. Open it through a local web server, because it doesn't animate when the files are opened by double-clicking.

**What it feels like.** Pages slide past like neighbors on a street, and a cat leaps from the roof on one to the shelf on the next. It makes separate pages feel like one place, and people click around to see where the cat goes.

**Use it for** any small site of ordinary linked pages. It adds the most delight here for the least code.

**Avoid it when** pages load slowly, because the transition waits for the next page and may be skipped.

## How it works

1. One CSS rule on every page, `@view-transition { navigation: auto }`, turns it on.
2. The cat is drawn on each page with `view-transition-name: cat`. The browser carries it from its old place to its new one.
3. The jump is a second animation inside the first, on `::view-transition-image-pair(cat)`.
4. `direction.js` compares the two addresses with the menu order, and adds a `back` type when going to an earlier page. The CSS then slides the other way.

## Adapting it

- Choose a companion that suits the subject: a bird, a paper plane, a ball, a pencil.
- Give it a different pose on each page. The two drawings cross-fade in mid-air.
- Let it sit somewhere new and slightly surprising each time.
- Update `order` in `direction.js` when pages are added.

## Awkward cases

- **Direction needs `navigation.activation`.** Where that is missing, pages always slide forwards.
- **The menu has its own name**, so it stays put while the pages move.
- **The companion must be on both pages**, and in the HTML from the start. If a script adds it, it can miss the transition.
- **It passes in front of the text** as it moves. Keep it small, and don't let it land on anything people need to read.

**Phone:** positions are percentages of the scene, so the cat stays on its perch.
**Reduced motion:** ordinary page changes, with the cat already in place.

**From:** built for this collection.
