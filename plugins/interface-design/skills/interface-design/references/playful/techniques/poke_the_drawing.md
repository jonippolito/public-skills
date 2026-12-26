# Poke the drawing

Demo: `assets/demos/poke_the_drawing.html`

**What it feels like.** A creature asks not to be poked. Each part wobbles in its own way and has something to say, its eyes follow you, and the hat jumps off. A count of pokes found gives a reason to keep going, with a small prize at the end.

**Use it for** a hero drawing, a 404 page, a contact page, or a hidden toy in a quieter site. It is the most purely playful technique here.

**Avoid it when** something important is hidden behind the game. Give the prize link somewhere plain as well.

## How it works

1. Every movement is a spring: a value that wants to return to 0. A poke adds speed, never position.
2. Each part has a pivot (`data-pivot`) and swings away from the side it was poked on.
3. The body squashes and stretches, gaining in width what it loses in height.
4. One loop runs all the springs in small fixed steps and stops when nothing visibly moves.

## Adapting it

- Add a part: a `<g class="part">` with `data-part`, `data-pivot`, `data-reply` and an `aria-label`.
- Tune the feel with `makeSpring(stiffness, damping)`. More stiffness is quicker. Less damping wobbles for longer.
- The writing matters as much as the wobble. Keep replies short, and in character.
- Works for objects too: a shelf, a tree full of birds, a control panel.

## Awkward cases

- **Repeated pokes** add up and don't restart the wobble. That is the reason for springs over CSS keyframes.
- **SVG groups aren't buttons.** The script gives each one a role, a tab stop, and Enter and Space.
- **Thin parts are hard to hit.** Draw them thick, or add an invisible wider stroke.

**Phone:** the speech bubble moves below the drawing, where a hand doesn't cover it.
**Reduced motion:** no wobble. The face still changes and it still answers.

**From:** built for this collection, after the toys on [Dave Holloway's site](https://daveholloway.uk).
