# Pop-up book

Demo: `assets/demos/pop_up_book.html`

**What it feels like.** You turn a page. The old scene folds flat, the leaf swings over, and a new scene springs up piece by piece, overshooting slightly like stiff card. Click several times and the book riffles through.

**Use it for** a story told in a few scenes, a small set of projects, or a playful About page. Three to eight spreads.

**Avoid it when** there is much to read, or when visitors need to jump straight to one item without a contents list.

## How it works

1. The book is tilted away with `rotateX(52deg)` inside a `perspective`. Everything shares one 3D space.
2. Each piece is hinged at its bottom edge. `rotateX(0)` lies flat on the page and `rotateX(-88deg)` stands up.
3. `turnPage()` runs three stages in order: fold down, swing the leaf, raise the next scene with staggered starts.
4. The leaf has two faces, colored to match the pages it is leaving and arriving at.

## Adapting it

- Edit `spreads`. Each piece has a left edge, a foot (0 is the back of the book, 100 the front), a width and a drawing. List them back to front.
- Keep the tallest pieces at the back, or they hide the rest.
- Captions stay outside the 3D scene, as ordinary HTML. Tilted text is hard to read.
- Add printed detail to the flat pages, such as paths, shadows or a pond.

## Awkward cases

- **Clicks during a turn** only change `wantedSpread`. The book catches up one leaf at a time, at 2.2 times the speed while more are waiting.
- **The buttons use `aria-disabled`** at each end instead of `disabled`, so keyboard focus isn't lost.
- **The turning leaf rises above the book.** Leave room, or let it pass in front of the heading as the demo does.

**Phone:** the book shrinks to the width of the screen, so keep the shapes bold.
**Reduced motion:** scenes change at once, already standing.

**From:** built for this collection.
