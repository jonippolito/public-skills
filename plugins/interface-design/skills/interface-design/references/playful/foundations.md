# Foundations

Shared ideas behind the techniques. Read this before writing any new scroll effect.

## Decide who holds the clock

There are three ways to connect scrolling and motion. The choice changes the feel more than any styling does.

| Pattern | How it behaves | Use it when | Example |
|---|---|---|---|
| **Scroll picks, then it plays** | Crossing a point starts an animation that runs at its own speed | The movement needs a designed pace, or people will scroll roughly | Cutaway camera |
| **Scroll is the clock** | Position sets progress directly, so scrolling back rewinds | Discovery and cause and effect: the visitor's hand makes it happen | Scroll constellation |
| **Click, then it plays** | Scrolling is left alone | The visitor is choosing, not reading | Pop-up book, self-sorting pile |

Leave the scroll wheel's normal behavior alone. Hijacked scrolling feels broken and defeats keyboards and assistive technology.

## Pinning a scene

A tall section holds a sticky child that is one screen high. The extra height is the length of the animation.

```css
.night { height: 380svh }
.pin   { position: sticky; top: 0; height: 100svh; overflow: hidden }
```

- `svh` keeps the scene from jumping as a phone's address bar hides. Put a `vh` line before it as a fallback.
- An ancestor with `overflow: hidden` stops `sticky` from working. Use `overflow-x: clip` on `body` instead.
- 300 to 400svh suits three beats. Much longer starts to feel stuck.

## Scroll as the clock, in CSS

Try CSS first. For movement that follows the scroll position, it needs no script:

```css
@keyframes drift { to { transform: translateX(-200px); } }
@supports (animation-timeline: view()) {
  @media (prefers-reduced-motion: no-preference) {
    .hill { animation: drift 1ms linear both; animation-timeline: view(); }
  }
}
```

- `view()` runs while the element crosses the screen. `scroll()` follows the whole page or a scrolling box.
- `animation-timeline` goes after the `animation` shorthand, which resets it. Keep the `1ms`, because Firefox needs a duration that isn't zero.
- For a pinned scene, name the tall section's timeline with `view-timeline: --name`, let the parts inside use it, and give each a piece of `animation-range`. `contain 0%` to `contain 100%` is the pinned stretch. See [scroll constellation](techniques/scroll_constellation.md).
- Design the still version first, then add movement inside `@supports`. The still version is what older browsers and reduced motion show.
- Warn the user: this only reached all four browsers in October 2026. See [code conventions](../code_conventions.md).

## Scroll as the clock, in JavaScript

Use a script when the parts depend on each other in ways CSS can't express. Turn the position into one number:

```js
const sectionEdges = section.getBoundingClientRect();
const progress = clamp(-sectionEdges.top / (sectionEdges.height - innerHeight), 0, 1);
```

Draw the whole scene from `progress` alone, with no memory of earlier frames. Scrolling back, jumping to a link and reloading halfway then all work without extra code. Listen with `{ passive: true }` and draw at most once per frame through `requestAnimationFrame`.

## Scroll as a trigger

`IntersectionObserver` with margins that add up to 100% leaves a zero-height line across the screen. Whatever crosses it becomes current:

```js
new IntersectionObserver(showCurrentStep, { rootMargin: '-60% 0px -40% 0px' });
```

## Smooth movement

- Animate `transform` and `opacity`. Animating `top`, `width` or a gradient makes the browser redo much more work. To change a gradient, fade a second one in on top.
- The scroll constellation and drop-to-depth demos do set `left` and `top`, because they move only a few items. With more than about 30, switch them to `transform`.
- Slow in, slow out for cameras: `cubic-bezier(.6,0,.15,1)`. A slight overshoot for paper and toys: `cubic-bezier(.3,1.25,.5,1)`. Linear for anything drawn along a line.
- About 0.6 seconds suits small moves and 1.2 a camera move. Let time grow with distance only when distance is the point.
- Starting something new must cancel what is running, or build on it. For things people will click again and again, use springs: each click adds speed, so nothing jumps. See [poke the drawing](techniques/poke_the_drawing.md).

## Reduced motion

Switching off transitions isn't enough, because scroll-linked movement isn't a transition. Decide what the still version of each scene is:

- **Camera moves** become cuts.
- **Pinned scroll scenes** become one finished picture at normal height, with every caption visible.
- **View transitions** are skipped. See [view transitions](view_transitions.md).
- **Drops, routes and sorts** go straight to the end state.

In JavaScript, check `matchMedia('(prefers-reduced-motion: reduce)')` when each animation starts, so a change of setting takes effect.

## Illustration in code

- Inline SVG in flat colors with few shapes is enough for this style. `fill="var(--accent)"` works inside it, so drawings can share the palette, and it scales and animates cleanly.
- Group by what moves: one `<g>` per room, layer or character.
- For a part that spins in place, set `transform-box: fill-box; transform-origin: center`.
- Mark decorative drawings `aria-hidden="true"`. Give meaningful ones `role="img"` and a label.
- Plan for the drawing to take longer than the code.
