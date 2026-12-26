# Growing card

Demo: `assets/demos/growing_card.html`. Uses a [view transition](../view_transitions.md) within one page.

**What it feels like.** Pick a card and its picture grows into the project page while the other cards tumble off the table. Go back, and they all fly in again as the picture shrinks into its place. You never wonder where you are.

**Use it for** a project index that opens into project pages, in a single-page site.

**Avoid it when** the site is made of separate pages. The same effect works there without a script: give the card's picture and the project page's picture the same name, and see [traveling companion](traveling_companion.md).

## How it works

1. Every project is in the HTML and all but one view is hidden. The address (`#kite`) decides which.
2. The picked card's picture and title share a `view-transition-name` with the ones on its page, so the browser moves and resizes them.
3. Each other card has its own name and a class of `left-side` or `right-side`, depending on which side of the picked card it was on. The class chooses which way it tumbles.
4. Going back runs the same tumble in reverse.

## Adapting it

- Give the most important card more room, as the demo does. Equal cards in an even grid look machine-made.
- Use the same picture proportions on the card and the page. Different ones stretch during the move.
- Change how the others leave to suit the subject: sink, blow away, fold up, or shuffle aside.
- With more than about 20 cards, name only those on screen.

## Awkward cases

- **Back, reload and shared links** all work, because the address is the only source of truth.
- **Scroll position** is saved and restored by the script, inside the transition.
- **Focus** moves to the project's heading, and returns to the same card.
- **Only the picked card's picture is named.** If all the pictures are named, they come loose from their cards and are left behind.

**Phone:** cards stack in one column and still tumble to alternate sides.
**Reduced motion:** views change at once.

**From:** built for this collection.
