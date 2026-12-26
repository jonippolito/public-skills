# Spill reveal

Demo: `assets/demos/spill_reveal.html`. Uses a [view transition](../view_transitions.md) within one page.

**What it feels like.** Click the picture and another world spreads from that exact spot, like spilled ink. The same house is there at night, then under the sea, with new neighbors each time.

**Use it for** a theme switch with some life in it, before and after, seasons, times of day, or one place seen several ways.

**Avoid it when** the two views don't share a shape. The pleasure is in what stays the same.

## How it works

1. One drawing. Colors that change are CSS variables set by `data-world`, and things that exist in only one world are groups that get hidden.
2. `startViewTransition` swaps the attribute.
3. The default fade is switched off, and the new picture is opened with a growing `clip-path` circle on `::view-transition-new(scene)`.
4. The circle starts at the click and grows until it reaches the farthest corner.

## Adapting it

- Add a world: a set of colors, a group of extras, a line in `stories` and a button.
- Hide one surprise in each world. It gives people a reason to look around.
- For a whole-page theme switch, name `:root` instead of the scene and measure from the window.
- Other shapes work if both have the same number of points: a `polygon()` star, or an `inset()` blind.

## Awkward cases

- **A click during a spill** jumps the first one to its end and starts the next. The click handler is on the frame around the scene, because the scene can't be clicked while it is being animated.
- **The buttons** do the same job for keyboards, and start the spill from the edge nearest to them.
- **No support:** the world changes at once.

**Phone:** the picture is cropped at the sides, so keep the important parts in the middle two thirds.
**Reduced motion:** the world changes at once.

**From:** built for this collection.
